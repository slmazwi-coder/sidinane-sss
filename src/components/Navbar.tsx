import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, User } from 'lucide-react';
import { cn } from '../lib/utils';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Staff', path: '/staff' },
  { name: 'Subjects', path: '/subjects' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Documents', path: '/documents' },
  { name: 'Achievements', path: '/achievements' },
  { name: 'Activities', path: '/activities' },
  { name: 'Admissions', path: '/admissions' },
  { name: 'Contact', path: '/contact' },
];

export const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const location = useLocation();

  return (
    <nav className="glass-nav w-full">
      <div className="w-full border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center gap-3 min-w-0 flex-1">
              <img
                src="/assets/logo/slogo.png"
                alt="Sidinane S.S.S. Logo"
                className="h-11 w-11 shrink-0 rounded-xl border border-[#5BC0EB]/30 shadow-md object-contain bg-white"
              />
              <div className="min-w-0">
                <span className="md:hidden text-sm font-bold text-school-blue block leading-tight">Sidinane S.S.S.</span>
                <span className="hidden md:block text-base font-bold text-school-blue leading-tight">Sidinane Senior Secondary School</span>
                <span className="text-xs font-semibold tracking-wide uppercase" style={{color:'#5BC0EB'}}>Success Thru Education</span>
              </div>
            </Link>
            <div className="hidden md:flex items-center gap-3 shrink-0">
              <Link to="/student/login" className={cn('px-4 py-2 rounded-lg text-sm font-bold transition-colors inline-flex items-center gap-2', location.pathname.startsWith('/student') ? 'text-white bg-school-blue' : 'text-school-blue border border-school-blue hover:bg-school-blue hover:text-white')}>
                <User size={15} /> Student Portal
              </Link>
            </div>
            <div className="md:hidden flex items-center shrink-0 ml-2">
              <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600 hover:text-school-blue p-2" aria-label="Open menu">
                {isOpen ? <X size={26} /> : <Menu size={26} />}
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="hidden md:block bg-white w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center flex-wrap gap-x-1 gap-y-0 py-1">
            {navLinks.map((link) => (
              <Link key={link.path} to={link.path} className={cn('px-3 py-2 rounded-md text-sm font-medium transition-colors whitespace-nowrap', location.pathname === link.path ? 'text-school-blue bg-blue-50 font-semibold' : 'text-gray-600 hover:text-school-blue hover:bg-gray-50')}>
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-lg">
          <div className="px-3 pt-2 pb-4 space-y-1">
            {navLinks.map((link) => (
              <Link key={link.path} to={link.path} onClick={() => setIsOpen(false)} className={cn('flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-colors', location.pathname === link.path ? 'text-school-blue bg-blue-50 font-semibold' : 'text-gray-700 hover:text-school-blue hover:bg-gray-50')}>
                {link.name}
              </Link>
            ))}
            <div className="pt-2 border-t border-gray-100">
              <Link to="/student/login" onClick={() => setIsOpen(false)} className={cn('flex items-center gap-2 px-4 py-3 rounded-lg text-sm font-bold transition-colors', location.pathname.startsWith('/student') ? 'text-white bg-school-blue' : 'text-school-blue bg-blue-50 hover:bg-blue-100')}>
                <User size={15} /> Student Portal
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};
