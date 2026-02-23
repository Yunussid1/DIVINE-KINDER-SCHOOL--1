/**
 * Footer Component
 * 
 * Main website footer with links, contact info, and social media.
 * Features colorful, playful design perfect for kids website.
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { footerLinks } from './Navigation';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { name: 'Facebook', icon: '📘', href: '#' },
    { name: 'Instagram', icon: '📷', href: '#' },
    { name: 'YouTube', icon: '📹', href: '#' },
    { name: 'Twitter', icon: '🐦', href: '#' },
  ];

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-sky-400 via-blue-500 to-purple-500 flex items-center justify-center shadow-lg">
                <span className="text-2xl">🎓</span>
              </div>
              <div>
                <h3 className="text-xl font-bold">Divine Kinder</h3>
                <p className="text-sm text-gray-400">Play School</p>
              </div>
            </div>
            
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Nurturing young minds with love, creativity, and excellence since 2019. 
              We provide a safe, joyful, and holistic learning environment for children 
              from Play Group to Class 5.
            </p>

            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="w-10 h-10 rounded-xl bg-white/10 hover:bg-sky-500 flex items-center justify-center transition-all duration-300 hover:scale-110"
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="text-sky-400">🔗</span>
              Quick Links
            </h4>
            <ul className="space-y-2">
              {footerLinks.quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-sky-400 transition-colors duration-300 text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Resources */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="text-yellow-400">📚</span>
              Resources
            </h4>
            <ul className="space-y-2">
              {footerLinks.resources.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-yellow-400 transition-colors duration-300 text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h4 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="text-green-400">📍</span>
              Contact Us
            </h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-start gap-3">
                <span className="text-sky-400 mt-0.5">🏫</span>
                <span className="leading-relaxed">
                  2nd Floor, Gyanodaya Tower,<br />
                  New Haiderganj Road, Campbell Road,<br />
                  Balaganj, Lucknow,<br />
                  Uttar Pradesh 226003
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-yellow-400 mt-0.5">📞</span>
                <div className="flex flex-col gap-1">
                  <a href="tel:+919569303576" className="hover:text-sky-400 transition-colors">
                    +91 95693 03576
                  </a>
                  <a href="tel:+918052002085" className="hover:text-sky-400 transition-colors">
                    +91 80520 02085
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-coral-400">✉️</span>
                <a href="mailto:admissions@divinekinder.com" className="hover:text-sky-400 transition-colors">
                  admissions@divinekinder.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-green-400 mt-0.5">🕐</span>
                <div className="flex flex-col gap-1">
                  <span>Mon - Sat: 8:00 AM - 12:30 PM</span>
                  <span className="text-xs text-gray-500">Sunday: Closed</span>
                </div>
              </li>
            </ul>
          </motion.div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-4 md:px-6 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm text-center md:text-left">
              © {currentYear} Divine Kinder Play School. All rights reserved.
            </p>
            
            <div className="flex gap-6 text-sm">
              <Link to="/privacy" className="text-gray-500 hover:text-sky-400 transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="text-gray-500 hover:text-sky-400 transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
