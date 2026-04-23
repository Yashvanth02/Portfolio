import { Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';

export default function Navbar() {
  const location = useLocation();

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Works', path: '/works' },
    { name: 'Experience', path: '/experience' },
    { name: 'Achievements', path: '/achievements' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-neutral-900/40 backdrop-blur-xl shadow-[0_0_20px_rgba(0,242,255,0.1)]">
      <div className="flex justify-between items-center max-w-7xl mx-auto px-6 h-20">
        <div className="text-xl font-black tracking-tighter text-on-surface">
          Yashvanth M R
        </div>
        
        <div className="hidden md:flex items-center gap-8 font-headline font-bold tracking-tight text-sm uppercase">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`transition-all duration-300 hover:scale-105 ${
                  isActive 
                    ? 'text-primary-container border-b-2 border-primary-container pb-1' 
                    : 'text-on-surface/70 hover:text-primary-container'
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </div>

        <button className="bg-primary-container text-on-primary-container px-6 py-2 rounded-lg font-headline font-bold text-sm uppercase tracking-wider hover:scale-105 transition-all duration-300 shadow-[0_0_15px_rgba(0,242,255,0.3)] hover:shadow-[0_0_25px_rgba(0,242,255,0.5)]">
          Connect
        </button>
      </div>
    </nav>
  );
}
