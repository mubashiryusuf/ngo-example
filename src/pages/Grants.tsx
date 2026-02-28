import { motion } from 'motion/react';
import { Globe, Leaf, Users, BarChart3, GraduationCap, Building2, ShieldCheck, Award, Recycle, CheckCircle2 } from 'lucide-react';
import { Section } from '@/src/components/Section';
import { Button } from '@/src/components/Button';
import { Link } from 'react-router-dom';

export default function Grants() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <Section variant="neutral" className="pt-32 pb-40">
        <div className="max-w-4xl mx-auto text-center flex flex-col gap-8">
          <h1 className="text-5xl lg:text-7xl font-bold text-brand-blue leading-tight">Institutional Grants & Collaboration</h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            We partner with international foundations, global grant institutions, and NGOs to drive digital inclusion and circular economy education in Pakistan.
          </p>
          <div className="flex justify-center gap-4">
            <Link to="/contact">
              <Button size="lg">Explore Collaboration</Button>
            </Link>
            <Link to="/governance">
              <Button variant="outline" size="lg">View Governance Model</Button>
            </Link>
          </div>
        </div>
      </Section>

      {/* Focus Areas */}
      <Section>
        <div className="text-center mb-20">
          <h2 className="text-4xl font-bold text-brand-blue mb-6">Our Grant Collaboration Focus Areas</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">We align our initiatives with global development priorities to ensure sustainable and scalable impact.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { title: 'Climate Education Funding', desc: 'Projects focused on environmental sustainability, e-waste awareness, and circular economy principles.', icon: Leaf },
            { title: 'Digital Inclusion Initiatives', desc: 'Bridging the digital divide for underserved communities through access to technology and skills.', icon: Globe },
            { title: 'Circular Economy Education', desc: 'Developing curricula and training programmes that promote sustainable consumption and production.', icon: Recycle },
            { title: 'Teacher Capacity Building', desc: 'Empowering educators with digital pedagogy and ICT skills to improve educational outcomes.', icon: GraduationCap },
            { title: 'School Infrastructure', desc: 'Establishing sustainable tech labs in public and low-cost private schools.', icon: Building2 },
            { title: 'Impact Monitoring', desc: 'Rigorous data collection and evaluation to measure the long-term effectiveness of our interventions.', icon: BarChart3 },
          ].map((area, idx) => (
            <motion.div 
              key={area.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="flex flex-col gap-6 p-10 bg-brand-neutral rounded-3xl border border-gray-100 hover:shadow-xl transition-all duration-300"
            >
              <div className="w-14 h-14 bg-brand-green text-white rounded-2xl flex items-center justify-center">
                <area.icon className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-brand-blue mb-2">{area.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{area.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Partnership Framework */}
      <Section variant="blue">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="flex flex-col gap-8">
            <h2 className="text-4xl font-bold">Partnership Framework for Foundations</h2>
            <p className="text-lg text-blue-100 leading-relaxed">
              We provide a robust and transparent framework for institutional partners, ensuring that every grant is managed with the highest standards of governance and accountability.
            </p>
            <div className="grid gap-6">
              {[
                { title: 'Rigorous Financial Transparency', desc: 'Regular audits and detailed financial reporting for all grant-funded projects.' },
                { title: 'Measurable Impact Indicators', desc: 'Clear KPIs and outcome-based monitoring for every intervention.' },
                { title: 'Scalable Implementation Model', desc: 'A proven framework that can be adapted to different regions and school contexts.' },
                { title: 'Ethical Governance', desc: 'A multi-stakeholder board and strict compliance with international NGO standards.' },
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
          <div className="relative">
            <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl border-8 border-white/10">
              <img 
                src="https://picsum.photos/seed/techkids-grants/800/800" 
                alt="Collaboration meeting" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -left-10 bg-brand-green p-10 rounded-3xl shadow-xl hidden md:block">
              <p className="text-4xl font-bold mb-2">100%</p>
              <p className="text-sm font-medium text-green-100">Grant Accountability & Transparency</p>
            </div>
          </div>
        </div>
      </Section>

      {/* Final CTA */}
      <Section className="py-32">
        <div className="text-center max-w-4xl mx-auto flex flex-col gap-10">
          <h2 className="text-4xl font-bold text-brand-blue">Interested in Funding Digital Inclusion?</h2>
          <p className="text-xl text-gray-600">We are always looking for institutional partners who share our vision of a sustainable and digitally inclusive future for Pakistan.</p>
          <div className="flex flex-wrap justify-center gap-6">
            <Link to="/contact">
              <Button size="lg">Enquire About Grants</Button>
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
