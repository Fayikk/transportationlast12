'use client';

import { Clock, Shield, Users, DollarSign, ThumbsUp, Headphones } from 'lucide-react';

const reasons = [
  {
    icon: Clock,
    title: 'Always On Time',
    description: 'Punctuality is our priority. Always on time with flight tracking and traffic analysis.',
  },
  {
    icon: Shield,
    title: 'Reliable and Safe',
    description: 'Peaceful journey with fully insured vehicles, professional drivers and all safety measures.',
  },
  {
    icon: Users,
    title: 'Professional Team',
    description: 'Our experienced and trained drivers work with a customer satisfaction focused service approach.',
  },
  {
    icon: DollarSign,
    title: 'Transparent Pricing',
    description: 'No hidden fees! Clear price at booking, no surprises after payment.',
  },
  {
    icon: ThumbsUp,
    title: 'High Customer Satisfaction',
    description: 'We have served thousands of happy customers with 98% customer satisfaction rate.',
  },
  {
    icon: Headphones,
    title: '24/7 Support',
    description: 'Our customer service team you can reach day and night is always with you.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 25px 25px, white 2%, transparent 0%), radial-gradient(circle at 75px 75px, white 2%, transparent 0%)`,
          backgroundSize: '100px 100px'
        }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-blue-400 font-semibold text-sm uppercase tracking-wider">
            Why Us?
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-4">
            Reasons to Choose ATransportation
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            We make a difference with our customer satisfaction focused service approach
          </p>
        </div>

        {/* Reasons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, idx) => {
            const Icon = reason.icon;
            return (
              <div
                key={idx}
                className="group bg-white/10 backdrop-blur-sm rounded-2xl p-8 hover:bg-white/20 transition-all duration-300 border border-white/10 hover:border-blue-400/50"
              >
                {/* Icon */}
                <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Icon className="w-7 h-7 text-white" />
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold mb-3">
                  {reason.title}
                </h3>

                {/* Description */}
                <p className="text-gray-300 leading-relaxed">
                  {reason.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { number: '10K+', label: 'Happy Customers' },
            { number: '50+', label: 'Professional Drivers' },
            { number: '13+', label: 'Years of Experience' },
            { number: '98%', label: 'Satisfaction Rate' },
          ].map((stat, idx) => (
            <div key={idx} className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-blue-400 mb-2">
                {stat.number}
              </div>
              <div className="text-gray-300">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
