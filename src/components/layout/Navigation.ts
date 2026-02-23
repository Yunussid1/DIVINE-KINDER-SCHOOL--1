/**
 * Navigation Configuration
 * 
 * Defines all navigation items for the website.
 */

import type { NavItem } from '../../types';

export const navItems: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Curriculum', path: '/curriculum' },
  { label: 'Facilities', path: '/facilities' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Contact', path: '/contact' },
];

export const footerLinks = {
  quickLinks: [
    { label: 'Home', path: '/' },
    { label: 'About Us', path: '/about' },
    { label: 'Curriculum', path: '/curriculum' },
    { label: 'Admissions', path: '/admissions' },
    { label: 'Gallery', path: '/gallery' },
    { label: 'Contact', path: '/contact' },
  ],
  resources: [
    { label: 'School Policies', path: '/policies' },
    { label: 'FAQs', path: '/faqs' },
    { label: 'Events', path: '/events' },
    { label: 'News & Updates', path: '/news' },
  ],
  contact: {
    address: '2nd Floor, Gyanodaya Tower, New Haiderganj Road, Campbell Road, Balaganj, Lucknow, Uttar Pradesh 226003',
    phone: '+91 95693 03576, +91 80520 02085',
    email: 'admissions@divinekinder.com',
    hours: 'Mon - Sat: 8:00 AM - 12:30 PM',
  },
};
