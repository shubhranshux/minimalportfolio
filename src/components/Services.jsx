import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import TrueFocus from './TrueFocus.jsx'

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger)

const services = [
  {
    num: '01',
    title: 'Generative AI',
    desc: 'Intelligent AI systems that generate content, automate workflows, and enhance experiences.',
    techStack: [
      { id: '01', name: 'LLM Apps & Prompting' },
      { id: '02', name: 'RAG Pipelines' },
      { id: '03', name: 'AI Assistants' },
      { id: '04', name: 'LangChain integration' },
      { id: '05', name: 'Hugging Face models' }
    ]
  },
  {
    num: '02',
    title: 'Optimization',
    desc: 'Optimizing systems with strong CS fundamentals for better efficiency and scalability.',
    techStack: [
      { id: '01', name: 'System Design' },
      { id: '02', name: 'Query Optimization' },
      { id: '03', name: 'DSA & Algorithms' },
      { id: '04', name: 'Performance tuning' },
      { id: '05', name: 'Memory management' }
    ]
  },
  {
    num: '03',
    title: 'Full Stack Dev',
    desc: 'Scalable web applications with modern UIs and secure backend architectures.',
    techStack: [
      { id: '01', name: 'React & Next.js' },
      { id: '02', name: 'Node.js & Express' },
      { id: '03', name: 'AWS Serverless' },
      { id: '04', name: 'REST & GraphQL APIs' },
      { id: '05', name: 'PostgreSQL & MongoDB' }
    ]
  },
  {
    num: '04',
    title: 'Data Analytics',
    desc: 'Data analysis and visualization to extract insights for decision-making.',
    techStack: [
      { id: '01', name: 'Python Analytics' },
      { id: '02', name: 'Power BI Dashboards' },
      { id: '03', name: 'Data Visualization' },
      { id: '04', name: 'Statistical modeling' },
      { id: '05', name: 'Data cleaning (Pandas)' }
    ]
  }
]

export default function Services() {
  const sectionRef = useRef(null)

  useGSAP(() => {
    const ctx = gsap.context(() => {

      // Title reveal
      gsap.from('.services-title', {
        scrollTrigger: {
          trigger: '.services-title',
          start: 'top 90%',
          toggleActions: 'play reverse play reverse'
        },
        y: 50,
        opacity: 0,
        duration: 1.2,
        ease: 'power4.out'
      })

      const cards = gsap.utils.toArray('.service-card')

      gsap.fromTo(
        cards,
        {
          y: 150,
          opacity: 0,
          scale: 0.95
        },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1.2,
          stagger: {
            each: 0.2,
            from: 'start'
          },
          ease: 'power4.out',
          scrollTrigger: {
            trigger: '.services-grid',
            start: 'top 85%',
            end: 'bottom 30%',
            scrub: 1,
            toggleActions: 'play none none reverse'
          }
        }
      )

    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="services" ref={sectionRef} className="min-h-screen py-16 sm:py-20 md:py-28 px-5 sm:px-6 md:px-12 max-w-7xl mx-auto w-full flex flex-col justify-center scroll-mt-24">
      <div className="services-title">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-6 sm:mb-8">
          What I Do <span className="text-indigo-400">/</span>
        </h2>
        <div className="mb-12 sm:mb-16 md:mb-20">
          <TrueFocus
            sentence="Build Intelligence"
            manualMode
            blurAmount={6}
            borderColor="#818cf8"
            glowColor="rgba(129, 140, 248, 0.6)"
            animationDuration={0.5}
            pauseBetweenAnimations={1}
          />
        </div>
      </div>

      <div className="services-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 sm:gap-16 lg:gap-10">
        {services.map((service, index) => (
          <div
            key={index}
            className="service-card flex flex-col gap-6 sm:gap-8 group relative overflow-hidden hover:-translate-y-3 active:scale-95 hover:shadow-none active:shadow-none transition-all duration-300 ease-out cursor-pointer"
            onClick={(e) => {
              gsap.fromTo(
                e.currentTarget,
                { scale: 0.95 },
                { scale: 1, duration: 0.4, ease: 'power3.out' }
              )
            }}
          >
            <div className="absolute inset-0 opacity-0 group-hover:opacity-40 group-active:opacity-40 transition-opacity duration-300 pointer-events-none bg-indigo-500/5 blur-xl" />
            <div className="text-muted text-sm font-mono pb-6 border-b border-foreground/10 group-hover:border-indigo-400/50 transition-colors duration-500">
              {service.num}
            </div>
            
            <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground/80 group-hover:text-foreground group-active:text-foreground transition-all duration-300">{service.title}</h3>
            
            <p className="text-muted leading-relaxed font-light text-base sm:text-lg group-hover:text-foreground/90 group-active:text-foreground/90 transition-all duration-300">{service.desc}</p>
            
            <div className="mt-6 sm:mt-8 flex flex-col border-t border-foreground/5 pt-2 group-hover:border-indigo-400/30 transition-colors duration-300">
              {service.techStack.map((tech, techIdx) => (
                <div 
                  key={techIdx} 
                  className="group/tech py-5 flex items-center gap-5 border-b border-foreground/5 last:border-foreground/0 hover:border-indigo-400/30 transition-colors duration-300"
                >
                  <span className="text-xs font-mono text-muted/50 group-hover/tech:text-indigo-400 transition-colors duration-300">
                    {tech.id}
                  </span>
                  <span className="text-muted/50 group-hover/tech:translate-x-1 group-hover/tech:text-indigo-400 transition-all duration-300">
                    →
                  </span>
                  <span className="text-foreground/80 group-hover/tech:text-indigo-400 group-hover/tech:translate-x-1 transition-all duration-300 font-medium text-base md:text-lg">
                    {tech.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
