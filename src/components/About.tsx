import { Heart, Users, Leaf } from 'lucide-react';

export default function About() {
  const values = [
    {
      icon: <Heart size={32} />,
      title: 'Crafted with Love',
      description: 'Every cup is prepared with care and attention to detail, honoring traditional Bengali warmth'
    },
    {
      icon: <Users size={32} />,
      title: 'Community First',
      description: 'A gathering place where Kolkatans from all walks of life connect and create memories'
    },
    {
      icon: <Leaf size={32} />,
      title: 'Sustainably Sourced',
      description: 'We partner with fair-trade farmers to bring you ethically sourced, premium coffee beans'
    }
  ];

  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl sm:text-6xl font-bold bg-gradient-to-r from-amber-900 to-orange-800 bg-clip-text text-transparent mb-4">
            Our Story
          </h2>
          <div className="h-1 w-32 bg-gradient-to-r from-amber-800 to-orange-800 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <div className="space-y-6">
            <p className="text-lg text-stone-600 leading-relaxed">
              Born in the heart of Kolkata in 2018, Brew & Bliss is where the city's coffee culture meets the warmth of Bengali hospitality. We envisioned a space that celebrates the spirit of Kolkata—intellectual, artistic, and deeply connected to its people.
            </p>
            <p className="text-lg text-stone-600 leading-relaxed">
              Every morning, our master baristas craft each cup with precision and passion, transforming premium beans from around the world into unforgettable experiences. Whether you're here to work, dream, or simply unwind with friends, Brew & Bliss is your sanctuary.
            </p>
            <p className="text-lg text-stone-600 leading-relaxed">
              We've hosted countless conversations, celebrated milestones, and become part of Kolkata's literary and creative renaissance—one perfect cup at a time.
            </p>
          </div>
          <div className="relative h-96 rounded-2xl overflow-hidden shadow-2xl">
            <img
              src="https://lh3.googleusercontent.com/p/AF1QipPze1FZiBgiTltQXsCDnwT2Too0RZk4g6Cz--yE=s1360-w1360-h1020-rw"
              alt="Cafe interior in Kolkata"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <div
              key={index}
              className="relative p-8 rounded-2xl bg-gradient-to-br from-amber-50 to-orange-50 hover:shadow-xl transition-all duration-300 group"
            >
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-amber-100 to-orange-100 opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
              <div className="relative">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-amber-200 to-orange-200 text-amber-900 mb-6">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-amber-900 mb-3">{value.title}</h3>
                <p className="text-stone-600 leading-relaxed">{value.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl p-8 md:p-12">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <p className="text-5xl font-bold text-amber-900 mb-2">6+</p>
              <p className="text-stone-600">Years Serving Kolkata</p>
            </div>
            <div className="text-center">
              <p className="text-5xl font-bold text-amber-900 mb-2">50k+</p>
              <p className="text-stone-600">Coffee Lovers Served</p>
            </div>
            <div className="text-center">
              <p className="text-5xl font-bold text-amber-900 mb-2">24</p>
              <p className="text-stone-600">Premium Coffee Blends</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
