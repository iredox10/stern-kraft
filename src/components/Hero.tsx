import { Link } from '@tanstack/react-router'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

export function Hero() {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  })

  const y1 = useTransform(scrollYProgress, [0, 1], [0, 150])
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -100])
  const y3 = useTransform(scrollYProgress, [0, 1], [0, 200])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  const textVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.15,
        duration: 0.8,
        ease: [0.2, 0.65, 0.3, 0.9]
      }
    })
  }

  return (
    <section ref={containerRef} className="relative overflow-hidden pt-20 pb-28 md:pt-32 md:pb-40 min-h-[85vh] flex flex-col justify-center">
      {/* Video Placeholder */}
      <div className="absolute inset-0 z-0 opacity-10 dark:opacity-[0.05] mix-blend-multiply dark:mix-blend-screen pointer-events-none">
        <div className="w-full h-full bg-[var(--lagoon)]/20 animate-pulse flex items-center justify-center">
          <p className="text-[var(--sea-ink-soft)] font-bold tracking-widest">[ VIDEO PLACEHOLDER ]</p>
        </div>
        {/* Drop your video here when ready: */}
        {/* <video autoPlay loop muted playsInline className="w-full h-full object-cover">
              <source src="/assets/hero-loop.mp4" type="video/mp4" />
            </video> */}
      </div>

      <div className="page-wrap relative z-10 flex flex-col items-center text-center">
        <h1 className="display-title text-4xl md:text-6xl lg:text-7xl font-bold text-[var(--sea-ink)] max-w-4xl tracking-tight leading-[1.1]">
          <motion.span custom={0} initial="hidden" animate="visible" variants={textVariants} className="inline-block">DESIGNING </motion.span>{' '}
          <motion.span custom={1} initial="hidden" animate="visible" variants={textVariants} className="inline-block text-[var(--lagoon-deep)] italic">SPACES.</motion.span> <br className="hidden md:block"/>
          <motion.span custom={2} initial="hidden" animate="visible" variants={textVariants} className="inline-block">BUILDING </motion.span>{' '}
          <motion.span custom={3} initial="hidden" animate="visible" variants={textVariants} className="inline-block text-[var(--palm)] italic">FUTURES.</motion.span>
        </h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="mt-6 text-lg md:text-xl text-[var(--sea-ink-soft)] max-w-2xl"
        >
          We bring extraordinary architectural visions to life through innovative structural and interior design.
        </motion.p>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="mt-10 flex flex-wrap gap-4 justify-center"
        >
          <a href="#services" className="demo-button !px-8 !py-4 text-base shadow-xl">
            Explore Services
          </a>
          <a href="#portfolio" className="demo-button demo-button-secondary !px-8 !py-4 text-base backdrop-blur-md">
            View Portfolio
          </a>
        </motion.div>
      </div>
      
      {/* Decorative Floating Images with Parallax */}
      <motion.div style={{ opacity }} className="absolute inset-0 pointer-events-none z-0 overflow-hidden opacity-30 dark:opacity-20 mix-blend-multiply dark:mix-blend-lighten">
        <motion.div style={{ y: y1 }} className="absolute -top-10 -right-20 w-[400px] h-[300px] bg-[url('/assets/images/IMG_0335.jpeg')] bg-cover bg-center rounded-3xl rotate-12 blur-[2px] shadow-2xl"></motion.div>
        <motion.div style={{ y: y2 }} className="absolute top-40 -left-32 w-[350px] h-[250px] bg-[url('/assets/images/58f4273efe29766089433cf70c532199.jpeg')] bg-cover bg-center rounded-[3rem] -rotate-6 blur-[3px] shadow-2xl"></motion.div>
        <motion.div style={{ y: y3 }} className="absolute -bottom-20 right-10 w-[450px] h-[250px] bg-[url('/assets/images/992496a7ccbd976162a0a2df85e495f2.jpeg')] bg-cover bg-center rounded-2xl rotate-3 blur-[2px] shadow-2xl"></motion.div>
      </motion.div>
    </section>
  )
}
