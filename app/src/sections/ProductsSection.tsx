import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const categories = [
  {
    id: 1,
    title: 'Fresh Groceries',
    image: '/images/cat_groceries.jpg',
    description: 'Daily essentials, snacks, household items'
  },
  {
    id: 2,
    title: 'Books & Stationery',
    image: '/images/cat_books.jpg',
    description: 'Educational books, notebooks, supplies'
  },
  {
    id: 3,
    title: 'Daily Essentials',
    image: '/images/cat_essentials.jpg',
    description: 'Personal care, cleaning products'
  }
];

export default function ProductsSection() {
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
          { x: 0, opacity: 1 },
          { x: '-18vw', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo(cards[1],
          { y: 0, opacity: 1 },
          { y: '-12vh', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo(cards[2],
          { x: 0, opacity: 1 },
          { x: '18vw', opacity: 0, ease: 'power2.in' },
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
      id="products"
      className="section-pinned bg-[#F6F6F2] z-20"
    >
      <div className="wavy-pattern" />
      
      <div className="relative w-full h-full flex flex-col items-center justify-center">
        {/* Heading */}
        <div
          ref={headingRef}
          className="absolute top-[10vh] left-1/2 -translate-x-1/2 text-center w-[70vw]"
        >
          <h2 className="text-[34px] lg:text-[44px] font-bold text-[#2B2B2B] mb-3">
            Everything you need, every day
          </h2>
          <p className="text-lg text-[#6D6D6D]">
            Groceries • Books & Stationery • Daily Essentials
          </p>
        </div>

        {/* Cards Grid */}
        <div className="absolute top-[34vh] left-1/2 -translate-x-1/2 w-[88vw] max-w-[1400px] grid grid-cols-3 gap-[3vw]">
          {categories.map((category, index) => (
            <div
              key={category.id}
              ref={el => { cardsRef.current[index] = el; }}
              className="card-rounded relative h-[52vh] group cursor-pointer"
            >
              <img
                src={category.image}
                alt={category.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              
              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-2xl font-bold text-white mb-2">
                  {category.title}
                </h3>
                <p className="text-white/80 text-sm">
                  {category.description}
                </p>
              </div>

              {/* Hover Effect */}
              <div className="absolute inset-0 bg-[#F27C4F]/0 transition-colors duration-300 group-hover:bg-[#F27C4F]/10" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
