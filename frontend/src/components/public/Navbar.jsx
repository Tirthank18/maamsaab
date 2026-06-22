import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Search, Menu, X } from 'lucide-react';
import Logo from './Logo';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [showSearchInput, setShowSearchInput] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const isHome = location.pathname === '/';
  
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (search.trim()) {
      navigate(`/products?search=${encodeURIComponent(search.trim())}`);
      setSearch('');
      setShowSearchInput(false);
      setOpen(false);
    }
  };

  return (
    <nav className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
      scrolled 
        ? 'bg-white shadow-md py-2 border-b border-blush/20' 
        : isHome 
          ? 'bg-transparent py-5' 
          : 'bg-cream/90 backdrop-blur-md py-4 border-b border-blush/10'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Left: SVG Logo & Wordmark */}
          <Link to="/" className="flex items-center gap-2 group z-50">
            <Logo className="w-9 h-9 text-burgundy transition-transform duration-500 group-hover:rotate-12" />
            <span className="font-logo text-2xl sm:text-3xl text-burgundy leading-none tracking-wide group-hover:text-rose transition-colors pt-2 select-none">
              MaamSaab
            </span>
          </Link>

          {/* Center Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            {[
              ['Home', '/'],
              ['Shop All', '/products'],
              ['Lingerie', '/products?category=lingerie'],
              ['Nightwear', '/products?category=nightwear'],
              ['New Arrivals', '/products?newArrival=true']
            ].map(([label, to]) => {
              const isActive = location.pathname + location.search === to;
              return (
                <Link 
                  key={to} 
                  to={to} 
                  className={`text-sm font-medium tracking-wide uppercase relative py-1 transition-colors duration-300 ${
                    isActive ? 'text-burgundy' : 'text-charcoal/70 hover:text-burgundy'
                  }`}
                >
                  {label}
                  <span className={`absolute bottom-0 left-0 w-full h-[1.5px] bg-gold transform origin-left transition-transform duration-300 ${
                    isActive ? 'scale-x-100' : 'scale-x-0 hover:scale-x-100'
                  }`} />
                </Link>
              );
            })}
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-4 z-50">
            {/* Expandable Search Input */}
            <form onSubmit={handleSearchSubmit} className="relative flex items-center">
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search..."
                className={`transition-all duration-300 text-xs px-3 py-1.5 rounded-full border border-blush bg-cream/50 outline-none placeholder-gray-400 focus:border-burgundy focus:bg-white ${
                  showSearchInput ? 'w-32 sm:w-48 opacity-100 mr-2' : 'w-0 opacity-0 pointer-events-none'
                }`}
              />
              <button 
                type="button" 
                onClick={() => setShowSearchInput(!showSearchInput)}
                className="p-2 text-burgundy hover:text-rose transition-colors"
                aria-label="Search"
              >
                <Search className="w-5 h-5" />
              </button>
            </form>

            {/* Mobile Hamburger toggle */}
            <button 
              onClick={() => setOpen(!open)} 
              className="md:hidden p-2 text-burgundy hover:text-rose transition-colors"
              aria-label="Menu"
            >
              {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Slide-down Drawer Menu */}
        <div className={`md:hidden absolute left-0 right-0 bg-white/95 backdrop-blur-md border-b border-blush shadow-lg transition-all duration-500 overflow-hidden ${
          open ? 'top-full max-h-screen opacity-100 py-6 px-4' : 'top-full max-h-0 opacity-0 pointer-events-none'
        }`}>
          <form onSubmit={handleSearchSubmit} className="flex items-center border border-blush rounded-full px-4 py-2 gap-2 bg-cream/30 mb-6">
            <Search className="w-4 h-4 text-gray-400" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search products..."
              className="bg-transparent text-sm outline-none flex-1 placeholder-gray-400"
            />
          </form>
          <div className="flex flex-col gap-2">
            {[
              ['Home', '/'],
              ['Shop All', '/products'],
              ['Lingerie', '/products?category=lingerie'],
              ['Nightwear', '/products?category=nightwear'],
              ['New Arrivals', '/products?newArrival=true']
            ].map(([label, to]) => (
              <Link 
                key={to} 
                to={to} 
                onClick={() => setOpen(false)} 
                className="text-base font-semibold text-charcoal/80 hover:text-burgundy tracking-wide uppercase py-2.5 border-b border-blush/30"
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
