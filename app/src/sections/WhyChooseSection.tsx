import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { DollarSign, Heart, MapPin } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const benefits = [
  {
    id: 1,
    title: 'Affordable Prices',
    image: '/images/benefit_prices.jpg',
    icon: DollarSign,
    description: 'Quality products at prices that fit your budget'
  },
  {
    id: 2,
    title: 'Friendly Service',
    image: '/images/benefit_service.jpg',
    icon: Heart,
    description: 'Our team is always ready to help with a smile'
  },
  {
    id: 3,
    title: 'Convenient Location',
    image: '/images/benefit_location.jpg',
    icon: MapPin,
    description: 'Right in the heart of Bandarawela'
  }
];

export default function WhyChooseSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const heading = headingRef.current;
    const cards = cardsRef.current.filter(Boolean);

    if (!section || !heading || cards.length === 0) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        }
      });

      // ENTRANCE (0% - 30%)
      scrollTl
        .fromTo(heading,
          { opacity: 0, y: '-6vh' },
          { opacity: 1, y: 0, ease: 'none' },
          0
        )
        .fromTo(cards[0],
          { opacity: 0, x: '-50vw', scale: 0.96 },
          { opacity: 1, x: 0, scale: 1, ease: 'none' },
          0.02
        )
        .fromTo(cards[1],
          { opacity: 0, y: '60vh', scale: 0.96 },
          { opacity: 1, y: 0, scale: 1, ease: 'none' },
          0.06
        )
        .fromTo(cards[2],
          { opacity: 0, x: '50vw', scale: 0.96 },
          { opacity: 1, x: 0, scale: 1, ease: 'none' },
          0.1
        );

      // SETTLE (30% - 70%) - hold position

      // EXIT (70% - 100%)
      scrollTl
        .fromTo(cards[0],
          { x: 0, y: 0, opacity: 1 },
          { x: '-10vw', y: '-18vh', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo(cards[1],
          { y: 0, opacity: 1 },
          { y: '-22vh', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo(cards[2],
          { x: 0, y: 0, opacity: 1 },
          { x: '10vw', y: '-18vh', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo(heading,
          { opacity: 1 },
          { opacity: 0, ease: 'power2.in' },
          0.75
        );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="section-pinned bg-[#F6F6F2] z-30"
    >
      <div className="wavy-pattern" />
      
      <div className="relative w-full h-full flex flex-col items-center justify-center">
        {/* Heading */}
        <div
          ref={headingRef}
          className="absolute top-[10vh] left-1/2 -translate-x-1/2 text-center w-[70vw]"
        >
          <h2 className="text-[34px] lg:text-[44px] font-bold text-[#2B2B2B] mb-3">
            Why families trust us
          </h2>
          <p className="text-lg text-[#6D6D6D]">
            Quality, care, and convenience—since day one.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="absolute top-[34vh] left-1/2 -translate-x-1/2 w-[88vw] max-w-[1400px] grid grid-cols-3 gap-[3vw]">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div
                key={benefit.id}
                ref={el => { cardsRef.current[index] = el; }}
                className="card-rounded relative h-[52vh] group cursor-pointer"
              >
                <img
                  src={benefit.image}
                  alt={benefit.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                
                {/* Icon Badge */}
                <div className="absolute top-5 left-5 w-12 h-12 rounded-full bg-[#F27C4F] flex items-center justify-center">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                
                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-2xl font-bold text-white mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-white/80 text-sm">
                    {benefit.description}
                  </p>
                </div>

                {/* Hover Effect */}
                <div className="absolute inset-0 bg-[#F27C4F]/0 transition-colors duration-300 group-hover:bg-[#F27C4F]/10" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
