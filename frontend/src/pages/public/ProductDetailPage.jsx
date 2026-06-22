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
    <div className="page-transition min-h-screen flex flex-col bg-cream text-charcoal selection:bg-rose/20 selection:text-burgundy">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-32 md:pb-24">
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

          {/* Details */}
          <div className="space-y-6">
            <div>
              {product.brand && (
                <span className="text-rose text-xs font-semibold uppercase tracking-widest block mb-1">
                  {product.brand.name}
                </span>
              )}
              <h1 className="font-display text-2xl md:text-3xl text-charcoal font-bold tracking-wide break-words">{product.name}</h1>
              {product.category && (
                <span className="text-charcoal/50 text-xs mt-1 block font-body">{product.category.name}</span>
              )}
              {product.price && (
                <div className="flex items-baseline gap-2 mt-4">
                  <span className="text-burgundy font-bold text-2xl">₹{product.price.toLocaleString()}</span>
                  <span className="text-gray-400 text-xs font-body">inclusive of all taxes</span>
                </div>
              )}
            </div>

            {product.description && (
              <div className="border-t border-blush/30 pt-6">
                <h3 className="font-display font-semibold text-charcoal text-sm mb-2">Product Details</h3>
                <p className="text-charcoal/70 text-sm leading-relaxed font-body whitespace-pre-line break-words">{product.description}</p>
              </div>
            )}

            {/* Sizes */}
            {product.sizes?.length > 0 && (
              <div className="border-t border-blush/30 pt-6">
                <h3 className="font-display font-semibold text-charcoal text-sm mb-3">Select Size</h3>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map(s => (
                    <span key={s} className="border border-blush text-rose px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-cream/30 hover:border-burgundy transition-colors select-none">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Colors */}
            {product.colors?.length > 0 && (
              <div className="border-t border-blush/30 pt-6">
                <h3 className="font-display font-semibold text-charcoal text-sm mb-3">Available Colors</h3>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map(c => (
                    <span key={c} className="border border-blush text-rose px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-cream/30 hover:border-burgundy transition-colors select-none">
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* WhatsApp CTA */}
            <div className="pt-4 border-t border-blush/30">
              <a href={whatsappLink(product.name)} target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 w-full bg-green-500 hover:bg-green-600 text-white rounded-full py-4 text-base font-semibold transition-all duration-300 shadow-sm hover:shadow-md mb-3">
                <MessageCircle className="w-5 h-5" />
                Inquire on WhatsApp
              </a>
              <p className="text-center text-xs text-charcoal/40">
                Send us a message and we'll get back to you with pricing & availability.
              </p>
            </div>
          </div>
        </div>

        {/* Related products */}
        {related.length > 0 && (
          <div className="mt-20">
            <h2 className="section-heading text-left mb-2 text-2xl md:text-3xl">You Might Also Like</h2>
            <p className="text-charcoal/50 text-sm font-body italic mb-8">From the same collection</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6">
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
