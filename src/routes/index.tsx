import { createFileRoute } from '@tanstack/react-router'
import { Hero } from '../components/Hero'
import { ServiceCard } from '../components/ServiceCard'
import { Home, Paintbrush, TreePine, Cuboid, MonitorPlay, PencilRuler } from 'lucide-react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import React from 'react'

export const Route = createFileRoute('/')({ component: App })

// A reusable 3D tilt image component for the portfolio
function PortfolioImage({ src, title, subtitle, className, priority = false }: { src: string, title: string, subtitle: string, className?: string, priority?: boolean }) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 20 })
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 20 })

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["5deg", "-5deg"])
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-5deg", "5deg"])
  
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const xPct = (e.clientX - rect.left) / rect.width - 0.5
    const yPct = (e.clientY - rect.top) / rect.height - 0.5
    x.set(xPct)
    y.set(yPct)
  }

  return (
    <motion.div
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => { x.set(0); y.set(0) }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      className={`group relative overflow-hidden rounded-3xl cursor-pointer shadow-2xl ${className || ''}`}
    >
      <div 
        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
        style={{ backgroundImage: `url('${src}')`, transform: "translateZ(-20px)" }}
      ></div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-90"></div>
      
      <div className="absolute bottom-0 left-0 p-8 md:p-12 transform" style={{ transform: "translateZ(40px)" }}>
        {priority && <span className="demo-pill !bg-white/10 !text-white !border-white/20 mb-4 backdrop-blur-md">Featured Project</span>}
        <h3 className={`font-bold text-white mb-2 ${priority ? 'text-3xl md:text-5xl' : 'text-2xl transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300'}`}>
          {title}
        </h3>
        <p className={`text-white/80 ${priority ? 'max-w-xl text-lg' : 'opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100'}`}>
          {subtitle}
        </p>
      </div>
    </motion.div>
  )
}

function App() {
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
      <section id="services" className="page-wrap py-24">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="island-kicker mb-3 block text-center">What We Do</span>
          <h2 className="display-title text-4xl md:text-5xl font-bold text-[var(--sea-ink)]">
            Our Expertise
          </h2>
        </motion.div>
        
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {[
            { title: "Architectural Design", desc: "Innovative and sustainable architectural solutions tailored to your unique vision.", icon: <Home size={28} />, image: "/assets/images/IMG_0336.jpeg" },
            { title: "Interior Design", desc: "Crafting spaces that inspire. We balance aesthetics and functionality.", icon: <Paintbrush size={28} />, image: "/assets/images/IMG_2622.jpeg" },
            { title: "Landscape Design", desc: "Seamlessly blending the built environment with nature.", icon: <TreePine size={28} />, image: "/assets/images/58f4273efe29766089433cf70c532199.jpeg" },
            { title: "Structural Design", desc: "Robust structural engineering ensuring safety and longevity.", icon: <Cuboid size={28} />, image: "/assets/images/IMG_0335.jpeg" },
            { title: "3D Visualization", desc: "State-of-the-art 3D rendering so you experience it before it's built.", icon: <MonitorPlay size={28} />, image: "/assets/images/9b9ff3549a6e1d316ccb77f45652ac5c.jpeg" },
            { title: "Master Planning", desc: "Comprehensive urban planning to optimize space and flow.", icon: <PencilRuler size={28} />, image: "/assets/images/de87d464ea29a4a31a98f5bd5b0c7b6b.jpeg" }
          ].map((service, i) => (
            <motion.div key={i} variants={itemVariants} style={{ perspective: 1000 }}>
              <ServiceCard 
                title={service.title} 
                description={service.desc}
                icon={service.icon}
                image={service.image}
              />
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="bg-[var(--foam)] py-24 border-y border-[var(--line)]">
        <div className="page-wrap">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6"
          >
            <div>
              <span className="island-kicker mb-3 block">Selected Works</span>
              <h2 className="display-title text-4xl md:text-5xl font-bold text-[var(--sea-ink)]">
                Our Portfolio
              </h2>
            </div>
            <button className="demo-button demo-button-secondary self-start md:self-auto">
              View All Projects
            </button>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6" style={{ perspective: 1200 }}>
            <PortfolioImage 
              src="/assets/images/IMG_0336.jpeg" 
              title="The Modernist Villa" 
              subtitle="A stunning contemporary residence blending seamlessly with its natural surroundings." 
              className="md:col-span-2 h-[400px] md:h-[600px]"
              priority={true}
            />
            
            <PortfolioImage 
              src="/assets/images/6784a5f59a925fa99ddd7d77c0e6728e.jpeg" 
              title="Urban Oasis" 
              subtitle="Interior Design & Styling" 
              className="h-[350px]"
            />
            
            <PortfolioImage 
              src="/assets/images/IMG_1815.jpeg" 
              title="Skyline Penthouse" 
              subtitle="Architectural Renovation" 
              className="h-[350px]"
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="page-wrap py-24 md:py-32 relative">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="island-shell relative overflow-hidden rounded-[2.5rem] p-10 md:p-20 text-center flex flex-col items-center"
        >
          <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,var(--hero-a),transparent_70%)] opacity-50"></div>
          
          <h2 className="display-title text-3xl md:text-5xl font-bold text-[var(--sea-ink)] mb-6 relative z-10">
            Ready to Build Your Future?
          </h2>
          <p className="text-[var(--sea-ink-soft)] text-lg md:text-xl max-w-2xl mb-10 relative z-10">
            Let's discuss your next project and see how Stern Kraft Developments can turn your vision into reality.
          </p>
          <div className="relative z-10 flex flex-wrap justify-center gap-4">
            <a href="#contact" className="demo-button !px-8 !py-4 text-base shadow-xl">
              Get in Touch
            </a>
            <a href="#portfolio" className="demo-button demo-button-secondary !px-8 !py-4 text-base">
              Browse More Work
            </a>
          </div>
        </motion.div>
      </section>
    </main>
  )
}
