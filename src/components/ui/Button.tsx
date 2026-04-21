'use client'

import { motion, MotionProps } from 'framer-motion'
import { forwardRef } from 'react'

interface ButtonProps extends Omit<MotionProps, 'whileHover' | 'whileTap'> {
  variant?: 'primary' | 'secondary' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  fullWidth?: boolean
  children: React.ReactNode
  disabled?: boolean
  onClick?: () => void
  type?: 'button' | 'submit' | 'reset'
  className?: string
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = '', variant = 'primary', size = 'md', fullWidth = false, children, disabled = false, onClick, type = 'button', ...props }, ref) => {
    const baseClasses = 'inline-flex items-center justify-center rounded-full font-semibold transition-all duration-200 focus-ring disabled:opacity-50 disabled:cursor-not-allowed'
    
    const variants = {
      primary: 'bg-blue-600 text-white hover:bg-blue-700 shadow-md hover:shadow-lg disabled:hover:bg-blue-600',
      secondary: 'bg-gray-100 text-gray-900 hover:bg-gray-200 disabled:hover:bg-gray-100',
      outline: 'border-2 border-blue-600 text-blue-600 hover:bg-blue-50 disabled:hover:bg-transparent disabled:border-gray-400 disabled:text-gray-400'
    }
    
    const sizes = {
      sm: 'px-4 py-2 text-sm',
      md: 'px-6 py-3 text-base',
      lg: 'px-8 py-4 text-lg'
    }
    
    const widthClass = fullWidth ? 'w-full' : ''
    
    const classes = `${baseClasses} ${variants[variant]} ${sizes[size]} ${widthClass} ${className}`
    
    return (
      <motion.button
        whileHover={disabled ? {} : { scale: 1.02 }}
        whileTap={disabled ? {} : { scale: 0.98 }}
        className={classes}
        ref={ref}
        disabled={disabled}
        onClick={onClick}
        type={type}
        {...props}
      >
        {children}
      </motion.button>
    )
  }
)

Button.displayName = 'Button'

export default Button
