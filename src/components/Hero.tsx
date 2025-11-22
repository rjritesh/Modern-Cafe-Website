import { Coffee, MapPin } from 'lucide-react';
import { useState, useEffect } from 'react';

interface HeroProps {
  setActiveSection: (section: string) => void;
}

export default function Hero({ setActiveSection }: HeroProps) {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToMenu = () => {
    const element = document.getElementById('menu');
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setActiveSection('menu');
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50"></div>

      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-72 h-72 bg-amber-400 rounded-full mix-blend-multiply"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-orange-400 rounded-full mix-blend-multiply"></div>
        <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-rose-400 rounded-full mix-blend-multiply"></div>
      </div>

      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <div className="mb-8 flex justify-center">
          <div className="relative">
            <div className="absolute inset-0 bg-amber-200 rounded-full blur-2xl opacity-30"></div>
            <Coffee size={72} className="text-amber-900 relative" strokeWidth={1.5} />
          </div>
        </div>

        <div className="mb-6">
          <h1 className="text-6xl sm:text-7xl lg:text-8xl font-bold bg-gradient-to-r from-amber-900 via-orange-800 to-rose-900 bg-clip-text text-transparent mb-4 tracking-tight">
            Brew & Bliss
          </h1>
          <div className="h-1 w-24 bg-gradient-to-r from-amber-800 to-orange-800 mx-auto"></div>
        </div>

        <p className="text-2xl sm:text-3xl text-amber-900 mb-6 font-light tracking-wide">
          Kolkata's Cozy Coffee Haven
        </p>

        <p className="text-lg sm:text-xl text-stone-600 mb-4 max-w-2xl mx-auto leading-relaxed">
          Experience authentic coffee culture blended with the warmth of Bengali hospitality. Handpicked beans, artisanal brewing, and the perfect corner to unwind.
        </p>

        <div className="flex items-center justify-center gap-2 mb-12 text-amber-800">
          <MapPin size={20} />
          <span className="text-sm font-medium">Park Street, Kolkata</span>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <button
            onClick={scrollToMenu}
            className="group px-8 py-4 bg-gradient-to-r from-amber-800 to-orange-800 text-white rounded-full font-semibold hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 hover:from-amber-900 hover:to-orange-900"
          >
            Explore Our Menu
          </button>
          <button
            onClick={() => {
              const element = document.getElementById('contact');
              if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="px-8 py-4 bg-white text-amber-800 border-2 border-amber-800 rounded-full font-semibold hover:bg-amber-50 transition-all duration-300"
          >
            Find Us
          </button>
        </div>

        <div className="mt-16 grid grid-cols-3 gap-8 max-w-2xl mx-auto">
          <div className="text-center">
            <div className="text-4xl font-bold text-amber-900 mb-2">6+</div>
            <p className="text-sm text-stone-600">Years of Excellence</p>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-amber-900 mb-2">50k+</div>
            <p className="text-sm text-stone-600">Happy Customers</p>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-amber-900 mb-2">24</div>
            <p className="text-sm text-stone-600">Coffee Varieties</p>
          </div>
        </div>
      </div>

      <div
        className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-stone-50 to-transparent pointer-events-none"
        style={{ transform: `translateY(${scrollY * 0.5}px)` }}
      ></div>
    </div>
  );
}
