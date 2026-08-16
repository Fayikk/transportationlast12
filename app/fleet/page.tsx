import { Users, Luggage, Wifi, Droplets, Shield, Star, Check } from 'lucide-react';
import Link from 'next/link';

export const metadata = {
  title: 'Our Fleet',
  description: 'Comfortable, clean, and well-maintained vehicle fleet serving Jackson Hole, Wyoming. Options for every need with Sedan, SUV, VIP Mercedes, and group vehicles.',
};

const vehicles = [
  {
    name: 'Sedan Premium',
    category: 'Economy Option',
    model: 'Toyota Camry or similar',
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=2070',
    passengers: 3,
    luggage: 2,
    features: [
      'Leather seats',
      'Air conditioning',
      'Wi-Fi',
      'USB charging',
      'Bluetooth audio system',
      'Bottled water',
    ],
    specs: {
      'Motor': '2.5L Hybrid',
      'Fuel': 'Gasoline/Electric',
      'Safety': '5 star',
      'Model Year': '2023+',
    },
    price: '$50',
    priceDetail: 'City transfer (20km)',
    popular: false,
  },
  {
    name: 'SUV Konfor',
    category: 'Popular Choice',
    model: 'BMW X5, Audi Q7 or similar',
    image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?q=80&w=2071',
    passengers: 5,
    luggage: 4,
    features: [
      'Panoramic roof',
      'Premium leather seats',
      'Wi-Fi',
      'Massage feature',
      'Premium sound system',
      'Refreshments',
    ],
    specs: {
      'Motor': '3.0L TDI',
      'Fuel': 'Diesel',
      'Safety': '5 star',
      'Model Year': '2023+',
    },
    price: '$90',
    priceDetail: 'City transfer (20km)',
    popular: true,
  },
  {
    name: 'VIP Mercedes S-Class',
    category: 'Executive VIP',
    model: 'Mercedes S-Class 500',
    image: 'https://images.unsplash.com/photo-1563720360172-67b8f3dce741?q=80&w=2070',
    passengers: 3,
    luggage: 3,
    features: [
      'Massage seats',
      'Refrigerator',
      'Executive Pack',
      'Ambient lighting',
      'Burmester sound system',
      'Premium refreshments',
    ],
    specs: {
      'Motor': '3.0L V6',
      'Fuel': 'Gasoline',
      'Safety': '5 star++',
      'Model Year': '2024',
    },
    price: '$160',
    priceDetail: 'City transfer (20km)',
    popular: false,
  },
  {
    name: 'Mercedes Vito Tourer',
    category: 'Group Transfer',
    model: 'Mercedes Vito Premium',
    image: 'https://images.unsplash.com/photo-1464219789935-c2d9d9aba644?q=80&w=2070',
    passengers: 8,
    luggage: 8,
    features: [
      'Spacious interior',
      'Individual climate',
      'Wi-Fi',
      'USB charging (every seat)',
      'Premium sound system',
      'Refreshment service',
    ],
    specs: {
      'Motor': '2.0L CDI',
      'Fuel': 'Diesel',
      'Safety': '5 star',
      'Model Year': '2023+',
    },
    price: '$110',
    priceDetail: 'City transfer (20km)',
    popular: false,
  },
  {
    name: 'Sprinter VIP (12 Passengers)',
    category: 'Large Group',
    model: 'Mercedes Sprinter VIP',
    image: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?q=80&w=2070',
    passengers: 12,
    luggage: 10,
    features: [
      'VIP seat arrangement',
      'Large luggage space',
      'Wi-Fi',
      'Dual air conditioning',
      'TV screen',
      'Refreshment service',
    ],
    specs: {
      'Motor': '2.2L CDI',
      'Fuel': 'Diesel',
      'Safety': '5 star',
      'Model Year': '2023+',
    },
    price: '$130',
    priceDetail: 'City transfer (20km)',
    popular: false,
  },
  {
    name: 'Minibus (16 Passengers)',
    category: 'Corporate Group',
    model: 'Mercedes Sprinter / Ford Transit',
    image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=2069',
    passengers: 16,
    luggage: 12,
    features: [
      'Comfortable seats',
      'Air conditioning',
      'Wi-Fi',
      'USB charging',
      'Large luggage',
      'Sound system',
    ],
    specs: {
      'Motor': '2.0L Ecoblue',
      'Fuel': 'Diesel',
      'Safety': '5 star',
      'Model Year': '2023+',
    },
    price: '$150',
    priceDetail: 'City transfer (20km)',
    popular: false,
  },
];

const fleetFeatures = [
  { icon: Shield, title: 'Fully Insured', desc: 'Comprehensive and liability insurance' },
  { icon: Star, title: 'Regular Maintenance', desc: 'Monthly inspection and service' },
  { icon: Wifi, title: 'Free Wi-Fi', desc: 'In all vehicles' },
  { icon: Droplets, title: 'Clean & Hygienic', desc: 'After every trip' },
];

