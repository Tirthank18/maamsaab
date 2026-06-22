import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/public/Navbar';
import Footer from '../../components/public/Footer';
import ProductCard from '../../components/public/ProductCard';
import WhatsAppFloat from '../../components/public/WhatsAppFloat';
import { useSettings } from '../../context/SettingsContext';
import api from '../../utils/api';
import { ChevronRight, Sparkles, MapPin, Clock, PhoneCall } from 'lucide-react';

const CATEGORY_ICONS = {
  'Bras': '👙', 'Panties': '🌸', 'Bra-Panty Sets': '✨',
  'Nighties': '🌙', 'Night Suits': '💤', 'Co-Ord Sets': '💫',
  'Bottom Wear': '👗', 'T-Shirts': '👚', 'Shapewear': '⭐',
  'Summer Collection': '☀️', 'Fashion Accessories': '💍', 'Daily Comfort Essentials': '🌿'
};

function RevealSection({ children, className = '' }) {
  const [ref, setRef] = useState(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!ref) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.unobserve(ref);
      }
    }, { threshold: 0.1 });
    observer.observe(ref);
    return () => {
      if (ref) observer.unobserve(ref);
    };
  }, [ref]);

  return (
    <div ref={setRef} className={`reveal-on-scroll ${visible ? 'is-visible' : ''} ${className}`}>
      {children}
    </div>
  );
}

