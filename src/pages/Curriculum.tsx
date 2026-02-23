/**
 * Curriculum Page
 * 
 * Detailed information about the school curriculum, subjects, and teaching methodology.
 */

import React from 'react';
import { motion } from 'framer-motion';
import { Section, SectionHeader } from '../components/ui/Section';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Link } from 'react-router-dom';

const subjects = [
  {
    name: 'English',
    description: 'Developing strong communication skills through storytelling, reading, writing, and interactive activities.',
    icon: '📖',
    color: 'sky',
  },
  {
    name: 'Mathematics',
    description: 'Building numerical foundation through hands-on activities, puzzles, and real-world problem solving.',
    icon: '🔢',
    color: 'yellow',
  },
  {
    name: 'EVS (Environmental Studies)',
    description: 'Understanding the world around us through exploration, experiments, and nature-based learning.',
    icon: '🌍',
    color: 'green',
  },
  {
    name: 'Yoga & Physical Education',
    description: 'Promoting physical fitness, flexibility, and mental well-being through yoga and sports.',
    icon: '🧘',
    color: 'coral',
  },
  {
    name: 'Art & Craft',
    description: 'Unleashing creativity through drawing, painting, clay work, and various craft activities.',
    icon: '🎨',
    color: 'pink',
  },
  {
    name: 'Music & Dance',
    description: 'Developing rhythm, coordination, and cultural appreciation through music and dance forms.',
    icon: '🎵',
    color: 'purple',
  },
  {
    name: 'Social Development',
    description: 'Building interpersonal skills, empathy, and values through group activities and discussions.',
    icon: '🤝',
    color: 'sky',
  },
  {
    name: 'Computer Literacy',
    description: 'Introduction to basic computer skills and digital literacy in an age-appropriate manner.',
    icon: '💻',
    color: 'yellow',
  },
];

const gradeLevels = [
  {
    name: 'Play Group',
    age: '2-3 years',
    focus: 'Socialization, basic motor skills, and introduction to learning through play.',
    activities: ['Sensory play', 'Story time', 'Music & movement', 'Basic coloring'],
  },
  {
    name: 'Nursery',
    age: '3-4 years',
    focus: 'Foundation skills in language, numbers, and social interaction.',
    activities: ['Phonics introduction', 'Number recognition', 'Arts & crafts', 'Group activities'],
  },
  {
    name: 'LKG',
    age: '4-5 years',
    focus: 'Structured learning with emphasis on reading readiness and mathematical concepts.',
    activities: ['Reading preparation', 'Basic math', 'Creative writing', 'Science exploration'],
  },
  {
    name: 'UKG',
    age: '5-6 years',
    focus: 'Advanced preparation for primary school with comprehensive skill development.',
    activities: ['Advanced phonics', 'Mathematics', 'Environmental studies', 'Computer basics'],
  },
  {
    name: 'Class 1-5',
    age: '6-11 years',
    focus: 'Complete primary education with strong foundation in all core subjects.',
    activities: ['Core subjects', 'Project work', 'Sports', 'Co-curricular activities'],
  },
];

const methodology = [
  {
    icon: '🎨',
    title: 'Activity-Based Learning',
    description: 'Children learn through hands-on activities, creative workshops, painting, and arts that foster imagination and cognitive skills.',
  },
  {
    icon: '🧘',
    title: 'Yoga & Wellness',
    description: 'Regular yoga sessions promote physical fitness, mental well-being, and concentration from an early age.',
  },
  {
    icon: '🌍',
    title: 'EVS & Social Development',
    description: 'Environmental Studies and social activities help children understand the world and develop empathy and values.',
  },
  {
    icon: '🎯',
    title: 'Challenging Yet Fun',
    description: 'Our curriculum is designed to be engaging and appropriately challenging, making learning an exciting journey for every child.',
  },
];

