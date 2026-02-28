import { motion } from 'motion/react';
import { ShieldCheck, Users, BarChart3, CheckCircle2, Award, Building2, Globe, Scale } from 'lucide-react';
import { Section } from '@/src/components/Section';
import { Button } from '@/src/components/Button';
import { Link } from 'react-router-dom';

export default function Governance() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <Section variant="neutral" className="pt-32 pb-40">
        <div className="max-w-4xl mx-auto text-center flex flex-col gap-8">
          <h1 className="text-5xl lg:text-7xl font-bold text-brand-blue leading-tight">Governance & Compliance</h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            We operate with the highest standards of transparency, accountability, and ethical governance. Our multi-stakeholder board ensures that every intervention is aligned with our mission and global best practices.
          </p>
          <div className="flex justify-center gap-4">
            <Link to="/impact">
              <Button size="lg">View Impact Reports</Button>
            </Link>
            <Link to="/contact">
              <Button variant="outline" size="lg">Enquire About Governance</Button>
            </Link>
          </div>
        </div>
      </Section>

      {/* Governance Model */}
      <Section>
        <div className="text-center mb-20">
          <h2 className="text-4xl font-bold text-brand-blue mb-6">Our Governance Model</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">A robust framework designed to ensure transparency, accountability, and ethical decision-making at every level.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { title: 'Multi-Stakeholder Board', desc: 'A diverse board of directors with expertise in education, technology, sustainability, and finance.', icon: Users },
            { title: 'Ethical Policies', desc: 'Strict adherence to ethical standards, including anti-corruption, child protection, and data privacy.', icon: Scale },
            { title: 'Risk Management', desc: 'Proactive identification and mitigation of operational, financial, and reputational risks.', icon: ShieldCheck },
            { title: 'Compliance Framework', desc: 'Full compliance with local and international NGO regulations and standards.', icon: CheckCircle2 },
          ].map((item, idx) => (
            <motion.div 
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="flex flex-col gap-6 p-8 bg-brand-neutral rounded-3xl border border-gray-100 hover:shadow-xl transition-all duration-300"
            >
              <div className="w-14 h-14 bg-brand-green text-white rounded-2xl flex items-center justify-center">
                <item.icon className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-brand-blue mb-2">{item.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Board Structure */}
      <Section variant="blue">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="flex flex-col gap-8">
            <h2 className="text-4xl font-bold">Board Structure & Oversight</h2>
            <p className="text-lg text-blue-100 leading-relaxed">
              Our board provides strategic direction and oversight, ensuring that TechKids Pakistan remains focused on its mission while maintaining the highest standards of operational excellence.
            </p>
            <div className="grid gap-6">
              {[
                { title: 'Strategic Planning Committee', desc: 'Focused on long-term growth and impact scalability.' },
                { title: 'Audit & Finance Committee', desc: 'Ensuring financial transparency and rigorous auditing.' },
                { title: 'Ethics & Compliance Committee', desc: 'Monitoring adherence to ethical policies and regulations.' },
                { title: 'Impact Evaluation Committee', desc: 'Overseeing the measurement and reporting of outcomes.' },
              ].map((item) => (
                <div key={item.title} className="flex gap-4 p-6 bg-white/5 rounded-2xl border border-white/10">
                  <div className="w-6 h-6 bg-brand-accent rounded-full flex items-center justify-center shrink-0 mt-1">
                    <CheckCircle2 className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold mb-1">{item.title}</h4>
                    <p className="text-blue-200 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-white p-10 rounded-3xl shadow-2xl border border-gray-100">
            <div className="flex flex-col gap-8">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 bg-brand-green-light text-brand-green rounded-2xl flex items-center justify-center">
                  <Globe className="w-8 h-8" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-brand-blue">Global Standards</h4>
                  <p className="text-sm text-gray-500">We align our governance with international NGO best practices.</p>
                </div>
              </div>
              <div className="p-6 bg-brand-neutral rounded-2xl border border-gray-100">
                <h4 className="text-lg font-bold text-brand-blue mb-4">Data Protection Commitment</h4>
                <p className="text-sm text-gray-600 leading-relaxed">
                  We are committed to protecting the privacy and security of all our stakeholders. Our data protection framework is GDPR-aware and fully compliant with local regulations.
                </p>
              </div>
              <Link to="/privacy-policy">
                <Button className="w-full">View Privacy Policy</Button>
              </Link>
            </div>
          </div>
        </div>
      </Section>

      {/* Final CTA */}
      <Section className="py-32">
        <div className="text-center max-w-4xl mx-auto flex flex-col gap-10">
          <h2 className="text-4xl font-bold text-brand-blue">Join Our Mission for Ethical Impact</h2>
          <p className="text-xl text-gray-600">We are always looking for partners who share our commitment to transparency and ethical governance. Explore how you can get involved today.</p>
          <div className="flex flex-wrap justify-center gap-6">
            <Link to="/contact">
              <Button size="lg">Partner With Us</Button>
            </Link>
            <Link to="/impact">
              <Button size="lg" variant="outline">View Impact Reports</Button>
            </Link>
          </div>
        </div>
      </Section>
    </div>
  );
}
