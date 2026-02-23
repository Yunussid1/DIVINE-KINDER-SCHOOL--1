/**
 * Gallery Page
 * 
 * Photo gallery showcasing school events, activities, and facilities.
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Section } from '../components/ui/Section';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { GalleryImage } from '../types';

// Sample gallery data (in production, this would come from API)
const galleryImages: GalleryImage[] = [
  {
    _id: '1',
    title: 'Annual Day Celebration',
    description: 'Students performing on stage',
    imageUrl: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=800',
    category: 'Events',
    tags: ['annual day', 'performance'],
    displayOrder: 1,
    isFeatured: true,
    isActive: true,
    altText: 'Annual day celebration',
    createdAt: '2024-01-15',
  },
  {
    _id: '2',
    title: 'Art Competition',
    description: 'Young artists at work',
    imageUrl: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800',
    category: 'Arts',
    tags: ['art', 'competition'],
    displayOrder: 2,
    isFeatured: true,
    isActive: true,
    altText: 'Art competition',
    createdAt: '2024-01-20',
  },
  {
    _id: '3',
    title: 'Sports Day',
    description: 'Children participating in races',
    imageUrl: 'https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=800',
    category: 'Sports',
    tags: ['sports', 'race'],
    displayOrder: 3,
    isFeatured: true,
    isActive: true,
    altText: 'Sports day event',
    createdAt: '2024-02-01',
  },
  {
    _id: '4',
    title: 'Science Exhibition',
    description: 'Innovative projects by students',
    imageUrl: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800',
    category: 'Activities',
    tags: ['science', 'exhibition'],
    displayOrder: 4,
    isFeatured: true,
    isActive: true,
    altText: 'Science exhibition',
    createdAt: '2024-02-10',
  },
  {
    _id: '5',
    title: 'Classroom Learning',
    description: 'Interactive learning session',
    imageUrl: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800',
    category: 'Classroom',
    tags: ['learning', 'classroom'],
    displayOrder: 5,
    isFeatured: true,
    isActive: true,
    altText: 'Classroom learning',
    createdAt: '2024-02-15',
  },
  {
    _id: '6',
    title: 'Music Class',
    description: 'Learning musical instruments',
    imageUrl: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=800',
    category: 'Activities',
    tags: ['music', 'instruments'],
    displayOrder: 6,
    isFeatured: true,
    isActive: true,
    altText: 'Music class',
    createdAt: '2024-02-20',
  },
  {
    _id: '7',
    title: 'Playground Fun',
    description: 'Children enjoying outdoor play',
    imageUrl: 'https://imgs.search.brave.com/N2usfKiLbkfQNI8h1rSn66AQGBkG2ChPmODA2Wwdmh0/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90aHVt/YnMuZHJlYW1zdGlt/ZS5jb20vYi9jaGls/ZHJlbi1wbGF5Z3Jv/dW5kLTE3MzY1NTM1/LmpwZw',
    category: 'Facilities',
    tags: ['playground', 'outdoor'],
    displayOrder: 7,
    isFeatured: false,
    isActive: true,
    altText: 'Playground activities',
    createdAt: '2024-03-01',
  },
  {
    _id: '8',
    title: 'Craft Workshop',
    description: 'Creative craft session',
    imageUrl: 'https://images.unsplash.com/photo-1452860606245-08befc0ff44b?w=800',
    category: 'Arts',
    tags: ['craft', 'workshop'],
    displayOrder: 8,
    isFeatured: false,
    isActive: true,
    altText: 'Craft workshop',
    createdAt: '2024-03-05',
  },
  {
    _id: '9',
    title: 'Field Trip',
    description: 'Educational visit to museum',
    imageUrl: 'https://images.unsplash.com/photo-1560969184-10fe8719e047?w=800',
    category: 'Events',
    tags: ['field trip', 'museum'],
    displayOrder: 9,
    isFeatured: false,
    isActive: true,
    altText: 'Field trip',
    createdAt: '2024-03-10',
  },
  {
    _id: '10',
    title: 'Dance Performance',
    description: 'Traditional dance presentation',
    imageUrl: 'https://images.unsplash.com/photo-1504609773096-104ff2c73ba4?w=800',
    category: 'Events',
    tags: ['dance', 'performance'],
    displayOrder: 10,
    isFeatured: false,
    isActive: true,
    altText: 'Dance performance',
    createdAt: '2024-03-15',
  },
  {
    _id: '11',
    title: 'Reading Corner',
    description: 'Quiet reading time',
    imageUrl: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=800',
    category: 'Facilities',
    tags: ['library', 'reading'],
    displayOrder: 11,
    isFeatured: false,
    isActive: true,
    altText: 'Reading corner',
    createdAt: '2024-03-20',
  },
  {
    _id: '12',
    title: 'Birthday Celebration',
    description: 'Monthly birthday party',
    imageUrl: 'https://imgs.search.brave.com/pKuxnTZjDrl5bU-JmtP5v_N2LyV_N-aoq29oW9Q2CNY/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMjIy/MTc1NTY0Ni9waG90/by9raWRzLWNlbGVi/cmF0aW5nLWJpcnRo/ZGF5LWNsYXNzcm9v/bS1oYXBweS1zY2hv/b2xnaXJsLXJlY2Vp/dmluZy1naWZ0cy1j/bGFzc21hdGVzLndl/YnA_YT0xJmI9MSZz/PTYxMng2MTImdz0w/Jms9MjAmYz05aGVI/VUtsMzk5anlRTWQt/Q2RDY0NqYlY0SU85/c25wMDZCSzJCaXBq/OTBBPQ',
    category: 'Events',
    tags: ['birthday', 'celebration'],
    displayOrder: 12,
    isFeatured: false,
    isActive: true,
    altText: 'Birthday celebration',
    createdAt: '2024-03-25',
  },
];

const categories = ['All', 'Events', 'Activities', 'Classroom', 'Facilities', 'Sports', 'Arts'];

export const Gallery: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

  const filteredImages = selectedCategory === 'All'
    ? galleryImages
    : galleryImages.filter(img => img.category === selectedCategory);

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-purple-100 via-pink-50 to-orange-100 overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-6 py-3 bg-white rounded-2xl shadow-lg mb-6 text-purple-600 font-semibold">
                📸 Our Gallery
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
                Capturing{' '}
                <span className="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
                  Precious Moments
                </span>
              </h1>
              <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
                A glimpse into the vibrant life at Divine Kinder - filled with joy, 
                learning, creativity, and unforgettable memories.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <Section padding="lg">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <motion.button
                key={category}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-gray-100 shadow-md'
                }`}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </div>
      </Section>

      {/* Gallery Grid */}
      <Section variant="colored" color="purple" padding="xl">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            layout
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence>
              {filteredImages.map((image, index) => (
                <motion.div
                  key={image._id}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  onClick={() => setSelectedImage(image)}
                >
                  <Card hover className="overflow-hidden p-0 cursor-pointer">
                    <div className="relative h-64 overflow-hidden group">
                      <img
                        src={image.imageUrl}
                        alt={image.altText}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <div className="absolute bottom-0 left-0 right-0 p-4 text-white translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                        <h3 className="font-bold text-lg">{image.title}</h3>
                        <p className="text-sm opacity-90">{image.description}</p>
                        <div className="flex gap-2 mt-2">
                          {image.tags.map((tag, i) => (
                            <span
                              key={i}
                              className="px-2 py-1 bg-white/20 rounded-lg text-xs"
                            >
                              #{tag}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium text-gray-700">
                        {image.category}
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {filteredImages.length === 0 && (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">📷</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">No images found</h3>
              <p className="text-gray-600">Try selecting a different category</p>
            </div>
          )}
        </div>
      </Section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative max-w-5xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute -top-12 right-0 text-white hover:text-gray-300 transition-colors"
              >
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              <div className="bg-white rounded-3xl overflow-hidden">
                <img
                  src={selectedImage.imageUrl}
                  alt={selectedImage.altText}
                  className="w-full h-[60vh] object-cover"
                />
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">
                        {selectedImage.title}
                      </h3>
                      <p className="text-gray-600">{selectedImage.description}</p>
                    </div>
                    <span className="px-4 py-2 bg-purple-100 text-purple-700 rounded-full font-medium">
                      {selectedImage.category}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selectedImage.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-sm"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-purple-500 to-pink-600">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Want to See More?
            </h2>
            <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
              Follow us on social media for daily updates and more photos from school life.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" variant="secondary">
                <span className="flex items-center gap-2">
                  <span>📘</span>
                  Facebook
                </span>
              </Button>
              <Button size="lg" variant="secondary">
                <span className="flex items-center gap-2">
                  <span>📷</span>
                  Instagram
                </span>
              </Button>
              <Button size="lg" variant="secondary">
                <span className="flex items-center gap-2">
                  <span>📹</span>
                  YouTube
                </span>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};
