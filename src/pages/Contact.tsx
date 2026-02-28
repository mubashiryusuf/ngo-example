import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2, Globe, Building2, Users } from 'lucide-react';
import { Section } from '@/src/components/Section';
import { Button } from '@/src/components/Button';

export default function Contact() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <Section variant="neutral" className="pt-32 pb-40">
        <div className="max-w-4xl mx-auto text-center flex flex-col gap-8">
          <h1 className="text-5xl lg:text-7xl font-bold text-brand-blue">Contact & Partnership Inquiry</h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            We are always looking for new partners to join our mission. Whether you are a corporation, a foundation, or an individual, we would love to hear from you.
          </p>
        </div>
      </Section>

      {/* Contact Info & Form */}
      <Section>
        <div className="grid lg:grid-cols-2 gap-20">
          {/* Contact Info */}
          <div className="flex flex-col gap-12">
            <div>
              <h2 className="text-3xl font-bold text-brand-blue mb-6">Get in Touch</h2>
              <p className="text-gray-600 mb-10">Our team is ready to discuss how we can collaborate to drive sustainable social impact across Pakistan.</p>
              
              <div className="flex flex-col gap-8">
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 bg-brand-green-light text-brand-green rounded-xl flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-blue mb-1">Registered Office</h4>
                    <p className="text-gray-500 text-sm">Main Boulevard, Gulberg III, Lahore, Pakistan</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 bg-brand-green-light text-brand-green rounded-xl flex items-center justify-center shrink-0">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-blue mb-1">Email Address</h4>
                    <a href="mailto:info@techkidspakistan.org" className="text-gray-500 text-sm hover:text-brand-green transition-colors">info@techkidspakistan.org</a>
                  </div>
                </div>
                
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 bg-brand-green-light text-brand-green rounded-xl flex items-center justify-center shrink-0">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-blue mb-1">Phone Number</h4>
                    <p className="text-gray-500 text-sm">+92 42 3XXX XXXX</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 bg-brand-green-light text-brand-green rounded-xl flex items-center justify-center shrink-0">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-blue mb-1">Business Hours</h4>
                    <p className="text-gray-500 text-sm">Monday - Friday: 9:00 AM - 6:00 PM</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-brand-neutral p-8 rounded-3xl border border-gray-100">
              <h4 className="font-bold text-brand-blue mb-4">Our Location</h4>
              <div className="aspect-video bg-gray-200 rounded-2xl flex items-center justify-center text-gray-400">
                <MapPin className="w-12 h-12 mb-2" />
                <span className="text-sm font-medium">Map Placeholder</span>
              </div>
            </div>
          </div>

          {/* Inquiry Form */}
          <div className="bg-white p-10 rounded-3xl shadow-2xl border border-gray-100">
            <h3 className="text-2xl font-bold text-brand-blue mb-8">Partnership Inquiry Form</h3>
            <form className="flex flex-col gap-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-bold text-brand-blue">Full Name</label>
                  <input type="text" placeholder="John Doe" className="bg-brand-neutral border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-green" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-bold text-brand-blue">Email Address</label>
                  <input type="email" placeholder="john@example.com" className="bg-brand-neutral border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-green" />
                </div>
              </div>
              
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-bold text-brand-blue">Organization</label>
                  <input type="text" placeholder="Company Name" className="bg-brand-neutral border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-green" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-bold text-brand-blue">Inquiry Type</label>
                  <select className="bg-brand-neutral border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-green">
                    <option>Corporate Partnership</option>
                    <option>Institutional Grant</option>
                    <option>Volunteer Application</option>
                    <option>General Inquiry</option>
                  </select>
                </div>
              </div>
              
              <div className="flex flex-col gap-2">
                <label className="text-sm font-bold text-brand-blue">Message</label>
                <textarea rows={5} placeholder="How can we collaborate?" className="bg-brand-neutral border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-green resize-none"></textarea>
              </div>
              
              <div className="flex items-start gap-3">
                <input type="checkbox" className="mt-1 w-4 h-4 text-brand-green rounded focus:ring-brand-green" />
                <p className="text-xs text-gray-500 leading-relaxed">
                  I consent to TechKids Pakistan collecting my data for the purpose of responding to my inquiry. I have read and agree to the <a href="/privacy-policy" className="text-brand-green font-bold">Privacy Policy</a>.
                </p>
              </div>
              
              <Button size="lg" className="gap-2">
                Send Inquiry <Send className="w-5 h-5" />
              </Button>
            </form>
          </div>
        </div>
      </Section>

      {/* Trust Section */}
      <Section variant="blue" className="py-24">
        <div className="max-w-4xl mx-auto text-center flex flex-col gap-10">
          <h2 className="text-3xl font-bold">Why Partner with Us?</h2>
          <div className="grid sm:grid-cols-3 gap-8">
            {[
              { title: 'Global Credibility', desc: 'Aligned with international NGO standards.', icon: Globe },
              { title: 'Corporate Ready', desc: 'Professional ITAD and ESG reporting.', icon: Building2 },
              { title: 'Measurable Impact', desc: 'Data-driven outcomes for every project.', icon: Users },
            ].map((item) => (
              <div key={item.title} className="flex flex-col items-center gap-4">
                <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center">
                  <item.icon className="w-6 h-6 text-brand-accent" />
                </div>
                <h4 className="font-bold">{item.title}</h4>
                <p className="text-xs text-blue-200">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>
    </div>
  );
}
