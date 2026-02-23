/**
 * Testimonials Component
 * 
 * Displays parent reviews and testimonials for Divine Kinder Play School.
 * Features real reviews from Google and Justdial with 4.9/5 rating.
 */

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '../ui/Card';
import { Button } from '../ui/Button';

// Testimonial data structure
interface Testimonial {
  id: number;
  name: string;
  review: string;
  rating: number;
  photos?: number;
  verified?: boolean;
  featured?: boolean;
}

// Curated testimonials from real parent reviews
const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Adarsh Upadhyay',
    review: 'As its name reflects the inner atmosphere of the school plus add on creativity of teachers day to day help the children to grow independently. I think this school is the perfect example of learn with fun.',
    rating: 5,
    photos: 3,
    featured: true,
  },
  {
    id: 2,
    name: 'Arjuman Sultan',
    review: 'Divine Kinder School provides an exceptional Kindergarten experience with a nurturing and stimulating environment where my child thrived, thanks to the dedicated teachers who fostered a love for learning through fun activities.',
    rating: 5,
    photos: 2,
    featured: true,
  },
  {
    id: 3,
    name: 'Priya Singh',
    review: 'Education was very good, teachers are very humble, cooperative and professional. I like the whole environment there, my kids skills were improved very fast. I am very satisfied from school and recommend to other parents.',
    rating: 5,
    verified: true,
  },
  {
    id: 4,
    name: 'Fazil Abdi',
    review: 'Divine Kinder is very good school for kids. All teachers are well educated. My child was very different from other children but Shruti mam guided my child very well. So I am sure it\'s very good school.',
    rating: 5,
    verified: true,
  },
  {
    id: 5,
    name: 'Fabiha Nishat',
    review: 'Best play school for my child even though he is an autistic child, he improved a lot now. All the teachers are kind to every children and they care like their own child.',
    rating: 5,
    verified: true,
  },
  {
    id: 6,
    name: 'Deeksha Mishra',
    review: 'If you want to give your child(ren) a stellar education while they are nurtured to be their best, most confident selves then I encourage you to seek out this school.',
    rating: 5,
  },
  {
    id: 7,
    name: 'Nidhi Srivastava',
    review: 'My experience is good with my daughter. They provide safe and helpful atmosphere so the kid enjoys everything and learns different skills. Staff is good as they are very friendly and provide updates about your kid. Overall worth it!',
    rating: 5,
  },
  {
    id: 8,
    name: 'Madhu Verma',
    review: 'Very good school, teachers are very supportive, they treat the child like their own kid.',
    rating: 5,
    photos: 7,
  },
  {
    id: 9,
    name: 'Jeet K',
    review: 'It was joy to know about this divine and holy school where the teachers emphasise on all around development of the kids and develop the values of life with fun and joy. Good work and appreciations to the faculty and the Director.',
    rating: 5,
  },
  {
    id: 10,
    name: 'Aruna Singh',
    review: 'The challenging curriculum is taught in a nurturing and fun learning manner to kids. We see wonderful community of kids and caring teachers. Best place for kids!',
    rating: 5,
  },
  {
    id: 11,
    name: 'Parul Tiwari',
    review: 'Our experience at Divine has been exceptional. The administration is open minded and think outside the box to make Divine a successful educational experience for the children.',
    rating: 5,
  },
  {
    id: 12,
    name: 'Tanveer Ahmad',
    review: 'My daughter loves to go to school. Teachers are very talented and hard working. Atmosphere is very good.',
    rating: 5,
  },
  {
    id: 13,
    name: 'Sachin Mishra',
    review: 'Divine Kinder is a place where kids can learn by fun learning process and innovative activities. The place provides best curriculum.',
    rating: 5,
  },
  {
    id: 14,
    name: 'HARDIKA RAGHAV',
    review: 'Divine Kinder brings out the best in every child by tapping into their individual strengths while creating an environment of love, care, affection, kindness and responsibilities. It clearly puts the needs of every individual kid above all.',
    rating: 5,
  },
  {
    id: 15,
    name: 'Shanya Singh',
    review: 'The school\'s environment is very friendly. The teachers work here as a team and organise so many co-curricular activities to enhance the skills of students.',
    rating: 5,
  },
  {
    id: 16,
    name: 'Abhishek Tandon',
    review: 'Very good play school! The atmosphere and staff is very helpful. They teach according to modern techniques.',
    rating: 5,
  },
  {
    id: 17,
    name: 'Kulmeet Batth',
    review: 'One of The Best Kindergarten with good skills, learning, activities, with qualified teachers!',
    rating: 5,
    photos: 1,
  },
  {
    id: 18,
    name: 'Narendra Mehrotra',
    review: 'मैं ज्यादा तो कुछ नहीं कहूंगा बस एक शेर जरूर कहना चाहूंगा इस संस्थान के लिए जो मेरा अनुभव रहा है: खिलाफ़ कितने है फर्क नहीं पड़ता, साथ जिनका भी है वो लाजवाब है...',
    rating: 5,
    photos: 3,
  },
  {
    id: 19,
    name: 'Archana Sharma',
    review: 'Very good school for children! Good activities, good education!',
    rating: 5,
    photos: 10,
  },
  {
    id: 20,
    name: 'Sayed Fatima',
    review: 'Divine Kendra Play School - children learn yoga and best activities in school. Wonderful job by teachers and mam, thank you!',
    rating: 5,
    photos: 5,
  },
];

