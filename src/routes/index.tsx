import { createFileRoute } from '@tanstack/react-router'
import { Hero } from '../components/Hero'
import { ServiceCard } from '../components/ServiceCard'
import { Home, Paintbrush, TreePine, Cuboid, MonitorPlay, PencilRuler } from 'lucide-react'

export const Route = createFileRoute('/')({ component: App })

function App() {
  return (
    <main className="w-full">
      <Hero />
      
      {/* Services Section */}
      <section id="services" className="page-wrap py-24">
        <div className="text-center mb-16">
          <span className="island-kicker mb-3 block text-center">What We Do</span>
          <h2 className="display-title text-4xl md:text-5xl font-bold text-[var(--sea-ink)]">
            Our Expertise
          </h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <ServiceCard 
            title="Architectural Design" 
            description="Innovative and sustainable architectural solutions tailored to your unique vision, pushing the boundaries of modern living."
            icon={<Home size={28} />}
          />
          <ServiceCard 
            title="Interior Design" 
            description="Crafting spaces that inspire. We balance aesthetics and functionality to create interiors you'll love spending time in."
            icon={<Paintbrush size={28} />}
          />
          <ServiceCard 
            title="Landscape Design" 
            description="Seamlessly blending the built environment with nature, creating harmonious and beautiful outdoor living spaces."
            icon={<TreePine size={28} />}
          />
          <ServiceCard 
            title="Structural Design" 
            description="Robust structural engineering that ensures safety, longevity, and structural integrity for generations."
            icon={<Cuboid size={28} />}
          />
          <ServiceCard 
            title="3D Visualization" 
            description="State-of-the-art 3D rendering and VR walkthroughs so you can experience your project before it's built."
            icon={<MonitorPlay size={28} />}
          />
          <ServiceCard 
            title="Master Planning" 
            description="Comprehensive urban and site planning to optimize space, flow, and community engagement."
            icon={<PencilRuler size={28} />}
          />
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="bg-[var(--foam)] py-24 border-y border-[var(--line)]">
        <div className="page-wrap">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <span className="island-kicker mb-3 block">Selected Works</span>
              <h2 className="display-title text-4xl md:text-5xl font-bold text-[var(--sea-ink)]">
                Our Portfolio
              </h2>
            </div>
            <button className="demo-button demo-button-secondary self-start md:self-auto">
              View All Projects
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Featured Project */}
            <div className="group relative overflow-hidden rounded-3xl md:col-span-2 h-[400px] md:h-[600px]">
              <div className="absolute inset-0 bg-[url('/assets/images/IMG_0336.jpeg')] bg-cover bg-center transition-transform duration-700 group-hover:scale-105"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80"></div>
              <div className="absolute bottom-0 left-0 p-8 md:p-12">
                <span className="demo-pill !bg-white/10 !text-white !border-white/20 mb-4 backdrop-blur-md">Featured Project</span>
                <h3 className="text-3xl md:text-5xl font-bold text-white mb-2">The Modernist Villa</h3>
                <p className="text-white/80 max-w-xl text-lg">A stunning contemporary residence blending seamlessly with its natural surroundings.</p>
              </div>
            </div>
            
            {/* Standard Projects */}
            <div className="group relative overflow-hidden rounded-3xl h-[350px]">
              <div className="absolute inset-0 bg-[url('/assets/images/6784a5f59a925fa99ddd7d77c0e6728e.jpeg')] bg-cover bg-center transition-transform duration-700 group-hover:scale-105"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/0 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-90"></div>
              <div className="absolute bottom-0 left-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="text-2xl font-bold text-white mb-1">Urban Oasis</h3>
                <p className="text-white/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">Interior Design & Styling</p>
              </div>
            </div>
            
            <div className="group relative overflow-hidden rounded-3xl h-[350px]">
              <div className="absolute inset-0 bg-[url('/assets/images/IMG_1815.jpeg')] bg-cover bg-center transition-transform duration-700 group-hover:scale-105"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/0 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-90"></div>
              <div className="absolute bottom-0 left-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="text-2xl font-bold text-white mb-1">Skyline Penthouse</h3>
                <p className="text-white/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">Architectural Renovation</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="page-wrap py-24 md:py-32 relative">
        <div className="island-shell relative overflow-hidden rounded-[2.5rem] p-10 md:p-20 text-center flex flex-col items-center">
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
        </div>
      </section>
    </main>
  )
}
