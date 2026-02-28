import { Section } from '@/src/components/Section';

export default function PrivacyPolicy() {
  return (
    <Section className="pt-32 pb-40">
      <div className="max-w-4xl mx-auto prose prose-brand prose-lg">
        <h1 className="text-4xl font-bold text-brand-blue mb-8">Privacy Policy</h1>
        <p className="text-gray-600 mb-6">Last updated: February 28, 2026</p>
        
        <h2 className="text-2xl font-bold text-brand-blue mt-10 mb-4">1. Introduction</h2>
        <p className="text-gray-600 mb-6">
          TechKids Pakistan ("we", "us", or "our") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website and interact with our services.
        </p>
        
        <h2 className="text-2xl font-bold text-brand-blue mt-10 mb-4">2. Information We Collect</h2>
        <p className="text-gray-600 mb-6">
          We may collect personal information that you voluntarily provide to us when you:
        </p>
        <ul className="list-disc pl-6 text-gray-600 mb-6">
          <li>Submit a partnership inquiry or contact form.</li>
          <li>Subscribe to our newsletter.</li>
          <li>Apply for a volunteer or career opportunity.</li>
          <li>Interact with us on social media.</li>
        </ul>
        
        <h2 className="text-2xl font-bold text-brand-blue mt-10 mb-4">3. How We Use Your Information</h2>
        <p className="text-gray-600 mb-6">
          We use the information we collect to:
        </p>
        <ul className="list-disc pl-6 text-gray-600 mb-6">
          <li>Respond to your inquiries and provide requested services.</li>
          <li>Send you updates, newsletters, and impact reports.</li>
          <li>Improve our website and user experience.</li>
          <li>Comply with legal and regulatory requirements.</li>
        </ul>
        
        <h2 className="text-2xl font-bold text-brand-blue mt-10 mb-4">4. Data Protection & Security</h2>
        <p className="text-gray-600 mb-6">
          We implement a variety of security measures to maintain the safety of your personal information. Our data handling practices are GDPR-aware and fully compliant with local regulations in Pakistan.
        </p>
        
        <h2 className="text-2xl font-bold text-brand-blue mt-10 mb-4">5. Cookie Usage Disclosure</h2>
        <p className="text-gray-600 mb-6">
          Our website uses cookies to enhance your browsing experience. By using our website, you consent to our use of cookies in accordance with this Privacy Policy.
        </p>
        
        <h2 className="text-2xl font-bold text-brand-blue mt-10 mb-4">6. Your Rights</h2>
        <p className="text-gray-600 mb-6">
          You have the right to access, correct, or delete your personal information. To exercise these rights, please contact us at info@techkidspakistan.org.
        </p>
      </div>
    </Section>
  );
}
