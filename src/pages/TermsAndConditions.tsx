import { Section } from '@/src/components/Section';

export default function TermsAndConditions() {
  return (
    <Section className="pt-32 pb-40">
      <div className="max-w-4xl mx-auto prose prose-brand prose-lg">
        <h1 className="text-4xl font-bold text-brand-blue mb-8">Terms & Conditions</h1>
        <p className="text-gray-600 mb-6">Last updated: February 28, 2026</p>
        
        <h2 className="text-2xl font-bold text-brand-blue mt-10 mb-4">1. Agreement to Terms</h2>
        <p className="text-gray-600 mb-6">
          By accessing or using the TechKids Pakistan website, you agree to be bound by these Terms & Conditions. If you do not agree with any part of these terms, you must not use our website.
        </p>
        
        <h2 className="text-2xl font-bold text-brand-blue mt-10 mb-4">2. Intellectual Property Rights</h2>
        <p className="text-gray-600 mb-6">
          Unless otherwise stated, TechKids Pakistan owns the intellectual property rights for all material on this website. All intellectual property rights are reserved.
        </p>
        
        <h2 className="text-2xl font-bold text-brand-blue mt-10 mb-4">3. User Conduct</h2>
        <p className="text-gray-600 mb-6">
          You must not use our website in any way that causes, or may cause, damage to the website or impairment of the availability or accessibility of the website.
        </p>
        
        <h2 className="text-2xl font-bold text-brand-blue mt-10 mb-4">4. Donation Transparency</h2>
        <p className="text-gray-600 mb-6">
          All donations and IT asset retirement contributions are managed with the highest standards of transparency and accountability. We provide regular impact reports to all our partners and donors.
        </p>
        
        <h2 className="text-2xl font-bold text-brand-blue mt-10 mb-4">5. Limitation of Liability</h2>
        <p className="text-gray-600 mb-6">
          TechKids Pakistan will not be liable for any damages arising out of or in connection with the use of our website.
        </p>
        
        <h2 className="text-2xl font-bold text-brand-blue mt-10 mb-4">6. Governing Law</h2>
        <p className="text-gray-600 mb-6">
          These Terms & Conditions are governed by and construed in accordance with the laws of Pakistan.
        </p>
      </div>
    </Section>
  );
}
