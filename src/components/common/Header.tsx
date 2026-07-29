import { Link, useLocation } from 'react-router-dom';
import { Cpu, Atom, BookOpen, Home } from 'lucide-react';

const Header = () => {
  const location = useLocation();

  const navLinks = [
    { path: '/', label: 'Home', icon: <Home size={18} /> },
    { path: '/robo-vedha', label: 'Robo Vedha', icon: <Cpu size={18} /> },
    { path: '/stem', label: 'STEM Training', icon: <Atom size={18} /> },
    { path: '/tuitions', label: 'Tuitions', icon: <BookOpen size={18} /> },
  ];

  return (
    <header className="fixed top-0 w-full z-50 bg-brand-dark/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 z-50 relative pointer-events-auto">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-brand-primary to-brand-accent flex items-center justify-center font-bold text-white shadow-lg shadow-brand-primary/20">
              G
            </div>
            <span className="font-bold text-xl tracking-tight text-white">
              Gnaana EdTech
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-8 z-50 relative pointer-events-auto">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`flex items-center gap-2 text-sm font-medium transition-colors hover:text-brand-primary ${
                  location.pathname === link.path ? 'text-brand-primary' : 'text-gray-400'
                }`}
              >
                {link.icon}
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;