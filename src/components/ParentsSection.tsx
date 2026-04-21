'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import Container from './ui/Container'
import Section from './ui/Section'
import Typography from './ui/Typography'
import Button from './ui/Button'

interface ParentFeature {
  icon: string
  title: string
  description: string
  benefit: string
  color: string
}

export default function ParentsSection() {
  const [activeTab, setActiveTab] = useState(0)
  
  const parentFeatures: ParentFeature[] = [
    {
      icon: 'chart-line',
      title: 'Progress Tracking',
      description: 'Monitor your child\'s learning journey with detailed analytics and insights',
      benefit: 'Stay informed about strengths and areas for improvement',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: 'shield-check',
      title: 'Safe Learning',
      description: 'Kid-friendly platform with parental controls and moderated content',
      benefit: 'Peace of mind knowing your child is in a secure environment',
      color: 'from-green-500 to-green-600'
    },
    {
      icon: 'clock',
      title: 'Flexible Schedule',
      description: 'Learn anytime, anywhere with our mobile-friendly platform',
      benefit: 'Fit learning perfectly into your family\'s busy lifestyle',
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: 'piggy-bank',
      title: 'Affordable Excellence',
      description: 'Premium education at a fraction of traditional tutoring costs',
      benefit: 'Save money while providing the best education for your child',
      color: 'from-orange-500 to-orange-600'
    }
  ]

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Parent of 7th grader',
      content: 'PaperBoat Academy transformed my daughter\'s attitude towards math. She went from struggling to excelling in just 3 months!',
      avatar: 'SJ',
      rating: 5
    },
    {
      name: 'Michael Chen',
      role: 'Parent of 10th grader',
      content: 'The progress tracking features are incredible. I can see exactly where my son is improving and where he needs extra help.',
      avatar: 'MC',
      rating: 5
    },
    {
      name: 'Emily Davis',
      role: 'Parent of 4th grader',
      content: 'Finally, an educational platform my child actually enjoys using! The interactive lessons keep him engaged and motivated.',
      avatar: 'ED',
      rating: 5
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6
      }
    }
  }

  const getIconComponent = (iconName: string) => {
    const iconMap: { [key: string]: any } = {
      'chart-line': (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      ),
      'shield-check': (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      'clock': (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      'piggy-bank': (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    }
    return iconMap[iconName] || iconMap['chart-line']
  }

  return (
    <Section className="py-24 bg-gradient-to-br from-white via-blue-50 to-purple-50">
      <Container>
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 bg-gradient-to-r from-green-100 to-blue-100 text-green-700 rounded-full px-4 py-2 mb-6"
          >
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-sm font-semibold">Parent-Approved</span>
          </motion.div>

          <Typography variant="h2" className="mb-6">
            Perfect Resource for
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-blue-600">
              Parents
            </span>
          </Typography>
          
          <Typography variant="body" className="text-xl text-gray-600 max-w-3xl mx-auto mb-12">
            We understand the challenges parents face when helping their children with mathematics. 
            Our platform is designed to make learning math enjoyable and effective while giving you peace of mind.
          </Typography>

          {/* Stats Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="flex flex-wrap justify-center gap-8 mb-16"
          >
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900 mb-1">85%</div>
              <div className="text-sm text-gray-500">Parents See Improvement</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900 mb-1">90%</div>
              <div className="text-sm text-gray-500">Kids Love Learning</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900 mb-1">4.9/5</div>
              <div className="text-sm text-gray-500">Parent Rating</div>
            </div>
          </motion.div>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <Typography variant="h3" className="mb-6">
              Everything You Need to Support Your Child's Success
            </Typography>
            
            <Typography variant="body" className="text-gray-600 mb-8">
              Our comprehensive platform addresses all your concerns as a parent. From progress monitoring 
              to ensuring a safe learning environment, we've thought of everything so you don't have to.
            </Typography>

            {/* Feature Tabs */}
            <div className="space-y-4 mb-8">
              {parentFeatures.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  viewport={{ once: true }}
                  className={`p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 ${
                    activeTab === index 
                      ? 'border-blue-500 bg-blue-50' 
                      : 'border-gray-200 hover:border-gray-300 bg-white'
                  }`}
                  onClick={() => setActiveTab(index)}
                >
                  <div className="flex items-start space-x-4">
                    <div className={`w-12 h-12 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center text-white flex-shrink-0`}>
                      {getIconComponent(feature.icon)}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900 mb-2">{feature.title}</h4>
                      <p className="text-sm text-gray-600 mb-2">{feature.description}</p>
                      <p className="text-sm font-medium text-blue-600">{feature.benefit}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <Button size="lg" variant="primary" className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700">
              Explore Parent Features
            </Button>
          </motion.div>

          {/* Right Content - Visual */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Main Illustration */}
            <div className="relative bg-gradient-to-br from-blue-100 to-purple-100 rounded-3xl p-8 text-center">
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="text-6xl mb-6"
              >
                {'\ud83d\udc68\u200d\ud83d\udc69\u200d\ud83d\udc67\u200d\ud83d\udc66'}
              </motion.div>
              
              <Typography variant="h4" className="text-gray-900 mb-4">
                Join Thousands of Happy Families
              </Typography>
              
              <Typography variant="body" className="text-gray-700 mb-6">
                Parents and children learning together, growing together
              </Typography>

              {/* Floating Stats */}
              <div className="grid grid-cols-2 gap-4">
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.7 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-xl p-4 text-center"
                >
                  <div className="text-2xl font-bold text-blue-600 mb-1">10K+</div>
                  <div className="text-xs text-gray-600">Active Families</div>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.8 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-xl p-4 text-center"
                >
                  <div className="text-2xl font-bold text-green-600 mb-1">95%</div>
                  <div className="text-xs text-gray-600">Satisfaction</div>
                </motion.div>
              </div>
            </div>

            {/* Floating Elements */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.9 }}
              className="absolute -top-4 -right-4 w-16 h-16 bg-gradient-to-br from-green-500 to-blue-600 rounded-2xl flex items-center justify-center text-white shadow-xl"
            >
              <span className="text-xl font-bold">P</span>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 1 }}
              className="absolute -bottom-4 -left-4 w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center text-white shadow-xl"
            >
              <span className="text-lg">+</span>
            </motion.div>
          </motion.div>
        </div>

        {/* Testimonials Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="text-center mb-12">
            <Typography variant="h3" className="mb-4">
              What Parents Are Saying
            </Typography>
            <Typography variant="body" className="text-gray-600">
              Real stories from real families who have transformed their children's learning journey
            </Typography>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -8 }}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 border border-gray-100"
              >
                {/* Rating */}
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>

                {/* Content */}
                <Typography variant="body" className="text-gray-700 mb-4 italic">
                  "{testimonial.content}"
                </Typography>

                {/* Author */}
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">{testimonial.name}</div>
                    <div className="text-sm text-gray-500">{testimonial.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-3xl p-8 md:p-12 text-white">
            <Typography variant="h3" className="mb-4 text-white">
              Ready to Transform Your Child's Learning Journey?
            </Typography>
            <Typography variant="body" className="text-blue-100 mb-8 max-w-2xl mx-auto">
              Join thousands of parents who have already discovered the PaperBoat Academy difference. 
              Start your free trial today and see the results for yourself.
            </Typography>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="bg-white text-blue-600 hover:bg-gray-100">
                Start Your Free Trial
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
                Schedule Parent Demo
              </Button>
            </div>
          </div>
        </motion.div>
      </Container>
    </Section>
  )
}
