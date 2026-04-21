'use client'

import { motion } from 'framer-motion'
import Container from './ui/Container'
import Typography from './ui/Typography'
import Button from './ui/Button'

export default function Hero() {
  return (
    <section className="bg-gradient-to-b from-white to-gray-50 section-padding-lg">
      <Container>
        <motion.div 
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Typography variant="h1" className="mb-6">
            Where your child starts a beautiful future
          </Typography>
          <Typography variant="body" className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
            By mastering Mathematics with vivid video lessons
          </Typography>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="primary">
              Start your 4 weeks free
            </Button>
            <Button size="lg" variant="outline">
              Explore Courses
            </Button>
          </div>
        </motion.div>
      </Container>
    </section>
  )
}
