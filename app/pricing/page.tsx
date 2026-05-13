import { Check, X, Plane, Briefcase, Star, Phone } from 'lucide-react';
import Link from 'next/link';

export const metadata = {
  title: 'Pricing - ATransportation',
  description: 'Transparent and competitive prices. Service with no hidden fees and guaranteed net pricing.',
};

const distancePricing = [
  { distance: '0-20 km', sedan: 50, suv: 90, vip: 160, vito: 110 },
  { distance: '21-40 km', sedan: 80, suv: 130, vip: 220, vito: 150 },
  { distance: '41-60 km', sedan: 110, suv: 170, vip: 280, vito: 190 },
  { distance: '61-80 km', sedan: 140, suv: 210, vip: 340, vito: 230 },
  { distance: '80+ km', sedan: 'Custom Price', suv: 'Custom Price', vip: 'Custom Price', vito: 'Custom Price' },
];

const airportPrices = [
  { from: 'Istanbul Center', toSAW: 70, toIST: 110, toYHY: 'Upon request' },
  { from: 'Kadiköy', toSAW: 60, toIST: 130, toYHY: 'Upon request' },
  { from: 'Beyoğlu', toSAW: 100, toIST: 90, toYHY: 'Upon request' },
  { from: 'Bakırköy', toSAW: 56, toIST: 100, toYHY: 'Upon request' },
];

const packages = [
  {
    name: 'Basic',
    icon: Plane,
    price: '700',
    period: '/month',
    description: 'Ideal for small businesses',
    features: [
      '10 transfer credits',
      'Sedan vehicle',
      'City transfers',
      'Monthly reporting',
      'Email support',
    ],
    notIncluded: [
      'Airport transfer',
      'VIP vehicle',
      'Priority support',
    ],
    popular: false,
  },
  {
    name: 'Professional',
    icon: Briefcase,
    price: '1,500',
    period: '/month',
    description: 'For medium-sized businesses',
    features: [
      '25 transfer credits',
      'SUV or Sedan',
      'Airport transfer included',
      'Weekly reporting',
      'Priority support',
      'Invoice integration',
    ],
    notIncluded: [
      'VIP vehicle',
    ],
    popular: true,
  },
  {
    name: 'Enterprise',
    icon: Star,
    price: 'Custom',
    period: '',
    description: 'Customized for large companies',
    features: [
      'Unlimited transfers',
      'All vehicle types',
      'Dedicated account manager',
      'Daily reporting',
      '24/7 priority support',
      'Invoice & API integration',
      'Custom pricing',
    ],
    notIncluded: [],
    popular: false,
  },
];

