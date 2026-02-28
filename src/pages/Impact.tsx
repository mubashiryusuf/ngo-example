import { motion } from 'motion/react';
import { BarChart3, Users, Monitor, Recycle, Download, ArrowRight, CheckCircle2, Globe, Building2 } from 'lucide-react';
import { Section } from '@/src/components/Section';
import { Button } from '@/src/components/Button';
import { Link } from 'react-router-dom';

const impactStats = [
  { label: 'Schools Supported', value: '150+', icon: Building2, color: 'text-brand-green' },
  { label: 'Devices Refurbished', value: '4,500+', icon: Monitor, color: 'text-brand-blue' },
  { label: 'Students Reached', value: '85,000+', icon: Users, color: 'text-brand-accent' },
  { label: 'E-Waste Diverted', value: '12 Tons', icon: Recycle, color: 'text-brand-green' },
];

export default function Impact() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <Section variant="neutral" className="pt-32 pb-40">
        <div className="max-w-4xl mx-auto text-center flex flex-col gap-8">
          <h1 className="text-5xl lg:text-7xl font-bold text-brand-blue">Impact & Transparency</h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            We are committed to measurable outcomes and radical transparency. Our impact dashboard provides a real-time view of our environmental and educational contributions.
          </p>
          <div className="flex justify-center gap-4">
            <Button size="lg" className="gap-2">
              Download 2025 Annual Report <Download className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </Section>

      {/* Impact Dashboard */}
      <Section>
        <div className="text-center mb-20">
          <h2 className="text-4xl font-bold text-brand-blue mb-6">Impact Dashboard</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">Tracking our progress across Pakistan's educational and environmental landscape.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {impactStats.map((stat, idx) => (
            <motion.div 
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-brand-neutral p-10 rounded-3xl text-center border border-gray-100"
            >
              <stat.icon className={`w-12 h-12 mx-auto mb-6 ${stat.color}`} />
              <p className="text-4xl font-bold text-brand-blue mb-2">{stat.value}</p>
              <p className="text-sm text-gray-500 font-medium uppercase tracking-wider">{stat.label}</p>
            </motion.div>
          ))}
        </div>
        
        <div className="bg-brand-blue rounded-[40px] p-12 text-white overflow-hidden relative">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-accent/10 -z-0 rounded-bl-full" />
          <div className="grid lg:grid-cols-2 gap-20 items-center relative z-10">
            <div className="flex flex-col gap-8">
              <h3 className="text-3xl font-bold">Educational Outcomes</h3>
              <p className="text-blue-100 text-lg">Our interventions are measured against clear educational benchmarks to ensure students are gaining critical digital skills.</p>
              <div className="grid gap-6">
                {[
                  { label: 'Digital Literacy Improvement', value: '45%' },
                  { label: 'Teacher ICT Confidence', value: '92%' },
                  { label: 'Student Class Engagement', value: '88%' },
                ].map((item) => (
                  <div key={item.label}>
                    <div className="flex justify-between mb-2">
                      <span className="font-medium">{item.label}</span>
                      <span className="font-bold text-brand-accent">{item.value}</span>
                    </div>
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: item.value }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className="h-full bg-brand-accent"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white/5 p-10 rounded-3xl border border-white/10 backdrop-blur-sm">
              <h4 className="text-xl font-bold mb-6">Regional Reach</h4>
              <div className="flex flex-col gap-4">
                {[
                  { region: 'Punjab', schools: 85 },
                  { region: 'Sindh', schools: 42 },
                  { region: 'KPK', schools: 15 },
                  { region: 'Balochistan', schools: 8 },
                ].map((r) => (
                  <div key={r.region} className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/10">
                    <span className="font-medium">{r.region}</span>
                    <span className="text-brand-accent font-bold">{r.schools} Schools</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Financial Transparency */}
      <Section variant="neutral">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="flex flex-col gap-8">
            <h2 className="text-4xl font-bold text-brand-blue">Financial Transparency</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              We believe in radical transparency. Every rupee donated and every device refurbished is tracked and reported. Our financial records are audited annually by international firms.
            </p>
            <div className="grid gap-4">
              {[
                'Annual External Audits',
                'Transparent Fund Allocation',
                'Project-Specific Reporting',
                'Governance Compliance'
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 text-brand-blue font-medium">
                  <div className="w-6 h-6 bg-brand-green/10 rounded-full flex items-center justify-center text-brand-green">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  {item}
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-fit gap-2">
              View Financial Summary <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
          <div className="bg-white p-10 rounded-3xl shadow-xl border border-gray-100">
            <h4 className="text-xl font-bold text-brand-blue mb-8">Fund Allocation 2025</h4>
            <div className="flex flex-col gap-6">
              {[
                { label: 'Programme Implementation', value: '75%', color: 'bg-brand-green' },
                { label: 'Refurbishment & Logistics', value: '15%', color: 'bg-brand-blue' },
                { label: 'Administration & Governance', value: '10%', color: 'bg-brand-accent' },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-6">
                  <div className={`w-4 h-4 rounded-full ${item.color} shrink-0`} />
                  <div className="flex-grow">
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-medium text-gray-600">{item.label}</span>
                      <span className="text-sm font-bold text-brand-blue">{item.value}</span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div className={`h-full ${item.color}`} style={{ width: item.value }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Final CTA */}
      <Section className="py-32">
        <div className="text-center max-w-4xl mx-auto flex flex-col gap-10">
          <h2 className="text-4xl font-bold text-brand-blue">Join Our Mission for Transparency & Impact</h2>
          <p className="text-xl text-gray-600">Your support directly contributes to a sustainable and digitally inclusive future for Pakistan. Explore how you can get involved today.</p>
          <div className="flex flex-wrap justify-center gap-6">
            <Link to="/contact">
              <Button size="lg">Partner With Us</Button>
            </Link>
            <Link to="/get-involved">
              <Button size="lg" variant="outline">Get Involved</Button>
            </Link>
          </div>
        </div>
      </Section>
    </div>
  );
}
