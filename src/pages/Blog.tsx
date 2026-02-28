import { motion } from 'motion/react';
import { Search, ArrowRight, Calendar, User, Tag, Clock } from 'lucide-react';
import { Section } from '@/src/components/Section';
import { Button } from '@/src/components/Button';
import { Link } from 'react-router-dom';

const blogPosts = [
  {
    id: 1,
    title: 'The Hidden Potential of E-Waste: Bridging the Digital Divide in Pakistan',
    excerpt: 'Electronic waste is often seen as a problem, but for TechKids Pakistan, it is a solution. Explore how we transform retired IT assets into educational opportunities.',
    category: 'E-waste Awareness',
    author: 'Sarah Malik',
    date: 'Feb 15, 2026',
    readTime: '5 min read',
    image: 'https://picsum.photos/seed/techkids-blog1/800/600'
  },
  {
    id: 2,
    title: 'CSR Trends in 2026: Why Circular Economy is the Future of Social Impact',
    excerpt: 'Corporate social responsibility is evolving. Discover why circular economy principles are becoming central to high-impact CSR strategies in Pakistan.',
    category: 'CSR Trends',
    author: 'Ahmed Khan',
    date: 'Feb 10, 2026',
    readTime: '7 min read',
    image: 'https://picsum.photos/seed/techkids-blog2/800/600'
  },
  {
    id: 3,
    title: 'Empowering Teachers: The Key to Sustainable Digital Inclusion',
    excerpt: 'Technology alone is not enough. Capacity building for educators is critical to ensuring that digital tools deliver real educational value in the classroom.',
    category: 'Education Technology',
    author: 'Fatima Zahra',
    date: 'Feb 5, 2026',
    readTime: '6 min read',
    image: 'https://picsum.photos/seed/techkids-blog3/800/600'
  },
  {
    id: 4,
    title: 'Digital Literacy: A Critical Skill for Pakistan\'s Future Workforce',
    excerpt: 'As the global economy becomes increasingly digital, providing students with ICT skills is essential for Pakistan\'s long-term economic growth.',
    category: 'Digital Inclusion',
    author: 'Dr. Sarah Malik',
    date: 'Jan 28, 2026',
    readTime: '8 min read',
    image: 'https://picsum.photos/seed/techkids-blog4/800/600'
  },
  {
    id: 5,
    title: 'Sustainability Insights: Reducing Your Corporate Carbon Footprint Through ITAD',
    excerpt: 'Responsible IT asset disposition (ITAD) is a powerful tool for organizations looking to reduce their environmental impact and meet sustainability goals.',
    category: 'Sustainability Insights',
    author: 'Green Earth Initiative',
    date: 'Jan 20, 2026',
    readTime: '5 min read',
    image: 'https://picsum.photos/seed/techkids-blog5/800/600'
  }
];

const categories = [
  'All Insights', 'E-waste Awareness', 'CSR Trends', 'Education Technology', 'Digital Inclusion', 'Sustainability Insights'
];

export default function Blog() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <Section variant="neutral" className="pt-32 pb-40">
        <div className="max-w-4xl mx-auto text-center flex flex-col gap-8">
          <h1 className="text-5xl lg:text-7xl font-bold text-brand-blue">Insights & Blog</h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            Explore our latest stories, research, and insights on e-waste, digital inclusion, and sustainability in Pakistan.
          </p>
          <div className="max-w-xl mx-auto w-full relative">
            <input 
              type="text" 
              placeholder="Search insights..." 
              className="w-full bg-white border border-gray-200 rounded-full px-8 py-4 pl-14 focus:outline-none focus:border-brand-green shadow-sm"
            />
            <Search className="w-6 h-6 text-gray-400 absolute left-5 top-1/2 -translate-y-1/2" />
          </div>
        </div>
      </Section>

      {/* Categories */}
      <Section className="py-12 border-b border-gray-100">
        <div className="flex flex-wrap justify-center gap-4">
          {categories.map((cat, idx) => (
            <button 
              key={cat} 
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-200 ${idx === 0 ? 'bg-brand-green text-white shadow-md' : 'bg-brand-neutral text-gray-600 hover:bg-gray-200'}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </Section>

      {/* Blog Posts */}
      <Section>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          {blogPosts.map((post, idx) => (
            <motion.article 
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="flex flex-col group cursor-pointer"
            >
              <div className="aspect-video rounded-3xl overflow-hidden mb-6 relative">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-1 rounded-full text-xs font-bold text-brand-green shadow-sm">
                  {post.category}
                </div>
              </div>
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-4 text-xs text-gray-400 font-medium">
                  <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {post.date}</span>
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {post.readTime}</span>
                </div>
                <h3 className="text-2xl font-bold text-brand-blue group-hover:text-brand-green transition-colors leading-tight">
                  {post.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between mt-4 pt-6 border-t border-gray-100">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-brand-neutral rounded-full flex items-center justify-center text-brand-blue font-bold text-xs">
                      {post.author.charAt(0)}
                    </div>
                    <span className="text-xs font-bold text-brand-blue">{post.author}</span>
                  </div>
                  <span className="text-brand-green font-bold text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
                    Read More <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
        <div className="mt-20 text-center">
          <Button variant="outline" size="lg">Load More Insights</Button>
        </div>
      </Section>

      {/* Newsletter */}
      <Section variant="blue" className="py-24">
        <div className="max-w-4xl mx-auto text-center flex flex-col gap-8">
          <h2 className="text-4xl font-bold">Stay Updated with Our Impact</h2>
          <p className="text-xl text-blue-100">Join our newsletter to receive the latest stories, research, and insights on digital inclusion and sustainability in Pakistan.</p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto w-full">
            <input 
              type="email" 
              placeholder="Enter your email address" 
              className="flex-grow bg-white/10 border border-white/20 rounded-xl px-6 py-4 text-white placeholder-blue-200 focus:outline-none focus:border-brand-accent backdrop-blur-sm"
            />
            <Button size="lg" className="bg-brand-accent hover:bg-brand-accent/90">Subscribe Now</Button>
          </form>
          <p className="text-xs text-blue-300">By subscribing, you agree to our Privacy Policy and consent to receive updates from TechKids Pakistan.</p>
        </div>
      </Section>
    </div>
  );
}
