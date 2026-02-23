/**
 * About Page
 * 
 * Information about Divine Kinder Play School - history, mission, vision, and team.
 */

import React from 'react';
import { motion } from 'framer-motion';
import { Section, SectionHeader } from '../components/ui/Section';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Link } from 'react-router-dom';

const milestones = [
  { year: '2019', title: 'School Founded', description: 'Divine Kinder Play School was established in Balaganj, Lucknow with a vision to provide quality early education in a homely environment.' },
  { year: '2020', title: 'First Batch Graduated', description: 'Successfully graduated our first batch of students to primary schools with excellent foundations.' },
  { year: '2021', title: 'Infrastructure Expansion', description: 'Added new classrooms, expanded play area, and installed CCTV surveillance for enhanced safety.' },
  { year: '2022', title: '500+ Students', description: 'Crossed the milestone of 500 happy students enrolled, becoming a trusted name in Lucknow.' },
  { year: '2023', title: '4.9/5 Rating Achieved', description: 'Received outstanding 4.9/5 rating from 80+ parent reviews on Justdial and Google.' },
  { year: '2024', title: 'Curriculum Enhancement', description: 'Introduced advanced activity-based learning modules with creative workshops in arts, yoga, and EVS.' },
  { year: '2025', title: 'Admissions Open', description: 'Admissions now open for 2025-26 session with enhanced facilities and continued commitment to excellence.' },
];

const values = [
  { icon: '❤️', title: 'Love & Care', description: 'Every child receives unconditional love, personalized attention, and a homely environment where they feel excited to learn every day.' },
  { icon: '🎯', title: 'Excellence', description: 'We strive for excellence in education, maintaining professional faculty and challenging yet fun learning experiences.' },
  { icon: '🤝', title: 'Integrity', description: 'Honesty and transparency in all our interactions with parents, students, and the community.' },
  { icon: '🌱', title: 'Growth', description: 'Holistic development focusing on intellectual, social, emotional, and physical growth through activity-based learning.' },
  { icon: '👨‍👩‍👧‍👦', title: 'Inclusivity', description: 'Welcoming children from all backgrounds with equal opportunities and affordable education compared to other private schools.' },
  { icon: '🔒', title: 'Safety First', description: 'CCTV surveillance, strict hygiene protocols, and sanitization ensure the physical and emotional safety of every child.' },
];

export const About: React.FC = () => {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-sky-100 via-purple-50 to-pink-100 overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-6 py-3 bg-white rounded-2xl shadow-lg mb-6 text-sky-600 font-semibold">
                🏫 About Our School
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
                Nurturing Minds Since{' '}
                <span className="bg-gradient-to-r from-sky-500 to-purple-500 bg-clip-text text-transparent">
                  2019
                </span>
              </h1>
              <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
                Divine Kinder Play School, established in 2019 and located in the heart of Lucknow at 
                Balaganj, is committed to providing a safe, nurturing, and stimulating environment where 
                children from Play Group to Class 5 can learn, grow, and discover their unique potential 
                through activity-based learning and creative workshops. With a 4.9/5 rating from 80+ 
                reviews, we're trusted by parents for our homely atmosphere and professional care.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <Section padding="xl">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card hover className="h-full bg-gradient-to-br from-sky-50 to-blue-50">
                <CardHeader>
                  <div className="w-16 h-16 rounded-2xl bg-sky-500 flex items-center justify-center mb-4">
                    <span className="text-3xl">🎯</span>
                  </div>
                  <CardTitle className="text-2xl">Our Mission</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 leading-relaxed">
                    To provide quality early childhood education that fosters intellectual, social, 
                    emotional, and physical development. We aim to create lifelong learners who are 
                    confident, creative, and compassionate individuals ready to make a positive impact 
                    in society.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card hover className="h-full bg-gradient-to-br from-purple-50 to-pink-50">
                <CardHeader>
                  <div className="w-16 h-16 rounded-2xl bg-purple-500 flex items-center justify-center mb-4">
                    <span className="text-3xl">👁️</span>
                  </div>
                  <CardTitle className="text-2xl">Our Vision</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 leading-relaxed">
                    To be the leading preschool in Lucknow, recognized for excellence in early 
                    childhood education. We envision a community where every child feels valued, 
                    inspired to learn, and equipped with the skills and values needed to thrive 
                    in an ever-changing world.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </Section>

      {/* Core Values */}
      <Section variant="colored" color="green" padding="xl">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeader
            title="Our Core Values"
            subtitle="The principles that guide everything we do at Divine Kinder."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card hover className="h-full text-center">
                  <div className="text-5xl mb-4">{value.icon}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* Journey Timeline */}
      <Section padding="xl">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeader
            title="Our Journey"
            subtitle="Key milestones in our journey of excellence in early education."
          />

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-sky-400 via-purple-400 to-pink-400 rounded-full hidden lg:block" />

            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`flex items-center gap-8 ${
                    index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  } flex-col lg:flex`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? 'lg:text-right' : 'lg:text-left'} text-center`}>
                    <Card hover className="inline-block">
                      <CardHeader>
                        <div className="text-3xl font-bold text-sky-600 mb-2">{milestone.year}</div>
                        <CardTitle>{milestone.title}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-gray-600">{milestone.description}</p>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Timeline Dot */}
                  <div className="relative z-10 w-6 h-6 bg-white border-4 border-sky-500 rounded-full hidden lg:block" />

                  <div className="flex-1 hidden lg:block" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Stats Section */}
      <Section variant="gradient" padding="xl">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: '4.9/5', label: 'Rating (80+ Reviews)', icon: '⭐' },
              { number: '500+', label: 'Happy Students', icon: '👨‍🎓' },
              { number: '25+', label: 'Caring Teachers', icon: '👩‍🏫' },
              { number: '6+', label: 'Years of Excellence', icon: '🏆' },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl mb-3">{stat.icon}</div>
                <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-sky-500 to-purple-500 bg-clip-text text-transparent mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-sky-500 to-purple-600">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Want to Learn More About Us?
            </h2>
            <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
              Schedule a visit to our campus and experience the Divine Kinder difference firsthand.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button size="lg" variant="secondary">
                  <span className="flex items-center gap-2">
                    <span>📅</span>
                    Schedule a Visit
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
