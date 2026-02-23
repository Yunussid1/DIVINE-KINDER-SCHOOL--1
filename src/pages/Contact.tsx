/**
 * Contact Page
 * 
 * Contact form and school contact information.
 */

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm, SubmitHandler } from 'react-hook-form';
import { Section } from '../components/ui/Section';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input, Textarea } from '../components/ui/Input';
import { submitContact } from '../services/api';
import { ContactFormData } from '../types';

const contactInfo = [
  {
    icon: '📍',
    title: 'Visit Us',
    details: [
      'Divine Kinder Play School',
      '2nd Floor, Gyanodaya Tower',
      'New Haiderganj Road, Campbell Road',
      'Balaganj, Lucknow, UP 226003',
    ],
  },
  {
    icon: '📞',
    title: 'Call Us',
    details: [
      '+91 95693 03576',
      '+91 80520 02085',
      'Mon - Sat: 8:00 AM - 12:30 PM',
    ],
  },
  {
    icon: '✉️',
    title: 'Email Us',
    details: [
      'admissions@divinekinder.com',
      'info@divinekinder.com',
      'Response within 24-48 hours',
    ],
  },
  {
    icon: '🕐',
    title: 'School Hours',
    details: [
      'Monday - Saturday: 8:00 AM - 12:30 PM',
      'Sunday: Closed',
      'Open 6 days a week',
    ],
  },
];

const faqs = [
  {
    question: 'What is the age criteria for admission?',
    answer: 'We accept children from 2 years (Play Group) to 11 years (Class 5).',
  },
  {
    question: 'Do you provide transportation facility?',
    answer: 'Yes, we have GPS-enabled buses covering major areas of Lucknow.',
  },
  {
    question: 'What is the teacher-student ratio?',
    answer: 'We maintain a ratio of 1:15 to ensure personalized attention.',
  },
  {
    question: 'Are there any sibling discounts?',
    answer: 'Yes, we offer special discounts for siblings. Please contact us for details.',
  },
];

