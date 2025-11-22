import { useState } from 'react';

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('Coffee');

  const categories = ['Coffee', 'Snacks', 'Desserts', 'Specials'];

  const menuItems = {
    Coffee: [
      { name: 'Filter Coffee', description: 'Traditional South Indian coffee with rich aroma', price: '₹150', image: 'https://images.pexels.com/photos/302902/pexels-photo-302902.jpeg?auto=compress&cs=tinysrgb&w=400' },
      { name: 'Masala Chai', description: 'Spiced Indian tea with milk', price: '₹80', image: 'https://images.pexels.com/photos/20270270/pexels-photo-20270270.jpeg?_gl=1*47gc4o*_ga*OTQwNDU2MTA0LjE3NjM4MTMyNjU.*_ga_8JE65Q40S6*czE3NjM4MTMyNjQkbzEkZzEkdDE3NjM4MTM3MDEkajQzJGwwJGgw' },
      { name: 'Cold Coffee', description: 'Iced coffee with whipped cream', price: '₹180', image: 'https://images.pexels.com/photos/1193335/pexels-photo-1193335.jpeg?_gl=1*iov5mu*_ga*OTQwNDU2MTA0LjE3NjM4MTMyNjU.*_ga_8JE65Q40S6*czE3NjM4MTMyNjQkbzEkZzEkdDE3NjM4MTM2NDckajM1JGwwJGgw' },
   
    ],
    Snacks: [
      { name: 'Samosa', description: 'Crispy pastry filled with spiced potatoes', price: '₹40', image: 'https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg?auto=compress&cs=tinysrgb&w=400' },
      { name: 'Paneer Tikka', description: 'Grilled paneer cubes with Indian spices', price: '₹220', image: 'https://images.pexels.com/photos/410648/pexels-photo-410648.jpeg?auto=compress&cs=tinysrgb&w=400' },
      { name: 'Veg Sandwich', description: 'Fresh veggies with chutney and butter', price: '₹120', image: 'https://images.pexels.com/photos/1633578/pexels-photo-1633578.jpeg?auto=compress&cs=tinysrgb&w=400' },
      { name: 'Vada Pav', description: 'Mumbai street-style potato fritter in a bun', price: '₹50', image: 'https://images.pexels.com/photos/1633576/pexels-photo-1633576.jpeg?auto=compress&cs=tinysrgb&w=400' },
    ],
    Desserts: [
      { name: 'Gulab Jamun', description: 'Soft Indian milk dumplings in syrup', price: '₹100', image: 'https://i0.wp.com/www.chitrasfoodbook.com/wp-content/uploads/2016/10/gulab-jamun-using-mix.jpg?w=1200&ssl=1' },
      { name: 'Rasmalai', description: 'Cheese dumplings soaked in sweetened milk', price: '₹120', image: 'https://prashantcorner.com/cdn/shop/files/RasmalaiSR-2.png?v=1720595089&width=1946' },
      { name: 'Kulfi', description: 'Traditional Indian ice cream', price: '₹90', image: 'https://sinfullyspicy.com/wp-content/uploads/2023/03/1-5.jpg' },
      { name: 'Jalebi', description: 'Sweet, crispy spirals soaked in syrup', price: '₹70', image: 'https://sinfullyspicy.com/wp-content/uploads/2014/10/1200-by-1200-images-1.jpg' },
    ],
    Specials: [
      { name: 'Masala Cold Coffee', description: 'Iced coffee infused with Indian spices', price: '₹200', image: 'https://cdn.prod.website-files.com/652f1dc57f648485e3aee801/6836c2b575049ad5f88c940a_bq3gUtvHDhxv5-SyMazR3_image.webp' },
      { name: 'South Indian Breakfast Combo', description: 'Idli, Vada, Sambar & Chutney', price: '₹250', image: 'https://glenindia.com/cdn/shop/articles/image5-13.jpg?v=1753520650' },
      { name: 'Special Chai Platter', description: 'Assorted teas with cookies & snacks', price: '₹300', image: 'https://www.jaipurmasalacompany.com/cdn/shop/articles/5-delicious-snacks-to-enjoy-with-chai-916781.jpg?v=1704362291' },
    ],
  };

  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8 bg-stone-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl sm:text-6xl font-bold bg-gradient-to-r from-amber-900 to-orange-800 bg-clip-text text-transparent mb-4">Our Menu</h2>
          <div className="h-1 w-32 bg-gradient-to-r from-amber-800 to-orange-800 mx-auto mb-8"></div>
          <p className="text-lg text-stone-600 max-w-2xl mx-auto">
            Handpicked Indian cafe favorites and treats to delight every palate
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-gradient-to-r from-amber-800 to-orange-800 text-white shadow-lg'
                  : 'bg-white text-stone-600 hover:bg-amber-50 border border-amber-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {menuItems[activeCategory as keyof typeof menuItems].map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group"
            >
              <div className="h-48 overflow-hidden relative">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold bg-gradient-to-r from-amber-900 to-orange-800 bg-clip-text text-transparent">{item.name}</h3>
                  <span className="text-lg font-bold text-amber-800">{item.price}</span>
                </div>
                <p className="text-stone-600 text-sm">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
