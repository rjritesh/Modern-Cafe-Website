export default function Gallery() {
  const images = [
    { url: 'https://lh3.googleusercontent.com/p/AF1QipODKDzsU6cVYxXxbLpbwrNQZyoiUd30qF503Dvu=s1360-w1360-h1020-rw', alt: 'Latte art' },
    { url: 'https://lh3.googleusercontent.com/gps-cs-s/AG0ilSwDarNJJMkaFxgyeXz74bKQ0oBRL_yzRvZqGBDfIFITCNi86FoaeyYWbdeYNbsLAU9X0cmLOSljcjGzW9ZOvaevxLrNZwiXiG4uZ8FFfszMCXQ0JEosmCWSICNr_X6Q9ftlXJHCMw=s1360-w1360-h1020-rw', alt: 'Coffee beans' },
    { url: 'https://lh3.googleusercontent.com/gps-cs-s/AG0ilSxWEb2u9qmXZF-oX-Hfd42DUBiVHL7e2yuIj2K4wCvCr1GEZLXj9tas-xTmQoTRM67xi3Z1NCAy6kgoEVLgT867t4mAoc4fn4WmrFHeK7OqkfUWvLKuVQQVq2Wbf9EcyGovmBb5_gLtFo4I=s1360-w1360-h1020-rw', alt: 'Cozy interior' },
    { url: 'https://lh3.googleusercontent.com/gps-cs-s/AG0ilSyT1C2t8kB8AvcSN4qwosYOZm3_yv3Vwjfk0WrUuHau1HqKVa0PgTYgYo7QiFUlbAEihpRFJ9k2cao2xaIuxXrgh7Ov_vu01BUpkRONaDoxla3YASVgGAWNF0vwupbbxYYVdDM=s1360-w1360-h1020-rw', alt: 'Fresh pastries' },
    { url: 'https://lh3.googleusercontent.com/gps-cs-s/AG0ilSwOpPxMb7F-jx69bCBiVHxB307docs5_6VcjJHBM3lfzr0xlz1nBUvMQPXwWgLU16aKF16ak6gMvAXqLLiPxME_8NONAuZPHVvjOPG9FLfW-Kp6t8F5XomoA2RaiHOWfVqHL-8=s1360-w1360-h1020-rw', alt: 'Espresso machine' },
    { url: 'https://lh3.googleusercontent.com/gps-cs-s/AG0ilSxdvAejLS8oX_pAexAZuzQ1M6eG31w3orQgsGGikjSil_5Wb04Dx9NjSrO6RyQQaMbrfxr64hIf9NqGUzHcflxqK0CPqEVEWrrss_9Iq2A1tkGhzNmLmH0AQ0Pwq2BItglntyJB=s1360-w1360-h1020-rw', alt: 'Coffee pour' }
  ];

  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl sm:text-6xl font-bold bg-gradient-to-r from-amber-900 to-orange-800 bg-clip-text text-transparent mb-4">Gallery</h2>
          <div className="h-1 w-32 bg-gradient-to-r from-amber-800 to-orange-800 mx-auto mb-8"></div>
          <p className="text-lg text-stone-600 max-w-2xl mx-auto">
            A glimpse into our warm, welcoming cafe on Park Street
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {images.map((image, index) => (
            <div
              key={index}
              className="relative h-64 rounded-2xl overflow-hidden group cursor-pointer shadow-md hover:shadow-xl transition-all duration-300"
            >
              <img
                src={image.url}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-amber-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
                <p className="text-white text-sm font-semibold">{image.alt}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
