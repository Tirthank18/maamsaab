import React, { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import api from '../../utils/api';
import toast from 'react-hot-toast';
import { Plus, Edit, Trash2, Star, Sparkles, Search, Package } from 'lucide-react';

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [deleting, setDeleting] = useState(null);

  const fetch = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ page, limit: 15 });
      if (search) params.set('search', search);
      const res = await api.get(`/products/admin/all?${params}`);
      setProducts(res.data.products);
      setTotal(res.data.total);
    } finally {
      setLoading(false);
    }
  }, [page, search]);

  useEffect(() => { fetch(); }, [fetch]);

  const handleDelete = async (id, name) => {
    if (!confirm(`Delete "${name}"? This cannot be undone.`)) return;
    setDeleting(id);
    try {
      await api.delete(`/products/${id}`);
      toast.success('Product deleted');
      fetch();
    } catch {
      toast.error('Could not delete product');
    } finally {
      setDeleting(null);
    }
  };

  const toggleFlag = async (id, field, value) => {
    try {
      await api.put(`/products/${id}`, { [field]: !value });
      setProducts(products.map(p => p._id === id ? { ...p, [field]: !value } : p));
      toast.success('Updated!');
    } catch { toast.error('Update failed'); }
  };

  const pages = Math.ceil(total / 15);

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl md:text-3xl text-gray-800">Products</h1>
          <p className="text-gray-400 text-sm mt-1">{total} products total</p>
        </div>
        <Link to="/admin/products/new" className="btn-primary flex items-center gap-2 text-sm">
          <Plus className="w-4 h-4" /> Add Product
        </Link>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          value={search}
          onChange={e => { setSearch(e.target.value); setPage(1); }}
          placeholder="Search by name or product code..."
          className="input-field pl-10 bg-white"
        />
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        {loading ? (
          <div className="space-y-0 divide-y divide-gray-50">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="flex items-center gap-4 p-4 animate-pulse">
                <div className="w-12 h-12 bg-gray-100 rounded-xl" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-gray-100 rounded w-1/3" />
                  <div className="h-3 bg-gray-100 rounded w-1/4" />
                </div>
              </div>
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-16">
            <Package className="w-12 h-12 text-gray-200 mx-auto mb-3" />
            <p className="text-gray-400">No products yet.</p>
            <Link to="/admin/products/new" className="btn-primary mt-4 inline-flex items-center gap-2 text-sm">
              <Plus className="w-4 h-4" /> Add your first product
            </Link>
          </div>
        ) : (
          <div className="divide-y divide-gray-50">
            {products.map(p => (
              <div key={p._id} className="flex items-center gap-4 px-4 py-3 hover:bg-gray-50 transition-colors">
                {/* Image */}
                <div className="w-12 h-12 rounded-xl overflow-hidden bg-blush-50 flex-shrink-0">
                  {p.images?.[0] ? (
                    <img src={p.images[0].url} alt={p.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-blush-200 text-xl">📦</div>
                  )}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-700 truncate text-sm">{p.name}</p>
                  <div className="flex items-center gap-3 mt-0.5">
                    {p.code && <span className="text-xs text-gray-400">#{p.code}</span>}
                    {p.category && <span className="text-xs text-gray-400">{p.category.name}</span>}
                    {p.price && <span className="text-xs text-blush-600 font-medium">₹{p.price}</span>}
                  </div>
                </div>

                {/* Flags */}
                <div className="hidden sm:flex items-center gap-2">
                  <button onClick={() => toggleFlag(p._id, 'isFeatured', p.isFeatured)}
                    title="Toggle Featured"
                    className={`p-1.5 rounded-lg transition-all ${p.isFeatured ? 'bg-amber-100 text-amber-500' : 'bg-gray-100 text-gray-300 hover:text-amber-400'}`}>
                    <Star className="w-3.5 h-3.5" fill={p.isFeatured ? 'currentColor' : 'none'} />
                  </button>
                  <button onClick={() => toggleFlag(p._id, 'isNewArrival', p.isNewArrival)}
                    title="Toggle New Arrival"
                    className={`p-1.5 rounded-lg transition-all ${p.isNewArrival ? 'bg-blush-100 text-blush-500' : 'bg-gray-100 text-gray-300 hover:text-blush-400'}`}>
                    <Sparkles className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2">
                  <Link to={`/admin/products/edit/${p._id}`}
                    className="p-2 bg-blush-50 text-blush-600 hover:bg-blush-100 rounded-lg transition-all">
                    <Edit className="w-3.5 h-3.5" />
                  </Link>
                  <button onClick={() => handleDelete(p._id, p.name)} disabled={deleting === p._id}
                    className="p-2 bg-red-50 text-red-400 hover:bg-red-100 rounded-lg transition-all disabled:opacity-50">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Pagination */}
      {pages > 1 && (
        <div className="flex justify-center gap-2">
          <button disabled={page === 1} onClick={() => setPage(p => p - 1)}
            className="px-4 py-2 border border-gray-200 rounded-xl disabled:opacity-40 text-sm hover:border-blush-300 transition-colors">
            Previous
          </button>
          <span className="px-4 py-2 text-sm text-gray-500">Page {page} of {pages}</span>
          <button disabled={page === pages} onClick={() => setPage(p => p + 1)}
            className="px-4 py-2 border border-gray-200 rounded-xl disabled:opacity-40 text-sm hover:border-blush-300 transition-colors">
            Next
          </button>
        </div>
      )}
    </div>
  );
}
