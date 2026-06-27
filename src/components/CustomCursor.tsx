import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)
  const [isClicking, setIsClicking] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
      if (!isVisible) setIsVisible(true)
    }

    const handleMouseLeave = () => setIsVisible(false)
    const handleMouseEnter = () => setIsVisible(true)
    
    const handleMouseDown = () => setIsClicking(true)
    const handleMouseUp = () => setIsClicking(false)

    window.addEventListener('mousemove', updateMousePosition)
    window.addEventListener('mouseleave', handleMouseLeave)
    window.addEventListener('mouseenter', handleMouseEnter)
    window.addEventListener('mousedown', handleMouseDown)
    window.addEventListener('mouseup', handleMouseUp)

    // Elements that trigger hover state
    const handleElementHover = () => setIsHovering(true)
    const handleElementLeave = () => setIsHovering(false)

    // Add listeners to all interactive elements
    const attachHoverListeners = () => {
      const interactables = document.querySelectorAll('a, button, input, select, textarea, [role="button"], .feature-card')
      interactables.forEach(el => {
        el.addEventListener('mouseenter', handleElementHover)
        el.addEventListener('mouseleave', handleElementLeave)
      })
    }

    // Initial attachment
    attachHoverListeners()

    // Mutation observer to handle dynamically added elements
    const observer = new MutationObserver((mutations) => {
      let shouldReattach = false
      mutations.forEach(mutation => {
        if (mutation.addedNodes.length > 0) shouldReattach = true
      })
      if (shouldReattach) {
        attachHoverListeners()
      }
    })

    observer.observe(document.body, { childList: true, subtree: true })

    return () => {
      window.removeEventListener('mousemove', updateMousePosition)
      window.removeEventListener('mouseleave', handleMouseLeave)
      window.removeEventListener('mouseenter', handleMouseEnter)
      window.removeEventListener('mousedown', handleMouseDown)
      window.removeEventListener('mouseup', handleMouseUp)
      observer.disconnect()
      
      const interactables = document.querySelectorAll('a, button, input, select, textarea, [role="button"], .feature-card')
      interactables.forEach(el => {
        el.removeEventListener('mouseenter', handleElementHover)
        el.removeEventListener('mouseleave', handleElementLeave)
      })
    }
  }, [isVisible])

  // Don't render on mobile devices
  if (typeof window !== 'undefined' && window.innerWidth < 768) return null
  if (!isVisible) return null

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 w-4 h-4 bg-[var(--lagoon)] rounded-full pointer-events-none z-[100] mix-blend-difference"
        animate={{
          x: mousePosition.x - 8,
          y: mousePosition.y - 8,
          scale: isClicking ? 0.8 : isHovering ? 0 : 1,
          opacity: isHovering ? 0 : 1
        }}
        transition={{ type: "spring", stiffness: 500, damping: 28, mass: 0.5 }}
      />
      <motion.div
        className="fixed top-0 left-0 w-12 h-12 border border-[var(--lagoon)] rounded-full pointer-events-none z-[99]"
        animate={{
          x: mousePosition.x - 24,
          y: mousePosition.y - 24,
          scale: isClicking ? 0.9 : isHovering ? 1.5 : 1,
          backgroundColor: isHovering ? 'rgba(96, 215, 207, 0.1)' : 'transparent',
          borderColor: isHovering ? 'transparent' : 'var(--lagoon)'
        }}
        transition={{ type: "spring", stiffness: 250, damping: 20, mass: 0.8 }}
      />
    </>
  )
}
