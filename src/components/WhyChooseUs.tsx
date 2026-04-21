'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import Container from './ui/Container'
import Section from './ui/Section'
import Typography from './ui/Typography'
import Button from './ui/Button'

interface Feature {
  icon: string
  title: string
  description: string
  stats?: string
  color: string
  gradient: string
}

export default function WhyChooseUs() {
  const [hoveredFeature, setHoveredFeature] = useState<number | null>(null)
  
  const features: Feature[] = [
    {
      icon: 'brain',
      title: 'AI-Powered Learning',
      description: 'Personalized learning paths that adapt to your child\'s pace and style, ensuring optimal understanding and retention.',
      stats: '95% Success Rate',
      color: 'from-purple-500 to-purple-600',
      gradient: 'from-purple-50 to-indigo-50'
    },
    {
      icon: 'video',
      title: 'Interactive Video Lessons',
      description: 'Engaging video content with quizzes, exercises, and real-time feedback to keep students motivated and involved.',
      stats: '10,000+ Videos',
      color: 'from-blue-500 to-blue-600',
      gradient: 'from-blue-50 to-cyan-50'
    },
    {
      icon: 'chart',
      title: 'Progress Tracking',
      description: 'Comprehensive analytics for parents and students to monitor growth, identify strengths, and target areas for improvement.',
      stats: 'Real-time Updates',
      color: 'from-green-500 to-green-600',
      gradient: 'from-green-50 to-emerald-50'
    },
    {
      icon: 'users',
      title: 'Expert Instructors',
      description: 'Learn from certified educators with years of experience in making mathematics accessible and enjoyable for all students.',
      stats: '50+ Expert Teachers',
      color: 'from-orange-500 to-orange-600',
      gradient: 'from-orange-50 to-yellow-50'
    },
    {
      icon: 'shield',
      title: 'Safe Learning Environment',
      description: 'Kid-friendly platform with parental controls, moderated content, and a focus on creating a positive educational experience.',
      stats: '100% Safe',
      color: 'from-red-500 to-red-600',
      gradient: 'from-red-50 to-pink-50'
    },
    {
      icon: 'clock',
      title: 'Flexible Schedule',
      description: 'Learn anytime, anywhere with our mobile-friendly platform that fits perfectly into your family\'s busy lifestyle.',
      stats: '24/7 Access',
      color: 'from-indigo-500 to-indigo-600',
      gradient: 'from-indigo-50 to-purple-50'
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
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
      brain: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ),
      video: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
        </svg>
      ),
      chart: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      users: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      ),
      shield: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      clock: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    }
    return iconMap[iconName] || iconMap.brain
  }

  return (
    <Section className="py-24 bg-gradient-to-br from-gray-50 via-white to-blue-50">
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
            className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 rounded-full px-4 py-2 mb-6"
          >
            <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
            <span className="text-sm font-semibold">Why We're Different</span>
          </motion.div>

          <Typography variant="h2" className="mb-6">
            Why Choose
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
              PaperBoat Academy?
            </span>
          </Typography>
          
          <Typography variant="body" className="text-xl text-gray-600 max-w-3xl mx-auto mb-12">
            We combine cutting-edge technology with proven teaching methods to create 
            an unparalleled learning experience that adapts to every child's unique needs
          </Typography>

          {/* Trust Indicators */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="flex flex-wrap justify-center gap-12 mb-16"
          >
            <div className="text-center">
              <div className="text-4xl font-bold text-gray-900 mb-2">10K+</div>
              <div className="text-sm text-gray-500">Happy Students</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-gray-900 mb-2">4.9/5</div>
              <div className="text-sm text-gray-500">Parent Rating</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-gray-900 mb-2">98%</div>
              <div className="text-sm text-gray-500">Improvement Rate</div>
            </div>
          </motion.div>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              onHoverStart={() => setHoveredFeature(index)}
              onHoverEnd={() => setHoveredFeature(null)}
              className="relative group"
            >
              {/* Background Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
              
              {/* Card */}
              <div className="relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 h-full">
                {/* Icon Section */}
                <div className={`relative p-6 bg-gradient-to-br ${feature.color}`}>
                  <motion.div
                    animate={{ 
                      rotate: hoveredFeature === index ? [0, 10, -10, 0] : 0,
                      scale: hoveredFeature === index ? 1.1 : 1
                    }}
                    transition={{ duration: 0.6 }}
                    className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center text-white"
                  >
                    {getIconComponent(feature.icon)}
                  </motion.div>
                  
                  {/* Stats Badge */}
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ 
                      opacity: hoveredFeature === index ? 1 : 0.9,
                      x: hoveredFeature === index ? 0 : 20
                    }}
                    className="absolute top-6 right-6 bg-white/20 backdrop-blur-sm rounded-full px-3 py-1"
                  >
                    <span className="text-xs text-white font-medium">{feature.stats}</span>
                  </motion.div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <Typography variant="h3" className="mb-4 group-hover:text-blue-600 transition-colors">
                    {feature.title}
                  </Typography>
                  
                  <Typography variant="body" className="text-gray-600 leading-relaxed mb-6">
                    {feature.description}
                  </Typography>

                  {/* Learn More Link */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                  >
                    <button className={`flex items-center space-x-2 text-blue-600 font-medium hover:text-blue-700 transition-colors group/link`}>
                      <span>Learn more</span>
                      <motion.svg
                        animate={{ x: hoveredFeature === index ? 4 : 0 }}
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </motion.svg>
                    </button>
                  </motion.div>
                </div>
              </div>

              {/* Decorative Elements */}
              <motion.div
                className="absolute -top-2 -right-2 w-4 h-4 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                animate={{ 
                  scale: hoveredFeature === index ? [1, 1.5, 1] : 1,
                }}
                transition={{ duration: 2, repeat: hoveredFeature === index ? Infinity : 0 }}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Comparison Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="bg-white rounded-3xl shadow-xl p-8 md:p-12 border border-gray-100"
        >
          <div className="text-center mb-12">
            <Typography variant="h3" className="mb-4">
              How We Compare to Traditional Tutoring
            </Typography>
            <Typography variant="body" className="text-gray-600">
              See why parents and students choose PaperBoat Academy over conventional learning methods
            </Typography>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl font-bold">PBA</span>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">PaperBoat Academy</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>24/7 Access</li>
                <li>$10/month</li>
                <li>AI-Powered</li>
                <li>Progress Tracking</li>
              </ul>
            </div>
            
            <div className="flex items-center justify-center">
              <div className="text-4xl text-gray-300 font-bold">VS</div>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-gray-200 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-gray-500 text-2xl font-bold">TT</span>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Traditional Tutoring</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>Fixed Schedule</li>
                <li>$50+/hour</li>
                <li>Manual Methods</li>
                <li>Limited Feedback</li>
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <Typography variant="h3" className="mb-4">
            Ready to Transform Your Child's Learning?
          </Typography>
          <Typography variant="body" className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Join thousands of families who have already discovered the PaperBoat Academy difference
          </Typography>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="primary" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
              Start Free Trial
            </Button>
            <Button size="lg" variant="outline">
              Schedule Demo
            </Button>
          </div>
        </motion.div>
      </Container>
    </Section>
  )
}