export default function HomePage() {
  const { settings, whatsappLink } = useSettings();
  const [featured, setFeatured] = useState([]);
  const [newArrivals, setNewArrivals] = useState([]);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    api.get('/products?featured=true&limit=4').then(r => setFeatured(r.data.products)).catch(() => {});
    api.get('/products?newArrival=true&limit=4').then(r => setNewArrivals(r.data.products)).catch(() => {});
    api.get('/categories').then(r => setCategories(r.data.categories?.slice(0, 8))).catch(() => {});
  }, []);

  const activeContactName = settings.whatsapp_active_number === 'secondary' ? 'Dhwani Shah' : 'Chirag Shah';
  const activeContactPhone = settings.whatsapp_active_number === 'secondary' ? '+91 99241 60798' : '+91 82009 00200';

  return (
    <div className="page-transition min-h-screen flex flex-col bg-cream selection:bg-rose/20 selection:text-burgundy text-charcoal">
      <Navbar />

      {/* Hero Section */}
      <section 
        className="relative overflow-hidden min-h-[auto] md:min-h-screen md:h-screen flex items-center pt-28 pb-12 md:py-16 bg-[#FDF6F0]"
        style={{ 
          background: 'radial-gradient(ellipse at 80% 50%, #F2D9DF 0%, transparent 60%), radial-gradient(ellipse at 20% 50%, rgba(123,45,62,0.06) 0%, transparent 50%), #FDF6F0' 
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Left Column: Text Content */}
            <div className="lg:col-span-7 space-y-6 flex flex-col justify-center text-left">
              <p className="text-burgundy font-semibold text-xs tracking-[0.25em] uppercase animate-fade-in-up delay-100">
                ✦ WHERE COMFORT MEETS STYLE ✦
              </p>
              
              <h1 className="font-display text-3xl sm:text-4xl md:text-7xl text-charcoal leading-[1.08] flex flex-col break-words">
                <span className="font-light animate-fade-in-up delay-100">Premium</span>
                <span className="font-bold animate-fade-in-up delay-300">Lingerie &</span>
                <span className="italic text-burgundy animate-fade-in-up delay-500">Nightwear</span>
              </h1>

              <p className="text-charcoal/75 text-sm md:text-lg leading-relaxed max-w-xl animate-fade-in-up delay-700 font-body">
                {settings.hero_subtitle || "Handpicked styles for every woman — from everyday comfort to special occasions. Shop our curated collection from Vasna, Ahmedabad."}
              </p>

              {/* Soft decorative blush banner */}
              <div className="flex items-center gap-3 bg-blush/20 border border-blush/35 rounded-xl p-3 max-w-md animate-fade-in-up delay-800">
                <span className="bg-rose text-white text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full shadow-sm">
                  New
                </span>
                <span className="text-xs md:text-sm text-burgundy font-medium tracking-wide">
                  New Collection Available
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-2 animate-fade-in-up delay-900 w-full sm:w-auto">
                <Link to="/products" className="btn-primary text-center text-sm uppercase tracking-wider font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 w-full sm:w-auto">
                  Shop Collection
                </Link>
                <a 
                  href={whatsappLink()} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="btn-outline text-center text-xs sm:text-sm uppercase tracking-wider font-semibold rounded-full hover:bg-burgundy hover:text-white transition-all duration-300 w-auto self-center sm:self-auto px-6 py-2 sm:py-3"
                >
                  Chat on WhatsApp
                </a>
              </div>

              <div className="flex flex-row items-center justify-between sm:justify-start gap-2 sm:gap-6 pt-4 border-t border-burgundy/10 text-[10px] sm:text-xs font-semibold text-charcoal/60 uppercase tracking-wider animate-fade-in-up delay-1100 w-full whitespace-nowrap overflow-x-auto scrollbar-none">
                <span className="flex items-center gap-1">✦ 500+ Styles</span>
                <span className="flex items-center gap-1">✦ Premium Quality</span>
                <span className="flex items-center gap-1">✦ WhatsApp Orders</span>
              </div>
            </div>

            {/* Right Column: Decorative Visual Collage */}
            <div className="hidden md:flex lg:col-span-5 w-full justify-center items-center relative py-12 lg:py-0">
              <div className="relative w-full max-w-[340px] sm:max-w-[420px] aspect-[4/5] flex items-center justify-center">
                
                {/* Subtle Dotted Pattern */}
                <div 
                  className="absolute inset-0 pointer-events-none opacity-40 rounded-[2rem]"
                  style={{
                    backgroundImage: 'radial-gradient(#C4778A 1.5px, transparent 1.5px)',
                    backgroundSize: '20px 20px'
                  }}
                />

                {/* Gold Crescent Arcs */}
                <div 
                  className="hidden md:block w-24 h-24 sm:w-28 sm:h-28 border border-gold/40 rounded-full border-t-transparent border-l-transparent absolute -top-8 -left-8 z-0 animate-spin-slow"
                />
                <div 
                  className="hidden md:block w-32 h-32 sm:w-36 sm:h-36 border border-gold/30 rounded-full border-b-transparent border-r-transparent absolute -bottom-10 -right-10 z-0 animate-spin-slow"
                />

                {/* Floating Circles */}
                <div 
                  className="hidden md:block bg-rose/25 w-10 h-10 sm:w-12 sm:h-12 rounded-full absolute -top-6 right-10 z-0 animate-float"
                  style={{ animationDelay: '0.2s', animationDuration: '3.5s' }}
                />
                <div 
                  className="hidden md:block bg-blush/40 w-14 h-14 sm:w-16 sm:h-16 rounded-full absolute bottom-10 -left-6 z-0 animate-float"
                  style={{ animationDelay: '0.8s', animationDuration: '4.8s' }}
                />
                <div 
                  className="hidden md:block bg-burgundy/10 w-8 h-8 rounded-full absolute top-1/2 -right-4 z-0 animate-float"
                  style={{ animationDelay: '1.5s', animationDuration: '3s' }}
                />
                <div 
                  className="hidden md:block bg-rose/15 w-9 h-9 sm:w-10 sm:h-10 rounded-full absolute -bottom-6 left-12 z-0 animate-float"
                  style={{ animationDelay: '0.4s', animationDuration: '4.2s' }}
                />

                {/* Main Image Frame (burgundy to rose gradient) */}
                <div 
                  className="relative z-10 w-[220px] h-[280px] sm:w-[320px] sm:h-[400px] bg-gradient-to-br from-burgundy to-rose rounded-[2rem] sm:rounded-[2.5rem] shadow-2xl shadow-burgundy/20 transform rotate-0 lg:rotate-3 flex flex-col items-center justify-center p-6 sm:p-8 border border-white/20 select-none animate-scale-up"
                  style={{ animationDelay: '0.4s' }}
                >
                  <span className="font-logo text-5xl sm:text-6xl text-cream tracking-wide text-center pt-4">
                    MaamSaab
                  </span>
                  <span className="text-[10px] sm:text-xs text-cream/70 uppercase tracking-[0.3em] font-semibold mt-4 sm:mt-5 font-body">
                    Where Comfort Meets Style
                  </span>
                </div>

                {/* Float Badge 1: New Arrivals */}
                <div 
                  className="absolute -top-2 -left-2 sm:-top-4 sm:-left-4 z-20 bg-blush border border-rose/30 text-burgundy text-[11px] sm:text-xs font-bold px-3.5 py-2 rounded-full shadow-lg flex items-center gap-1.5 animate-float"
                  style={{ animationDelay: '0.5s', animationDuration: '4.5s' }}
                >
                  <span className="font-body">New Arrivals</span>
                  <span className="text-xs sm:text-sm">🌸</span>
                </div>

                {/* Float Badge 2: Shop via WhatsApp */}
                <a 
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute -bottom-2 -right-2 sm:-bottom-4 sm:-right-4 z-20 bg-burgundy border border-white/10 text-cream text-[11px] sm:text-xs font-bold px-4 py-2.5 sm:px-5 sm:py-3 rounded-full shadow-xl flex items-center gap-2 hover:scale-105 transition-transform animate-float"
                  style={{ animationDelay: '1.2s', animationDuration: '3.8s' }}
                >
                  <span className="font-body">Shop via WhatsApp</span>
                  <span className="text-gold">✦</span>
                </a>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Marquee/Ticker Strip */}
      <div className="bg-burgundy py-3.5 overflow-hidden select-none border-y border-gold/30">
        <div className="animate-marquee whitespace-nowrap flex gap-12 text-cream font-display text-xs md:text-sm tracking-[0.2em] uppercase">
          {[...Array(6)].map((_, i) => (
            <span key={i} className="flex gap-12 items-center">
              <span>✦ Lingerie</span>
              <span>✦ Nightwear</span>
              <span>✦ Women Clothing</span>
              <span>✦ Accessories</span>
              <span>✦ New Arrivals</span>
              <span>✦ Where Comfort Meets Style</span>
            </span>
          ))}
        </div>
      </div>

      {/* Shop by Category */}
      {categories.length > 0 && (
        <RevealSection className="py-12 md:py-24 bg-cream">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8 md:mb-16">
              <h2 className="section-heading">Shop by Category</h2>
              <div className="w-16 h-[1px] bg-gold mx-auto mt-4 mb-3" />
              <p className="section-sub">Everything she needs, all in one place</p>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-6">
              {categories.map(cat => (
                <Link 
                  key={cat._id} 
                  to={`/products?category=${cat._id}`}
                  className="group relative overflow-hidden bg-white border border-blush/40 rounded-2xl p-6 sm:p-8 text-center hover:border-burgundy/50 hover:shadow-xl hover:shadow-burgundy/5 hover:scale-105 transition-all duration-300"
                >
                  <div className="text-4xl sm:text-5xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                    {CATEGORY_ICONS[cat.name] || '🛍️'}
                  </div>
                  <h3 className="font-semibold text-charcoal group-hover:text-burgundy transition-colors text-xs sm:text-sm font-display tracking-wider text-center break-words">
                    {cat.name}
                  </h3>
                  <div className="absolute bottom-0 inset-x-0 h-1 bg-burgundy transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
                </Link>
              ))}
            </div>
            <div className="text-center mt-12">
              <Link to="/products" className="btn-ghost inline-flex items-center gap-1 text-xs tracking-wider uppercase font-semibold">
                View all categories <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </RevealSection>
      )}

      {/* Featured Collection */}
      {featured.length > 0 && (
        <RevealSection className="py-12 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8 md:mb-16">
              <h2 className="section-heading">Featured Collection</h2>
              <div className="w-16 h-[1px] bg-gold mx-auto mt-4 mb-3" />
              <p className="section-sub">Our most-loved picks, handpicked for you</p>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-6">
              {featured.map(p => <ProductCard key={p._id} product={p} />)}
            </div>
            <div className="text-center mt-12">
              <Link to="/products?featured=true" className="btn-primary inline-flex items-center gap-2 text-xs tracking-wider uppercase font-semibold">
                See All Featured <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </RevealSection>
      )}

      {/* New Arrivals */}
      {newArrivals.length > 0 && (
        <RevealSection className="py-12 md:py-24 bg-blush/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8 md:mb-16">
              <h2 className="section-heading">New Arrivals</h2>
              <div className="w-16 h-[1px] bg-gold mx-auto mt-4 mb-3" />
              <p className="section-sub">Fresh styles just dropped</p>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-6">
              {newArrivals.map(p => <ProductCard key={p._id} product={p} />)}
            </div>
            <div className="text-center mt-12">
              <Link to="/products?newArrival=true" className="btn-outline inline-flex items-center gap-2 text-xs tracking-wider uppercase font-semibold">
                Shop New Arrivals <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </RevealSection>
      )}

      {/* Visit Our Store */}
      <RevealSection className="py-12 md:py-24 bg-blush/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left: Info Card */}
            <div className="lg:col-span-5 bg-white border border-blush/30 rounded-3xl p-6 sm:p-8 shadow-xl shadow-rose/5 space-y-6">
              <div>
                <span className="text-burgundy font-semibold text-xs tracking-[0.2em] uppercase block mb-1">Store Location</span>
                <h3 className="font-display text-xl sm:text-2xl text-charcoal font-bold tracking-wide">Visit Our Boutique</h3>
                <div className="w-12 h-0.5 bg-gold mt-2" />
              </div>
              
              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-4">
                  <div className="p-2.5 bg-cream rounded-xl text-burgundy border border-blush/50 mt-0.5">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-charcoal text-sm">Store Address</h4>
                    <p className="text-xs md:text-sm text-gray-500 mt-1 leading-relaxed break-words">
                      Shop No. 20, Rajyash Reanand, B/H G.B. Shah College, Opp. Torrent Power Substation, Vasna, Ahmedabad-07
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-2.5 bg-cream rounded-xl text-burgundy border border-blush/50 mt-0.5">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-charcoal text-sm">Boutique Hours</h4>
                    <p className="text-xs md:text-sm text-gray-500 mt-1 leading-relaxed">
                      All Days (Mon – Sun): 10:00 AM – 10:00 PM
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-2.5 bg-cream rounded-xl text-burgundy border border-blush/50 mt-0.5">
                    <PhoneCall className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-charcoal text-sm">Contact Support</h4>
                    <p className="text-xs md:text-sm text-gray-500 mt-1">
                      Active Rep: <span className="font-semibold text-burgundy">{activeContactName}</span> ({activeContactPhone}) <br />
                      <span className="text-[11px] text-gray-400 block mt-0.5">Chat with us for queries on sizes, fittings, and colors.</span>
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <a 
                  href={whatsappLink()} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="btn-primary text-xs uppercase tracking-wider font-semibold inline-flex items-center justify-center gap-2 w-full sm:w-auto"
                >
                  Send Inquiry on WhatsApp
                </a>
              </div>
            </div>

            {/* Right: Embedded Google Map */}
            <div className="lg:col-span-7 w-full h-[250px] md:h-[400px] rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
              <iframe 
                title="MaamSaab Vasna Ahmedabad Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3672.483918073539!2d72.5487673752538!3d23.00693527918349!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e85c2c77609fb%3A0xc48c4847e034e32e!2sRajyash%20Reanand!5e0!3m2!1sen!2sin!4v1719074744926!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen="" 
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>

          </div>
        </div>
      </RevealSection>

      {/* About Section */}
      <RevealSection className="py-12 md:py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="border-l-4 border-burgundy pl-6 md:pl-8 space-y-4">
            <h2 className="font-display text-2xl sm:text-3xl text-charcoal tracking-wide">About Ma'am Saab</h2>
            <p className="text-gray-600 text-sm md:text-base leading-relaxed font-body italic break-words">
              {settings.about_text || "Ma'am Saab is your trusted destination for premium women's clothing, lingerie, nightwear, and comfort essentials. We believe every woman deserves to feel beautiful and comfortable."}
            </p>
          </div>
        </div>
      </RevealSection>

      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
