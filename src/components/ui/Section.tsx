import { ReactNode } from 'react'

interface SectionProps {
  children: ReactNode
  className?: string
  padding?: 'sm' | 'md' | 'lg'
  background?: 'white' | 'gray' | 'blue'
}

export default function Section({ 
  children, 
  className = '', 
  padding = 'md',
  background = 'white' 
}: SectionProps) {
  const paddings = {
    sm: 'section-padding-sm',
    md: 'section-padding',
    lg: 'section-padding-lg'
  }
  
  const backgrounds = {
    white: 'bg-white',
    gray: 'bg-gray-50',
    blue: 'bg-blue-50'
  }
  
  return (
    <section className={`${paddings[padding]} ${backgrounds[background]} ${className}`}>
      {children}
    </section>
  )
}
