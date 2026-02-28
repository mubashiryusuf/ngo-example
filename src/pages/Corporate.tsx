import { motion } from 'motion/react';
import { Building2, Leaf, BarChart3, Users, CheckCircle2, Award, ShieldCheck, Globe, GraduationCap } from 'lucide-react';
import { Section } from '@/src/components/Section';
import { Button } from '@/src/components/Button';
import { Link } from 'react-router-dom';

export default function Corporate() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <Section variant="neutral" className="pt-32 pb-40">
        <div className="max-w-4xl mx-auto text-center flex flex-col gap-8">
          <h1 className="text-5xl lg:text-7xl font-bold text-brand-blue leading-tight">Corporate Sustainability Partnership</h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            We help organizations meet their ESG and CSR goals through responsible IT asset management and high-impact educational contributions.
          </p>
          <div className="flex justify-center gap-4">
            <Link to="/contact">
              <Button size="lg">Partner With Us</Button>
            </Link>
            <Link to="/impact">
              <Button variant="outline" size="lg">View ESG Impact Framework</Button>
            </Link>
          </div>
        </div>
      </Section>

      {/* Benefits */}
      <Section>
        <div className="text-center mb-20">
          <h2 className="text-4xl font-bold text-brand-blue mb-6">Benefits for Corporations</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">Our partnership framework provides comprehensive value across environmental, social, and governance dimensions.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { title: 'Sustainability Reporting', desc: 'Detailed metrics on e-waste diverted and carbon footprint reduction for your annual reports.', icon: BarChart3 },
            { title: 'Environmental Impact', desc: 'Professional ITAD services that ensure responsible recycling and refurbishment.', icon: Leaf },
            { title: 'Education Contribution', desc: 'Directly support the digital literacy of thousands of students in underserved areas.', icon: GraduationCap },
            { title: 'Brand Responsibility', desc: 'Enhance your brand reputation as a leader in circular economy and social impact.', icon: Award },
          ].map((benefit, idx) => (
            <motion.div 
              key={benefit.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="flex flex-col gap-6 p-8 bg-brand-neutral rounded-3xl border border-gray-100 hover:shadow-xl transition-all duration-300"
            >
              <div className="w-14 h-14 bg-brand-green text-white rounded-2xl flex items-center justify-center">
                <benefit.icon className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-brand-blue mb-2">{benefit.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{benefit.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Partnership Model */}
      <Section variant="blue">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="flex flex-col gap-8">
            <h2 className="text-4xl font-bold">Our Partnership Framework</h2>
            <p className="text-lg text-blue-100 leading-relaxed">
              We offer a structured approach to corporate collaboration, ensuring transparency, security, and measurable impact at every stage.
            </p>
            <div className="grid gap-6">
              {[
                { title: 'Responsible IT Asset Donation', desc: 'Secure collection and refurbishment of retired corporate hardware.' },
                { title: 'ESG Education Collaboration', desc: 'Joint initiatives focused on digital inclusion and climate education.' },
                { title: 'Employee Engagement', desc: 'Opportunities for your team to volunteer and share their digital expertise.' },
                { title: 'Sustainability Reporting Value', desc: 'Comprehensive data on environmental and social outcomes for your ESG reports.' },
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
                  <ShieldCheck className="w-8 h-8" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-brand-blue">Certified Data Security</h4>
                  <p className="text-sm text-gray-500">We follow international standards for data destruction and security.</p>
                </div>
              </div>
              <div className="p-6 bg-brand-neutral rounded-2xl border border-gray-100">
                <p className="text-sm text-gray-600 italic mb-4">"Partnering with TechKids has allowed us to manage our IT assets responsibly while making a tangible difference in the lives of students. Their reporting is exceptional."</p>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-brand-blue rounded-full flex items-center justify-center text-white font-bold">AK</div>
                  <div>
                    <p className="text-sm font-bold text-brand-blue">Ahmed Khan</p>
                    <p className="text-xs text-brand-accent font-medium">Head of IT, National Bank</p>
                  </div>
                </div>
              </div>
              <Link to="/contact">
                <Button className="w-full">Enquire About Partnership</Button>
              </Link>
            </div>
          </div>
        </div>
      </Section>

      {/* Final CTA */}
      <Section className="py-32">
        <div className="text-center max-w-4xl mx-auto flex flex-col gap-10">
          <h2 className="text-4xl font-bold text-brand-blue">Ready to Align Your IT Retirement with Your ESG Goals?</h2>
          <p className="text-xl text-gray-600">Join our network of corporate partners and help us build a sustainable digital future for every child in Pakistan.</p>
          <div className="flex flex-wrap justify-center gap-6">
            <Link to="/contact">
              <Button size="lg">Become a Partner</Button>
            </Link>
            <Link to="/impact">
              <Button size="lg" variant="outline">View Impact Dashboard</Button>
            </Link>
          </div>
        </div>
      </Section>
    </div>
  );
}
