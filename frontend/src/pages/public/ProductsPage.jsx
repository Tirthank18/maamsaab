import React, { useEffect, useState, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import Navbar from '../../components/public/Navbar';
import Footer from '../../components/public/Footer';
import ProductCard from '../../components/public/ProductCard';
import WhatsAppFloat from '../../components/public/WhatsAppFloat';
import api from '../../utils/api';
import { Search, Filter, X, ChevronDown } from 'lucide-react';

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  const [searchInput, setSearchInput] = useState(searchParams.get('search') || '');

  const filters = {
    category: searchParams.get('category') || '',
    brand: searchParams.get('brand') || '',
    size: searchParams.get('size') || '',
    search: searchParams.get('search') || '',
    featured: searchParams.get('featured') || '',
    newArrival: searchParams.get('newArrival') || '',
  };

  const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '28', '30', '32', '34', '36', '38', '40'];

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ page, limit: 12 });
      Object.entries(filters).forEach(([k, v]) => { if (v) params.set(k, v); });
      const res = await api.get(`/products?${params}`);
      setProducts(res.data.products);
      setTotal(res.data.total);
    } finally {
      setLoading(false);
    }
  }, [searchParams, page]);

  useEffect(() => { fetchProducts(); }, [fetchProducts]);
  useEffect(() => {
    api.get('/categories').then(r => setCategories(r.data.categories)).catch(() => {});
    api.get('/brands').then(r => setBrands(r.data.brands)).catch(() => {});
  }, []);

  const setFilter = (key, value) => {
    const params = new URLSearchParams(searchParams);
    if (value) params.set(key, value); else params.delete(key);
    setSearchParams(params);
    setPage(1);
  };

  const clearFilters = () => { setSearchParams({}); setSearchInput(''); setPage(1); };

  const handleSearch = (e) => {
    e.preventDefault();
    setFilter('search', searchInput);
  };

  const activeFilterCount = Object.values(filters).filter(Boolean).length;
  const pages = Math.ceil(total / 12);

  const pageTitle = filters.featured ? 'Featured Collection'
    : filters.newArrival ? 'New Arrivals'
    : filters.search ? `Results for "${filters.search}"`
    : 'All Products';

  return (
    <div className="page-transition min-h-screen bg-cream text-charcoal selection:bg-rose/20 selection:text-burgundy">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="font-display text-2xl md:text-3xl text-charcoal break-words">{pageTitle}</h1>
            <p className="text-charcoal/50 text-sm mt-1">{total} products</p>
          </div>
          <button onClick={() => setShowFilters(!showFilters)}
            className="flex items-center justify-center gap-2 border border-blush/60 bg-white rounded-xl px-4 py-2.5 text-sm text-charcoal/80 hover:border-burgundy/50 transition-colors shadow-sm w-full sm:w-auto">
            <Filter className="w-4 h-4 text-burgundy" />
            Filters
            {activeFilterCount > 0 && <span className="bg-burgundy text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-semibold">{activeFilterCount}</span>}
          </button>
        </div>

        {/* Search */}
        <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-2 mb-8">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-charcoal/40" />
            <input
              value={searchInput}
              onChange={e => setSearchInput(e.target.value)}
              placeholder="Search products by name or code..."
              className="input-field pl-10 w-full"
            />
          </div>
          <div className="flex gap-2">
            <button type="submit" className="btn-primary flex-1 sm:flex-initial px-6 py-3 text-sm rounded-xl">Search</button>
            {filters.search && (
              <button type="button" onClick={() => { setSearchInput(''); setFilter('search', ''); }}
                className="px-4 py-3 border border-blush/60 bg-white rounded-xl hover:border-burgundy/30 transition-colors">
                <X className="w-4 h-4 text-charcoal/40" />
              </button>
            )}
          </div>
        </form>

        {/* Filters panel */}
        {showFilters && (
          <div className="bg-blush/20 border border-blush/30 rounded-2xl p-6 mb-8 grid grid-cols-1 sm:grid-cols-3 gap-4 animate-fade-in">
            <div>
              <label className="text-xs font-semibold text-charcoal/60 uppercase tracking-wide mb-2 block">Category</label>
              <select value={filters.category} onChange={e => setFilter('category', e.target.value)}
                className="input-field text-sm">
                <option value="">All Categories</option>
                {categories.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-charcoal/60 uppercase tracking-wide mb-2 block">Brand</label>
              <select value={filters.brand} onChange={e => setFilter('brand', e.target.value)}
                className="input-field text-sm">
                <option value="">All Brands</option>
                {brands.map(b => <option key={b._id} value={b._id}>{b.name}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-charcoal/60 uppercase tracking-wide mb-2 block">Size</label>
              <select value={filters.size} onChange={e => setFilter('size', e.target.value)}
                className="input-field text-sm">
                <option value="">All Sizes</option>
                {SIZES.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            {activeFilterCount > 0 && (
              <div className="sm:col-span-3">
                <button onClick={clearFilters} className="text-sm text-burgundy hover:text-rose font-semibold flex items-center gap-1">
                  <X className="w-3.5 h-3.5" /> Clear all filters
                </button>
              </div>
            )}
          </div>
        )}

        {/* Products grid */}
        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="bg-blush/20 aspect-[3/4] rounded-2xl mb-3" />
                <div className="bg-blush/20 h-4 rounded mb-2" />
                <div className="bg-blush/20 h-3 rounded w-2/3" />
              </div>
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-20 bg-white border border-blush/20 rounded-3xl p-8">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="font-display text-xl text-charcoal/70 mb-2">No products found</h3>
            <p className="text-charcoal/40 mb-6 text-sm">Try adjusting your search or filters</p>
            <button onClick={clearFilters} className="btn-outline text-sm">Clear filters</button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6">
            {products.map(p => <ProductCard key={p._id} product={p} />)}
          </div>
        )}

        {/* Pagination */}
        {pages > 1 && (
          <div className="flex justify-center items-center gap-2 mt-12">
            <button 
              disabled={page === 1} 
              onClick={() => setPage(p => p - 1)}
              className="px-4 py-2 border border-blush/60 bg-white rounded-xl disabled:opacity-40 hover:border-burgundy/50 text-sm transition-colors text-charcoal font-medium"
            >
              Previous
            </button>
            {[...Array(Math.min(pages, 5))].map((_, i) => (
              <button 
                key={i} 
                onClick={() => setPage(i + 1)}
                className={`w-10 h-10 rounded-xl text-sm font-semibold transition-colors ${page === i + 1 ? 'bg-burgundy text-white' : 'border border-blush/60 bg-white hover:border-burgundy/50 text-charcoal'}`}
              >
                {i + 1}
              </button>
            ))}
            <button 
              disabled={page === pages} 
              onClick={() => setPage(p => p + 1)}
              className="px-4 py-2 border border-blush/60 bg-white rounded-xl disabled:opacity-40 hover:border-burgundy/50 text-sm transition-colors text-charcoal font-medium"
            >
              Next
            </button>
          </div>
        )}
      </div>

      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
