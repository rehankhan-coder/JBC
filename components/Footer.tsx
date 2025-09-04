import React from 'react';
import { COMPANY_NAME } from '../constants';
import Logo from './icons/Logo';

const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#products', label: 'Products' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#order', label: 'Order' },
  { href: '#contact', label: 'Contact' },
];

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-6 text-center">
        <div className="flex justify-center mb-6">
          <a href="#home" className="flex items-center space-x-3">
            <Logo className="h-10 w-10" />
            <span className="text-xl font-semibold">{COMPANY_NAME}</span>
          </a>
        </div>
        
        <nav className="flex justify-center flex-wrap gap-x-6 gap-y-2 mb-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-gray-400 hover:text-white transition duration-300"
            >
              {link.label}
            </a>
          ))}
        </nav>
        
        <p className="text-sm text-gray-500">
          &copy; {new Date().getFullYear()} {COMPANY_NAME}. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;