import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Twitter } from 'lucide-react';
import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 3000);
  };

  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8 bg-stone-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl sm:text-6xl font-bold bg-gradient-to-r from-amber-900 to-orange-800 bg-clip-text text-transparent mb-4">
            Visit Us
          </h2>
          <div className="h-1 w-32 bg-gradient-to-r from-amber-800 to-orange-800 mx-auto mb-8"></div>
          <p className="text-lg text-stone-600 max-w-2xl mx-auto">
            Find us on Park Street or reach out—we'd love to welcome you to our cozy corner of Kolkata!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div className="bg-white p-8 rounded-2xl shadow-md">
              <h3 className="text-2xl font-bold text-amber-900 mb-6">Get in Touch</h3>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-stone-700 mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-stone-300 focus:border-amber-800 focus:ring-2 focus:ring-amber-800/20 outline-none transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-stone-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-stone-300 focus:border-amber-800 focus:ring-2 focus:ring-amber-800/20 outline-none transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-stone-700 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-stone-300 focus:border-amber-800 focus:ring-2 focus:ring-amber-800/20 outline-none transition-all resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full px-6 py-3 bg-amber-800 text-white rounded-lg font-medium hover:bg-amber-900 transition-all duration-300 hover:shadow-lg"
                >
                  {submitted ? 'Message Sent!' : 'Send Message'}
                </button>
              </form>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-amber-100 to-orange-100 rounded-full flex items-center justify-center">
                <MapPin className="text-amber-800" size={24} />
              </div>
              <div>
                <h4 className="font-bold text-amber-900 mb-1">Location</h4>
                <p className="text-stone-600">45, Park Street<br />Kolkata - 700016, West Bengal</p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-amber-100 to-orange-100 rounded-full flex items-center justify-center">
                <Phone className="text-amber-800" size={24} />
              </div>
              <div>
                <h4 className="font-bold text-amber-900 mb-1">Phone</h4>
                <p className="text-stone-600">+91 98765 43210</p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-amber-100 to-orange-100 rounded-full flex items-center justify-center">
                <Mail className="text-amber-800" size={24} />
              </div>
              <div>
                <h4 className="font-bold text-amber-900 mb-1">Email</h4>
                <p className="text-stone-600">hello@brewandbliss.com</p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-amber-100 to-orange-100 rounded-full flex items-center justify-center">
                <Clock className="text-amber-800" size={24} />
              </div>
              <div>
                <h4 className="font-bold text-amber-900 mb-2">Hours</h4>
                <div className="text-stone-600 space-y-1 text-sm">
                  <p>Monday - Friday: 7:00 AM - 10:00 PM</p>
                  <p>Saturday - Sunday: 8:00 AM - 11:00 PM</p>
                  <p className="text-amber-800 font-semibold mt-2">Open on all public holidays!</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-md">
              <h4 className="font-bold text-amber-900 mb-4">Follow Us</h4>
              <div className="flex gap-4">
                <a href="#" className="w-12 h-12 bg-gradient-to-br from-amber-100 to-orange-100 rounded-full flex items-center justify-center text-amber-800 hover:bg-amber-200 transition-all duration-300">
                  <Instagram size={20} />
                </a>
                <a href="#" className="w-12 h-12 bg-gradient-to-br from-amber-100 to-orange-100 rounded-full flex items-center justify-center text-amber-800 hover:bg-amber-200 transition-all duration-300">
                  <Facebook size={20} />
                </a>
                <a href="#" className="w-12 h-12 bg-gradient-to-br from-amber-100 to-orange-100 rounded-full flex items-center justify-center text-amber-800 hover:bg-amber-200 transition-all duration-300">
                  <Twitter size={20} />
                </a>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-md overflow-hidden h-64">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3685.2839876543210!2d88.36516!3d22.552!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a0277ef4567890!2sPark%20Street%2C%20Kolkata!5e0!3m2!1sen!2sin!4v1699999999999"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
