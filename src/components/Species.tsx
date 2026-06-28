'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const speciesData = [
  { id: 1, name: 'Asian Arowana', img: '/assets/fish/fish1.png', category: 'Premium' },
  { id: 2, name: 'Flowerhorn Cichlid', img: '/assets/fish/fish2.png', category: 'Hybrid' },
  { id: 3, name: 'Premium Discus', img: '/assets/fish/fish3.png', category: 'Amazonian' },
  { id: 4, name: 'Channa Barca', img: '/assets/fish/fish4.png', category: 'Monster Fish' },
  { id: 5, name: 'Platinum Alligator Gar', img: '/assets/fish/fish5.png', category: 'Exotic' },
  { id: 6, name: 'Stingray Black Diamond', img: '/assets/fish/fish6.png', category: 'Freshwater' },
]

export default function Species() {
  const sectionRef = useRef<HTMLDivElement>(null)

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget
    const r = el.getBoundingClientRect()
    const x = e.clientX - r.left - r.width / 2
    const y = e.clientY - r.top - r.height / 2
    
    gsap.to(el, {
      rotateY: (x / (r.width / 2)) * 8, // max 8 deg
      rotateX: -(y / (r.height / 2)) * 8, // max 8 deg
      duration: 0.4,
      ease: 'power2.out',
      overwrite: 'auto',
    })
  }

  const handleCardMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    gsap.to(e.currentTarget, {
      rotateY: 0,
      rotateX: 0,
      duration: 0.6,
      ease: 'power2.out',
      overwrite: 'auto',
    })
  }

  useEffect(() => {
    // 1. Heading clipPath reveal + Label fade slide from left
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 85%',
      }
    })

    tl.fromTo('.species-label',
      { x: -30, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
    )

    tl.fromTo('.species-heading-wrap',
      { clipPath: 'inset(100% 0 0 0)' },
      {
        clipPath: 'inset(0% 0 0 0)',
        duration: 1.2,
        ease: 'power3.out',
      },
      '-=0.4'
    )

    // 2. 3D Card tilt entry: rotateY:15deg -> rotateY:0 staggered (stagger:0.12, duration:1s)
    gsap.fromTo('.fish-card',
      { opacity: 0, y: 100, rotateY: 15, transformOrigin: 'top center' },
      {
        opacity: 1,
        y: 0,
        rotateY: 0,
        duration: 1.0,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.fish-grid',
          start: 'top 85%',
        }
      }
    )

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill())
    }
  }, [])

  return (
    <section id="species" ref={sectionRef} className="w-full pt-[60px] pb-0 bg-transparent relative z-[1] overflow-hidden">
      {/* Background teal orb top right */}
      <div 
        className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full pointer-events-none z-0" 
        style={{ 
          background: 'radial-gradient(circle, rgba(0,180,160,0.03) 0%, rgba(0,180,160,0) 70%)', 
          filter: 'blur(45px)',
          transform: 'translate(30%, -30%)'
        }} 
      />
      {/* Keyframe Styling for border drawing */}
      <style>{`
        @keyframes borderDraw {
          0% { clip-path: polygon(0 0, 0 0, 0 0, 0 0, 0 0); }
          25% { clip-path: polygon(0 0, 100% 0, 100% 0, 100% 0, 100% 0); }
          50% { clip-path: polygon(0 0, 100% 0, 100% 100%, 100% 100%, 100% 100%); }
          75% { clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%, 0 100%); }
          100% { clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%, 0 0); }
        }
        .group:hover .card-border-draw {
          animation: borderDraw 0.6s linear forwards;
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-6 md:px-12" style={{ perspective: '1000px' }}>
        {/* Section Title */}
        <div className="mb-16">
          <p className="species-label font-space text-accent text-xs uppercase tracking-widest mb-3 opacity-0" style={{ transform: 'translateX(-30px)' }}>
            01 / Curated Collection
          </p>
          <div className="species-heading-wrap" style={{ clipPath: 'inset(100% 0 0 0)' }}>
            <h2 className="font-bebas text-5xl sm:text-6xl md:text-7xl text-white tracking-wider">
              RARE &amp; EXOTIC SPECIES
            </h2>
          </div>
        </div>

        {/* 6 Fish Cards Grid */}
        <div className="fish-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {speciesData.map((fish) => (
            <div
              key={fish.id}
              onMouseMove={handleCardMouseMove}
              onMouseLeave={handleCardMouseLeave}
              className="fish-card group bg-[#080808] border border-white/5 h-[480px] overflow-hidden transition-all duration-500 hover:shadow-[0_0_20px_rgba(0,180,160,0.2)] flex flex-col cursor-pointer opacity-0 relative"
              style={{ transform: 'translateY(100px) rotateY(15deg)', transformOrigin: 'top center', transformStyle: 'preserve-3d' }}
            >
              {/* Clockwise Border Draw Div */}
              <div className="absolute inset-0 border border-[#00b4a0] opacity-0 group-hover:opacity-100 pointer-events-none z-30 card-border-draw" />

              {/* Image Container (70% height) */}
              <div className="relative h-[70%] w-full overflow-hidden bg-black/40">
                <Image
                  src={fish.img}
                  alt={fish.name}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover group-hover:scale-[1.08] transition-transform duration-[600ms] ease-out"
                />
              </div>

              {/* Info Container (30% height) */}
              <div className="h-[30%] p-6 flex flex-col justify-between border-t border-white/5">
                <div>
                  <span className="font-space text-[10px] text-secondary uppercase tracking-widest">
                    {fish.category}
                  </span>
                  <h3 className="font-bebas text-2xl text-white mt-1 group-hover:text-accent transition-colors duration-300">
                    {fish.name}
                  </h3>
                </div>
                <div className="mt-2 flex items-center justify-between">
                  {/* Sliding text swap swap */}
                  <div className="relative h-4 overflow-hidden w-full">
                    <span className="absolute inset-x-0 top-0 transition-all duration-500 group-hover:-translate-y-full opacity-100 group-hover:opacity-0 font-space text-xs text-secondary">
                      Available now
                    </span>
                    <span className="absolute inset-x-0 top-full transition-all duration-500 group-hover:-translate-y-full opacity-0 group-hover:opacity-100 font-space text-xs text-accent font-semibold tracking-wider uppercase">
                      Inquire &rarr;
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
