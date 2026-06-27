import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { ArrowDown } from 'lucide-react'

export function Hero() {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  })

  // Slower parallax for the text to give a massive sense of scale
  const yText = useTransform(scrollYProgress, [0, 1], [0, 250])
  const opacityText = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  const textVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: 0.5 + (i * 0.2), duration: 1.2, ease: [0.16, 1, 0.3, 1] }
    })
  }

  return (
    <section ref={containerRef} className="relative h-screen min-h-[700px] w-full flex flex-col justify-center overflow-hidden">
      
      {/* Fullscreen Video Background */}
      <div className="absolute inset-0 z-0">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline 
          className="w-full h-full object-cover scale-[1.02]"
        >
          <source src="/assets/images/hero_video.mp4" type="video/mp4" />
        </video>
        
        {/* Luxury Gradient Overlays for seamless blending */}
        <div className="absolute inset-0 bg-black/20"></div>
        {/* Top gradient so the header sits cleanly */}
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[var(--bg-base)]/80 to-transparent"></div>
        {/* Bottom gradient so it blends into the next beige section seamlessly */}
        <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-[var(--bg-base)] via-[var(--bg-base)]/80 to-transparent"></div>
      </div>

      <motion.div 
        style={{ y: yText, opacity: opacityText }} 
        className="page-wrap relative z-10 flex flex-col items-center justify-center text-center mt-12"
      >
        <h1 className="font-sans text-5xl md:text-7xl lg:text-[6.5rem] font-bold text-white max-w-6xl tracking-tight leading-[1.05]">
          <motion.span custom={0} initial="hidden" animate="visible" variants={textVariants} className="block mb-2 drop-shadow-2xl">
            DESIGNING SPACES.
          </motion.span>
          <motion.span custom={1} initial="hidden" animate="visible" variants={textVariants} className="block text-white/90 italic drop-shadow-2xl">
            BUILDING FUTURES.
          </motion.span>
        </h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 text-lg md:text-2xl text-white/90 max-w-2xl font-light tracking-wide drop-shadow-lg"
        >
          We bring extraordinary architectural visions to life through innovative structural and interior design.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 1 }}
          className="mt-12 flex flex-wrap gap-6 justify-center"
        >
          <a href="#portfolio" className="px-10 py-5 bg-white text-[var(--sea-ink)] text-sm tracking-[0.2em] uppercase font-bold hover:bg-[var(--foam)] transition-colors shadow-2xl">
            Explore Portfolio
          </a>
        </motion.div>
      </motion.div>
      
      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center text-[var(--sea-ink)]"
      >
        <span className="text-xs uppercase tracking-[0.3em] font-bold mb-3">Discover</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ArrowDown size={20} strokeWidth={2} />
        </motion.div>
      </motion.div>
    </section>
  )
}
