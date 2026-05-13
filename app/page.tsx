import Hero from '@/components/Hero';
import ServiceTabs from '@/components/ServiceTabs';
import QuickBookingForm from '@/components/QuickBookingForm';
import WhyChooseUs from '@/components/WhyChooseUs';

export default function Home() {
  return (
    <main>
      <Hero />
      
      {/* Quick Booking Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 via-gray-50 to-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Quick Booking
            </h2>
            <p className="text-xl text-gray-600">
              Reserve Your Ride
            </p>
          </div>
          <div className="max-w-2xl mx-auto">
            <QuickBookingForm />
          </div>
        </div>
      </section>

      <WhyChooseUs />
    </main>
  );
}
