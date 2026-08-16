import Link from 'next/link';
import { Phone, Mail, MessageSquare, Mountain } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-slate-900 to-gray-900 text-gray-300">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center">
                <Mountain className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-white">
                Jackson Hole<span className="text-blue-500"> Transfer</span>
              </span>
            </div>
            <p className="text-gray-400 leading-relaxed mb-4">
              Safe, comfortable and professional Taxi Services in the beautiful Jackson Hole, Wyoming area. 
              Serving Grand Teton National Park and surrounding areas since 2013.
            </p>
            <div className="flex items-center gap-2 text-blue-400 text-sm">
              <Mountain className="w-4 h-4" />
              <span>13+ Years of Excellence in Jackson Hole</span>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li>
                <a href="sms:+13072030770" className="flex items-center gap-3 hover:text-blue-400 transition-colors group">
                  <div className="w-8 h-8 bg-blue-600/20 rounded-lg flex items-center justify-center group-hover:bg-blue-600/30">
                    <MessageSquare className="w-4 h-4 text-blue-400" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-500">Text (Preferred)</div>
                    <span className="font-semibold">(307) 203-0770</span>
                  </div>
                </a>
              </li>
              <li>
                <a href="tel:+13072030770" className="flex items-center gap-3 hover:text-blue-400 transition-colors group">
                  <div className="w-8 h-8 bg-blue-600/20 rounded-lg flex items-center justify-center group-hover:bg-blue-600/30">
                    <Phone className="w-4 h-4 text-blue-400" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-500">Call / WhatsApp</div>
                    <span>(307) 203-0770</span>
                  </div>
                </a>
              </li>
              <li>
                <a href="mailto:contact@jacksonholetransfer.com" className="flex items-center gap-3 hover:text-blue-400 transition-colors group">
                  <div className="w-8 h-8 bg-blue-600/20 rounded-lg flex items-center justify-center group-hover:bg-blue-600/30">
                    <Mail className="w-4 h-4 text-blue-400" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-500">Email</div>
                    <span className="text-sm">contact@jacksonholetransfer.com</span>
                  </div>
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Our Services</h3>
            <ul className="space-y-2 text-gray-400">
              <li className="flex items-center gap-2">
                <span className="text-blue-400">✈</span> Airport Transfer
              </li>
              <li className="flex items-center gap-2">
                <span className="text-blue-400">⛷</span> Ski Resort Rides
              </li>
              <li className="flex items-center gap-2">
                <span className="text-blue-400">🏔</span> Mountain Tours
              </li>
              <li className="flex items-center gap-2">
                <span className="text-blue-400">🎉</span> Special Events
              </li>
              <li className="flex items-center gap-2">
                <span className="text-blue-400">⏰</span> 24/7 Service
              </li>
              <li className="flex items-center gap-2">
                <span className="text-blue-400">📝</span>
                <Link href="/blog" className="hover:text-blue-400 transition-colors">Blog</Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">
              &copy; {currentYear} Jackson Hole Taxi Service. All rights reserved.
            </p>
            <p className="text-gray-500 text-sm flex items-center gap-2">
              <Mountain className="w-4 h-4 text-blue-400" />
              Proudly serving Jackson Hole, Wyoming
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

