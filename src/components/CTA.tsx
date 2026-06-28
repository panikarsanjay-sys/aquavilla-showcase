'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function CTA() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const btnRef = useRef<HTMLAnchorElement>(null)
  const subtextRef = useRef<HTMLParagraphElement>(null)
  const orbRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // 1. Content parallax offset on scroll scrub:1
    gsap.fromTo('.cta-content',
      { y: -40 },
      {
        y: 40,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        }
      }
    )

    // 2. Teal background orb slow drift y:0 -> -30 -> 0 over 6s
    gsap.to(orbRef.current, {
      y: -30,
      duration: 3.0,
      yoyo: true,
      repeat: -1,
      ease: 'sine.inOut',
    })

    // 3. Text sequence timeline
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 85%',
      }
    })

    // 3D Heading letters rotateX entrance
    tl.fromTo('.cta-char',
      { rotateX: -90, opacity: 0 },
      {
        rotateX: 0,
        opacity: 1,
        duration: 1.0,
        stagger: 0.05,
        ease: 'power3.out',
        transformOrigin: 'top center',
      }
    )

    // Subtext: y:30 opacity:0 -> y:0 opacity:1 duration 1s delay 0.4s after heading
    tl.fromTo(subtextRef.current,
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.0,
        ease: 'power3.out',
      },
      '+=0.4'
    )

    // Button: y:20 opacity:0 -> y:0 opacity:1 duration 0.8s
    tl.fromTo(btnRef.current,
      { y: 20, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power3.out',
      },
      '-=0.4'
    )

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill())
    }
  }, [])

  const headingText = "READY TO BUILD YOUR DREAM AQUARIUM?"
  const words = headingText.split(' ')

  return (
    <section id="contact" ref={sectionRef} className="w-full pt-[60px] pb-[60px] bg-transparent relative z-[1] overflow-hidden">
      {/* Clockwise border drawing style for button */}
      <style>{`
        @keyframes btnBorderDraw {
          0% { clip-path: polygon(0 0, 0 0, 0 0, 0 0, 0 0); }
          25% { clip-path: polygon(0 0, 100% 0, 100% 0, 100% 0, 100% 0); }
          50% { clip-path: polygon(0 0, 100% 0, 100% 100%, 100% 100%, 100% 100%); }
          75% { clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%, 0 100%); }
          100% { clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%, 0 0); }
        }
        .cta-button:hover .button-border-draw {
          opacity: 1;
          animation: btnBorderDraw 0.5s linear forwards;
        }
      `}</style>

      {/* Background drifting teal orb */}
      <div 
        ref={orbRef} 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full pointer-events-none z-10" 
        style={{ 
          background: 'radial-gradient(circle, rgba(0,180,160,0.04) 0%, rgba(0,180,160,0) 70%)', 
          filter: 'blur(40px)' 
        }} 
      />

      <div className="cta-content max-w-5xl mx-auto px-6 md:px-12 text-center flex flex-col items-center gap-8 relative z-20">
        {/* 3D letters wrap */}
        <h2 
          className="font-bebas text-4xl sm:text-5xl md:text-6xl text-white tracking-wider max-w-4xl leading-none flex flex-wrap justify-center gap-[0.25em] overflow-hidden py-2"
          style={{ perspective: '1000px' }}
        >
          {words.map((word, wIndex) => (
            <span key={wIndex} className="inline-flex gap-[0.02em]">
              {word.split('').map((char, cIndex) => (
                <span key={cIndex} className="inline-block overflow-hidden relative">
                  <span 
                    className="cta-char inline-block opacity-0" 
                    style={{ 
                      transform: 'rotateX(-90deg)',
                      transformOrigin: 'top center'
                    }}
                  >
                    {char}
                  </span>
                </span>
              ))}
            </span>
          ))}
        </h2>
        
        <p
          ref={subtextRef}
          className="font-space text-secondary text-sm md:text-base max-w-xl tracking-wider leading-relaxed opacity-0"
          style={{ transform: 'translateY(30px)' }}
        >
          Chat directly with our expert aquarists. Get real-time availability, custom pricing, and shipping details tailored to your location.
        </p>

        <a
          ref={btnRef}
          href="https://wa.me/919188302700"
          target="_blank"
          rel="noopener noreferrer"
          className="cta-button relative z-10 flex items-center gap-3 px-10 py-5 bg-black border border-white/10 text-white hover:text-accent font-space text-sm font-semibold uppercase tracking-wider rounded-full transition-colors duration-300 mt-4 opacity-0"
          style={{ transform: 'translateY(20px)' }}
        >
          {/* Overlay drawing border */}
          <div className="absolute inset-0 border border-accent rounded-full opacity-0 button-border-draw pointer-events-none z-20" />

          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" className="relative z-10">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
          <span className="relative z-10">Get in Touch</span>
        </a>
      </div>
    </section>
  )
}
