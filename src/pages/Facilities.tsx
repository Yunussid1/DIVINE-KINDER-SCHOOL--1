/**
 * Facilities & Safety Page
 * 
 * Showcases school infrastructure, safety measures, and amenities.
 */

import React from 'react';
import { motion } from 'framer-motion';
import { Section, SectionHeader } from '../components/ui/Section';
import { Card, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Link } from 'react-router-dom';

const facilities = [
  {
    icon: '🏫',
    title: 'Spacious Classrooms',
    description: 'Well-ventilated, naturally lit classrooms with modern furniture and learning aids.',
    features: ['Air-conditioned', 'Smart boards', 'Comfortable seating', 'Learning corners'],
    image: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800',
  },
  {
    icon: '🎨',
    title: 'Art & Craft Room',
    description: 'Dedicated space for creative expression with all necessary art supplies.',
    features: ['Art supplies', 'Craft materials', 'Display boards', 'Wash area'],
    image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800',
  },
  {
    icon: '🔬',
    title: 'Science Lab',
    description: 'Age-appropriate science experiments and exploration activities.',
    features: ['Basic equipment', 'Safety gear', 'Experiment kits', 'Display models'],
    image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800',
  },
  {
    icon: '📚',
    title: 'Library',
    description: 'Rich collection of age-appropriate books to foster reading habits.',
    features: ['Story books', 'Educational books', 'Reading corner', 'Digital resources'],
    image: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=800',
  },
  {
    icon: '⚽',
    title: 'Sports Complex',
    description: 'Indoor and outdoor facilities for physical development and sports.',
    features: ['Playground', 'Sports equipment', 'Indoor games', 'Running track'],
    image: 'https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=800',
  },
  {
    icon: '🎵',
    title: 'Music & Dance Studio',
    description: 'Dedicated space for music and dance activities with proper acoustics.',
    features: ['Musical instruments', 'Dance floor', 'Sound system', 'Mirrors'],
    image: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=800',
  },
  {
    icon: '💻',
    title: 'Computer Lab',
    description: 'Modern computer facility for digital literacy and learning.',
    features: ['Latest computers', 'Educational software', 'Internet access', 'Projector'],
    image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800',
  },
  {
    icon: '🍽️',
    title: 'Cafeteria',
    description: 'Hygienic dining area serving nutritious meals and snacks.',
    features: ['Healthy menu', 'Clean kitchen', 'Dining area', 'Water facility'],
    image: 'https://images.unsplash.com/photo-1576867757054-78030732f859?w=800',
  },
];

const safetyFeatures = [
  {
    icon: '📹',
    title: 'CCTV Surveillance',
    description: '24/7 video monitoring of all classrooms and common areas for maximum security and parent peace of mind.',
  },
  {
    icon: '🧼',
    title: 'Hygiene & Sanitization',
    description: 'Strict hygiene protocols with regular sanitization of classrooms, toys, and all equipment to ensure a germ-free environment.',
  },
  {
    icon: '🚪',
    title: 'Secure Access',
    description: 'Controlled entry system with visitor verification to ensure only authorized persons enter the school premises.',
  },
  {
    icon: '⚕️',
    title: 'First Aid Ready',
    description: 'Well-equipped first aid facility with trained staff available for any medical emergencies during school hours.',
  },
  {
    icon: '🔒',
    title: 'Child Safety',
    description: 'Comprehensive child protection policies and trained staff to ensure emotional and physical safety of every child.',
  },
  {
    icon: '🧯',
    title: 'Fire Safety',
    description: 'Fire extinguishers and emergency exit protocols in place with regular safety drills for staff and students.',
  },
  {
    icon: '💧',
    title: 'Clean Water',
    description: 'RO purified drinking water facilities available throughout the school for healthy hydration.',
  },
  {
    icon: '🆘',
    title: 'Emergency Ready',
    description: 'Emergency contact protocols and quick response systems to handle any unforeseen situations effectively.',
  },
];

