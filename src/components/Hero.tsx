import { Link } from '@tanstack/react-router'

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-20 pb-28 md:pt-32 md:pb-40">
      <div className="page-wrap relative z-10 flex flex-col items-center text-center">
        <h1 className="display-title text-4xl md:text-6xl lg:text-7xl font-bold text-[var(--sea-ink)] max-w-4xl tracking-tight leading-[1.1]">
          DESIGNING <span className="text-[var(--lagoon-deep)] italic">SPACES.</span> <br className="hidden md:block"/>
          BUILDING <span className="text-[var(--palm)] italic">FUTURES.</span>
        </h1>
        <p className="mt-6 text-lg md:text-xl text-[var(--sea-ink-soft)] max-w-2xl">
          We bring extraordinary architectural visions to life through innovative structural and interior design.
        </p>
        <div className="mt-10 flex flex-wrap gap-4 justify-center">
          <a href="#services" className="demo-button !px-8 !py-4 text-base shadow-xl">
            Explore Services
          </a>
          <a href="#portfolio" className="demo-button demo-button-secondary !px-8 !py-4 text-base backdrop-blur-md">
            View Portfolio
          </a>
        </div>
      </div>
      
      {/* Decorative Floating Images */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden opacity-30 dark:opacity-20 mix-blend-multiply dark:mix-blend-lighten">
        <div className="absolute -top-10 -right-20 w-[400px] h-[300px] bg-[url('/assets/images/IMG_0335.jpeg')] bg-cover bg-center rounded-3xl rotate-12 blur-sm"></div>
        <div className="absolute top-40 -left-32 w-[350px] h-[250px] bg-[url('/assets/images/58f4273efe29766089433cf70c532199.jpeg')] bg-cover bg-center rounded-[3rem] -rotate-6 blur-md"></div>
        <div className="absolute -bottom-20 right-10 w-[450px] h-[250px] bg-[url('/assets/images/992496a7ccbd976162a0a2df85e495f2.jpeg')] bg-cover bg-center rounded-2xl rotate-3 blur-sm"></div>
      </div>
    </section>
  )
}
