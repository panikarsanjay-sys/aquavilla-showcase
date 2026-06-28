'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Stats from '@/components/Stats'
import Species from '@/components/Species'
import Reels from '@/components/Reels'
import CTA from '@/components/CTA'
import Footer from '@/components/Footer'

gsap.registerPlugin(ScrollTrigger)

const testimonialsData = [
  {
    name: 'Balajis',
    text: 'Thanks AquaVilla for the wonderful fishes and service. I appreciate your patience and attending customers in a very nice manner and sending parcels all over India.',
  },
  {
    name: 'Nikita Salunkhe',
    text: 'Amazing place. Amazing people. Healthy fishes. Lots of fish varieties available. Must visit.',
  },
  {
    name: 'Aaron Lobo',
    text: 'Came from Goa specially to see this store. Best place for variety of fish. Best planted setups, kind and polite staff.',
  },
]

export default function Home() {
  const testimonialsRef = useRef<HTMLDivElement>(null)
  const locationRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // 1. Testimonials Stagger
    gsap.fromTo('.testimonial-card',
      { opacity: 0, y: 80 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.testimonial-grid',
          start: 'top 85%',
        }
      }
    )

    // 2. Location Entrance (Left/Right)
    gsap.fromTo('.location-info',
      { opacity: 0, x: -60 },
      {
        opacity: 1,
        x: 0,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: locationRef.current,
          start: 'top 85%',
        }
      }
    )

    gsap.fromTo('.location-map',
      { opacity: 0, x: 60 },
      {
        opacity: 1,
        x: 0,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: locationRef.current,
          start: 'top 85%',
        }
      }
    )

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill())
    }
  }, [])

  return (
    <main className="min-h-screen bg-transparent text-white relative">
      <Navbar />
      <Hero />
      <Stats />
      <Species />
      <Reels />

      {/* Testimonials Section */}
      <section id="testimonials" ref={testimonialsRef} className="w-full pt-[60px] pb-[12px] bg-transparent relative z-[1]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="mb-16">
            <p className="font-space text-accent text-xs uppercase tracking-widest mb-3">
              03 / Client Reviews
            </p>
            <h2 className="font-bebas text-5xl sm:text-6xl md:text-7xl text-white tracking-wider">
              TESTIMONIALS
            </h2>
          </div>

          <div className="testimonial-grid grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonialsData.map((t, idx) => (
              <div
                key={idx}
                className="testimonial-card group bg-[#0a0a0a] border border-white/10 p-8 flex flex-col justify-between h-[250px] opacity-0"
                style={{ transform: 'translateY(80px)' }}
              >
                <div>
                  <div className="flex gap-1 text-[#00b4a0] mb-4">
                    {Array.from({ length: 5 }).map((_, s) => (
                      <span key={s} className="text-lg">★</span>
                    ))}
                  </div>
                  <p className="font-space text-secondary text-sm leading-relaxed italic">
                    &ldquo;{t.text}&rdquo;
                  </p>
                </div>
                <h3 className="font-bebas text-xl text-white tracking-wide mt-6">
                  {t.name}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section id="location" ref={locationRef} className="w-full pt-[60px] pb-[60px] bg-transparent relative z-[1] overflow-hidden">
        <div className="w-full px-6 md:px-12 lg:px-20 grid grid-cols-1 lg:grid-cols-10 gap-12 items-center">
          {/* Left Column takes 40% width (col-span-4) */}
          <div className="location-info lg:col-span-4 flex flex-col gap-6 opacity-0" style={{ transform: 'translateX(-60px)' }}>
            <div>
              <p className="font-space text-accent text-xs uppercase tracking-widest mb-3">
                04 / Find Us
              </p>
              <h2 className="font-bebas text-5xl sm:text-6xl md:text-7xl text-white tracking-wider">
                VISIT US
              </h2>
            </div>
            
            <div className="flex flex-col gap-4 font-space">
              <div>
                <span className="text-accent text-xs uppercase tracking-wider block mb-1">Address</span>
                <p className="text-secondary text-sm">Tarabai Park, Kolhapur, Maharashtra</p>
                
                {/* 4.8 ⭐ Google Rating and Reviews */}
                <div className="text-accent text-xs flex items-center gap-1.5 mt-1 font-space">
                  <span className="font-semibold text-white">4.8</span>
                  <span className="text-sm">★</span>
                  <span>Google rating</span>
                  <span className="text-white/20">|</span>
                  <span>602 reviews</span>
                </div>
              </div>
              
              <div>
                <span className="text-accent text-xs uppercase tracking-wider block mb-1">Hours</span>
                <p className="text-secondary text-sm">Mon - Sun: 10:00 AM - 8:00 PM</p>
              </div>
              
              <div>
                <span className="text-accent text-xs uppercase tracking-wider block mb-1">Contact</span>
                <a
                  href="https://wa.me/919188302700"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-accent text-sm flex items-center gap-2 mt-1 transition-colors group"
                >
                  <span>+91 9188302700</span>
                  <span className="text-accent group-hover:translate-x-1 transition-transform">&rarr; WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column takes 60% width (col-span-6) */}
          <div className="location-map lg:col-span-6 w-full opacity-0" style={{ transform: 'translateX(60px)' }}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3821.6988397997407!2d74.22500107488082!3d16.69194722246733!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc101055b01d5cb%3A0x2baf0d3a98a64be3!2sAquaVilla!5e0!3m2!1sen!2sin!4v1782634399065!5m2!1sen!2sin"
              width="100%"
              height="400px"
              style={{ border: '2px solid #00b4a0', borderRadius: '8px' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      <CTA />
      <Footer />
    </main>
  )
}
