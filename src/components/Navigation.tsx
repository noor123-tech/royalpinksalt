import { Link } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import logo from '@/assets/logo.png';
import CartDrawer from './CartDrawer';

const Navigation = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Labels', path: '/labels' },
    { name: 'Contact Us', path: '/contact' },
  ];

  return (
    <nav className="bg-secondary text-secondary-foreground sticky top-0 z-50 shadow-lg backdrop-blur-md">
      <div className="container mx-auto px-4">
        {/* Main Nav */}
        <div className="flex items-center justify-between py-4">
          
          {/* Logo + Title */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative">
              <img
                src={logo}
                alt="Royal Himalayan"
                className="h-14 w-14 md:h-16 md:w-16 object-contain rounded-full border border-white/10 shadow-md transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <span className="text-xl md:text-2xl font-bold tracking-wide group-hover:text-primary transition-colors">
              Royal Himalayan
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="hover:text-primary transition-colors font-medium uppercase tracking-wide text-sm"
              >
                {link.name}
              </Link>
            ))}
            <CartDrawer />
          </div>

          {/* Mobile Menu Button */}
          <Button
            size="icon"
            variant="ghost"
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <Menu className="h-6 w-6" />
          </Button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="block py-2 hover:text-primary transition-colors uppercase tracking-wide"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-4">
              <CartDrawer />
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
