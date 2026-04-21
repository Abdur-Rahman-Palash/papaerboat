'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import Container from './ui/Container'
import Section from './ui/Section'
import Typography from './ui/Typography'
import Button from './ui/Button'

interface CourseCategory {
  title: string
  description: string
  icon: string
  href: string
  lessons?: number
  problems?: number
  level: string
  duration: string
  color: string
  gradient: string
}

export default function CourseCategories() {
  const [hoveredCategory, setHoveredCategory] = useState<number | null>(null)
  
  const categories: CourseCategory[] = [
    {
      title: 'Elementary Math',
      description: 'Build strong foundations with interactive lessons designed for young learners',
      icon: '1',
      href: '/elementary-math',
      lessons: 120,
      problems: 500,
      level: 'Beginner',
      duration: '3 months',
      color: 'from-blue-500 to-blue-600',
      gradient: 'from-blue-50 to-indigo-50'
    },
    {
      title: 'Middle School Math',
      description: 'Advance your mathematical thinking with comprehensive curriculum',
      icon: '2',
      href: '/middle-school-math',
      lessons: 150,
      problems: 750,
      level: 'Intermediate',
      duration: '4 months',
      color: 'from-purple-500 to-purple-600',
      gradient: 'from-purple-50 to-pink-50'
    },
    {
      title: 'High School Math',
      description: 'Master advanced concepts and prepare for college-level mathematics',
      icon: '3',
      href: '/high-school-math',
      lessons: 200,
      problems: 1000,
      level: 'Advanced',
      duration: '6 months',
      color: 'from-green-500 to-green-600',
      gradient: 'from-green-50 to-emerald-50'
    },
    {
      title: 'Calculus',
      description: 'Dive deep into differential and integral calculus with practical applications',
      icon: '4',
      href: '/calculus',
      lessons: 180,
      problems: 900,
      level: 'Expert',
      duration: '5 months',
      color: 'from-red-500 to-red-600',
      gradient: 'from-red-50 to-orange-50'
    },
    {
      title: 'Statistics',
      description: 'Learn data analysis and probability theory with real-world applications',
      icon: '5',
      href: '/statistics',
      lessons: 140,
      problems: 600,
      level: 'Intermediate',
      duration: '4 months',
      color: 'from-yellow-500 to-yellow-600',
      gradient: 'from-yellow-50 to-amber-50'
    },
    {
      title: 'Science & Math',
      description: 'Integrate mathematical concepts with scientific principles and experiments',
      icon: '6',
      href: '/science-math',
      lessons: 160,
      problems: 800,
      level: 'Intermediate',
      duration: '5 months',
      color: 'from-indigo-500 to-indigo-600',
      gradient: 'from-indigo-50 to-blue-50'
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
            className="inline-flex items-center space-x-2 bg-blue-100 text-blue-700 rounded-full px-4 py-2 mb-6"
          >
            <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
            <span className="text-sm font-semibold">6 Comprehensive Programs</span>
          </motion.div>

          <Typography variant="h2" className="mb-6">
            Explore Our
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
              Course Categories
            </span>
          </Typography>
          
          <Typography variant="body" className="text-xl text-gray-600 max-w-3xl mx-auto mb-12">
            Choose from our carefully designed programs that cater to every learning level, 
            from elementary basics to advanced mathematical concepts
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
              <div className="text-3xl font-bold text-gray-900 mb-1">950+</div>
              <div className="text-sm text-gray-500">Video Lessons</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900 mb-1">4,550+</div>
              <div className="text-sm text-gray-500">Practice Problems</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900 mb-1">100%</div>
              <div className="text-sm text-gray-500">Expert-Led</div>
            </div>
          </motion.div>
        </motion.div>

        {/* Course Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {categories.map((category, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              onHoverStart={() => setHoveredCategory(index)}
              onHoverEnd={() => setHoveredCategory(null)}
              className="relative group"
            >
              {/* Background Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient} rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
              
              {/* Card */}
              <div className="relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100">
                {/* Header */}
                <div className={`relative h-32 bg-gradient-to-br ${category.color} p-6`}>
                  <motion.div
                    animate={{ 
                      rotate: hoveredCategory === index ? 360 : 0,
                      scale: hoveredCategory === index ? 1.1 : 1
                    }}
                    transition={{ duration: 0.6 }}
                    className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center"
                  >
                    <span className="text-3xl font-bold text-white">{category.icon}</span>
                  </motion.div>
                  
                  {/* Floating Badge */}
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ 
                      opacity: hoveredCategory === index ? 1 : 0.8,
                      x: hoveredCategory === index ? 0 : 20
                    }}
                    className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm rounded-full px-3 py-1"
                  >
                    <span className="text-xs text-white font-medium">{category.level}</span>
                  </motion.div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <Typography variant="h4" className="mb-3 group-hover:text-blue-600 transition-colors">
                    {category.title}
                  </Typography>
                  
                  <Typography variant="body" className="text-gray-600 mb-4 line-clamp-2">
                    {category.description}
                  </Typography>

                  {/* Meta Info */}
                  <div className="flex items-center justify-between mb-4 text-sm text-gray-500">
                    <div className="flex items-center space-x-4">
                      <span className="flex items-center">
                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                        </svg>
                        {category.lessons} lessons
                      </span>
                      <span className="flex items-center">
                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {category.duration}
                      </span>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="mb-4">
                    <div className="flex justify-between text-xs text-gray-500 mb-1">
                      <span>Course Progress</span>
                      <span>0%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <motion.div
                        className={`h-2 rounded-full bg-gradient-to-r ${category.color}`}
                        initial={{ width: 0 }}
                        whileInView={{ width: '0%' }}
                        transition={{ duration: 1, delay: 0.5 }}
                      />
                    </div>
                  </div>

                  {/* CTA Button */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                  >
                    <Button
                      variant="outline"
                      className={`w-full group-hover:bg-gradient-to-r group-hover:${category.color} group-hover:text-white group-hover:border-transparent transition-all duration-300`}
                    >
                      Explore Course
                    </Button>
                  </motion.div>
                </div>
              </div>

              {/* Decorative Elements */}
              <motion.div
                className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                animate={{ 
                  scale: hoveredCategory === index ? [1, 1.2, 1] : 1,
                }}
                transition={{ duration: 2, repeat: hoveredCategory === index ? Infinity : 0 }}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-20"
        >
          <Typography variant="h3" className="mb-4">
            Not sure where to start?
          </Typography>
          <Typography variant="body" className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Take our free placement test to find the perfect course for your skill level and learning goals
          </Typography>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="primary" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
              Take Placement Test
            </Button>
            <Button size="lg" variant="outline">
              Browse All Courses
            </Button>
          </div>
        </motion.div>
      </Container>
    </Section>
  )
}
