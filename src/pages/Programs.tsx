import { motion } from 'motion/react';
import { Monitor, Users, GraduationCap, CheckCircle2, ArrowRight, BookOpen, Laptop, Code, BarChart3 } from 'lucide-react';
import { Section } from '@/src/components/Section';
import { Button } from '@/src/components/Button';
import { Link } from 'react-router-dom';

const programs = [
  {
    id: 'tech-labs',
    title: 'School Tech Labs',
    icon: Monitor,
    description: 'We establish fully equipped computer labs in underserved schools using refurbished corporate IT assets.',
    beneficiaries: 'Underserved primary and secondary schools across Pakistan.',
    process: 'Needs assessment → Lab design → Installation → Maintenance support.',
    outcomes: 'Access to modern digital tools for thousands of students.',
    indicators: 'Number of labs established, student-to-computer ratio, device uptime.',
    image: 'https://picsum.photos/seed/techkids-labs/800/600'
  },
  {
    id: 'teacher-training',
    title: 'Teacher Digital Training',
    icon: GraduationCap,
    description: 'Capacity building for educators to integrate digital tools into their pedagogy effectively.',
    beneficiaries: 'Public and low-cost private school teachers.',
    process: 'Curriculum development → Workshop delivery → Ongoing mentorship.',
    outcomes: 'Improved digital literacy and teaching efficacy among educators.',
    indicators: 'Number of teachers trained, digital tool usage in classrooms.',
    image: 'https://picsum.photos/seed/techkids-teachers/800/600'
  },
  {
    id: 'student-skills',
    title: 'Student Digital Skills',
    icon: Code,
    description: 'Providing students with critical 21st-century skills, including coding and digital literacy.',
    beneficiaries: 'Students aged 10-18 in our partner schools.',
    process: 'Skill-based modules → Project-based learning → Certification.',
    outcomes: 'Future-ready workforce with essential digital competencies.',
    indicators: 'Student assessment scores, project completion rates.',
    image: 'https://picsum.photos/seed/techkids-students/800/600'
  }
];

export default function Programs() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <Section variant="neutral" className="pt-32 pb-40">
        <div className="max-w-4xl mx-auto text-center flex flex-col gap-8">
          <h1 className="text-5xl lg:text-7xl font-bold text-brand-blue">Our Programmes</h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            We deliver high-impact educational initiatives designed to bridge the digital divide and empower the next generation of Pakistan's workforce.
          </p>
        </div>
      </Section>

      {/* Programs List */}
      <Section>
        <div className="flex flex-col gap-32">
          {programs.map((program, idx) => (
            <div key={program.id} className={`grid lg:grid-cols-2 gap-20 items-center ${idx % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
              <motion.div 
                initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                className={`flex flex-col gap-8 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}
              >
                <div className="w-16 h-16 bg-brand-green-light text-brand-green rounded-2xl flex items-center justify-center">
                  <program.icon className="w-8 h-8" />
                </div>
                <h2 className="text-4xl font-bold text-brand-blue">{program.title}</h2>
                <p className="text-lg text-gray-600 leading-relaxed">{program.description}</p>
                
                <div className="grid sm:grid-cols-2 gap-8">
                  <div>
                    <h4 className="font-bold text-brand-blue mb-2 flex items-center gap-2">
                      <Users className="w-4 h-4 text-brand-green" /> Beneficiaries
                    </h4>
                    <p className="text-sm text-gray-500">{program.beneficiaries}</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-blue mb-2 flex items-center gap-2">
                      <ArrowRight className="w-4 h-4 text-brand-green" /> Implementation
                    </h4>
                    <p className="text-sm text-gray-500">{program.process}</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-blue mb-2 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-brand-green" /> Outcomes
                    </h4>
                    <p className="text-sm text-gray-500">{program.outcomes}</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-blue mb-2 flex items-center gap-2">
                      <BarChart3 className="w-4 h-4 text-brand-green" /> Impact Indicators
                    </h4>
                    <p className="text-sm text-gray-500">{program.indicators}</p>
                  </div>
                </div>
                
                <Link to="/contact">
                  <Button variant="outline" className="w-fit">Enquire About This Programme</Button>
                </Link>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                className={`aspect-video rounded-3xl overflow-hidden shadow-2xl ${idx % 2 === 1 ? 'lg:order-1' : ''}`}
              >
                <img 
                  src={program.image} 
                  alt={program.title} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            </div>
          ))}
        </div>
      </Section>

      {/* Impact Summary */}
      <Section variant="blue">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-bold mb-6">Measurable Educational Impact</h2>
          <p className="text-lg text-blue-100">Our programmes are designed with clear outcomes and indicators to ensure every intervention delivers real value to students and teachers.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { label: 'Digital Literacy Rate', value: '+45%', desc: 'Improvement in student digital skills within 12 months.' },
            { label: 'Teacher Confidence', value: '92%', desc: 'Educators reporting increased confidence in using ICT tools.' },
            { label: 'Student Engagement', value: '88%', desc: 'Students reporting higher engagement in tech-enabled classes.' },
          ].map((stat) => (
            <div key={stat.label} className="bg-white/5 p-10 rounded-3xl border border-white/10 text-center">
              <p className="text-5xl font-bold text-brand-accent mb-4">{stat.value}</p>
              <h4 className="text-xl font-bold mb-2">{stat.label}</h4>
              <p className="text-sm text-blue-200">{stat.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Final CTA */}
      <Section className="py-32">
        <div className="text-center max-w-4xl mx-auto flex flex-col gap-10">
          <h2 className="text-4xl font-bold text-brand-blue">Support Our Educational Mission</h2>
          <p className="text-xl text-gray-600">Whether you are a corporation with IT assets to donate or a foundation looking to fund digital inclusion, your support can change lives.</p>
          <div className="flex flex-wrap justify-center gap-6">
            <Link to="/contact">
              <Button size="lg">Partner With Us</Button>
            </Link>
            <Link to="/impact">
              <Button size="lg" variant="outline">View Full Impact Report</Button>
            </Link>
          </div>
        </div>
      </Section>
    </div>
  );
}