export default function PricingPage() {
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
              Pricing
            </span>
            <h1 className="text-5xl md:text-6xl font-bold mt-4 mb-6">
              Transparent and Competitive Pricing
            </h1>
            <p className="text-xl text-gray-300">
              Service with no hidden fees and guaranteed net pricing
            </p>
          </div>
        </div>
      </section>

      {/* Distance Based Pricing */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Distance-Based Pricing
              </h2>
              <p className="text-xl text-gray-600">
                Kilometer-based rates for city transfers
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-blue-600 text-white">
                    <tr>
                      <th className="px-6 py-4 text-left">Distance</th>
                      <th className="px-6 py-4 text-center">Sedan</th>
                      <th className="px-6 py-4 text-center">SUV</th>
                      <th className="px-6 py-4 text-center">VIP</th>
                      <th className="px-6 py-4 text-center">Vito (8 passengers)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {distancePricing.map((row, idx) => (
                      <tr key={idx} className="border-b border-gray-200 hover:bg-gray-50">
                        <td className="px-6 py-4 font-semibold text-gray-900">{row.distance}</td>
                        <td className="px-6 py-4 text-center text-gray-700">
                          {typeof row.sedan === 'number' ? `$${row.sedan}` : row.sedan}
                        </td>
                        <td className="px-6 py-4 text-center text-gray-700">
                          {typeof row.suv === 'number' ? `$${row.suv}` : row.suv}
                        </td>
                        <td className="px-6 py-4 text-center text-gray-700">
                          {typeof row.vip === 'number' ? `$${row.vip}` : row.vip}
                        </td>
                        <td className="px-6 py-4 text-center text-gray-700">
                          {typeof row.vito === 'number' ? `$${row.vito}` : row.vito}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mt-6 text-center text-gray-600">
              <p>* Prices are starting prices. Traffic and waiting time are not subject to additional charges.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Airport Transfer Pricing */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Airport Transfer Prices
              </h2>
              <p className="text-xl text-gray-600">
                Fixed price guarantee for Istanbul airports
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-900 text-white">
                    <tr>
                      <th className="px-6 py-4 text-left">From</th>
                      <th className="px-6 py-4 text-center">
                        Sabiha Gökçen<br />
                        <span className="text-sm font-normal text-gray-300">(SAW)</span>
                      </th>
                      <th className="px-6 py-4 text-center">
                        Istanbul Airport<br />
                        <span className="text-sm font-normal text-gray-300">(IST)</span>
                      </th>
                      <th className="px-6 py-4 text-center">
                        Yeniköy<br />
                        <span className="text-sm font-normal text-gray-300">(YHY)</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {airportPrices.map((row, idx) => (
                      <tr key={idx} className="border-b border-gray-200 hover:bg-gray-50">
                        <td className="px-6 py-4 font-semibold text-gray-900">{row.from}</td>
                        <td className="px-6 py-4 text-center text-blue-600 font-bold">
                          {typeof row.toSAW === 'number' ? `$${row.toSAW}` : row.toSAW}
                        </td>
                        <td className="px-6 py-4 text-center text-blue-600 font-bold">
                          {typeof row.toIST === 'number' ? `$${row.toIST}` : row.toIST}
                        </td>
                        <td className="px-6 py-4 text-center text-gray-500">
                          {row.toYHY}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mt-8 bg-blue-50 border-2 border-blue-200 rounded-xl p-6">
              <h3 className="font-bold text-gray-900 mb-2">Airport Transfer Benefits:</h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {[
                  'Free flight tracking',
                  '45 minutes free waiting',
                  'Meet & Greet service',
                  'Baggage assistance included',
                  'No night rate',
                  'No extra charge for late departures',
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-gray-700">
                    <Check className="w-5 h-5 text-blue-600 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Monthly Packages */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">
              Corporate Packages
            </span>
            <h2 className="text-4xl font-bold text-gray-900 mt-3 mb-4">
              Monthly Package Options
            </h2>
            <p className="text-xl text-gray-600">
              Advantageous packages for regular use
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {packages.map((pkg, idx) => {
              const Icon = pkg.icon;
              return (
                <div
                  key={idx}
                  className={`relative bg-white rounded-2xl shadow-xl overflow-hidden ${
                    pkg.popular ? 'ring-4 ring-blue-600 scale-105' : ''
                  }`}
                >
                  {pkg.popular && (
                    <div className="absolute top-0 right-0 bg-blue-600 text-white px-4 py-1 text-sm font-semibold">
                      Most Popular
                    </div>
                  )}

                  <div className="p-8">
                    <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                      <Icon className="w-7 h-7 text-blue-600" />
                    </div>

                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{pkg.name}</h3>
                    <p className="text-gray-600 mb-6">{pkg.description}</p>

                    <div className="mb-6">
                      <span className="text-5xl font-bold text-gray-900">
                        {pkg.price === 'Custom' ? pkg.price : `$${pkg.price}`}
                      </span>
                      {pkg.period && (
                        <span className="text-gray-600 text-lg">{pkg.period}</span>
                      )}
                    </div>

                    <ul className="space-y-3 mb-8">
                      {pkg.features.map((feature, featureIdx) => (
                        <li key={featureIdx} className="flex items-start gap-2 text-gray-700">
                          <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                      {pkg.notIncluded.map((feature, featureIdx) => (
                        <li key={`not-${featureIdx}`} className="flex items-start gap-2 text-gray-400">
                          <X className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <Link
                      href="/contact"
                      className={`block text-center py-3 rounded-full font-semibold transition-all ${
                        pkg.popular
                          ? 'bg-blue-600 text-white hover:bg-blue-700'
                          : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                      }`}
                    >
                      {pkg.price === 'Custom' ? 'Contact Us' : 'Select Package'}
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Additional Info */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              About Pricing
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Included in Price:</h3>
                <ul className="space-y-2">
                  {[
                    'Professional driver service',
                    'Fuel cost',
                    'Free Wi-Fi',
                    'Bottled water',
                    'Vehicle insurance',
                    'Airport waiting (45 min)',
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-gray-700">
                      <Check className="w-5 h-5 text-green-600" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Additional Charges:</h3>
                <ul className="space-y-2">
                  {[
                    'Extra waiting time ($10/hour)',
                    'Vehicle cleaning if required',
                    'Cancellation (free 24 hours prior)',
                    'Out-of-city transfers (custom price)',
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-gray-700">
                      <div className="w-2 h-2 bg-blue-600 rounded-full" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-blue-800text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6 text-white">
            Would You Like a Custom Quote?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-white">
            We can prepare a custom price for you for regular use or your special needs
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="bg-white text-blue-600 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-all inline-block"
            >
              Get a Quote
            </Link>
            <a
              href="tel:+905551234567"
              className="bg-blue-700 text-white px-8 py-4 rounded-full font-semibold hover:bg-blue-800 transition-all inline-block border-2 border-white/30"
            >
              <Phone className="w-5 h-5 inline mr-2" />
              +90 555 123 45 67
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
