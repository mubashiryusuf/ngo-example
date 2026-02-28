import { motion } from 'motion/react';
import { Recycle, ShieldCheck, Truck, Settings, GraduationCap, BarChart3, Leaf, Building2, Award } from 'lucide-react';
import { Section } from '@/src/components/Section';
import { Button } from '@/src/components/Button';
import { Link } from 'react-router-dom';

export default function EWaste() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <Section variant="neutral" className="pt-32 pb-40">
        <div className="max-w-4xl mx-auto text-center flex flex-col gap-8">
          <h1 className="text-5xl lg:text-7xl font-bold text-brand-blue">E-Waste to Education</h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            Our circular economy model transforms retired corporate IT assets into high-performance educational infrastructure for underserved schools across Pakistan.
          </p>
          <div className="flex justify-center gap-4">
            <Link to="/contact">
              <Button size="lg">Donate IT Assets</Button>
            </Link>
            <Link to="/impact">
              <Button variant="outline" size="lg">View Environmental Impact</Button>
            </Link>
          </div>
        </div>
      </Section>

      {/* Process Steps */}
      <Section>
        <div className="text-center mb-20">
          <h2 className="text-4xl font-bold text-brand-blue mb-6">Our Refurbishment Workflow</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">A professional, secure, and transparent process that ensures every device is ready for a new life in a classroom.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">
          {[
            { title: 'Collect', desc: 'Secure logistics and chain-of-custody for corporate IT asset retirement.', icon: Truck },
            { title: 'Refurbish', desc: 'Professional cleaning, hardware upgrades, and software installation.', icon: Settings },
            { title: 'Deploy', desc: 'Installation of fully equipped tech labs in underserved schools.', icon: Building2 },
            { title: 'Train', desc: 'Capacity building for teachers and digital skills for students.', icon: GraduationCap },
            { title: 'Impact', desc: 'Continuous monitoring and measurable educational outcomes.', icon: BarChart3 },
          ].map((step, idx) => (
            <motion.div 
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="flex flex-col items-center text-center gap-6 p-8 bg-brand-neutral rounded-3xl relative"
            >
              <div className="w-16 h-16 bg-brand-green text-white rounded-2xl flex items-center justify-center shadow-lg">
                <step.icon className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-brand-blue mb-2">{step.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{step.desc}</p>
              </div>
              <div className="absolute -top-4 -left-4 w-10 h-10 bg-white rounded-full flex items-center justify-center font-bold text-brand-green border border-brand-green/20 shadow-sm">
                0{idx + 1}
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Corporate Benefits */}
      <Section variant="blue">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="flex flex-col gap-8">
            <h2 className="text-4xl font-bold">Why Partner with TechKids?</h2>
            <p className="text-lg text-blue-100 leading-relaxed">
              We provide a professional framework for corporate IT asset disposition (ITAD) that aligns with global sustainability standards and local educational needs.
            </p>
            <div className="grid gap-6">
              {[
                { title: 'Data Security', desc: 'Certified data destruction following NIST 800-88 standards.', icon: ShieldCheck },
                { title: 'Environmental Impact', desc: 'Significant reduction in e-waste and carbon footprint.', icon: Leaf },
                { title: 'CSR & ESG Alignment', desc: 'Measurable social impact for your sustainability reporting.', icon: BarChart3 },
                { title: 'Tax Benefits', desc: 'Official donation receipts for corporate tax deductions.', icon: Award },
              ].map((benefit) => (
                <div key={benefit.title} className="flex gap-6 p-6 bg-white/5 rounded-2xl border border-white/10">
                  <benefit.icon className="w-10 h-10 text-brand-accent shrink-0" />
                  <div>
                    <h4 className="text-xl font-bold mb-1">{benefit.title}</h4>
                    <p className="text-blue-200 text-sm">{benefit.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://picsum.photos/seed/techkids-ewaste/800/1000" 
                alt="Refurbishment process" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 bg-brand-green p-10 rounded-3xl shadow-xl hidden md:block">
              <p className="text-4xl font-bold mb-2">12 Tons</p>
              <p className="text-sm font-medium text-green-100">E-Waste Diverted from Landfills</p>
            </div>
          </div>
        </div>
      </Section>

      {/* Final CTA */}
      <Section className="py-32">
        <div className="bg-brand-neutral p-16 rounded-[40px] text-center max-w-4xl mx-auto flex flex-col gap-8">
          <h2 className="text-4xl font-bold text-brand-blue">Ready to Retire Your IT Assets Responsibly?</h2>
          <p className="text-lg text-gray-600">Join our network of corporate partners and help us build a sustainable digital future for every child in Pakistan.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact">
              <Button size="lg">Start Partnership Inquiry</Button>
            </Link>
            <Link to="/corporate-sustainability-partnership">
              <Button variant="outline" size="lg">View Partnership Framework</Button>
            </Link>
          </div>
        </div>
      </Section>
    </div>
  );
}
