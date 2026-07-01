import { LegalPage } from '@/components/layout/legal-page'

const content = [
  'This Cookie Policy explains how Amathyst uses cookies and similar tracking technologies on our website. By continuing to use our website, you consent to our use of cookies as described in this policy.',
  'Cookies are small text files that are placed on your device when you visit a website. They help us improve your browsing experience by remembering your preferences, analysing site traffic, and providing personalised content.',
  'We use essential cookies that are necessary for the website to function properly. These include session cookies that enable you to navigate our site and use secure areas.',
  'We also use analytics cookies to understand how visitors interact with our website. This helps us improve the user experience and optimise our content. These cookies collect anonymised data.',
  'You can control and manage cookies in your browser settings. Please note that disabling certain cookies may affect the functionality of our website and your ability to access certain features.',
  'We may update this Cookie Policy from time to time. Any changes will be posted on this page, and where appropriate, notified to you through our website.',
  'For more information about our use of cookies, please contact us at privacy@amathyst.com.',
]

export default function CookiesPage() {
  return <LegalPage title="Cookie Policy" content={content} />
}
