import { Plane, Briefcase, PartyPopper, Clock, Shield, Star, CheckCircle } from 'lucide-react';
import Link from 'next/link';

export const metadata = {
  title: 'Our Services',
  description: 'Airport transfers, corporate transportation, VIP chauffeur and more in Jackson Hole, Wyoming. Professional solutions for all your transportation needs.',
};

const services = [
  {
    icon: Plane,
    title: 'Airport Transfer',
    shortDesc: 'Safe and comfortable transfer to all airports',
    description: 'We offer professional Taxi Services to Jackson Hole Airport and surrounding airports. With our flight tracking system, we monitor your delays in real-time, ensuring you always arrive at the airport on time.',
    features: [
      'Flight tracking system',
      'Meet & Greet service',
      'Baggage handling assistance',
      'Free waiting time',
      'No extra charge for night trips',
      'All airports coverage',
    ],
    benefits: [
      'Door-to-door service',
      'Always on time',
      'Comfortable journey',
      'Safe driving',
    ],
  },
  {
    icon: Briefcase,
    title: 'Corporate Transportation',
    shortDesc: 'For business meetings and corporate events',
    description: 'We offer professional solutions for all your company\'s transportation needs. Regular or special transfers for your VIP guests, executives, and team.',
    features: [
      'Monthly package options',
      'Bulk booking system',
      'Invoicing and reporting',
      'Dedicated account manager',
      'Priority support',
      'Corporate discounts',
    ],
    benefits: [
      'Professional image',
      'Time savings',
      'Cost control',
      'Flexible planning',
    ],
  },
  {
    icon: PartyPopper,
    title: 'Special Events',
    shortDesc: 'Weddings, graduations, and special occasions',
    description: 'We are with you on the special days of your life. Special vehicle options and professional service for your special events such as weddings, engagements, graduations, birthdays.',
    features: [
      'Bridal car service',
      'Special decoration',
      'Wide vehicle selection',
      'Flexible hours',
      'Photo shoot breaks',
      'Custom route planning',
    ],
    benefits: [
      'Unforgettable experience',
      'Stress-free organization',
      'Professional service',
      'Affordable price',
    ],
  },
  {
    icon: Clock,
    title: '24/7 Taxi Service',
    shortDesc: 'Taxi service at any time of day',
    description: 'Fast and reliable taxi service from anywhere in the city, day or night. Instant booking via our mobile app or phone.',
    features: [
      'Instant booking',
      'GPS tracking',
      'Online payment',
      'No night rate',
      'Safe driving',
      'Clean vehicles',
    ],
    benefits: [
      'Fast transportation',
      'Transparent pricing',
      'Secure payment',
      'Always available',
    ],
  },
  {
    icon: Shield,
    title: 'VIP Chauffeur',
    shortDesc: 'Private chauffeur service',
    description: 'Private chauffeur services with executive class Mercedes, BMW, and Audi vehicles. Complete privacy, maximum comfort, and professional service guarantee.',
    features: [
      'Luxury vehicle fleet',
      'Experienced drivers',
      'Complete privacy',
      'Flexible hours',
      'Personalized service',
      'Premium beverages',
    ],
    benefits: [
      'Prestigious appearance',
      'Maximum comfort',
      'Special attention',
      'Reliable service',
    ],
  },
  {
    icon: Star,
    title: 'City Tours',
    shortDesc: 'Guided city tours',
    description: 'Discover the most beautiful places in Jackson Hole and surrounding areas, including Grand Teton National Park, with our comfortable vehicles. Guided or free tour options.',
    features: [
      'Experienced guides',
      'Custom route planning',
      'Group discounts',
      'Photo stops',
      'Dining recommendations',
      'Flexible schedule',
    ],
    benefits: [
      'Cultural experience',
      'Comfortable exploration',
      'Local knowledge',
      'Enjoyable journey',
    ],
  },
];

export default function ServicesPage() {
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
              Our Services
            </span>
            <h1 className="text-5xl md:text-6xl font-bold mt-4 mb-6">
              Professional Transportation Solutions
            </h1>
            <p className="text-xl text-gray-300">
              Safe and comfortable transportation services for every need
            </p>
          </div>
        </div>
      </section>

      {/* Services Detail Grid */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="space-y-20">
            {services.map((service, idx) => {
              const Icon = service.icon;
              const isEven = idx % 2 === 0;
              
              return (
                <div
                  key={idx}
                  className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 items-center`}
                >
                  {/* Image/Icon Side */}
                  <div className="lg:w-1/2">
                    <div className="relative">
                      <div className="aspect-video bg-gradient-to-br from-blue-500 to-blue-700 rounded-2xl flex items-center justify-center">
                        <Icon className="w-32 h-32 text-white/30" />
                      </div>
                    </div>
                  </div>

                  {/* Content Side */}
                  <div className="lg:w-1/2">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                        {service.title}
                      </h2>
                    </div>

                    <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                      {service.description}
                    </p>

                    {/* Features */}
                    <div className="mb-8">
                      <h3 className="text-lg font-bold text-gray-900 mb-4">Features:</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {service.features.map((feature, featureIdx) => (
                          <div key={featureIdx} className="flex items-center gap-2">
                            <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0" />
                            <span className="text-gray-700">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Benefits */}
                    <div className="bg-white rounded-xl p-6 shadow-md mb-6">
                      <h3 className="text-lg font-bold text-gray-900 mb-4">Benefits:</h3>
                      <div className="grid grid-cols-2 gap-4">
                        {service.benefits.map((benefit, benefitIdx) => (
                          <div key={benefitIdx} className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-blue-600 rounded-full" />
                            <span className="text-gray-700 font-medium">{benefit}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <Link
                      href="/booking"
                      className="inline-block bg-blue-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-blue-700 transition-all hover:shadow-xl"
                    >
                      Make a Reservation
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-blue-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Whichever Service You Choose,
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            We are always with you with our professional team and comfortable vehicles
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/booking"
              className="bg-white text-blue-600 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-all inline-block"
            >
              Book Now
            </Link>
            <a
              href="tel:+13072030770"
              className="bg-blue-700 text-white px-8 py-4 rounded-full font-semibold hover:bg-blue-800 transition-all inline-block border-2 border-white/30"
            >
              (307) 203-0770
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
