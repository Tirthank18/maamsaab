import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../../components/public/Navbar';
import Footer from '../../components/public/Footer';
import WhatsAppFloat from '../../components/public/WhatsAppFloat';
import ProductCard from '../../components/public/ProductCard';
import api from '../../utils/api';
import { useSettings } from '../../context/SettingsContext';
import { ChevronRight, MessageCircle, ChevronLeft } from 'lucide-react';

export default function ProductDetailPage() {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const { whatsappLink } = useSettings();

  useEffect(() => {
    setLoading(true);
    api.get(`/products/${slug}`)
      .then(res => {
        setProduct(res.data.product);
        setSelectedImage(0);
        if (res.data.product.category?._id) {
          api.get(`/products?category=${res.data.product.category._id}&limit=4`)
            .then(r => setRelated(r.data.products.filter(p => p._id !== res.data.product._id).slice(0, 4)))
            .catch(() => {});
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return (
    <div className="min-h-screen bg-cream flex items-center justify-center">
      <div className="text-burgundy font-display text-xl animate-pulse">Loading...</div>
    </div>
  );

  if (!product) return (
    <div className="min-h-screen bg-cream flex flex-col items-center justify-center">
      <h2 className="font-display text-2xl text-charcoal/70 mb-4">Product not found</h2>
      <Link to="/products" className="btn-primary text-sm">Back to Shop</Link>
    </div>
  );

  const images = product.images || [];

  return (
    <div className="page-transition min-h-screen bg-cream text-charcoal selection:bg-rose/20 selection:text-burgundy pb-24 md:pb-0">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-charcoal/40 mb-8">
          <Link to="/" className="hover:text-burgundy transition-colors">Home</Link>
          <ChevronRight className="w-4 h-4" />
          <Link to="/products" className="hover:text-burgundy transition-colors">Products</Link>
          {product.category && <>
            <ChevronRight className="w-4 h-4" />
            <Link to={`/products?category=${product.category._id}`} className="hover:text-burgundy transition-colors">
              {product.category.name}
            </Link>
          </>}
          <ChevronRight className="w-4 h-4" />
          <span className="text-charcoal/70 truncate max-w-[200px]">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {/* Images */}
          <div>
            {/* Main image */}
            <div className="relative bg-white border border-blush/35 rounded-2xl overflow-hidden aspect-[3/4] mb-3 cursor-zoom-in"
              onClick={() => setZoomed(!zoomed)}>
              {images[selectedImage] ? (
                <img src={images[selectedImage].url} alt={product.name}
                  className={`w-full h-full object-cover transition-transform duration-300 ${zoomed ? 'scale-150' : 'scale-100'}`} />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-rose/30">
                  <svg className="w-24 h-24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
              )}
              <div className="absolute top-3 left-3 flex flex-col gap-1">
                {product.isNewArrival && <span className="bg-burgundy text-white text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded-full shadow-sm">New</span>}
                {product.isFeatured && <span className="bg-gold text-white text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded-full shadow-sm">Featured</span>}
              </div>
              {images.length > 1 && (
                <div className="absolute bottom-3 right-3 bg-black/40 text-white text-xs px-2 py-1 rounded-full">
                  {selectedImage + 1}/{images.length}
                </div>
              )}
            </div>

            {/* Thumbnails */}
            {images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-1">
                {images.map((img, i) => (
                  <button key={i} onClick={() => { setSelectedImage(i); setZoomed(false); }}
                    className={`flex-shrink-0 w-16 h-16 rounded-xl overflow-hidden border-2 transition-all ${selectedImage === i ? 'border-burgundy' : 'border-blush/20 hover:border-rose'}`}>
                    <img src={img.url} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div>
            {product.brand && (
              <p className="text-rose font-semibold text-xs uppercase tracking-widest mb-1.5">{product.brand.name}</p>
            )}
            <h1 className="font-display text-3xl text-charcoal mb-2 leading-tight">{product.name}</h1>
            {product.code && <p className="text-xs text-charcoal/40 mb-4">Code: {product.code}</p>}
            {product.price && (
              <p className="text-2xl font-bold text-gold mb-5">₹{product.price.toLocaleString()}</p>
            )}

            {product.description && (
              <div className="bg-white border border-blush/20 rounded-2xl p-5 mb-6">
                <p className="text-charcoal/70 text-sm leading-relaxed">{product.description}</p>
              </div>
            )}

            {/* Sizes */}
            {product.sizes?.length > 0 && (
              <div className="mb-6">
                <p className="text-xs font-semibold text-charcoal/50 uppercase tracking-wide mb-2.5">Available Sizes</p>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map(s => (
                    <span key={s} className="border border-blush/40 text-charcoal/80 text-sm px-3.5 py-1.5 rounded-lg bg-white shadow-sm font-medium">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Colors */}
            {product.colors?.length > 0 && (
              <div className="mb-8">
                <p className="text-xs font-semibold text-charcoal/50 uppercase tracking-wide mb-2.5">Available Colors</p>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map(c => (
                    <span key={c} className="bg-white border border-blush/40 text-charcoal/80 text-sm px-3.5 py-1.5 rounded-lg shadow-sm">
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* WhatsApp CTA */}
            <a href={whatsappLink(product.name)} target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 w-full bg-green-500 hover:bg-green-600 text-white rounded-2xl py-4 text-base font-semibold transition-all duration-300 shadow-sm hover:shadow-md mb-3">
              <MessageCircle className="w-5 h-5" />
              Inquire on WhatsApp
            </a>
            <p className="text-center text-xs text-charcoal/40">
              Send us a message and we'll get back to you with pricing & availability.
            </p>
          </div>
        </div>

        {/* Related products */}
        {related.length > 0 && (
          <div className="mt-20">
            <h2 className="section-heading text-left mb-2 text-2xl md:text-3xl">You Might Also Like</h2>
            <p className="text-charcoal/50 text-sm font-body italic mb-8">From the same collection</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {related.map(p => <ProductCard key={p._id} product={p} />)}
            </div>
          </div>
        )}
      </div>

      <Footer />
      <WhatsAppFloat />

      {/* Mobile Sticky WhatsApp CTA Bar */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-100 md:hidden z-40 shadow-lg">
        <a 
          href={whatsappLink(product.name)} 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full bg-green-500 hover:bg-green-600 text-white rounded-2xl py-4 font-semibold shadow-md transition-colors"
        >
          💬 Inquire on WhatsApp
        </a>
      </div>
    </div>
  );
}
