import React from 'react';
import { Link } from 'react-router-dom';
import { useSettings } from '../../context/SettingsContext';
import { MessageSquare } from 'lucide-react';
import Logo from './Logo';

export default function Footer() {
  const { settings, whatsappLink } = useSettings();

  return (
    <footer className="mt-auto bg-[#3D1520] text-cream border-t border-burgundy/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="flex flex-col md:grid md:grid-cols-3 gap-12 text-center md:text-left items-center md:items-start">
          
          {/* Column 1: Brand, Tagline, WhatsApp CTA */}
          <div className="flex flex-col items-center md:items-start space-y-4">
            <div className="flex items-center gap-2">
              <Logo className="w-8 h-8 text-gold" />
              <span className="font-logo text-3xl text-gold pt-2 select-none">
                MaamSaab
              </span>
            </div>
            <p className="text-xs md:text-sm text-cream/70 font-body leading-relaxed max-w-xs italic text-center md:text-left">
              "{settings.tagline || 'Where Comfort Meets Style'}"
            </p>
            
            {/* WhatsApp Contact Numbers */}
            <div className="text-xs text-cream/80 space-y-1 text-center md:text-left font-body">
              <p><span className="text-gold font-semibold">Chirag Shah:</span> +91 82009 00200</p>
              <p><span className="text-gold font-semibold">Dhwani Shah:</span> +91 99241 60798</p>
            </div>

            <a
              href="https://wa.me/918200900200?text=Hello%20Ma%27am%20Saab%2C%20I%20would%20like%20to%20inquire%20about%20your%20products."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20ba5a] text-white text-xs uppercase tracking-wider font-semibold px-5 py-2.5 rounded-full transition-colors duration-300 shadow-sm"
            >
              <MessageSquare className="w-4 h-4" />
              Chat with MaamSaab
            </a>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-4 w-full max-w-xs md:max-w-none">
            <h4 className="text-gold font-display font-semibold text-base tracking-wide border-b border-rose/30 pb-2 text-center md:text-left">Quick Links</h4>
            <ul className="flex flex-col gap-2 text-xs md:text-sm font-body text-cream/80 text-center md:text-left items-center md:items-start">
              {[
                ['Home', '/'],
                ['Shop All', '/products'],
                ['Lingerie', '/products?category=lingerie'],
                ['Nightwear', '/products?category=nightwear'],
                ['New Arrivals', '/products?newArrival=true']
              ].map(([label, to]) => (
                <li key={to}>
                  <Link to={to} className="hover:text-gold transition-colors duration-300 block py-1">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Address & Hours */}
          <div className="space-y-4 w-full max-w-xs md:max-w-none">
            <h4 className="text-gold font-display font-semibold text-base tracking-wide border-b border-rose/30 pb-2 text-center md:text-left">Our Boutique</h4>
            <div className="space-y-3 text-xs md:text-sm font-body text-cream/80 leading-relaxed text-center md:text-left">
              <p>
                <span className="font-semibold text-gold block mb-0.5">Address:</span>
                Shop No. 20, Rajyash Reanand, B/H G.B. Shah College, Opp. Torrent Power Substation, Vasna, Ahmedabad-07
              </p>
              <p>
                <span className="font-semibold text-gold block mb-0.5">Opening Hours:</span>
                All Days (Mon – Sun): 10:00 AM – 10:00 PM
              </p>
            </div>
          </div>

        </div>

        {/* Copyright */}
        <div className="border-t border-rose/20 mt-12 pt-6 text-center text-xs text-cream/40 font-body">
          © {new Date().getFullYear()} MaamSaab. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
