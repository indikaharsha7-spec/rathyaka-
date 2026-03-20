import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Phone, Clock, Navigation } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const contactInfo = [
  {
    icon: MapPin,
    label: 'Address',
    value: 'Rathnayaka Stores, Bandarawela, Sri Lanka'
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '0572 231 865'
  },
  {
    icon: Clock,
    label: 'Opening Hours',
    value: 'Open daily: 8:00 AM – 8:00 PM'
  }
];

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const heading = headingRef.current;
    const map = mapRef.current;
    const cards = cardsRef.current.filter(Boolean);

    if (!section || !heading || !map || cards.length === 0) return;

    const ctx = gsap.context(() => {
      // Flowing section - elements animate as they enter viewport
      gsap.fromTo(heading,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: heading,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      gsap.fromTo(map,
        { opacity: 0, y: 60, scale: 0.98 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.9,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: map,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      cards.forEach((card, index) => {
        gsap.fromTo(card,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            delay: index * 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const openDirections = () => {
    window.open('https://www.google.com/maps/search/?api=1&query=Bandarawela+Sri+Lanka', '_blank');
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative bg-[#E9F5E7] z-50 py-[10vh]"
    >
      <div className="wavy-pattern" />
      
      <div className="relative max-w-[1200px] mx-auto px-6">
        {/* Heading */}
        <div
          ref={headingRef}
          className="text-center mb-10"
        >
          <h2 className="text-[34px] lg:text-[44px] font-bold text-[#2B2B2B] mb-3">
            Visit us in Bandarawela
          </h2>
          <p className="text-lg text-[#6D6D6D]">
            We're easy to find and happy to help.
          </p>
        </div>

        {/* Map Card */}
        <div
          ref={mapRef}
          className="card-rounded w-full h-[44vh] mb-10 relative overflow-hidden"
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15861.548970724262!2d80.9956!3d6.8256!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae3c5c5c5c5c5c5%3A0x5c5c5c5c5c5c5c5c!2sBandarawela%2C%20Sri%20Lanka!5e0!3m2!1sen!2sus!4v1234567890"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Rathnayaka Stores Location"
          />
        </div>

        {/* Contact Info Cards */}
        <div className="grid grid-cols-3 gap-6 mb-10">
          {contactInfo.map((info, index) => {
            const Icon = info.icon;
            return (
              <div
                key={info.label}
                ref={el => { cardsRef.current[index] = el; }}
                className="bg-white card-rounded p-6 text-center hover:shadow-lg transition-shadow duration-300"
              >
                <div className="w-12 h-12 rounded-full bg-[#F27C4F]/10 flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-6 h-6 text-[#F27C4F]" />
                </div>
                <h3 className="text-sm font-semibold text-[#6D6D6D] uppercase tracking-wider mb-2">
                  {info.label}
                </h3>
                <p className="text-[#2B2B2B] font-medium">
                  {info.value}
                </p>
              </div>
            );
          })}
        </div>

        {/* CTA Button */}
        <div className="text-center">
          <button
            onClick={openDirections}
            className="btn-primary inline-flex items-center gap-2"
          >
            <Navigation className="w-5 h-5" />
            Get Directions
          </button>
        </div>
      </div>
    </section>
  );
}
