import { LegalPage } from '@/components/layout/legal-page'

const content = [
  'Amathyst respects your privacy and is committed to protecting your personal data. This privacy notice informs you of how we look after your personal data when you visit our website and tells you about your privacy rights.',
  'We collect personal data that you provide to us directly, such as when you fill out a contact form, register for an account, or make an enquiry. This may include your name, email address, phone number, and preferences regarding our vehicles and services.',
  'We use your personal data to provide you with the services you request, to communicate with you about your enquiries, to send you marketing communications where you have opted in, and to improve our website and services.',
  'We implement appropriate technical and organisational security measures to protect your personal data against unauthorised access, alteration, disclosure, or destruction.',
  'You have the right to access, correct, or delete your personal data at any time. You may also object to or restrict certain processing of your data. To exercise these rights, please contact our Data Protection Officer.',
  'We may update this privacy notice from time to time. We will notify you of any changes by posting the new privacy notice on this page.',
  'If you have any questions about this privacy notice or our data practices, please contact us at privacy@amathyst.com.',
]

export default function PrivacyPage() {
  return <LegalPage title="Privacy Policy" content={content} />
}