// Star rating component
const StarRating: React.FC<{ rating: number }> = ({ rating }) => {
  return (
    <div className="flex gap-1">
      {[...Array(5)].map((_, i) => (
        <span
          key={i}
          className={`text-lg ${
            i < rating ? 'text-yellow-400' : 'text-gray-300'
          }`}
        >
          ★
        </span>
      ))}
    </div>
  );
};

// Single testimonial card
const TestimonialCard: React.FC<{ testimonial: Testimonial; index: number }> = ({
  testimonial,
  index,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="h-full"
    >
      <Card hover className="h-full bg-white/90 backdrop-blur-sm">
        <CardContent className="p-6">
          {/* Rating */}
          <div className="mb-4">
            <StarRating rating={testimonial.rating} />
          </div>

          {/* Review Text */}
          <p className="text-gray-700 mb-4 leading-relaxed italic">
            "{testimonial.review}"
          </p>

          {/* Reviewer Info */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {/* Avatar */}
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sky-400 to-purple-500 flex items-center justify-center text-white font-bold text-sm">
                {testimonial.name.charAt(0)}
              </div>
              <div>
                <div className="font-semibold text-gray-900 flex items-center gap-2">
                  {testimonial.name}
                  {testimonial.verified && (
                    <span className="text-xs text-green-600 bg-green-100 px-2 py-0.5 rounded-full">
                      ✓ Verified
                    </span>
                  )}
                </div>
                <div className="text-xs text-gray-500 flex items-center gap-2">
                  <span>Parent</span>
                  {testimonial.photos && (
                    <span className="flex items-center gap-1">
                      📸 {testimonial.photos} photos
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

// Main Testimonials Section
export const Testimonials: React.FC = () => {
  const [showAll, setShowAll] = useState(false);
  const displayedTestimonials = showAll ? testimonials : testimonials.slice(0, 6);

  return (
    <section className="py-20 bg-gradient-to-br from-yellow-50 via-pink-50 to-sky-50">
      <div className="container mx-auto px-4 md:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-block px-6 py-3 bg-white rounded-2xl shadow-lg mb-4">
            <span className="text-2xl">💬</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            What Parents Say About Us
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-6">
            Don't just take our word for it. Hear from the parents who trust us with their children's education.
          </p>

          {/* Overall Rating Badge */}
          <div className="inline-flex items-center gap-4 bg-white rounded-2xl px-8 py-4 shadow-xl">
            <div className="text-center">
              <div className="text-4xl font-bold text-sky-600">4.9</div>
              <StarRating rating={5} />
            </div>
            <div className="h-12 w-px bg-gray-200" />
            <div className="text-left">
              <div className="font-semibold text-gray-900">Excellent</div>
              <div className="text-sm text-gray-600">Based on 80+ Reviews</div>
              <div className="text-xs text-gray-500">Google & Justdial</div>
            </div>
          </div>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {displayedTestimonials.map((testimonial, index) => (
            <TestimonialCard
              key={testimonial.id}
              testimonial={testimonial}
              index={index}
            />
          ))}
        </div>

        {/* Show More Button */}
        {!showAll && testimonials.length > 6 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <Button
              size="lg"
              variant="primary"
              onClick={() => setShowAll(true)}
              className="shadow-lg"
            >
              <span className="flex items-center gap-2">
                <span>📖</span>
                Read All {testimonials.length} Reviews
              </span>
            </Button>
          </motion.div>
        )}

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12 pt-12 border-t border-gray-200"
        >
          <p className="text-lg text-gray-700 mb-4">
            Join our community of happy parents and students!
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-600">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500" />
              80+ Happy Reviews
            </span>
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500" />
              500+ Students Enrolled
            </span>
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500" />
              6+ Years of Excellence
            </span>
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500" />
              4.9/5 Average Rating
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
