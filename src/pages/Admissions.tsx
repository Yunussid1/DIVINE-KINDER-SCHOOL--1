/**
 * Admissions Page
 * 
 * Admission enquiry form and process information.
 */

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm, SubmitHandler } from 'react-hook-form';
import { Section, SectionHeader } from '../components/ui/Section';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input, Textarea, Select } from '../components/ui/Input';
import { Link } from 'react-router-dom';
import { submitAdmission } from '../services/api';
import { AdmissionFormData } from '../types';

const admissionSteps = [
  {
    step: 1,
    title: 'Submit Enquiry',
    description: 'Fill out the admission enquiry form with your details.',
    icon: '📝',
  },
  {
    step: 2,
    title: 'School Visit',
    description: 'Schedule a visit to explore our facilities and meet our team.',
    icon: '🏫',
  },
  {
    step: 3,
    title: 'Interaction',
    description: 'Child interacts with teachers in a playful environment.',
    icon: '👋',
  },
  {
    step: 4,
    title: 'Documentation',
    description: 'Submit required documents and complete the admission process.',
    icon: '📄',
  },
  {
    step: 5,
    title: 'Welcome Aboard!',
    description: 'Your child becomes part of the Divine Kinder family!',
    icon: '🎉',
  },
];

const requiredDocuments = [
  'Birth Certificate of the child',
  'Aadhar Card of the child',
  'Aadhar Cards of both parents',
  'Passport-sized photographs (child and parents)',
  'Previous school report card (if applicable)',
  'Transfer Certificate (for classes above LKG)',
  'Medical fitness certificate',
  'Vaccination records',
];

