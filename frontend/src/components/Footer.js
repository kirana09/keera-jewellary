import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook, FaInstagram, FaPinterest, FaTwitter } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-3xl font-serif font-bold text-gold mb-4">KEERA</h3>
            <p className="text-gray-400 mb-4">
              Timeless elegance crafted for the modern woman. Discover our collection of fine jewellery.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-gold transition"><FaFacebook size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-gold transition"><FaInstagram size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-gold transition"><FaPinterest size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-gold transition"><FaTwitter size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-400 hover:text-gold transition">Home</Link></li>
              <li><Link to="/products" className="text-gray-400 hover:text-gold transition">Collections</Link></li>
              <li><Link to="/about" className="text-gray-400 hover:text-gold transition">About Us</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-gold transition">Contact</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Categories</h4>
            <ul className="space-y-2">
              <li><Link to="/products?category=rings" className="text-gray-400 hover:text-gold transition">Rings</Link></li>
              <li><Link to="/products?category=necklaces" className="text-gray-400 hover:text-gold transition">Necklaces</Link></li>
              <li><Link to="/products?category=earrings" className="text-gray-400 hover:text-gold transition">Earrings</Link></li>
              <li><Link to="/products?category=bracelets" className="text-gray-400 hover:text-gold transition">Bracelets</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-2 text-gray-400">
              <li>123 Luxury Lane</li>
              <li>Beverly Hills, CA 90210</li>
              <li>+1 (888) 123-4567</li>
              <li>hello@keera.com</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} KEERA Jewellery. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;