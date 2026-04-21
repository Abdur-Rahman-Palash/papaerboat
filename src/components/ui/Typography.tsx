import { ReactNode } from 'react'

interface TypographyProps {
  children: ReactNode
  variant?: 'h1' | 'h2' | 'h3' | 'h4' | 'body' | 'caption'
  className?: string
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span' | 'cite'
}

export default function Typography({ 
  children, 
  variant = 'body', 
  className = '', 
  as: Component = 'p'
}: TypographyProps) {
  const variants = {
    h1: 'text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight',
    h2: 'text-3xl md:text-4xl font-bold text-gray-900 leading-tight',
    h3: 'text-2xl font-bold text-gray-900 leading-tight',
    h4: 'text-xl font-semibold text-gray-900 leading-tight',
    body: 'text-base text-gray-600 leading-relaxed',
    caption: 'text-sm text-gray-500 leading-relaxed'
  }
  
  const combinedClassName = `${variants[variant]} ${className}`
  
  if (Component === 'h1') {
    return <h1 className={combinedClassName}>{children}</h1>
  }
  if (Component === 'h2') {
    return <h2 className={combinedClassName}>{children}</h2>
  }
  if (Component === 'h3') {
    return <h3 className={combinedClassName}>{children}</h3>
  }
  if (Component === 'h4') {
    return <h4 className={combinedClassName}>{children}</h4>
  }
  if (Component === 'span') {
    return <span className={combinedClassName}>{children}</span>
  }
  if (Component === 'cite') {
    return <cite className={combinedClassName}>{children}</cite>
  }
  
  return <p className={combinedClassName}>{children}</p>
}
