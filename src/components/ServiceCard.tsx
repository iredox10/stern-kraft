import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import React from 'react'

export function ServiceCard({ title, description, icon, image }: { title: string, description: string, icon: React.ReactNode, image: string }) {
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
      className="relative feature-card h-[380px] rounded-2xl overflow-hidden flex flex-col items-start gap-4 transition-colors duration-300 group cursor-pointer shadow-lg hover:shadow-2xl"
    >
      {/* Background that acts as base color */}
      <div className="absolute inset-0 bg-[var(--foam)] transition-colors duration-500 group-hover:bg-black"></div>
      
      {/* Background Image Reveal */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-0 group-hover:opacity-100 scale-100 group-hover:scale-110 transition-all duration-700 ease-out z-0"
        style={{ backgroundImage: `url('${image}')` }}
      ></div>
      
      {/* Gradient Overlay so text remains visible when image reveals */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0"></div>

      {/* Glare Effect */}
      <motion.div
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 mix-blend-overlay"
        style={{
          background: useTransform(
            () => `radial-gradient(circle at ${glareX.get()} ${glareY.get()}, rgba(255,255,255,0.4) 0%, transparent 60%)`
          )
        }}
      />
      
      {/* Content moved forward in Z-space */}
      <div className="relative z-10 p-8 h-full flex flex-col justify-end w-full">
        <div 
          className="mb-auto p-4 bg-[var(--bg-base)] text-[var(--sea-ink)] group-hover:bg-white/10 group-hover:text-white group-hover:backdrop-blur-md self-start rounded-xl shadow-sm transition-all duration-500 transform" 
          style={{ transform: "translateZ(30px)" }}
        >
          {icon}
        </div>
        
        <h3 
          className="font-bold text-2xl mb-2 text-[var(--sea-ink)] group-hover:text-white transition-colors duration-500 transform" 
          style={{ transform: "translateZ(20px)" }}
        >
          {title}
        </h3>
        
        <p 
          className="text-[var(--sea-ink-soft)] group-hover:text-white/80 leading-relaxed transition-colors duration-500 transform" 
          style={{ transform: "translateZ(10px)" }}
        >
          {description}
        </p>
      </div>
    </motion.div>
  )
}