export default function FleetPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 text-white py-32">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 25px 25px, white 2%, transparent 0%), radial-gradient(circle at 75px 75px, white 2%, transparent 0%)`,
            backgroundSize: '100px 100px'
          }} />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <span className="text-blue-400 font-semibold text-sm uppercase tracking-wider">
              Our Fleet
            </span>
            <h1 className="text-5xl md:text-6xl font-bold mt-4 mb-6">
              Comfort and Luxury Combined
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              Latest model and well-maintained vehicles suited to your needs
            </p>

            {/* Quick Features */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {fleetFeatures.map((feature, idx) => {
                const Icon = feature.icon;
                return (
                  <div key={idx} className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <Icon className="w-8 h-8 mx-auto mb-2 text-blue-400" />
                    <div className="font-semibold text-sm">{feature.title}</div>
                    <div className="text-xs text-gray-400">{feature.desc}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Fleet Grid */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {vehicles.map((vehicle, idx) => (
              <div
                key={idx}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                  {vehicle.popular && (
                    <div className="absolute top-4 right-4 z-10 bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-2 shadow-lg">
                      <Star className="w-4 h-4 fill-white" />
                      Most Popular
                    </div>
                  )}
                  <div
                    className="w-full h-full bg-cover bg-center group-hover:scale-110 transition-transform duration-500"
                    style={{ backgroundImage: `url('${vehicle.image}')` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  
                  {/* Category on Image */}
                  <div className="absolute bottom-4 left-4">
                    <span className="bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-semibold text-gray-900">
                      {vehicle.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-8">
                  <div className="mb-6">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">
                      {vehicle.name}
                    </h3>
                    <p className="text-gray-600 text-sm">
                      {vehicle.model}
                    </p>
                  </div>

                  {/* Specs Quick View */}
                  <div className="flex items-center gap-6 mb-6 pb-6 border-b border-gray-200">
                    <div className="flex items-center gap-2">
                      <Users className="w-5 h-5 text-blue-600" />
                      <div>
                        <div className="text-sm font-semibold text-gray-900">{vehicle.passengers} Passengers</div>
                        <div className="text-xs text-gray-500">Maximum</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Luggage className="w-5 h-5 text-blue-600" />
                      <div>
                        <div className="text-sm font-semibold text-gray-900">{vehicle.luggage} Suitcases</div>
                        <div className="text-xs text-gray-500">Maximum</div>
                      </div>
                    </div>
                  </div>

                  {/* Technical Specs */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-3">Technical Specifications:</h4>
                    <div className="grid grid-cols-2 gap-3">
                      {Object.entries(vehicle.specs).map(([key, value]) => (
                        <div key={key} className="bg-gray-50 rounded-lg p-3">
                          <div className="text-xs text-gray-500">{key}</div>
                          <div className="text-sm font-semibold text-gray-900">{value}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Features */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-3">Vehicle Features:</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {vehicle.features.map((feature, featureIdx) => (
                        <div key={featureIdx} className="flex items-center gap-2 text-sm text-gray-700">
                          <Check className="w-4 h-4 text-blue-600 flex-shrink-0" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Price & CTA */}
                  <div className="flex items-center justify-between pt-6 border-t border-gray-200">
                    <div>
                      <div className="text-3xl font-bold text-gray-900">
                        {vehicle.price}
                      </div>
                      <div className="text-xs text-gray-500">{vehicle.priceDetail}</div>
                    </div>
                    <Link
                      href="/booking"
                      className="bg-blue-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-blue-700 transition-colors"
                    >
                      Make a Reservation
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Our Fleet Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Why Our Fleet?
            </h2>
            <p className="text-xl text-gray-600">
              Our passengers' safety and comfort are our priority
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: 'Latest Model Vehicles',
                desc: '2023 and later model years equipped with the latest technologies',
              },
              {
                title: 'Regular Maintenance',
                desc: 'Always ready with monthly regular service and checks',
              },
              {
                title: 'Complete Safety',
                desc: 'Full protection with comprehensive, liability insurance, and passenger coverage',
              },
              {
                title: 'Cleanliness & Hygiene',
                desc: 'Comprehensive cleaning and hygiene application after every trip',
              },
            ].map((item, idx) => (
              <div key={idx} className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Check className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-blue-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Whichever Vehicle You Choose
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Your journey will be pleasant with comfort, safety, and professional service guarantee
          </p>
          <Link
            href="/booking"
            className="inline-block bg-white text-blue-600 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-all"
          >
            Book Now
          </Link>
        </div>
      </section>
    </div>
  );
}
