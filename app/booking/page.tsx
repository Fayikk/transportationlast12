import BookingPageClient from './BookingPageClient';

export const metadata = {
  title: 'Book a Ride',
  description: 'Book your Jackson Hole taxi or transfer online in minutes. Choose your vehicle, set your pickup details, and get an instant price estimate.',
};

export default function BookingPage() {
  return <BookingPageClient />;
}
