'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Footer() {
  const footerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    gsap.fromTo(footerRef.current,
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.0,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 88%',
        }
      }
    )

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill())
    }
  }, [])

  return (
    <footer
      ref={footerRef}
      className="w-full py-6 bg-transparent relative z-[1] opacity-0"
      style={{ transform: 'translateY(40px)' }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        <p className="font-space text-xs text-secondary tracking-wider flex flex-col sm:flex-row sm:items-center gap-2">
          <span className="font-bebas text-lg text-white tracking-widest">AQUATONE AQUAVILLA</span>
          <span className="hidden sm:inline text-white/20">|</span>
          <span>Tarabai Park, Kolhapur, India</span>
        </p>
        
        <div className="flex items-center gap-4 text-xs font-space text-secondary">
          <a
            href="https://www.instagram.com/aquatone_aquavilla"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent transition-colors uppercase tracking-wider"
          >
            @aquatone_aquavilla
          </a>
          <span className="text-white/10">|</span>
          <span>&copy; {new Date().getFullYear()}</span>
        </div>
      </div>
    </footer>
  )
}
