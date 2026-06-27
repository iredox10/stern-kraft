import { createFileRoute } from '@tanstack/react-router'
import { Hero } from '../components/Hero'
import { ServiceBlock } from '../components/ServiceCard'
import { Home, Paintbrush, TreePine, Cuboid, MonitorPlay, PencilRuler } from 'lucide-react'
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'framer-motion'
import React from 'react'

export const Route = createFileRoute('/')({ component: App })

// A reusable interactive project card component
function PortfolioImage({ src, title, subtitle, className, category }: { src: string, title: string, subtitle: string, className?: string, category: string }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.5, type: "spring", stiffness: 100, damping: 20 }}
      className={`group relative overflow-hidden bg-[var(--sea-ink)] rounded-none cursor-pointer ${className || ''}`}
    >
      <div 
        className="absolute inset-0 bg-cover bg-center transition-all duration-1000 group-hover:scale-110 group-hover:opacity-60"
        style={{ backgroundImage: `url('${src}')` }}
      ></div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 md:opacity-60 md:group-hover:opacity-90 transition-opacity duration-500"></div>
      
      {/* Category Tag */}
      <div className="absolute top-6 left-6 z-10 overflow-hidden">
        <motion.span 
          className="inline-block px-3 py-1 bg-white/10 backdrop-blur-md border border-white/20 text-white text-[0.65rem] tracking-[0.2em] uppercase transform translate-y-0 md:-translate-y-[150%] md:group-hover:translate-y-0 transition-transform duration-500"
        >
          {category}
        </motion.span>
      </div>

      <div className="absolute bottom-0 left-0 w-full p-8 md:p-10 transform translate-y-0 md:translate-y-6 md:group-hover:translate-y-0 transition-transform duration-500 z-10">
        <h3 className="font-sans font-bold text-white text-2xl md:text-4xl tracking-wide mb-3 drop-shadow-lg">
          {title}
        </h3>
        <p className="text-white/70 text-sm md:text-base font-light max-w-sm drop-shadow-md opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-500 delay-100">
          {subtitle}
        </p>
      </div>
      
      {/* Animated Arrow */}
      <div className="absolute bottom-10 right-10 w-12 h-12 rounded-full border border-white/30 flex items-center justify-center text-white opacity-100 md:opacity-0 transform translate-x-0 md:translate-x-4 md:group-hover:opacity-100 md:group-hover:translate-x-0 transition-all duration-500 delay-150 backdrop-blur-md hidden md:flex">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
      </div>
    </motion.div>
  )
}

