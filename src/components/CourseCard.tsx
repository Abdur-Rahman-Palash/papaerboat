'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Typography from './ui/Typography'

interface CourseCardProps {
  title: string
  description: string
  icon: string
  href: string
  lessons?: number
  problems?: number
}

export default function CourseCard({ title, description, icon, href, lessons, problems }: CourseCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.98 }}
      className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 group"
    >
      <Link href={href} className="block p-6 h-full">
        <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">{icon}</div>
        <Typography variant="h4" className="mb-2">{title}</Typography>
        <Typography variant="body" className="mb-4">{description}</Typography>
        {lessons && problems && (
          <Typography variant="caption" className="flex gap-4">
            <span>{lessons} lessons</span>
            <span>{problems} problems</span>
          </Typography>
        )}
      </Link>
    </motion.div>
  )
}
