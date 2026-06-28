'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const statsData = [
  { number: '64.9', suffix: 'K', label: 'Instagram Followers' },
  { number: '10', suffix: 'M+', label: 'Viral Views' },
  { number: '1800', suffix: '+', label: 'Posts Published' },
  { number: '15', suffix: '+', label: 'Rare Species' },
]

export default function Stats() {
  const containerRef = useRef<HTMLDivElement>(null)
  const numRefs = useRef<(HTMLSpanElement | null)[]>([])
  const dividerRef = useRef<HTMLDivElement>(null)
  const scanLineRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 85%',
      }
    })

    // 1. Flash scan line sweep left -> right in 0.8s
    tl.fromTo(scanLineRef.current,
      { left: '0%', opacity: 0.8 },
      {
        left: '100%',
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
      }
    )

    // 2. Teal divider line draws left to right width: 0% -> 100%
    tl.fromTo(dividerRef.current,
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: 1.2,
        ease: 'power3.out',
      },
      '-=0.6'
    )

    // 3. Staggered Card Slide-up (y:80)
    tl.fromTo('.stat-item',
      { opacity: 0, y: 80 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        stagger: 0.2,
        ease: 'power3.out',
      },
      '-=0.8'
    )

    // 4. Number counters scramble + count up slowly over 1.5s
    statsData.forEach((stat, i) => {
      const el = numRefs.current[i]
      if (!el) return
      const targetVal = parseFloat(stat.number)
      const isFloat = stat.number.includes('.')

      const obj = { val: 0, progress: 0 }
      gsap.to(obj, {
        val: targetVal,
        progress: 1,
        duration: 1.5,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 85%',
        },
        onUpdate: () => {
          if (el) {
            if (obj.progress < 0.75) {
              // Scramble digits
              el.textContent = stat.number.split('').map(char => {
                if (char === '.' || char === '+' || char === 'M' || char === 'K') return char;
                return Math.floor(Math.random() * 10).toString();
              }).join('');
            } else {
              // Settle on value
              el.textContent = isFloat ? obj.val.toFixed(1) : Math.round(obj.val).toString()
            }
          }
        }
      })
    })

    // 5. Label underlines: draw left to right stagger 0.2s
    tl.fromTo('.stat-underline',
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out',
      },
      '-=0.6'
    )

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill())
    }
  }, [])

  return (
    <section id="stats" ref={containerRef} className="w-full pt-[60px] pb-0 bg-transparent relative z-[1] overflow-hidden">
      {/* Sweeping scan line */}
      <div 
        ref={scanLineRef} 
        className="absolute top-0 bottom-0 w-[2px] bg-white pointer-events-none z-30" 
        style={{ left: 0, opacity: 0 }} 
      />

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full pointer-events-none z-0" 
        style={{ 
          background: 'radial-gradient(circle, rgba(0,180,160,0.04) 0%, rgba(0,180,160,0) 70%)', 
          filter: 'blur(35px)' 
        }} 
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-6 divide-y md:divide-y-0 md:divide-x divide-white/5">
          {statsData.map((stat, i) => (
            <div
              key={i}
              className="stat-item flex flex-col items-center text-center pt-8 md:pt-0 md:px-4 opacity-0"
              style={{ transform: 'translateY(80px)' }}
            >
              <div className="font-bebas text-8xl lg:text-9xl text-white leading-none flex items-baseline justify-center">
                <span ref={(el) => { numRefs.current[i] = el }}>0</span>
                <span className="text-accent text-[0.55em] tracking-normal font-sans ml-1">
                  {stat.suffix}
                </span>
              </div>
              
              {/* Stat label with drawing underline wrapper */}
              <div className="relative mt-4 inline-block pb-1">
                <p className="font-space text-secondary text-xs uppercase tracking-widest">
                  {stat.label}
                </p>
                <div className="stat-underline absolute bottom-0 left-0 right-0 h-[1px] bg-[#00b4a0] origin-left scale-x-0" />
              </div>
            </div>
          ))}
        </div>
        {/* Thin teal horizontal line divider below stats row */}
        <div
          ref={dividerRef}
          className="w-full h-[1px] bg-[#00b4a0] mt-16 origin-left"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>
    </section>
  )
}
