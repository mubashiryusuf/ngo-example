import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Globe, ChevronDown } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { Button } from './Button';

const navLinks = [
  { name: 'Impact', path: '/impact' },
  { 
    name: 'What We Do', 
    children: [
      { name: 'E-Waste to Education', path: '/ewaste-to-education' },
      { name: 'Programmes', path: '/programs' },
    ]
  },
  { 
    name: 'Partnerships', 
    children: [
      { name: 'Corporate CSR', path: '/corporate-sustainability-partnership' },
      { name: 'Institutional Grants', path: '/institutional-grants' },
    ]
  },
  { name: 'Governance', path: '/governance' },
  { name: 'Get Involved', path: '/get-involved' },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <nav className={cn(
      'fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4',
      scrolled ? 'bg-white shadow-md py-3' : 'bg-transparent'
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-brand-green rounded-lg flex items-center justify-center">
            <Globe className="text-white w-6 h-6" />
          </div>
          <div className="flex flex-col">
            <span className={cn(
              'font-bold text-xl leading-none',
              scrolled ? 'text-brand-blue' : 'text-brand-blue'
            )}>TechKids</span>
            <span className="text-[10px] uppercase tracking-widest font-semibold text-brand-accent">Pakistan</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <div key={link.name} className="relative group">
              {link.children ? (
                <button className="flex items-center gap-1 text-sm font-medium text-brand-blue hover:text-brand-green transition-colors">
                  {link.name} <ChevronDown className="w-4 h-4" />
                </button>
              ) : (
                <Link to={link.path!} className="text-sm font-medium text-brand-blue hover:text-brand-green transition-colors">
                  {link.name}
                </Link>
              )}
              
              {link.children && (
                <div className="absolute top-full left-0 mt-2 w-64 bg-white shadow-xl rounded-xl border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0">
                  <div className="p-2">
                    {link.children.map((child) => (
                      <Link
                        key={child.path}
                        to={child.path}
                        className="block px-4 py-3 text-sm text-brand-blue hover:bg-brand-green-light hover:text-brand-green rounded-lg transition-colors"
                      >
                        {child.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
          <Link to="/contact">
            <Button size="sm">Partner With Us</Button>
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button className="lg:hidden text-brand-blue" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-white border-t border-gray-100 shadow-2xl animate-in slide-in-from-top duration-300">
          <div className="p-6 flex flex-col gap-4">
            {navLinks.map((link) => (
              <div key={link.name}>
                {link.children ? (
                  <div className="flex flex-col gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-gray-400">{link.name}</span>
                    {link.children.map((child) => (
                      <Link
                        key={child.path}
                        to={child.path}
                        className="text-lg font-medium text-brand-blue py-2"
                      >
                        {child.name}
                      </Link>
                    ))}
                  </div>
                ) : (
                  <Link to={link.path!} className="text-lg font-medium text-brand-blue py-2 block">
                    {link.name}
                  </Link>
                )}
              </div>
            ))}
            <Link to="/contact" className="mt-4">
              <Button className="w-full">Partner With Us</Button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
