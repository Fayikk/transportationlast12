import { Users, Award, Clock, Shield, Target, Heart, CheckCircle } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export const metadata = {
  title: 'About Us',
  description: 'Jackson Hole Taxi Service has been providing safe, comfortable, and professional transportation services in Jackson Hole, Wyoming since 2013.',
};

const values = [
  {
    icon: Shield,
    title: 'Safety',
    description: 'The safety of our passengers comes first. We serve with full insurance and professional drivers.',
  },
  {
    icon: Clock,
    title: 'Punctuality',
    description: 'We value your time. Being on time for every transfer is our duty.',
  },
  {
    icon: Heart,
    title: 'Customer Focus',
    description: 'Customer satisfaction is our success criterion. Our 98% satisfaction rate is proof of this.',
  },
  {
    icon: Award,
    title: 'Quality',
    description: 'We offer premium service standards with latest model vehicles, clean and well-maintained fleet.',
  },
];

const team = [
  {
    name: 'John Anderson',
    role: 'Founder & CEO',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300',
    description: '15 years of experience in transportation sector',
  },
  {
    name: 'Sarah Mitchell',
    role: 'Operations Manager',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=300',
    description: 'Customer satisfaction-focused management',
  },
  {
    name: 'Mark Thompson',
    role: 'Fleet Manager',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=300',
    description: 'Vehicle maintenance and management expert',
  },
  {
    name: 'Emily Carter',
    role: 'Customer Service',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=300',
    description: '24/7 customer support leader',
  },
];

const milestones = [
  { year: '2013', title: 'Foundation', description: 'Jackson Hole Taxi Service was founded in Jackson Hole, Wyoming' },
  { year: '2015', title: 'Growth', description: 'Fleet expanded to serve the whole Teton County area' },
  { year: '2018', title: 'Expansion', description: 'Corporate and ski resort transfer services started' },
  { year: '2021', title: 'VIP Services', description: 'Luxury vehicle fleet added' },
  { year: '2024', title: 'Present', description: '50+ vehicles, 10,000+ happy customers' },
];

export default function AboutPage() {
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
              About Us
            </span>
            <h1 className="text-5xl md:text-6xl font-bold mt-4 mb-6">
              Service That Adds Value to Your Journey
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Since 2013, we have been making thousands of our customers happy by providing safe,
              comfortable, and professional transportation services in Jackson Hole, Wyoming.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">
                  Our Story
                </span>
                <h2 className="text-4xl font-bold text-gray-900 mt-3 mb-6">
                  Trust and Quality-Focused Service Approach
                </h2>
                <div className="space-y-4 text-gray-700 leading-relaxed">
                  <p>
                    Jackson Hole Taxi Service was founded in Jackson Hole, Wyoming in 2013. We started with our
                    founding partners' 15 years of experience in the transportation sector and customer-focused approach.
                  </p>
                  <p>
                    From the first day, our goal was not just to provide transportation from point A to point B,
                    but to turn this journey into a comfortable, safe, and enjoyable experience.
                  </p>
                  <p>
                    Today, we are one of Jackson Hole's most reliable transportation service providers with over
                    50 vehicles, professional driver team, and thousands of happy customers.
                  </p>
                </div>
              </div>

              <div>
                <div className="relative">
                  <div className="aspect-square rounded-2xl overflow-hidden relative">
                    <Image
                      src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=800"
                      alt="Jackson Hole Taxi Service team and vehicle"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="absolute -bottom-6 -right-6 bg-blue-600 text-white p-6 rounded-xl shadow-xl">
                    <div className="text-4xl font-bold">10K+</div>
                    <div className="text-sm">Happy Customers</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">
              Our Values
            </span>
            <h2 className="text-4xl font-bold text-gray-900 mt-3 mb-4">
              Our Business Principles
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              These values are our guide in every decision and service
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {values.map((value, idx) => {
              const Icon = value.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all"
                >
                  <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-6">
                    <Icon className="w-7 h-7 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">
                Our Journey
              </span>
              <h2 className="text-4xl font-bold text-gray-900 mt-3 mb-4">
                Our Success Story
              </h2>
            </div>

            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-blue-200 hidden md:block" />

              <div className="space-y-12">
                {milestones.map((milestone, idx) => (
                  <div
                    key={idx}
                    className={`flex items-center gap-8 ${
                      idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                    }`}
                  >
                    <div className={`flex-1 ${idx % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                      <div className="bg-white p-6 rounded-xl shadow-lg inline-block">
                        <div className="text-blue-600 font-bold text-lg mb-2">
                          {milestone.year}
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">
                          {milestone.title}
                        </h3>
                        <p className="text-gray-600">
                          {milestone.description}
                        </p>
                      </div>
                    </div>

                    <div className="relative z-10 flex-shrink-0">
                      <div className="w-4 h-4 bg-blue-600 rounded-full border-4 border-white shadow-lg" />
                    </div>

                    <div className="flex-1 hidden md:block" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">
              Our Team
            </span>
            <h2 className="text-4xl font-bold text-gray-900 mt-3 mb-4">
              Professional and Experienced Staff
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Meet our strong team behind our success
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {team.map((member, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all group"
              >
                <div className="aspect-square overflow-hidden relative">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">
                    {member.name}
                  </h3>
                  <div className="text-blue-600 font-semibold mb-3">
                    {member.role}
                  </div>
                  <p className="text-gray-600 text-sm">
                    {member.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-blue-800 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { number: '50+', label: 'Vehicle Fleet', icon: Target },
                { number: '10K+', label: 'Happy Customers', icon: Users },
                { number: '98%', label: 'Satisfaction', icon: Award },
                { number: '24/7', label: 'Service', icon: Clock },
              ].map((stat, idx) => {
                const Icon = stat.icon;
                return (
                  <div key={idx} className="text-center">
                    <Icon className="w-12 h-12 mx-auto mb-4 opacity-80" />
                    <div className="text-4xl md:text-5xl font-bold mb-2">
                      {stat.number}
                    </div>
                    <div className="text-blue-100">
                      {stat.label}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Why Choose Us?
              </h2>
              <p className="text-xl text-gray-600">
                We make a difference with our professional service approach
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                'Fully insured and well-maintained vehicle fleet',
                'Professional and experienced drivers',
                'Always on-time service',
                'Transparent and clear pricing',
                'Free Wi-Fi and refreshments',
                '24/7 customer support',
                'Easy online booking',
                '98% customer satisfaction',
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-3 bg-gray-50 rounded-lg p-4"
                >
                  <CheckCircle className="w-6 h-6 text-blue-600 flex-shrink-0" />
                  <span className="text-gray-700">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Would You Like to Travel with Us?
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Experience our professional service approach and comfortable vehicles
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/booking"
              className="bg-blue-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-blue-700 transition-all inline-block"
            >
              Make a Reservation
            </Link>
            <Link
              href="/contact"
              className="bg-white text-gray-900 border-2 border-gray-300 px-8 py-4 rounded-full font-semibold hover:bg-gray-50 transition-all inline-block"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