export const Admissions: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<AdmissionFormData>();

  const onSubmit: SubmitHandler<AdmissionFormData> = async (data) => {
    setIsSubmitting(true);
    setSubmitError('');

    try {
      await submitAdmission(data);
      setSubmitSuccess(true);
      reset();
    } catch (error: any) {
      setSubmitError(error.message || 'Failed to submit enquiry. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-coral-100 via-pink-50 to-purple-100 overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-6 py-3 bg-white rounded-2xl shadow-lg mb-6 text-coral-600 font-semibold">
                🎓 Admissions Open 2025-26
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
                Join the Divine Kinder{' '}
                <span className="bg-gradient-to-r from-coral-500 to-pink-500 bg-clip-text text-transparent">
                  Family
                </span>
              </h1>
              <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
                Give your child the best start in life. Admissions are now open for 
                Play Group to Class 5 for the academic year 2025-26.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Admission Process */}
      <Section padding="xl">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeader
            title="Admission Process"
            subtitle="Simple 5-step process to enroll your child"
          />

          <div className="grid md:grid-cols-5 gap-4">
            {admissionSteps.map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative"
              >
                <Card hover className="h-full text-center">
                  <div className="text-5xl mb-4">{item.icon}</div>
                  <div className="text-3xl font-bold text-coral-500 mb-2">{item.step}</div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm">{item.description}</p>
                </Card>
                
                {/* Connector Line */}
                {index < admissionSteps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-coral-300 to-pink-300" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* Admission Form Section */}
      <Section variant="colored" color="yellow" padding="xl">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <SectionHeader
              title="Admission Enquiry Form"
              subtitle="Fill out the form below and we'll get back to you within 24-48 hours."
            />

            {submitSuccess ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-3xl p-8 text-center shadow-xl"
              >
                <div className="text-6xl mb-4">🎉</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  Thank You for Your Enquiry!
                </h3>
                <p className="text-gray-600 mb-6">
                  We have received your admission enquiry. Our team will contact you 
                  within 24-48 hours to discuss the next steps.
                </p>
                <Button onClick={() => setSubmitSuccess(false)} variant="primary">
                  Submit Another Enquiry
                </Button>
              </motion.div>
            ) : (
              <motion.form
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                onSubmit={handleSubmit(onSubmit)}
                className="bg-white rounded-3xl p-8 shadow-xl space-y-6"
              >
                {submitError && (
                  <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl">
                    {submitError}
                  </div>
                )}

                {/* Child Information */}
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <span>👶</span> Child Information
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <Input
                      label="Child's Full Name *"
                      placeholder="Enter child's name"
                      error={errors.childName?.message}
                      {...register('childName', { required: 'Child name is required' })}
                    />
                    <Input
                      label="Date of Birth *"
                      type="date"
                      error={errors.dateOfBirth?.message}
                      {...register('dateOfBirth', { required: 'Date of birth is required' })}
                    />
                    <Input
                      label="Age *"
                      type="number"
                      placeholder="e.g., 4"
                      error={errors.childAge?.message}
                      {...register('childAge', { 
                        required: 'Age is required',
                        min: { value: 2, message: 'Child must be at least 2 years old' },
                        max: { value: 15, message: 'Child cannot be older than 15' },
                      })}
                    />
                    <Select
                      label="Gender *"
                      options={[
                        { value: '', label: 'Select Gender' },
                        { value: 'Male', label: 'Male' },
                        { value: 'Female', label: 'Female' },
                        { value: 'Other', label: 'Other' },
                      ]}
                      error={errors.childGender?.message}
                      {...register('childGender', { required: 'Gender is required' })}
                    />
                  </div>
                </div>

                {/* Parent Information */}
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <span>👨‍👩‍👧</span> Parent/Guardian Information
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <Input
                      label="Parent's Full Name *"
                      placeholder="Enter parent's name"
                      error={errors.parentName?.message}
                      {...register('parentName', { required: 'Parent name is required' })}
                    />
                    <Input
                      label="Email Address *"
                      type="email"
                      placeholder="parent@example.com"
                      error={errors.parentEmail?.message}
                      {...register('parentEmail', { 
                        required: 'Email is required',
                        pattern: {
                          value: /^\S+@\S+\.\S+$/,
                          message: 'Please enter a valid email',
                        },
                      })}
                    />
                    <Input
                      label="Phone Number *"
                      type="tel"
                      placeholder="9876543210"
                      error={errors.parentPhone?.message}
                      {...register('parentPhone', { 
                        required: 'Phone number is required',
                        pattern: {
                          value: /^[6-9]\d{9}$/,
                          message: 'Please enter a valid 10-digit mobile number',
                        },
                      })}
                    />
                    <Input
                      label="Alternate Phone"
                      type="tel"
                      placeholder="9876543210"
                      error={errors.alternatePhone?.message}
                      {...register('alternatePhone', {
                        pattern: {
                          value: /^[6-9]\d{9}$/,
                          message: 'Please enter a valid 10-digit mobile number',
                        },
                      })}
                    />
                  </div>
                  <div className="mt-4">
                    <Textarea
                      label="Address *"
                      placeholder="Enter complete address"
                      rows={3}
                      error={errors.address?.message}
                      {...register('address', { required: 'Address is required' })}
                    />
                  </div>
                  <div className="grid md:grid-cols-3 gap-4 mt-4">
                    <Input
                      label="City *"
                      placeholder="e.g., Lucknow"
                      error={errors.city?.message}
                      {...register('city', { required: 'City is required' })}
                    />
                    <Input
                      label="State *"
                      placeholder="e.g., Uttar Pradesh"
                      error={errors.state?.message}
                      {...register('state', { required: 'State is required' })}
                    />
                    <Input
                      label="Pincode *"
                      placeholder="e.g., 226001"
                      error={errors.pincode?.message}
                      {...register('pincode', { 
                        required: 'Pincode is required',
                        pattern: {
                          value: /^\d{6}$/,
                          message: 'Please enter a valid 6-digit pincode',
                        },
                      })}
                    />
                  </div>
                </div>

                {/* Admission Details */}
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <span>📚</span> Admission Details
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <Select
                      label="Interested Grade *"
                      options={[
                        { value: '', label: 'Select Grade' },
                        { value: 'Play Group', label: 'Play Group' },
                        { value: 'Nursery', label: 'Nursery' },
                        { value: 'LKG', label: 'LKG' },
                        { value: 'UKG', label: 'UKG' },
                        { value: 'Class 1', label: 'Class 1' },
                        { value: 'Class 2', label: 'Class 2' },
                        { value: 'Class 3', label: 'Class 3' },
                        { value: 'Class 4', label: 'Class 4' },
                        { value: 'Class 5', label: 'Class 5' },
                      ]}
                      error={errors.interestedGrade?.message}
                      {...register('interestedGrade', { required: 'Please select a grade' })}
                    />
                    <Input
                      label="Academic Year *"
                      placeholder="e.g., 2025-26"
                      error={errors.academicYear?.message}
                      {...register('academicYear', { 
                        required: 'Academic year is required',
                        pattern: {
                          value: /^\d{4}-\d{2}$/,
                          message: 'Format: YYYY-YY (e.g., 2025-26)',
                        },
                      })}
                    />
                    <Input
                      label="Previous School (if any)"
                      placeholder="Enter previous school name"
                      error={errors.previousSchool?.message}
                      {...register('previousSchool')}
                    />
                    <Select
                      label="How did you hear about us? *"
                      options={[
                        { value: '', label: 'Select Option' },
                        { value: 'Website', label: 'Website' },
                        { value: 'Social Media', label: 'Social Media' },
                        { value: 'Reference', label: 'Reference' },
                        { value: 'Walk-in', label: 'Walk-in' },
                        { value: 'Advertisement', label: 'Advertisement' },
                        { value: 'Other', label: 'Other' },
                      ]}
                      error={errors.howDidYouHear?.message}
                      {...register('howDidYouHear', { required: 'Please select an option' })}
                    />
                  </div>
                </div>

                {/* Additional Information */}
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <span>ℹ️</span> Additional Information
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        id="siblingsInSchool"
                        className="w-5 h-5 rounded"
                        {...register('siblingsInSchool')}
                      />
                      <label htmlFor="siblingsInSchool" className="text-gray-700">
                        Do you have any other children in our school?
                      </label>
                    </div>
                    <Textarea
                      label="Any special needs or requirements?"
                      placeholder="Please mention any special needs or requirements"
                      rows={3}
                      error={errors.specialNeeds?.message}
                      {...register('specialNeeds')}
                    />
                    <Textarea
                      label="Message (Optional)"
                      placeholder="Any additional message or queries"
                      rows={3}
                      error={errors.message?.message}
                      {...register('message')}
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <div className="pt-6">
                  <Button
                    type="submit"
                    size="xl"
                    variant="primary"
                    fullWidth
                    isLoading={isSubmitting}
                  >
                    {isSubmitting ? 'Submitting...' : 'Submit Enquiry'}
                  </Button>
                  <p className="text-center text-sm text-gray-500 mt-4">
                    By submitting this form, you agree to be contacted by our admission team.
                  </p>
                </div>
              </motion.form>
            )}
          </div>
        </div>
      </Section>

      {/* Required Documents */}
      <Section padding="xl">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <SectionHeader
              title="Documents Required"
              subtitle="Please keep these documents ready for the admission process"
            />

            <div className="grid md:grid-cols-2 gap-4">
              {requiredDocuments.map((doc, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  className="flex items-center gap-3 bg-white p-4 rounded-xl shadow-md"
                >
                  <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-gray-700">{doc}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-coral-500 to-pink-600">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Have Questions About Admissions?
            </h2>
            <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
              Our admission counselors are here to help you with any queries.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button size="lg" variant="secondary">
                  <span className="flex items-center gap-2">
                    <span>💬</span>
                    Contact Us
                  </span>
                </Button>
              </Link>
              <a href="tel:+91XXXXXXXXXX">
                <Button size="lg" variant="outline">
                  <span className="flex items-center gap-2">
                    <span>📞</span>
                    Call Now
                  </span>
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};
