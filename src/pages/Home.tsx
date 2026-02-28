import { motion } from 'motion/react';
import { 
  ArrowRight, 
  Recycle, 
  Monitor, 
  Users, 
  Award, 
  CheckCircle2, 
  BarChart3, 
  Building2,
  Quote,
  Leaf
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/src/components/Button';
import { Section } from '@/src/components/Section';

const stats = [
  { label: 'Schools Supported', value: '150+', icon: Building2 },
  { label: 'Devices Refurbished', value: '4,500+', icon: Monitor },
  { label: 'Students Reached', value: '85,000+', icon: Users },
  { label: 'E-Waste Diverted', value: '12 Tons', icon: Recycle },
];

const partners = [
  'Global Tech Corp', 'Pakistan Banking Group', 'International Grant Foundation', 
  'National Education Council', 'Green Earth Initiative', 'Telecom Pakistan'
];

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <Section className="pt-32 pb-40 relative">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-green-light/30 -z-10 rounded-bl-[200px]" />
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-brand-green-light text-brand-green rounded-full text-sm font-bold uppercase tracking-wider">
              <Award className="w-4 h-4" />
              Sustainable Tech Infrastructure
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold text-brand-blue leading-[1.1]">
              Sustainable Tech Infrastructure for Schools in Pakistan
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed max-w-xl">
              Transforming corporate electronic waste into high-performance educational opportunities for underserved schools across the nation.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/contact">
                <Button size="lg" className="gap-2">
                  Partner With Us <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link to="/impact">
                <Button variant="outline" size="lg">
                  Explore Our Impact
                </Button>
              </Link>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
              <img 
                src="https://picsum.photos/seed/techkids-hero/800/800" 
                alt="Students in a tech lab" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -left-10 bg-white p-8 rounded-2xl shadow-xl border border-gray-100 hidden md:block">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-brand-green rounded-full flex items-center justify-center text-white">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-medium">Certified Refurbishment</p>
                  <p className="text-xl font-bold text-brand-blue">ISO 14001 Standards</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* Overview Section */}
      <Section variant="neutral">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="flex flex-col gap-8">
            <h2 className="text-4xl font-bold text-brand-blue">Bridging the Digital Divide Through Circular Economy</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              TechKids Pakistan operates at the intersection of environmental sustainability and educational equity. We provide a professional, secure, and transparent framework for corporations to manage their IT asset retirement while directly contributing to the digital literacy of Pakistan's youth.
            </p>
            <ul className="grid gap-4">
              {[
                'Professional IT Asset Disposition (ITAD)',
                'Certified Data Destruction & Security',
                'High-Impact Educational Infrastructure',
                'Measurable ESG & CSR Reporting'
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-brand-blue font-medium">
                  <div className="w-6 h-6 bg-brand-green/10 rounded-full flex items-center justify-center text-brand-green">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col gap-4">
                <stat.icon className="w-10 h-10 text-brand-green" />
                <div>
                  <p className="text-3xl font-bold text-brand-blue">{stat.value}</p>
                  <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* E-Waste Model Section */}
      <Section>
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl font-bold text-brand-blue mb-6">The E-Waste to Education Model</h2>
          <p className="text-lg text-gray-600">Our circular workflow ensures that every retired corporate device finds a new purpose in a classroom, reducing environmental impact and maximizing social value.</p>
        </div>
        <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-8">
          {[
            { title: 'Collect', desc: 'Secure collection of retired IT assets from corporate partners.', icon: Recycle },
            { title: 'Refurbish', desc: 'Professional cleaning, repair, and software installation.', icon: Monitor },
            { title: 'Deploy', desc: 'Installation of fully equipped tech labs in underserved schools.', icon: Building2 },
            { title: 'Train', desc: 'Capacity building for teachers and digital skills for students.', icon: Users },
            { title: 'Impact', desc: 'Continuous monitoring and measurable educational outcomes.', icon: BarChart3 },
          ].map((step, idx) => (
            <div key={step.title} className="relative flex flex-col items-center text-center gap-6 p-6 group">
              <div className="w-16 h-16 bg-brand-green-light text-brand-green rounded-2xl flex items-center justify-center group-hover:bg-brand-green group-hover:text-white transition-all duration-300">
                <step.icon className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-brand-blue mb-2">{step.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{step.desc}</p>
              </div>
              {idx < 4 && (
                <div className="hidden lg:block absolute top-14 -right-4 w-8 h-[2px] bg-gray-200" />
              )}
            </div>
          ))}
        </div>
        <div className="mt-16 text-center">
          <Link to="/ewaste-to-education">
            <Button variant="outline">Learn More About Our Process</Button>
          </Link>
        </div>
      </Section>

      {/* Partners Section */}
      <Section variant="neutral" className="py-16">
        <p className="text-center text-sm font-bold uppercase tracking-widest text-gray-400 mb-10">Trusted by Global & Local Leaders</p>
        <div className="flex flex-wrap justify-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
          {partners.map((p) => (
            <span key={p} className="text-2xl font-bold text-brand-blue">{p}</span>
          ))}
        </div>
      </Section>

      {/* CSR Section */}
      <Section variant="blue">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="flex flex-col gap-8">
            <h2 className="text-4xl font-bold">Corporate CSR & ESG Collaboration</h2>
            <p className="text-lg text-blue-100 leading-relaxed">
              We help organizations meet their sustainability goals through responsible IT asset management. Our partnership provides comprehensive reporting on environmental impact and educational contribution.
            </p>
            <div className="grid sm:grid-cols-2 gap-6">
              {[
                'ESG Compliance Support',
                'Sustainability Reporting',
                'Employee Engagement',
                'Brand Responsibility'
              ].map((benefit) => (
                <div key={benefit} className="flex items-center gap-3">
                  <div className="w-5 h-5 bg-brand-accent rounded-full flex items-center justify-center">
                    <CheckCircle2 className="w-3 h-3 text-white" />
                  </div>
                  <span className="font-medium">{benefit}</span>
                </div>
              ))}
            </div>
            <Link to="/corporate-sustainability-partnership">
              <Button className="bg-white text-brand-blue hover:bg-blue-50">Partner With Us</Button>
            </Link>
          </div>
          <div className="bg-white/10 p-10 rounded-3xl backdrop-blur-sm border border-white/10">
            <div className="flex flex-col gap-8">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 bg-brand-accent rounded-2xl flex items-center justify-center">
                  <Leaf className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h4 className="text-xl font-bold">SDG Alignment</h4>
                  <p className="text-blue-200 text-sm">Our model directly contributes to 4 UN Sustainable Development Goals.</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { id: '04', title: 'Quality Education' },
                  { id: '09', title: 'Industry & Innovation' },
                  { id: '12', title: 'Responsible Consumption' },
                  { id: '13', title: 'Climate Action' },
                ].map((sdg) => (
                  <div key={sdg.id} className="bg-white/5 p-4 rounded-xl border border-white/10">
                    <span className="text-brand-accent font-bold block mb-1">SDG {sdg.id}</span>
                    <span className="text-sm font-medium">{sdg.title}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Testimonials */}
      <Section>
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl font-bold text-brand-blue mb-6">Voices of Impact</h2>
          <p className="text-lg text-gray-600">Hear from the educators and partners who are transforming the landscape of education in Pakistan.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              quote: "The tech lab provided by TechKids has completely changed how our students learn. They are now coding and exploring the world digitally.",
              author: "Mrs. Fatima Zahra",
              role: "Principal, Govt Girls School Lahore"
            },
            {
              quote: "As a corporate partner, we value the transparency and professional handling of our retired assets. It's CSR that truly makes sense.",
              author: "Ahmed Khan",
              role: "Head of IT, National Bank"
            },
            {
              quote: "Bridging the digital divide is critical for Pakistan's future. TechKids is doing this in the most sustainable way possible.",
              author: "Dr. Sarah Malik",
              role: "Education Consultant"
            }
          ].map((t, idx) => (
            <div key={idx} className="bg-brand-neutral p-10 rounded-3xl relative">
              <Quote className="w-12 h-12 text-brand-green/10 absolute top-6 left-6" />
              <p className="text-gray-600 italic mb-8 relative z-10">"{t.quote}"</p>
              <div>
                <p className="font-bold text-brand-blue">{t.author}</p>
                <p className="text-sm text-brand-accent font-medium">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Final CTA */}
      <Section variant="green" className="py-32">
        <div className="text-center max-w-4xl mx-auto flex flex-col gap-10">
          <h2 className="text-5xl font-bold">Ready to Transform E-Waste into Education?</h2>
          <p className="text-xl text-green-100">Join our network of corporate partners and help us build a sustainable digital future for every child in Pakistan.</p>
          <div className="flex flex-wrap justify-center gap-6">
            <Link to="/contact">
              <Button size="lg" className="bg-white text-brand-green hover:bg-green-50">Become a Partner</Button>
            </Link>
            <Link to="/get-involved">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">Get Involved</Button>
            </Link>
          </div>
        </div>
      </Section>
    </div>
  );
}
