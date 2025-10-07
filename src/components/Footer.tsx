import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';
import logo from '../assets/logo.png';

const Footer = () => {
  return (
    <footer className="bg-secondary text-secondary-foreground mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Company Info */}
          <div className="flex flex-col items-start">
            {/* Logo */}
            <div className="flex items-center gap-2 mb-4">
              <img
                src={logo}
                alt="Royal Himalayan Logo"
                className="w-20 h-20 object-contain rounded-full shadow-md border border-white/10"
              />
              <h3 className="text-xl font-bold">Royal Himalayan</h3>
            </div>

            <p className="text-sm opacity-80 mb-4">
              Premium Himalayan salt products for wellness and beauty. Naturally sourced, ethically crafted.
            </p>

            <div className="flex gap-4">
              <a href="#" className="opacity-60 hover:opacity-100 transition">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="opacity-60 hover:opacity-100 transition">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="opacity-60 hover:opacity-100 transition">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-primary transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-primary transition-colors">About Us</Link></li>
              <li><Link to="/labels" className="hover:text-primary transition-colors">Labels</Link></li>
              <li><Link to="/contact" className="hover:text-primary transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-lg font-bold mb-4">Products</h3>
            <ul className="space-y-2 text-sm">
              <li><span className="opacity-60">Salt Lamps</span></li>
              <li><span className="opacity-60">Cooking Salt</span></li>
              <li><span className="opacity-60">Bath & Body</span></li>
              <li><span className="opacity-60">Jewelry</span></li>
              <li><span className="opacity-60">Decor</span></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-4">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <Phone className="h-4 w-4 mt-1 flex-shrink-0" />
                <span>+1 571 276 0986 </span>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="h-4 w-4 mt-1 flex-shrink-0" />
                <span>Kirillysc@gmail.com</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-1 flex-shrink-0" />
                <span>5501 Seminary<br /> Rd #2112S, Falls Church, VA, 22041</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-secondary-foreground/20 mt-8 pt-8 text-center text-sm opacity-80">
          <p>&copy; {new Date().getFullYear()} Royal Himalayan. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
