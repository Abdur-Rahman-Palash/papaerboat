'use client'

import { motion } from 'framer-motion'
import Typography from './ui/Typography'
import Button from './ui/Button'

export default function PricingBox() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 text-white text-center max-w-md mx-auto"
    >
      <Typography variant="h3" className="mb-4 text-white">Complete Access</Typography>
      <div className="text-5xl font-bold mb-4">$10<span className="text-xl">/month</span></div>
      <Typography variant="body" className="text-blue-100 mb-6">
        The price of 2 cups of coffee for entire K12 math curriculum
      </Typography>
      <Button variant="secondary" fullWidth className="bg-white text-blue-600 hover:bg-gray-100">
        Start your free month
      </Button>
      <ul className="mt-6 space-y-2 text-left">
        <li className="flex items-center">
          <svg className="w-5 h-5 mr-2 text-green-300" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
          All courses included
        </li>
        <li className="flex items-center">
          <svg className="w-5 h-5 mr-2 text-green-300" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
          Unlimited video lessons
        </li>
        <li className="flex items-center">
          <svg className="w-5 h-5 mr-2 text-green-300" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
          Practice problems
        </li>
        <li className="flex items-center">
          <svg className="w-5 h-5 mr-2 text-green-300" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
          Cancel anytime
        </li>
      </ul>
    </motion.div>
  )
}
