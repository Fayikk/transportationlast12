import Link from 'next/link';
import { Phone, Mountain } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-40">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl flex items-center justify-center">
              <Mountain className="w-7 h-7 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold text-gray-900 leading-tight">
                Jackson Hole
              </span>
              <span className="text-xs text-blue-600 font-semibold leading-tight">
                Taxi Service
              </span>
            </div>
          </Link>

          {/* Nav */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-gray-700">
            <Link href="/services" className="hover:text-blue-600 transition-colors">Services</Link>
            <Link href="/fleet" className="hover:text-blue-600 transition-colors">Fleet</Link>
            <Link href="/pricing" className="hover:text-blue-600 transition-colors">Pricing</Link>
            <Link href="/blog" className="hover:text-blue-600 transition-colors">Blog</Link>
            <Link href="/about" className="hover:text-blue-600 transition-colors">About</Link>
            <Link href="/contact" className="hover:text-blue-600 transition-colors">Contact</Link>
          </nav>

          {/* Contact */}
          <div className="flex items-center gap-2 text-gray-700">
            <Phone className="w-5 h-5 text-blue-600" />
            <div className="hidden sm:block">
              <div className="text-xs text-gray-500">24/7 Service</div>
              <a 
                href="tel:+13072030770" 
                className="font-semibold hover:text-blue-600 transition-colors"
              >
                (307) 203-0770
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