export const Facilities: React.FC = () => {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-green-100 via-teal-50 to-blue-100 overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-6 py-3 bg-white rounded-2xl shadow-lg mb-6 text-green-600 font-semibold">
                🏫 Our Facilities
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
                World-Class Infrastructure for{' '}
                <span className="bg-gradient-to-r from-green-500 to-teal-500 bg-clip-text text-transparent">
                  Holistic Development
                </span>
              </h1>
              <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
                Located on the 2nd Floor of Gyanodaya Tower in Balaganj, Lucknow, our school 
                features modern facilities with CCTV surveillance, strict hygiene protocols, 
                and a homely environment. We provide activity-based learning spaces, creative 
                workshops for arts and painting, and maintain the highest safety standards for 
                children from Play Group to Class 5.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Facilities Grid */}
      <Section padding="xl">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeader
            title="Our Facilities"
            subtitle="State-of-the-art infrastructure to support every aspect of your child's development."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {facilities.map((facility, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card hover className="h-full overflow-hidden p-0">
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={facility.image}
                      alt={facility.title}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                    />
                    <div className="absolute top-4 left-4 w-12 h-12 rounded-xl bg-white flex items-center justify-center shadow-lg">
                      <span className="text-2xl">{facility.icon}</span>
                    </div>
                  </div>
                  <div className="p-6">
                    <CardTitle className="mb-2">{facility.title}</CardTitle>
                    <p className="text-gray-600 text-sm mb-4">{facility.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {facility.features.map((feature, i) => (
                        <span
                          key={i}
                          className="px-2 py-1 bg-green-100 text-green-700 rounded-lg text-xs font-medium"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* Safety & Security Section */}
      <Section variant="colored" color="sky" padding="xl">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeader
            title="Safety & Security"
            subtitle="Your child's safety is our top priority. We have comprehensive measures in place."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {safetyFeatures.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
              >
                <Card hover className="h-full text-center">
                  <div className="text-5xl mb-4">{feature.icon}</div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600 text-sm">{feature.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* Additional Amenities */}
      <Section padding="xl">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Additional Amenities for Comfort & Convenience
              </h2>
              <div className="space-y-4">
                {[
                  'Ample parking space for parents and staff',
                  'Wheelchair accessible infrastructure',
                  'Pure drinking water facilities',
                  'Clean and well-maintained restrooms',
                  'Outdoor play area with safe equipment',
                  'Garden and green spaces',
                  'Audio-visual equipment in classrooms',
                  'Regular maintenance and upkeep',
                ].map((amenity, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.05 }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0">
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-gray-700">{amenity}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="grid grid-cols-2 gap-4">
                <img
                  src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=400"
                  alt="School building"
                  className="rounded-2xl shadow-lg w-full h-48 object-cover"
                />
                <img
                  src="https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=400"
                  alt="Playground"
                  className="rounded-2xl shadow-lg w-full h-48 object-cover mt-8"
                />
                <img
                  src="https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=400"
                  alt="Library"
                  className="rounded-2xl shadow-lg w-full h-48 object-cover"
                />
                <img
                  src="https://images.unsplash.com/photo-1576867757054-78030732f859?w=400"
                  alt="Cafeteria"
                  className="rounded-2xl shadow-lg w-full h-48 object-cover mt-8"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </Section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-green-500 to-teal-600">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Want to See Our Facilities in Person?
            </h2>
            <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
              Schedule a campus tour and experience our world-class infrastructure firsthand.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button size="lg" variant="secondary">
                  <span className="flex items-center gap-2">
                    <span>📅</span>
                    Book a Tour
                  </span>
                </Button>
              </Link>
              <Link to="/admissions">
                <Button size="lg" variant="outline">
                  <span className="flex items-center gap-2">
                    <span>📝</span>
                    Apply Now
                  </span>
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};
