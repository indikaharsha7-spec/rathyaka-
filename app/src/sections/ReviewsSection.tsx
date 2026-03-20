import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Quote } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const reviews = [
  {
    id: 1,
    quote: 'Best place for quick shopping—always find what I need.',
    image: '/images/testimonial_a.jpg',
    author: 'Local Customer'
  },
  {
    id: 2,
    quote: 'Lots of grocery items and great prices. Highly recommended!',
    image: '/images/testimonial_b.jpg',
    author: 'Local Customer'
  },
  {
    id: 3,
    quote: 'You can buy books here too. Friendly staff every time.',
    image: '/images/testimonial_c.jpg',
    author: 'Local Customer'
  }
];

export default function ReviewsSection() {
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
          { x: '-10vw', y: '18vh', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo(cards[1],
          { y: 0, opacity: 1 },
          { y: '22vh', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo(cards[2],
          { x: 0, y: 0, opacity: 1 },
          { x: '10vw', y: '18vh', opacity: 0, ease: 'power2.in' },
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
      id="reviews"
      className="section-pinned bg-[#F6F6F2] z-40"
    >
      <div className="wavy-pattern" />
      
      <div className="relative w-full h-full flex flex-col items-center justify-center">
        {/* Heading */}
        <div
          ref={headingRef}
          className="absolute top-[10vh] left-1/2 -translate-x-1/2 text-center w-[70vw]"
        >
          <h2 className="text-[34px] lg:text-[44px] font-bold text-[#2B2B2B] mb-3">
            What neighbors say
          </h2>
          <p className="text-lg text-[#6D6D6D]">
            Real stories from Bandarawela.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="absolute top-[34vh] left-1/2 -translate-x-1/2 w-[88vw] max-w-[1400px] grid grid-cols-3 gap-[3vw]">
          {reviews.map((review, index) => (
            <div
              key={review.id}
              ref={el => { cardsRef.current[index] = el; }}
              className="card-rounded relative h-[52vh] group"
            >
              <img
                src={review.image}
                alt={review.author}
                className="w-full h-full object-cover"
              />
              
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />
              
              {/* Quote Icon */}
              <div className="absolute top-5 left-5 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <Quote className="w-5 h-5 text-white" />
              </div>
              
              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="text-xl font-medium text-white mb-4 leading-relaxed">
                  "{review.quote}"
                </p>
                <p className="text-white/70 text-sm">
                  — {review.author}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
