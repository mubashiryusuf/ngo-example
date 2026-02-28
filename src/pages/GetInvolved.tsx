import { motion } from 'motion/react';
import { Users, Building2, Calendar, Briefcase, ArrowRight, CheckCircle2, Heart, Globe } from 'lucide-react';
import { Section } from '@/src/components/Section';
import { Button } from '@/src/components/Button';
import { Link } from 'react-router-dom';

export default function GetInvolved() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <Section variant="neutral" className="pt-32 pb-40">
        <div className="max-w-4xl mx-auto text-center flex flex-col gap-8">
          <h1 className="text-5xl lg:text-7xl font-bold text-brand-blue">Get Involved</h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            There are many ways to support our mission. Whether you are a corporation, an individual, or a foundation, your contribution can help us build a sustainable digital future for Pakistan.
          </p>
          <div className="flex justify-center gap-4">
            <Link to="/contact">
              <Button size="lg">Partner With Us</Button>
            </Link>
            <Link to="/impact">
              <Button variant="outline" size="lg">Explore Our Impact</Button>
            </Link>
          </div>
        </div>
      </Section>

      {/* Involvement Options */}
      <Section>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { 
              title: 'Corporate Engagement', 
              desc: 'Partner with us to manage your IT assets responsibly and support digital inclusion.', 
              icon: Building2,
              link: '/corporate-sustainability-partnership'
            },
            { 
              title: 'Volunteer Opportunities', 
              desc: 'Share your digital expertise and mentor students and teachers in our partner schools.', 
              icon: Users,
              link: '/contact'
            },
            { 
              title: 'Events Participation', 
              desc: 'Join our workshops, seminars, and networking events to learn more about our work.', 
              icon: Calendar,
              link: '/blog'
            },
            { 
              title: 'Careers', 
              desc: 'Join our team of passionate professionals and help us drive sustainable social impact.', 
              icon: Briefcase,
              link: '/contact'
            },
          ].map((option, idx) => (
            <motion.div 
              key={option.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="flex flex-col gap-6 p-8 bg-brand-neutral rounded-3xl border border-gray-100 hover:shadow-xl transition-all duration-300 group"
            >
              <div className="w-14 h-14 bg-brand-green text-white rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <option.icon className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-brand-blue mb-2">{option.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-6">{option.desc}</p>
                <Link to={option.link} className="text-brand-green font-bold text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
                  Learn More <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Volunteer Section */}
      <Section variant="blue">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="flex flex-col gap-8">
            <h2 className="text-4xl font-bold">Volunteer Your Expertise</h2>
            <p className="text-lg text-blue-100 leading-relaxed">
              We are always looking for passionate individuals who can share their digital skills with students and teachers. Whether you are a developer, a designer, or a tech professional, your expertise can make a difference.
            </p>
            <div className="grid gap-4">
              {[
                'Mentor students in coding and digital literacy.',
                'Train teachers in digital pedagogy and ICT tools.',
                'Support our refurbishment and logistics operations.',
                'Share your insights at our workshops and events.'
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="w-5 h-5 bg-brand-accent rounded-full flex items-center justify-center">
                    <CheckCircle2 className="w-3 h-3 text-white" />
                  </div>
                  <span className="font-medium">{item}</span>
                </div>
              ))}
            </div>
            <Link to="/contact">
              <Button className="bg-white text-brand-blue hover:bg-blue-50">Apply to Volunteer</Button>
            </Link>
          </div>
          <div className="relative">
            <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl border-8 border-white/10">
              <img 
                src="https://picsum.photos/seed/techkids-volunteer/800/800" 
                alt="Volunteer mentoring students" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 bg-brand-green p-10 rounded-3xl shadow-xl hidden md:block">
              <Heart className="w-12 h-12 text-white mb-4" />
              <p className="text-4xl font-bold mb-2">500+</p>
              <p className="text-sm font-medium text-green-100">Active Volunteers</p>
            </div>
          </div>
        </div>
      </Section>

      {/* Final CTA */}
      <Section className="py-32">
        <div className="text-center max-w-4xl mx-auto flex flex-col gap-10">
          <h2 className="text-4xl font-bold text-brand-blue">Ready to Make an Impact?</h2>
          <p className="text-xl text-gray-600">Join our community of partners and volunteers and help us build a sustainable digital future for Pakistan. Explore how you can get involved today.</p>
          <div className="flex flex-wrap justify-center gap-6">
            <Link to="/contact">
              <Button size="lg">Contact Us Today</Button>
            </Link>
            <Link to="/impact">
              <Button size="lg" variant="outline">View Our Impact</Button>
            </Link>
          </div>
        </div>
      </Section>
    </div>
  );
}
