import { motion } from 'framer-motion'
import React from 'react'

export function ServiceBlock({ 
  index, 
  title, 
  description, 
  icon, 
  image
}: { 
  index: number,
  title: string, 
  description: string, 
  icon: React.ReactNode, 
  image: string
}) {
  const isReversed = index % 2 !== 0

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  }

  const textVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  }

  return (
    <div className="border-t border-[var(--sea-ink)]/10 py-16 md:py-32">
      <div className={`flex flex-col ${isReversed ? 'md:flex-row-reverse' : 'md:flex-row'} gap-12 lg:gap-24 items-center`}>
        
        {/* Image Side - Cinematic Parallax Reveal */}
        <div className="w-full md:w-1/2 h-[400px] md:h-[600px] lg:h-[700px] overflow-hidden relative">
          <motion.div
            initial={{ y: "100%" }}
            whileInView={{ y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 overflow-hidden"
          >
            <motion.div 
              initial={{ scale: 1.3, y: "-20%" }}
              whileInView={{ scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url('${image}')` }}
            ></motion.div>
          </motion.div>
        </div>

        {/* Text Side - Staggered Fade Up */}
        <div className="w-full md:w-1/2 flex flex-col justify-center">
          <div>
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
              className="flex items-center gap-6 mb-8"
            >
              <span className="text-xl md:text-2xl font-light tracking-widest text-[var(--sea-ink-soft)]">
                0{index + 1}
              </span>
              <div className="w-12 h-[1px] bg-[var(--sea-ink)]/20"></div>
            </motion.div>

            <motion.h3 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="display-title text-4xl md:text-5xl lg:text-7xl font-bold tracking-tight text-[var(--sea-ink)] mb-10 leading-[1.1]"
            >
              {title}
            </motion.h3>
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
              className="flex gap-6 items-start mb-12"
            >
              <div className="p-4 bg-[var(--sea-ink)] text-white w-max shrink-0 mt-2">
                {icon}
              </div>
              <p className="text-[var(--sea-ink-soft)] text-lg md:text-2xl font-light leading-relaxed max-w-lg">
                {description}
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            >
              <button className="self-start px-10 py-5 bg-transparent border border-[var(--sea-ink)] text-[var(--sea-ink)] text-sm tracking-widest uppercase font-bold hover:bg-[var(--sea-ink)] hover:text-white transition-colors duration-500">
                Explore {title.split(' ')[0]}
              </button>
            </motion.div>
          </div>
        </div>

      </div>
    </div>
  )
}