export const Curriculum: React.FC = () => {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-yellow-100 via-orange-50 to-pink-100 overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-6 py-3 bg-white rounded-2xl shadow-lg mb-6 text-yellow-600 font-semibold">
                📚 Our Curriculum
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
                A Curriculum Designed for{' '}
                <span className="bg-gradient-to-r from-yellow-500 to-orange-500 bg-clip-text text-transparent">
                  Holistic Development
                </span>
              </h1>
              <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
                Our curriculum for Play Group to Class 5 is designed to be "challenging yet fun", 
                combining foundational subjects (English, Math, EVS) with yoga, social development, 
                and creative workshops. We use activity-based learning methods that foster imagination, 
                cognitive skills, and holistic development in a homely, supportive environment.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Teaching Methodology */}
      <Section padding="xl">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeader
            title="Our Teaching Methodology"
            subtitle="We use innovative, child-centered approaches to make learning engaging and effective."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {methodology.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card hover className="h-full text-center">
                  <div className="text-5xl mb-4">{item.icon}</div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm">{item.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* Subjects */}
      <Section variant="colored" color="sky" padding="xl">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeader
            title="Subjects We Teach"
            subtitle="A well-rounded curriculum covering all essential areas of learning."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {subjects.map((subject, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
              >
                <Card hover className="h-full">
                  <CardHeader>
                    <div className={`w-14 h-14 rounded-xl bg-${subject.color}-100 flex items-center justify-center mb-3`}>
                      <span className="text-2xl">{subject.icon}</span>
                    </div>
                    <CardTitle className="text-lg">{subject.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 text-sm">{subject.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* Grade Levels */}
      <Section padding="xl">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeader
            title="Grade Levels"
            subtitle="Comprehensive education from Play Group to Class 5."
          />

          <div className="space-y-6">
            {gradeLevels.map((grade, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card hover className="overflow-hidden">
                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="bg-gradient-to-br from-sky-500 to-purple-500 p-6 text-white flex flex-col justify-center">
                      <h3 className="text-2xl font-bold mb-2">{grade.name}</h3>
                      <p className="text-white/90">{grade.age}</p>
                    </div>
                    <div className="md:col-span-2 p-6">
                      <p className="text-gray-700 mb-4">{grade.focus}</p>
                      <div className="flex flex-wrap gap-2">
                        {grade.activities.map((activity, i) => (
                          <span
                            key={i}
                            className="px-3 py-1 bg-sky-100 text-sky-700 rounded-full text-sm font-medium"
                          >
                            {activity}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* Key Features */}
      <Section variant="gradient" padding="xl">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeader
            title="What Makes Our Curriculum Special"
            subtitle="Unique features that set our educational approach apart."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: '🎯',
                title: 'Individual Attention',
                description: 'Small batch sizes ensure personalized attention for every child.',
              },
              {
                icon: '🔄',
                title: 'Flexible Learning',
                description: 'Curriculum adapts to different learning styles and paces.',
              },
              {
                icon: '🏆',
                title: 'Skill Development',
                description: 'Focus on 21st-century skills like critical thinking and creativity.',
              },
              {
                icon: '📱',
                title: 'Technology Integration',
                description: 'Smart classrooms and digital tools enhance learning experience.',
              },
              {
                icon: '🌱',
                title: 'Value Education',
                description: 'Inculcating moral values and life skills alongside academics.',
              },
              {
                icon: '🎪',
                title: 'Co-curricular Activities',
                description: 'Sports, arts, music, and cultural events for holistic growth.',
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card hover className="h-full">
                  <div className="flex items-start gap-4">
                    <div className="text-4xl flex-shrink-0">{feature.icon}</div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
                      <p className="text-gray-600">{feature.description}</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-yellow-500 to-orange-600">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to See Our Curriculum in Action?
            </h2>
            <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
              Schedule a visit to observe our classrooms and meet our teachers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/admissions">
                <Button size="lg" variant="secondary">
                  <span className="flex items-center gap-2">
                    <span>📝</span>
                    Enroll Now
                  </span>
                </Button>
              </Link>
              <Link to="/contact">
                <Button size="lg" variant="outline">
                  <span className="flex items-center gap-2">
                    <span>📅</span>
                    Book a Tour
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
