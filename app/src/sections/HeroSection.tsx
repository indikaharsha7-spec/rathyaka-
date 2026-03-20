import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Phone, Clock } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subheadlineRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const image = imageRef.current;
    const headline = headlineRef.current;
    const subheadline = subheadlineRef.current;
    const cta = ctaRef.current;
    const info = infoRef.current;

    if (!section || !image || !headline || !subheadline || !cta || !info) return;

    const ctx = gsap.context(() => {
      // Initial load animation
      const loadTl = gsap.timeline({ defaults: { ease: 'power2.out' } });

      loadTl
        .fromTo(image, 
          { opacity: 0, x: '-12vw', scale: 0.98 },
          { opacity: 1, x: 0, scale: 1, duration: 0.9 }
        )
        .fromTo(headline,
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.7 },
          '-=0.5'
        )
        .fromTo(subheadline,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.6 },
          '-=0.4'
        )
        .fromTo(cta,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.5 },
          '-=0.3'
        )
        .fromTo(info,
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.5 },
          '-=0.2'
        );

      // Scroll-driven exit animation
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
          onLeaveBack: () => {
            // Reset all elements when scrolling back to top
            gsap.set([image, headline, subheadline, cta, info], {
              opacity: 1, x: 0, y: 0, scale: 1
            });
          }
        }
      });

      // Exit animations (70% - 100%)
      scrollTl
        .fromTo(image,
          { x: 0, opacity: 1 },
          { x: '-18vw', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo(headline,
          { x: 0, opacity: 1 },
          { x: '10vw', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo(subheadline,
          { x: 0, opacity: 1 },
          { x: '10vw', opacity: 0, ease: 'power2.in' },
          0.72
        )
        .fromTo(cta,
          { y: 0, opacity: 1 },
          { y: '10vh', opacity: 0, ease: 'power2.in' },
          0.74
        )
        .fromTo(info,
          { y: 0, opacity: 1 },
          { y: '10vh', opacity: 0, ease: 'power2.in' },
          0.76
        );
    }, section);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="section-pinned bg-[#F6F6F2] z-10"
    >
      <div className="wavy-pattern" />
      
      <div className="relative w-full h-full flex items-center px-[6vw]">
        {/* Hero Image Card */}
        <div
          ref={imageRef}
          className="absolute left-[6vw] top-[18vh] w-[42vw] h-[64vh] card-rounded"
        >
          <img
            src="/images/hero_storefront.jpg"
            alt="Rathnayaka Stores"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Content Block */}
        <div className="absolute left-[54vw] top-[22vh] w-[40vw]">
          <h1
            ref={headlineRef}
            className="text-[48px] lg:text-[56px] xl:text-[64px] font-extrabold text-[#2B2B2B] leading-[1.05] mb-6"
          >
            Your Friendly Neighborhood Store in Bandarawela
          </h1>
          
          <p
            ref={subheadlineRef}
            className="text-lg lg:text-xl text-[#6D6D6D] leading-relaxed mb-8 max-w-[90%]"
          >
            Fresh groceries, quality books, and daily essentials—right around the corner.
          </p>

          <button
            ref={ctaRef}
            onClick={() => scrollToSection('contact')}
            className="btn-primary text-lg mb-10"
          >
            Visit Us Today
          </button>

          {/* Info Card */}
          <div
            ref={infoRef}
            className="flex flex-wrap gap-6 text-[#6D6D6D]"
          >
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-[#F27C4F]" />
              <span className="text-sm font-medium">Open daily • 8 AM – 8 PM</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-5 h-5 text-[#F27C4F]" />
              <span className="text-sm font-medium">0572 231 865</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-[#F27C4F]" />
              <span className="text-sm font-medium">Bandarawela, Sri Lanka</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
