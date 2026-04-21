'use client'

import { motion } from 'framer-motion'
import Typography from './ui/Typography'

interface FeatureBlockProps {
  icon: string
  title: string
  description: string
}

export default function FeatureBlock({ icon, title, description }: FeatureBlockProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="text-center"
    >
      <div className="text-6xl mb-6 flex justify-center">{icon}</div>
      <Typography variant="h3" className="mb-4">{title}</Typography>
      <Typography variant="body">{description}</Typography>
    </motion.div>
  )
}
