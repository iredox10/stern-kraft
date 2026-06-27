import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import React from 'react'

export function ServiceCard({ title, description, icon }: { title: string, description: string, icon: React.ReactNode }) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  // Smooth out the motion values
  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 20 })
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 20 })

  // Map mouse position to rotation
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"])
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"])
  
  // Calculate glare/light reflection based on mouse position
  const glareX = useTransform(mouseXSpring, [-0.5, 0.5], ["100%", "0%"])
  const glareY = useTransform(mouseYSpring, [-0.5, 0.5], ["100%", "0%"])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    
    // Normalize coordinates from -0.5 to 0.5
    const width = rect.width
    const height = rect.height
    
    const mouseX = e.clientX - rect.left
    const mouseY = e.clientY - rect.top
    
    const xPct = mouseX / width - 0.5
    const yPct = mouseY / height - 0.5
    
    x.set(xPct)
    y.set(yPct)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative feature-card rounded-2xl p-8 flex flex-col items-start gap-4 transition-colors duration-300 group"
    >
      {/* Glare Effect */}
      <motion.div
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 mix-blend-overlay"
        style={{
          background: useTransform(
            () => `radial-gradient(circle at ${glareX.get()} ${glareY.get()}, rgba(255,255,255,0.4) 0%, transparent 60%)`
          )
        }}
      />
      
      {/* Content moved forward in Z-space */}
      <div className="p-3 bg-[var(--lagoon)]/10 text-[var(--lagoon-deep)] rounded-xl border border-[var(--lagoon)]/20 transform" style={{ transform: "translateZ(30px)" }}>
        {icon}
      </div>
      <h3 className="font-bold text-xl text-[var(--sea-ink)] transform" style={{ transform: "translateZ(20px)" }}>{title}</h3>
      <p className="text-[var(--sea-ink-soft)] leading-relaxed transform" style={{ transform: "translateZ(10px)" }}>
        {description}
      </p>
    </motion.div>
  )
}
