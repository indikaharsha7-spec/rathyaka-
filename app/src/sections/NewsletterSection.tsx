import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MessageCircle, Send } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function NewsletterSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const image = imageRef.current;
    const content = contentRef.current;

    if (!section || !image || !content) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(image,
        { opacity: 0, x: -60 },
        {
          opacity: 1,
          x: 0,
          duration: 0.9,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      gsap.fromTo(content,
        { opacity: 0, x: 60 },
        {
          opacity: 1,
          x: 0,
          duration: 0.9,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  const openWhatsApp = () => {
    window.open('https://wa.me/94572231865', '_blank');
  };

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#F6F6F2] z-50 py-[10vh]"
    >
      <div className="wavy-pattern" />
      
      <div className="relative max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-2 gap-12 items-center">
          {/* Image Card */}
          <div
            ref={imageRef}
            className="card-rounded h-[56vh] overflow-hidden"
          >
            <img
              src="/images/closing_shop_scene.jpg"
              alt="Rathnayaka Stores Interior"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Content */}
          <div ref={contentRef}>
            <h2 className="text-[34px] lg:text-[44px] font-bold text-[#2B2B2B] mb-4">
              Stay connected
            </h2>
            <p className="text-lg text-[#6D6D6D] mb-8">
              Get updates on fresh arrivals, offers, and new stock.
            </p>

            {subscribed ? (
              <div className="bg-[#E9F5E7] rounded-2xl p-6 mb-6">
                <p className="text-[#2B2B2B] font-medium">
                  Thank you for subscribing! We'll keep you updated.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mb-6">
                <div className="flex gap-3">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email address"
                    className="flex-1 px-5 py-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#F27C4F] focus:border-transparent transition-all"
                    required
                  />
                  <button
                    type="submit"
                    className="btn-primary px-6"
                  >
                    <Send className="w-5 h-5" />
                  </button>
                </div>
              </form>
            )}

            {/* WhatsApp Link */}
            <button
              onClick={openWhatsApp}
              className="inline-flex items-center gap-2 text-[#6D6D6D] hover:text-[#F27C4F] transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              <span className="font-medium">Prefer WhatsApp? Chat with us</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
