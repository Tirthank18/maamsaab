import React from 'react';
import { Link } from 'react-router-dom';
import { useSettings } from '../../context/SettingsContext';
import { MessageCircle } from 'lucide-react';

export default function ProductCard({ product }) {
  const { whatsappLink } = useSettings();
  const image = product.images?.[0]?.url;

  return (
    <div className="card group overflow-hidden bg-white border border-blush/20 hover:border-rose/50 hover:shadow-rose/5 rounded-2xl">
      
      {/* Aspect 3:4 Rounded Image Container */}
      <div className="relative overflow-hidden aspect-[3/4] bg-cream rounded-t-2xl">
        <Link to={`/products/${product.slug}`} className="block w-full h-full">
          {image ? (
            <img
              src={image}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-rose/30">
              <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
          )}
        </Link>
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1 z-10">
          {product.isNewArrival && <span className="bg-burgundy text-white text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded-full shadow-sm">New</span>}
          {product.isFeatured && <span className="bg-gold text-white text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded-full shadow-sm">Featured</span>}
        </div>

        {/* Blush Slide-up Overlay for Desktop */}
        <div className="hidden md:flex absolute inset-x-0 bottom-0 p-4 bg-blush/90 backdrop-blur-sm border-t border-burgundy/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out z-20 flex-col items-center justify-center">
          <a
            href={whatsappLink(product.name)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="flex items-center justify-center gap-2 w-full bg-burgundy hover:bg-[#682332] text-white rounded-full py-2.5 text-xs font-semibold shadow-md transition-colors duration-300"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            Inquire on WhatsApp
          </a>
        </div>
      </div>


      {/* Info Section */}
      <div className="p-3 md:p-4">
        {product.brand && (
          <p className="text-[10px] sm:text-xs text-rose font-semibold uppercase tracking-widest mb-1">{product.brand.name}</p>
        )}
        
        <Link to={`/products/${product.slug}`}>
          <h3 className="font-medium text-charcoal hover:text-burgundy transition-colors line-clamp-2 mb-1.5 text-xs sm:text-sm leading-snug font-display break-words">
            {product.name}
          </h3>
        </Link>

        {product.category && (
          <p className="text-xs text-gray-400 mb-2.5 font-body">{product.category.name}</p>
        )}

        <div className="flex items-center justify-between mt-1">
          {product.price && (
            <p className="text-burgundy font-bold text-sm">₹{product.price.toLocaleString()}</p>
          )}
          
          {product.sizes?.length > 0 && (
            <div className="flex gap-0.5 max-w-[50%] overflow-hidden">
              {product.sizes.slice(0, 2).map(s => (
                <span key={s} className="text-[9px] border border-blush text-rose px-1.5 py-0.5 rounded-md font-medium bg-cream/30">{s}</span>
              ))}
              {product.sizes.length > 2 && <span className="text-[9px] text-gray-400 self-center ml-1">+{product.sizes.length - 2}</span>}
            </div>
          )}
        </div>
        
        {/* Mobile Inquiry Button Fallback */}
        <div className="md:hidden mt-3">
          <a
            href={whatsappLink(product.name)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1 w-full bg-[#25D366] hover:bg-[#20ba5a] text-white rounded-full py-2 text-[10px] sm:text-xs font-semibold shadow-sm transition-colors duration-300 whitespace-nowrap tracking-tight"
          >
            💬 Inquire on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
