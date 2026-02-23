/**
 * Home Page
 * 
 * Main landing page for Divine Kinder Play School.
 * Features hero section, highlights, gallery preview, and CTA.
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Section, SectionHeader } from '../components/ui/Section';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { SchoolFeature, GalleryImage } from '../types';
import { Testimonials } from '../components/sections/Testimonials';

// School features data
const features: SchoolFeature[] = [
  {
    icon: '🎨',
    title: 'Activity-Based Learning',
    description: 'Creative workshops including painting and arts that foster imagination and cognitive skills in a fun, engaging way.',
    color: 'sky',
  },
  {
    icon: '👩‍🏫',
    title: 'Professional & Caring Faculty',
    description: 'Teachers noted for being professional, caring, and providing individual attention to every student.',
    color: 'yellow',
  },
  {
    icon: '📹',
    title: 'CCTV Surveillance',
    description: '24/7 video monitoring with strict hygiene and sanitization protocols for maximum safety.',
    color: 'green',
  },
  {
    icon: '🏠',
    title: 'Homely Atmosphere',
    description: 'A positive, homely environment where children are excited to learn every day.',
    color: 'coral',
  },
  {
    icon: '💰',
    title: 'Affordable Education',
    description: 'Quality education at affordable fees compared to other private play schools in Lucknow.',
    color: 'pink',
  },
  {
    icon: '⭐',
    title: '4.9/5 Parent Rating',
    description: 'Trusted by parents with outstanding 4.9/5 rating based on 80+ reviews on Justdial and Google.',
    color: 'purple',
  },
];

// Sample gallery images (in production, these would come from API)
const featuredGallery: GalleryImage[] = [
  {
    _id: '1',
    title: 'Happy Classroom',
    description: 'Children engaged in fun learning activities',
    imageUrl: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800',
    category: 'Classroom',
    tags: ['learning', 'classroom'],
    displayOrder: 1,
    isFeatured: true,
    isActive: true,
    altText: 'Happy children in classroom',
    createdAt: '2024-01-01',
  },
  {
    _id: '2',
    title: 'Art & Craft',
    description: 'Creative art sessions',
    imageUrl: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800',
    category: 'Arts',
    tags: ['art', 'craft'],
    displayOrder: 2,
    isFeatured: true,
    isActive: true,
    altText: 'Children doing art and craft',
    createdAt: '2024-01-02',
  },
  {
    _id: '3',
    title: 'Sports Day',
    description: 'Annual sports event',
    imageUrl: 'https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=800',
    category: 'Sports',
    tags: ['sports', 'outdoor'],
    displayOrder: 3,
    isFeatured: true,
    isActive: true,
    altText: 'Children playing sports',
    createdAt: '2024-01-03',
  },
  {
    _id: '4',
    title: 'Music Class',
    description: 'Learning musical instruments',
    imageUrl: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=800',
    category: 'Activities',
    tags: ['music', 'learning'],
    displayOrder: 4,
    isFeatured: true,
    isActive: true,
    altText: 'Children in music class',
    createdAt: '2024-01-04',
  },
  {
    _id: '5',
    title: 'Science Lab',
    description: 'Fun science experiments',
    imageUrl: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800',
    category: 'Facilities',
    tags: ['science', 'lab'],
    displayOrder: 5,
    isFeatured: true,
    isActive: true,
    altText: 'Children in science lab',
    createdAt: '2024-01-05',
  },
  {
    _id: '6',
    title: 'Annual Function',
    description: 'Year-end celebration',
    imageUrl: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=800',
    category: 'Events',
    tags: ['event', 'celebration'],
    displayOrder: 6,
    isFeatured: true,
    isActive: true,
    altText: 'Annual function celebration',
    createdAt: '2024-01-06',
  },
];

export const Home: React.FC = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-sky-100 via-yellow-50 to-pink-100 pt-20">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-4 h-4 rounded-full"
              style={{
                backgroundColor: ['#38BDF8', '#FBBF24', '#4ADE80', '#FB7185', '#A78BFA'][i % 5],
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -30, 0],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>

        <div className="container mx-auto px-4 md:px-6 py-20 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center lg:text-left"
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-block px-6 py-3 bg-white rounded-2xl shadow-lg mb-6"
              >
                <span className="text-sm font-semibold text-sky-600">
                  🎉 Admissions Open for 2025-26
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-gray-900 leading-tight mb-6"
              >
                Nurturing{' '}
                <span className="bg-gradient-to-r from-sky-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                  Young Minds
                </span>{' '}
                with Love
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-lg md:text-xl text-gray-700 mb-8 max-w-xl mx-auto lg:mx-0"
              >
                Welcome to Divine Kinder Play School, Lucknow - Established in 2019, we provide 
                activity-based learning for Play Group to Class 5 in a homely, safe environment 
                with CCTV surveillance. Rated 4.9/5 by 80+ parents for our caring faculty and 
                affordable, quality education.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              >
                <Link to="/admissions">
                  <Button size="xl" variant="primary">
                    <span className="flex items-center gap-2">
                      <span>📝</span>
                      Apply Now
                    </span>
                  </Button>
                </Link>
                <Link to="/about">
                  <Button size="xl" variant="outline">
                    <span className="flex items-center gap-2">
                      <span>🏫</span>
                      Learn More
                    </span>
                  </Button>
                </Link>
              </motion.div>

              {/* Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-gray-200"
              >
                {[
                  { number: '4.9/5', label: 'Parent Rating (80+ Reviews)' },
                  { number: '500+', label: 'Happy Students' },
                  { number: '6+', label: 'Years of Excellence' },
                ].map((stat, index) => (
                  <div key={index} className="text-center lg:text-left">
                    <div className="text-2xl md:text-3xl font-bold text-sky-600">{stat.number}</div>
                    <div className="text-sm text-gray-600 mt-1">{stat.label}</div>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right Content - Hero Image */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative w-full max-w-lg mx-auto">
                {/* Main Image Card */}
                <div className="relative bg-white rounded-3xl shadow-2xl shadow-sky-200/50 overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&h=600&fit=crop"
                    alt="Happy children learning"
                    className="w-full h-[400px] md:h-[500px] object-cover"
                  />
                  
                  {/* Floating Badge */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.8, type: 'spring' }}
                    className="absolute bottom-6 left-6 bg-white rounded-2xl px-6 py-4 shadow-xl"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center">
                        <span className="text-2xl">⭐</span>
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-gray-900">Rated</div>
                        <div className="text-lg font-bold text-sky-600">4.9/5 (80+ Reviews)</div>
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Decorative Elements */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                  className="absolute -top-6 -right-6 w-24 h-24 bg-yellow-400 rounded-full opacity-20"
                />
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
                  className="absolute -bottom-4 -left-4 w-32 h-32 bg-sky-400 rounded-full opacity-20"
                />
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-8 h-12 rounded-full border-2 border-gray-400 flex items-start justify-center p-2"
          >
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-2 h-2 rounded-full bg-gray-400"
            />
          </motion.div>
        </motion.div>
      </section>

      {/* Features Section */}
      <Section variant="gradient" padding="xl">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeader
            title="Why Choose Divine Kinder?"
            subtitle="We provide the perfect blend of education, care, and fun to help your child thrive."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card hover className="h-full">
                  <CardHeader>
                    <div className={`w-16 h-16 rounded-2xl bg-${feature.color}-100 flex items-center justify-center mb-4`}>
                      <span className="text-3xl">{feature.icon}</span>
                    </div>
                    <CardTitle>{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* Testimonials Section */}
      <Testimonials />

      {/* Gallery Preview Section */}
      <Section variant="colored" color="yellow" padding="xl">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeader
            title="Life at Divine Kinder"
            subtitle="A glimpse into our vibrant school community filled with joy, learning, and creativity."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredGallery.map((image, index) => (
              <motion.div
                key={image._id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card hover className="overflow-hidden p-0">
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={image.imageUrl}
                      alt={image.altText}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <h3 className="font-bold text-lg">{image.title}</h3>
                      <p className="text-sm opacity-90">{image.description}</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link to="/gallery">
              <Button size="lg" variant="secondary">
                <span className="flex items-center gap-2">
                  <span>📸</span>
                  View All Photos
                </span>
              </Button>
            </Link>
          </motion.div>
        </div>
      </Section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-sky-500 via-blue-600 to-purple-600 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          {[...Array(30)].map((_, i) => (
            <div
              key={i}
              className="absolute w-8 h-8 rounded-full bg-white"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
            />
          ))}
        </div>

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
              Ready to Give Your Child the Best Start?
            </h2>
            <p className="text-lg md:text-xl text-white/90 mb-8">
              Join the Divine Kinder family and watch your child flourish in our nurturing environment. 
              Admissions are now open for the 2025-26 academic year!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/admissions">
                <Button size="xl" variant="secondary">
                  <span className="flex items-center gap-2">
                    <span>🎓</span>
                    Enroll Today
                  </span>
                </Button>
              </Link>
              <Link to="/contact">
                <Button size="xl" variant="outline">
                  <span className="flex items-center gap-2">
                    <span>💬</span>
                    Contact Us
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
