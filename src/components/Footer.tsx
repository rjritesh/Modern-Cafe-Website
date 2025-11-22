import { Coffee, Instagram, Facebook, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-amber-950 text-amber-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Coffee size={32} className="text-amber-400" />
              <span className="text-2xl font-bold">Brew & Bliss</span>
            </div>
            <p className="text-amber-100 mb-4">
              Kolkata's beloved destination for artisanal coffee, authentic hospitality, and unforgettable moments on Park Street since 2018.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 bg-amber-900 rounded-full flex items-center justify-center hover:bg-amber-800 transition-colors"
              >
                <Instagram size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-amber-900 rounded-full flex items-center justify-center hover:bg-amber-800 transition-colors"
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-amber-900 rounded-full flex items-center justify-center hover:bg-amber-800 transition-colors"
              >
                <Twitter size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2 text-amber-100">
              <li><a href="#about" className="hover:text-amber-400 transition-colors">About Us</a></li>
              <li><a href="#menu" className="hover:text-amber-400 transition-colors">Menu</a></li>
              <li><a href="#gallery" className="hover:text-amber-400 transition-colors">Gallery</a></li>
              <li><a href="#contact" className="hover:text-amber-400 transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4">Contact</h4>
            <ul className="space-y-2 text-amber-100">
              <li>45, Park Street</li>
              <li>Kolkata - 700016</li>
              <li>+91 98765 43210</li>
              <li>hello@brewandbliss.com</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-amber-900 pt-8 text-center text-amber-100">
          <p>&copy; 2024 Brew & Bliss. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