function App() {
  const [activeCategory, setActiveCategory] = React.useState('All')
  
  const projects = [
    { id: 1, title: "The Modernist Villa", subtitle: "Contemporary residence blending seamlessly with nature.", category: "Architecture", src: "/assets/images/IMG_0336.jpeg", size: "md:col-span-2 md:row-span-2 h-[450px] md:h-full" },
    { id: 2, title: "Urban Oasis", subtitle: "Minimalist interior styling for city living.", category: "Interior", src: "/assets/images/6784a5f59a925fa99ddd7d77c0e6728e.jpeg", size: "col-span-1 h-[350px] md:h-[400px]" },
    { id: 3, title: "Skyline Penthouse", subtitle: "High-altitude luxury renovation.", category: "Architecture", src: "/assets/images/IMG_1815.jpeg", size: "col-span-1 h-[350px] md:h-[400px]" },
    { id: 4, title: "Zen Garden", subtitle: "Tranquil outdoor landscaping.", category: "Landscape", src: "/assets/images/58f4273efe29766089433cf70c532199.jpeg", size: "col-span-1 h-[350px] md:h-[450px]" },
    { id: 5, title: "Lumina Workspace", subtitle: "Next-generation corporate interiors.", category: "Interior", src: "/assets/images/IMG_2622.jpeg", size: "col-span-1 md:col-span-2 h-[350px] md:h-[450px]" },
  ]

  const filteredProjects = activeCategory === 'All' 
    ? projects 
    : projects.filter(p => p.category === activeCategory)

  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.15 }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
  }

  return (
    <main className="w-full">
      <Hero />
      
      {/* Services Section */}
      <section id="services" className="pt-24 md:pt-32 pb-12 page-wrap">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 md:mb-24"
        >
          <span className="island-kicker mb-4 block text-center mx-auto w-max">What We Do</span>
          <h2 className="display-title text-5xl md:text-6xl lg:text-8xl font-bold text-[var(--sea-ink)] tracking-tight">
            Our Expertise
          </h2>
        </motion.div>
        
        <div className="w-full">
          {[
            { title: "Architectural Design", desc: "Innovative and sustainable architectural solutions tailored to your unique vision.", icon: <Home size={32} strokeWidth={1.5} />, image: "/assets/images/IMG_0336.jpeg" },
            { title: "Interior Design", desc: "Crafting spaces that inspire. We balance aesthetics and functionality flawlessly.", icon: <Paintbrush size={32} strokeWidth={1.5} />, image: "/assets/images/IMG_2622.jpeg" },
            { title: "Landscape Design", desc: "Seamlessly blending the built environment with the surrounding natural elements.", icon: <TreePine size={32} strokeWidth={1.5} />, image: "/assets/images/58f4273efe29766089433cf70c532199.jpeg" },
            { title: "Structural Design", desc: "Robust structural engineering ensuring unparalleled safety and longevity.", icon: <Cuboid size={32} strokeWidth={1.5} />, image: "/assets/images/IMG_0335.jpeg" },
            { title: "3D Visualization", desc: "State-of-the-art 3D rendering so you experience it in stunning detail before it's built.", icon: <MonitorPlay size={32} strokeWidth={1.5} />, image: "/assets/images/9b9ff3549a6e1d316ccb77f45652ac5c.jpeg" },
            { title: "Master Planning", desc: "Comprehensive urban planning to optimize space, flow, and community integration.", icon: <PencilRuler size={32} strokeWidth={1.5} />, image: "/assets/images/de87d464ea29a4a31a98f5bd5b0c7b6b.jpeg" }
          ].map((service, i) => (
            <ServiceBlock 
              key={i}
              index={i}
              title={service.title} 
              description={service.desc}
              icon={service.icon}
              image={service.image}
            />
          ))}
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="bg-[var(--foam)] py-24 md:py-32 border-y border-[var(--line)]">
        <div className="page-wrap">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="flex flex-col mb-16 gap-10"
          >
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <span className="island-kicker mb-4 block">Selected Works</span>
                <h2 className="display-title text-4xl md:text-5xl lg:text-6xl font-bold text-[var(--sea-ink)]">
                  Our Portfolio
                </h2>
              </div>
              <button className="px-8 py-4 border border-[var(--sea-ink)] text-[var(--sea-ink)] hover:bg-[var(--sea-ink)] hover:text-[var(--bg-base)] transition-colors text-sm uppercase tracking-widest font-bold self-start md:self-auto">
                View All Projects
              </button>
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-4 border-b border-[var(--line)] pb-4">
              {['All', 'Architecture', 'Interior', 'Landscape'].map(cat => (
                <button 
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`text-sm tracking-widest uppercase pb-2 transition-all duration-300 relative ${activeCategory === cat ? 'text-[var(--sea-ink)] font-bold' : 'text-[var(--sea-ink-soft)] hover:text-[var(--sea-ink)]'}`}
                >
                  {cat}
                  {activeCategory === cat && (
                    <motion.div layoutId="activeCategory" className="absolute -bottom-[1px] left-0 right-0 h-[2px] bg-[var(--sea-ink)]"></motion.div>
                  )}
                </button>
              ))}
            </div>
          </motion.div>
          
          <motion.div layout className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 md:auto-rows-[400px]">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <PortfolioImage 
                  key={project.id}
                  src={project.src} 
                  title={project.title} 
                  subtitle={project.subtitle}
                  category={project.category}
                  className={project.size}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="page-wrap py-32 md:py-48 relative border-t border-[var(--line)]">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-5xl mx-auto flex flex-col gap-16 md:gap-24"
        >
          {/* Header Typography */}
          <div className="text-center md:text-left">
            <span className="island-kicker mb-6 block w-max mx-auto md:mx-0">Let's Talk</span>
            <h2 className="display-title text-5xl md:text-7xl lg:text-[5.5rem] font-bold text-[var(--sea-ink)] tracking-tight leading-[1.1] mb-6">
              Ready to build <br/> your future?
            </h2>
            <p className="text-[var(--sea-ink-soft)] text-lg md:text-2xl font-light max-w-xl">
              Tell us about your project, and let's craft something extraordinary together.
            </p>
          </div>

          <div className="flex flex-col md:flex-row gap-16 md:gap-24">
            {/* Contact Details */}
            <div className="w-full md:w-1/3 flex flex-col gap-8 text-[var(--sea-ink)]">
              <div>
                <span className="text-[var(--sea-ink-soft)] text-xs font-bold uppercase tracking-widest block mb-2">Email</span>
                <a href="mailto:info@sternkraft.com" className="text-xl hover:text-[var(--sea-ink-soft)] transition-colors">info@sternkraft.com</a>
              </div>
              <div>
                <span className="text-[var(--sea-ink-soft)] text-xs font-bold uppercase tracking-widest block mb-2">Phone</span>
                <a href="tel:07046441741" className="text-xl hover:text-[var(--sea-ink-soft)] transition-colors">07046441741</a>
              </div>
            </div>

            {/* FormSubmit Form - Ultra Minimalist */}
            <div className="w-full md:w-2/3">
              <form action="https://formsubmit.co/info@sternkraft.com" method="POST" className="flex flex-col gap-12">
                <input type="hidden" name="_subject" value="New Inquiry from Stern Kraft Website!" />
                <input type="hidden" name="_captcha" value="false" />
                <input type="hidden" name="_template" value="table" />
                
                <div className="relative group">
                  <input 
                    type="text" 
                    name="name" 
                    required 
                    placeholder="What is your name?"
                    className="w-full bg-transparent border-b border-[var(--sea-ink)]/20 text-[var(--sea-ink)] text-2xl py-4 focus:outline-none focus:border-[var(--sea-ink)] transition-colors placeholder:text-[var(--sea-ink-soft)]"
                  />
                </div>

                <div className="relative group">
                  <input 
                    type="email" 
                    name="email" 
                    required 
                    placeholder="Your email address?"
                    className="w-full bg-transparent border-b border-[var(--sea-ink)]/20 text-[var(--sea-ink)] text-2xl py-4 focus:outline-none focus:border-[var(--sea-ink)] transition-colors placeholder:text-[var(--sea-ink-soft)]"
                  />
                </div>

                <div className="relative group">
                  <textarea 
                    name="message" 
                    required 
                    placeholder="Tell us about your vision..."
                    rows={1}
                    className="w-full bg-transparent border-b border-[var(--sea-ink)]/20 text-[var(--sea-ink)] text-2xl py-4 focus:outline-none focus:border-[var(--sea-ink)] transition-colors placeholder:text-[var(--sea-ink-soft)] resize-none overflow-hidden min-h-[60px]"
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  className="self-start md:self-end px-12 py-5 bg-[var(--sea-ink)] text-[var(--bg-base)] text-sm tracking-[0.2em] uppercase font-bold hover:bg-[var(--sea-ink-soft)] transition-colors mt-8"
                >
                  Send Inquiry
                </button>
              </form>
            </div>
          </div>
        </motion.div>
      </section>
    </main>
  )
}
