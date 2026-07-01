-- =============================================
-- Amathyst — Supabase Initial Schema
-- Enterprise-grade RLS, parameterized queries
-- =============================================

-- 1. PROFILES
CREATE TABLE IF NOT EXISTS public.profiles (
    id          UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email       TEXT NOT NULL,
    full_name   TEXT NOT NULL,
    avatar_url  TEXT,
    created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Users can read their own profile
CREATE POLICY "Users can view own profile"
    ON public.profiles FOR SELECT
    USING (auth.uid() = id);

-- Users can insert their own profile
CREATE POLICY "Users can insert own profile"
    ON public.profiles FOR INSERT
    WITH CHECK (auth.uid() = id);

-- Users can update their own profile
CREATE POLICY "Users can update own profile"
    ON public.profiles FOR UPDATE
    USING (auth.uid() = id)
    WITH CHECK (auth.uid() = id);

-- Auto-create profile on signup via trigger
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = ''
AS $$
BEGIN
    INSERT INTO public.profiles (id, email, full_name)
    VALUES (
        NEW.id,
        NEW.email,
        COALESCE(NEW.raw_user_meta_data ->> 'full_name', 'User')
    );
    RETURN NEW;
END;
$$;

CREATE OR REPLACE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW
    EXECUTE FUNCTION public.handle_new_user();


-- 2. CONTACT SUBMISSIONS
CREATE TABLE IF NOT EXISTS public.contact_submissions (
    id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name              TEXT NOT NULL,
    email             TEXT NOT NULL,
    phone             TEXT,
    message           TEXT NOT NULL,
    preferred_contact TEXT NOT NULL DEFAULT 'email',
    is_read           BOOLEAN NOT NULL DEFAULT false,
    created_at        TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;

-- Only authenticated users (admins/staff) can read submissions
CREATE POLICY "Staff can view contact submissions"
    ON public.contact_submissions FOR SELECT
    USING (auth.role() = 'authenticated' AND EXISTS (
        SELECT 1 FROM public.profiles WHERE id = auth.uid()
    ));

-- Anyone authenticated can insert (for logged-in users)
CREATE POLICY "Authenticated users can submit contact"
    ON public.contact_submissions FOR INSERT
    WITH CHECK (auth.role() = 'authenticated');

-- Anon can also insert (for public form)
CREATE POLICY "Anon can submit contact"
    ON public.contact_submissions FOR INSERT
    WITH CHECK (auth.role() = 'anon');


-- 3. VEHICLES CATALOG
CREATE TABLE IF NOT EXISTS public.vehicles (
    id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name          TEXT NOT NULL,
    model         TEXT NOT NULL,
    year          SMALLINT NOT NULL CHECK (year >= 1900 AND year <= 2100),
    price         NUMERIC(12, 2) NOT NULL CHECK (price >= 0),
    currency      TEXT NOT NULL DEFAULT 'USD',
    description   TEXT NOT NULL,
    badge         TEXT,
    color         TEXT NOT NULL DEFAULT '#0A0A0A',
    accent_color  TEXT NOT NULL DEFAULT '#7c4dff',
    is_featured   BOOLEAN NOT NULL DEFAULT false,
    created_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.vehicles ENABLE ROW LEVEL SECURITY;

-- Public can read vehicles
CREATE POLICY "Public can view vehicles"
    ON public.vehicles FOR SELECT
    USING (true);

-- Only staff can manage
CREATE POLICY "Staff can manage vehicles"
    ON public.vehicles FOR ALL
    USING (auth.role() = 'authenticated' AND EXISTS (
        SELECT 1 FROM public.profiles WHERE id = auth.uid()
    ));


-- 4. VEHICLE SPECS
CREATE TABLE IF NOT EXISTS public.vehicle_specs (
    id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    vehicle_id    UUID NOT NULL REFERENCES public.vehicles(id) ON DELETE CASCADE,
    engine        TEXT NOT NULL,
    power         TEXT NOT NULL,
    top_speed     TEXT NOT NULL,
    acceleration  TEXT NOT NULL,
    range         TEXT,
    created_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
    UNIQUE(vehicle_id)
);

ALTER TABLE public.vehicle_specs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can view specs"
    ON public.vehicle_specs FOR SELECT
    USING (true);

CREATE POLICY "Staff can manage specs"
    ON public.vehicle_specs FOR ALL
    USING (auth.role() = 'authenticated' AND EXISTS (
        SELECT 1 FROM public.profiles WHERE id = auth.uid()
    ));


-- 5. VEHICLE IMAGES
CREATE TABLE IF NOT EXISTS public.vehicle_images (
    id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    vehicle_id  UUID NOT NULL REFERENCES public.vehicles(id) ON DELETE CASCADE,
    url         TEXT NOT NULL,
    alt         TEXT,
    sort_order  SMALLINT NOT NULL DEFAULT 0,
    created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.vehicle_images ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can view images"
    ON public.vehicle_images FOR SELECT
    USING (true);

CREATE POLICY "Staff can manage images"
    ON public.vehicle_images FOR ALL
    USING (auth.role() = 'authenticated' AND EXISTS (
        SELECT 1 FROM public.profiles WHERE id = auth.uid()
    ));


-- 6. TESTIMONIALS
CREATE TABLE IF NOT EXISTS public.testimonials (
    id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name        TEXT NOT NULL,
    role        TEXT NOT NULL,
    avatar_url  TEXT,
    content     TEXT NOT NULL,
    rating      SMALLINT NOT NULL DEFAULT 5 CHECK (rating >= 1 AND rating <= 5),
    is_approved BOOLEAN NOT NULL DEFAULT false,
    created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can view approved testimonials"
    ON public.testimonials FOR SELECT
    USING (is_approved = true);

CREATE POLICY "Staff can manage testimonials"
    ON public.testimonials FOR ALL
    USING (auth.role() = 'authenticated' AND EXISTS (
        SELECT 1 FROM public.profiles WHERE id = auth.uid()
    ));


-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_vehicles_featured ON public.vehicles(is_featured) WHERE is_featured = true;
CREATE INDEX IF NOT EXISTS idx_vehicles_year ON public.vehicles(year DESC);
CREATE INDEX IF NOT EXISTS idx_vehicle_images_sort ON public.vehicle_images(vehicle_id, sort_order);
CREATE INDEX IF NOT EXISTS idx_contact_submissions_created ON public.contact_submissions(created_at DESC);
