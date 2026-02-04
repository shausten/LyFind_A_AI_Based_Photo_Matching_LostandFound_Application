import { ReactNode } from 'react'

interface PremiumCardProps {
  children: ReactNode
  className?: string
  hover?: boolean
  gradient?: boolean
}

export function PremiumCard({
  children,
  className = '',
  hover = true,
  gradient = false,
}: PremiumCardProps) {
  return (
    <div
      className={`glass-card ${
        hover ? 'hover:bg-white/45 hover:shadow-2xl hover:scale-[1.02]' : ''
      } transition-all duration-500 group ${className}`}
      style={{
        backgroundImage: gradient
          ? 'linear-gradient(135deg, rgba(167, 139, 250, 0.1) 0%, rgba(251, 146, 60, 0.08) 100%)'
          : undefined,
      }}
    >
      {children}
    </div>
  )
}

export function PremiumCardHeader({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <div className="absolute inset-0 bg-gradient-to-r from-violet-400/10 to-orange-400/10 blur-3xl" />
      <div className="relative">{children}</div>
    </div>
  )
}

export function PremiumCardBody({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`space-y-4 ${className}`}>{children}</div>
}

export function PremiumCardFooter({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`pt-4 border-t border-white/20 ${className}`}
      style={{
        backgroundImage: 'linear-gradient(180deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%)',
      }}
    >
      {children}
    </div>
  )
}