export const Contact: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>();

  const onSubmit: SubmitHandler<ContactFormData> = async (data) => {
    setIsSubmitting(true);
    setSubmitError('');

    try {
      await submitContact(data);
      setSubmitSuccess(true);
      reset();
    } catch (error: any) {
      setSubmitError(error.message || 'Failed to send message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-sky-100 via-blue-50 to-indigo-100 overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-6 py-3 bg-white rounded-2xl shadow-lg mb-6 text-sky-600 font-semibold">
                💬 Get in Touch
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
                We'd Love to{' '}
                <span className="bg-gradient-to-r from-sky-500 to-indigo-500 bg-clip-text text-transparent">
                  Hear From You
                </span>
              </h1>
              <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
                Have questions about admissions, curriculum, or anything else? 
                Reach out to us and we'll be happy to help!
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <Section padding="xl">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card hover className="h-full text-center">
                  <div className="text-5xl mb-4">{info.icon}</div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3">{info.title}</h3>
                  <div className="space-y-2">
                    {info.details.map((detail, i) => (
                      <p key={i} className="text-gray-600 text-sm">
                        {detail}
                      </p>
                    ))}
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* Contact Form & Map Section */}
      <Section variant="colored" color="sky" padding="xl">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Send Us a Message</h2>
              
              {submitSuccess ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white rounded-3xl p-8 text-center shadow-xl"
                >
                  <div className="text-6xl mb-4">✅</div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    Message Sent Successfully!
                  </h3>
                  <p className="text-gray-600 mb-6">
                    Thank you for contacting us. We'll get back to you within 24-48 hours.
                  </p>
                  <Button onClick={() => setSubmitSuccess(false)} variant="primary">
                    Send Another Message
                  </Button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-3xl p-8 shadow-xl space-y-6">
                  {submitError && (
                    <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl">
                      {submitError}
                    </div>
                  )}

                  <div className="grid md:grid-cols-2 gap-4">
                    <Input
                      label="Your Name *"
                      placeholder="Enter your name"
                      error={errors.name?.message}
                      {...register('name', { required: 'Name is required' })}
                    />
                    <Input
                      label="Email Address *"
                      type="email"
                      placeholder="your@email.com"
                      error={errors.email?.message}
                      {...register('email', { 
                        required: 'Email is required',
                        pattern: {
                          value: /^\S+@\S+\.\S+$/,
                          message: 'Please enter a valid email',
                        },
                      })}
                    />
                  </div>

                  <Input
                    label="Phone Number"
                    type="tel"
                    placeholder="9876543210"
                    error={errors.phone?.message}
                    {...register('phone', {
                      pattern: {
                        value: /^[6-9]\d{9}$/,
                        message: 'Please enter a valid 10-digit mobile number',
                      },
                    })}
                  />

                  <Input
                    label="Subject *"
                    placeholder="What is this regarding?"
                    error={errors.subject?.message}
                    {...register('subject', { required: 'Subject is required' })}
                  />

                  <Textarea
                    label="Message *"
                    placeholder="Your message..."
                    rows={5}
                    error={errors.message?.message}
                    {...register('message', { 
                      required: 'Message is required',
                      minLength: {
                        value: 10,
                        message: 'Message must be at least 10 characters',
                      },
                    })}
                  />

                  <Button
                    type="submit"
                    size="xl"
                    variant="primary"
                    fullWidth
                    isLoading={isSubmitting}
                  >
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </Button>
                </form>
              )}
            </motion.div>

            {/* Map & Additional Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Location</h2>
              
              {/* Map Placeholder */}
              <div className="bg-white rounded-3xl overflow-hidden shadow-xl h-80">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3557.8765432109!2d80.9345!3d26.8625!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399bfd4f89e7b5e7%3A0x6c8f5c8f5c8f5c8f!2sBalaganj%2C%20Lucknow%2C%20Uttar%20Pradesh%20226003!5e0!3m2!1sen!2sin!4v1234567890123"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Divine Kinder Play School - Balaganj, Lucknow"
                  className="rounded-3xl"
                />
              </div>

              {/* Quick Links */}
              <Card className="bg-gradient-to-br from-sky-500 to-indigo-600 text-white">
                <h3 className="text-xl font-bold mb-4">Quick Links</h3>
                <div className="space-y-3">
                  <a href="/admissions" className="block hover:text-sky-200 transition-colors">
                    📝 Admission Enquiry
                  </a>
                  <a href="/about" className="block hover:text-sky-200 transition-colors">
                    🏫 About Our School
                  </a>
                  <a href="/curriculum" className="block hover:text-sky-200 transition-colors">
                    📚 Curriculum
                  </a>
                  <a href="/facilities" className="block hover:text-sky-200 transition-colors">
                    🎨 Facilities
                  </a>
                  <a href="/gallery" className="block hover:text-sky-200 transition-colors">
                    📸 Photo Gallery
                  </a>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </Section>

      {/* FAQ Section */}
      <Section padding="xl">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-lg text-gray-600">
                Quick answers to common questions
              </p>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card hover className="overflow-hidden">
                    <div className="p-6">
                      <h3 className="text-lg font-bold text-gray-900 mb-2 flex items-start gap-3">
                        <span className="text-sky-500 flex-shrink-0">Q.</span>
                        {faq.question}
                      </h3>
                      <p className="text-gray-600 ml-8">{faq.answer}</p>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Social Media Section */}
      <section className="py-16 bg-gradient-to-br from-sky-500 to-indigo-600">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Connect With Us on Social Media
            </h2>
            <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
              Follow us for daily updates, events, and moments from school life.
            </p>
            <div className="flex justify-center gap-4">
              <a
                href="#"
                className="w-14 h-14 rounded-2xl bg-white/20 hover:bg-white/30 flex items-center justify-center text-white text-2xl transition-all hover:scale-110"
              >
                📘
              </a>
              <a
                href="#"
                className="w-14 h-14 rounded-2xl bg-white/20 hover:bg-white/30 flex items-center justify-center text-white text-2xl transition-all hover:scale-110"
              >
                📷
              </a>
              <a
                href="#"
                className="w-14 h-14 rounded-2xl bg-white/20 hover:bg-white/30 flex items-center justify-center text-white text-2xl transition-all hover:scale-110"
              >
                📹
              </a>
              <a
                href="#"
                className="w-14 h-14 rounded-2xl bg-white/20 hover:bg-white/30 flex items-center justify-center text-white text-2xl transition-all hover:scale-110"
              >
                🐦
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};
