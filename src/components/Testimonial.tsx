'use client'

import { motion } from 'framer-motion'
import Typography from './ui/Typography'

interface TestimonialProps {
  quote: string
  author: string
  role?: string
}

export default function Testimonial({ quote, author, role }: TestimonialProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300"
    >
      <Typography variant="body" className="text-gray-700 mb-4 italic">
        "{quote}"
      </Typography>
      <Typography variant="caption" as="cite" className="not-italic">
        <span className="font-semibold text-gray-900">{author}</span>
        {role && <span className="text-gray-600"> - {role}</span>}
      </Typography>
    </motion.div>
  )
}
