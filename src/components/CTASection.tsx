'use client'

import { motion } from 'framer-motion'
import Container from './ui/Container'
import Typography from './ui/Typography'
import Button from './ui/Button'

interface CTASectionProps {
  title?: string
  subtitle?: string
  buttonText?: string
  variant?: 'primary' | 'secondary'
}

export default function CTASection({ 
  title = "Start your free month today", 
  subtitle = "Join thousands of students mastering mathematics",
  buttonText = "Start your free month",
  variant = 'primary'
}: CTASectionProps) {
  const bgClass = variant === 'primary' 
    ? 'bg-blue-600 text-white' 
    : 'bg-gray-50 text-gray-900'
  
  const buttonVariant = variant === 'primary' ? 'secondary' : 'primary'

  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className={`${bgClass} section-padding`}
    >
      <Container size="md">
        <div className="text-center">
          <Typography variant="h2" className={`mb-4 ${variant === 'primary' ? 'text-white' : 'text-gray-900'}`}>
            {title}
          </Typography>
          <Typography 
            variant="body" 
            className={`text-xl mb-8 ${variant === 'primary' ? 'text-blue-100' : 'text-gray-600'}`}
          >
            {subtitle}
          </Typography>
          <Button size="lg" variant={buttonVariant}>
            {buttonText}
          </Button>
        </div>
      </Container>
    </motion.section>
  )
}
