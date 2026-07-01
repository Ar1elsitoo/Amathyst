import { LegalPage } from '@/components/layout/legal-page'

const content = [
  'By accessing and using the Amathyst website, you agree to be bound by these Terms and Conditions. If you do not agree with any part of these terms, you should not use our website or services.',
  'All content on this website, including text, images, graphics, and vehicle specifications, is provided for informational purposes only and may be updated or changed without notice.',
  'All vehicles listed on our website are subject to prior sale or availability. Prices and specifications are indicative and may vary. We recommend contacting our team for the most current information.',
  'Intellectual property rights in all content on this website are owned by or licensed to Amathyst. You may not reproduce, distribute, or use any content without our prior written consent.',
  'When you submit an enquiry through our website, you agree to provide accurate and complete information. We reserve the right to decline or cancel any service request based on inaccurate or incomplete information.',
  'We shall not be liable for any direct, indirect, incidental, or consequential damages arising out of your use of this website or any services provided through it.',
  'These terms shall be governed by and construed in accordance with the laws of the State of California. Any disputes shall be subject to the exclusive jurisdiction of the courts of Los Angeles County.',
]

export default function TermsPage() {
  return <LegalPage title="Terms & Conditions" content={content} />
}
