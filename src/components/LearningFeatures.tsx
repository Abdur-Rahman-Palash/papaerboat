'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import Container from './ui/Container'
import Section from './ui/Section'
import Typography from './ui/Typography'
import Button from './ui/Button'

interface LearningFeature {
  icon: string
  title: string
  description: string
  details: string[]
  image: string
  color: string
  gradient: string
  stats?: { label: string; value: string }
}

export default function LearningFeatures() {
  const [activeFeature, setActiveFeature] = useState(0)
  
  const features: LearningFeature[] = [
    {
      icon: 'refresh-ccw',
      title: 'Recap Lessons',
      description: 'Reinforce learning with bite-sized review sessions',
      details: [
        'Smart repetition algorithm',
        'Personalized review schedules',
        'Spaced repetition techniques',
        'Quick 5-minute refreshers'
      ],
      image: 'brain',
      color: 'from-blue-500 to-blue-600',
      gradient: 'from-blue-50 to-cyan-50',
      stats: { label: 'Retention Rate', value: '92%' }
    },
    {
      icon: 'video',
      title: 'Interactive Videos',
      description: 'Engaging video content with quizzes and exercises',
      details: [
        'HD quality video lessons',
        'In-video quizzes and polls',
        'Interactive transcripts',
        'Variable playback speed'
      ],
      image: 'play-circle',
      color: 'from-purple-500 to-purple-600',
      gradient: 'from-purple-50 to-pink-50',
      stats: { label: 'Video Library', value: '10,000+' }
    },
    {
      icon: 'target',
      title: 'Practice Problems',
      description: 'Master concepts with adaptive problem sets',
      details: [
        'AI-powered difficulty adjustment',
        'Step-by-step solutions',
        'Hint system for struggling',
        'Unlimited practice questions'
      ],
      image: 'target',
      color: 'from-green-500 to-green-600',
      gradient: 'from-green-50 to-emerald-50',
      stats: { label: 'Problems Solved', value: '5M+' }
    },
    {
      icon: 'award',
      title: 'Achievement System',
      description: 'Stay motivated with rewards and recognition',
      details: [
        'Learning streaks and badges',
        'Progress certificates',
        'Leaderboard competitions',
        'Parent dashboard access'
      ],
      image: 'trophy',
      color: 'from-orange-500 to-orange-600',
      gradient: 'from-orange-50 to-yellow-50',
      stats: { label: 'Badges Earned', value: '50K+' }
    },
    {
      icon: 'users',
      title: 'Live Sessions',
      description: 'Connect with teachers and peers in real-time',
      details: [
        'Weekly group sessions',
        '1-on-1 office hours',
        'Study group matching',
        'Parent-teacher conferences'
      ],
      image: 'users',
      color: 'from-red-500 to-red-600',
      gradient: 'from-red-50 to-rose-50',
      stats: { label: 'Sessions/Week', value: '200+' }
    },
    {
      icon: 'download',
      title: 'Offline Access',
      description: 'Learn anywhere with downloadable content',
      details: [
        'Download video lessons',
        'Offline practice mode',
        'Sync progress when online',
        'Mobile app available'
      ],
      image: 'download',
      color: 'from-indigo-500 to-indigo-600',
      gradient: 'from-indigo-50 to-blue-50',
      stats: { label: 'Downloads', value: '1M+' }
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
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
      'refresh-ccw': (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
      ),
      'video': (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
        </svg>
      ),
      'target': (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      'award': (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
        </svg>
      ),
      'users': (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      'download': (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10" />
        </svg>
      )
    }
    return iconMap[iconName] || iconMap['refresh-ccw']
  }

  
  return (
    <Section className="py-24 bg-gradient-to-b from-gray-50 to-white">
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
            className="inline-flex items-center space-x-2 bg-gradient-to-r from-purple-100 to-blue-100 text-purple-700 rounded-full px-4 py-2 mb-6"
          >
            <span className="w-2 h-2 bg-purple-500 rounded-full animate-pulse" />
            <span className="text-sm font-semibold">Advanced Learning Tools</span>
          </motion.div>

          <Typography variant="h2" className="mb-6">
            Comprehensive
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600">
              Learning Features
            </span>
          </Typography>
          
          <Typography variant="body" className="text-xl text-gray-600 max-w-3xl mx-auto mb-12">
            Our platform combines cutting-edge technology with proven teaching methods to create 
            an engaging, effective, and personalized learning experience for every student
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
              <div className="text-3xl font-bold text-gray-900 mb-1">15+</div>
              <div className="text-sm text-gray-500">Learning Tools</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900 mb-1">AI-Powered</div>
              <div className="text-sm text-gray-500">Personalization</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900 mb-1">24/7</div>
              <div className="text-sm text-gray-500">Access</div>
            </div>
          </motion.div>
        </motion.div>

        {/* Feature Tabs and Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Left - Feature Tabs */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <Typography variant="h3" className="mb-8">
              Explore Our Learning Suite
            </Typography>

            <div className="space-y-4">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  viewport={{ once: true }}
                  className={`p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 ${
                    activeFeature === index 
                      ? 'border-purple-500 bg-purple-50' 
                      : 'border-gray-200 hover:border-gray-300 bg-white'
                  }`}
                  onClick={() => setActiveFeature(index)}
                >
                  <div className="flex items-start space-x-4">
                    <div className={`w-12 h-12 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center text-white flex-shrink-0`}>
                      {getIconComponent(feature.icon)}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900 mb-2">{feature.title}</h4>
                      <p className="text-sm text-gray-600">{feature.description}</p>
                      {feature.stats && (
                        <div className="mt-2 flex items-center space-x-2">
                          <span className="text-xs font-semibold text-purple-600">{feature.stats.value}</span>
                          <span className="text-xs text-gray-500">{feature.stats.label}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right - Feature Details */}
          <motion.div
            key={activeFeature}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="relative"
          >
            <div className={`bg-gradient-to-br ${features[activeFeature].gradient} rounded-3xl p-8 text-center`}>
              {/* Main Visual */}
              <motion.div
                animate={{ 
                  scale: [1, 1.1, 1],
                  rotate: [0, 5, -5, 0]
                }}
                transition={{ duration: 4, repeat: Infinity }}
                className="w-24 h-24 bg-gradient-to-br from-purple-500 to-blue-600 rounded-2xl flex items-center justify-center text-white text-4xl font-bold mb-6 mx-auto"
              >
                {features[activeFeature].title.charAt(0)}
              </motion.div>
              
              <Typography variant="h4" className="text-gray-900 mb-4">
                {features[activeFeature].title}
              </Typography>
              
              <Typography variant="body" className="text-gray-700 mb-6">
                {features[activeFeature].description}
              </Typography>

              {/* Feature Details */}
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 text-left">
                <h5 className="font-semibold text-gray-900 mb-4">Key Features:</h5>
                <ul className="space-y-2">
                  {features[activeFeature].details.map((detail, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
                      className="flex items-center space-x-2 text-sm text-gray-700"
                    >
                      <svg className="w-4 h-4 text-green-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span>{detail}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>

              {/* Stats Badge */}
              {features[activeFeature].stats && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.7 }}
                  className="absolute -top-4 -right-4 bg-gradient-to-br from-purple-600 to-blue-600 text-white rounded-2xl px-4 py-2 shadow-xl"
                >
                  <div className="text-2xl font-bold">{features[activeFeature].stats.value}</div>
                  <div className="text-xs">{features[activeFeature].stats.label}</div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>

        {/* Feature Grid */}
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
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 border border-gray-100"
            >
              <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center text-white mb-4`}>
                {getIconComponent(feature.icon)}
              </div>
              
              <Typography variant="h4" className="mb-3">{feature.title}</Typography>
              <Typography variant="body" className="text-gray-600 mb-4">
                {feature.description}
              </Typography>
              
              {feature.stats && (
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <span className="text-sm font-semibold text-gray-900">{feature.stats.label}</span>
                  <span className="text-lg font-bold text-purple-600">{feature.stats.value}</span>
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-3xl p-8 md:p-12 text-white">
            <Typography variant="h3" className="mb-4 text-white">
              Experience the Future of Learning
            </Typography>
            <Typography variant="body" className="text-purple-100 mb-8 max-w-2xl mx-auto">
              Our comprehensive learning suite provides everything your child needs to succeed in mathematics 
              and beyond. Start your free trial today and see the difference.
            </Typography>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="bg-white text-purple-600 hover:bg-gray-100">
                Try All Features Free
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-purple-600">
                Watch Feature Demo
              </Button>
            </div>
          </div>
        </motion.div>
      </Container>
    </Section>
  )
}
