'use client';

import Link from 'next/link';
import { Plane, Briefcase, PartyPopper, Clock, Shield, Star } from 'lucide-react';

const services = [
  {
    icon: Plane,
    title: 'Airport Transfer',
    description: 'Safe and comfortable transfer service to all airports. Always on time with flight tracking.',
    features: ['Flight tracking', 'Meet & Greet', 'Luggage assistance'],
    color: 'from-blue-500 to-blue-600',
  },
  {
    icon: Briefcase,
    title: 'Corporate Transportation',
    description: 'Professional transportation solutions for business meetings, conferences and corporate events.',
    features: ['VIP service', 'Bulk booking', 'Invoice option'],
    color: 'from-purple-500 to-purple-600',
  },
  {
    icon: PartyPopper,
    title: 'Special Events',
    description: 'We are with you on special occasions such as weddings, graduations, birthdays.',
    features: ['Custom decoration', 'Wide vehicle selection', 'Flexible planning'],
    color: 'from-pink-500 to-pink-600',
  },
  {
    icon: Clock,
    title: '24/7 Taxi Service',
    description: 'Reliable taxi service you can reach anytime, day or night.',
    features: ['Instant booking', 'Fast service', 'Affordable prices'],
    color: 'from-green-500 to-green-600',
  },
  {
    icon: Shield,
    title: 'VIP Chauffeur',
    description: 'We prioritize your comfort and privacy with our private chauffeur service.',
    features: ['Personalized', 'Full privacy', 'Premium vehicles'],
    color: 'from-amber-500 to-amber-600',
  },
  {
    icon: Star,
    title: 'City Tours',
    description: 'Discover the most beautiful spots of the city with our comfortable vehicles.',
    features: ['Guided tour', 'Flexible route', 'Group discount'],
    color: 'from-indigo-500 to-indigo-600',
  },
];

export default function Services() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">
            Our Services
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-3 mb-4">
            How Can We Help You?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We offer professional transportation solutions tailored to your needs
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => {
            const Icon = service.icon;
            return (
              <div
                key={idx}
                className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                {/* Icon */}
                <div
                  className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}
                >
                  <Icon className="w-8 h-8 text-white" />
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, featureIdx) => (
                    <li key={featureIdx} className="flex items-center gap-2 text-sm text-gray-700">
                      <div className="w-1.5 h-1.5 bg-blue-600 rounded-full" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Link
                  href="/booking"
                  className="text-blue-600 font-semibold hover:text-blue-700 transition-colors inline-flex items-center gap-2 group"
                >
                  Book Now
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </Link>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <Link
            href="/services"
            className="inline-block bg-blue-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-blue-700 transition-all hover:shadow-xl"
          >
            Explore All Services
          </Link>
        </div>
      </div>
    </section>
  );
}
