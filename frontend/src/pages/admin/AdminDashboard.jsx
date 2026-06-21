import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../utils/api';
import { Package, Tag, Award, Clock, Plus, TrendingUp } from 'lucide-react';

function AnimatedNumber({ value, duration = 800 }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTimestamp = null;
    const endVal = parseInt(value, 10) || 0;
    if (endVal === 0) {
      setCount(0);
      return;
    }
    
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setCount(Math.floor(progress * endVal));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    
    window.requestAnimationFrame(step);
  }, [value, duration]);

  return <span>{count}</span>;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState({ products: 0, categories: 0, brands: 0 });
  const [recent, setRecent] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get('/products/admin/all?limit=5'),
      api.get('/categories'),
      api.get('/brands')
    ]).then(([p, c, b]) => {
      setStats({
        products: p.data.total,
        categories: c.data.categories.length,
        brands: b.data.brands.length
      });
      setRecent(p.data.products.slice(0, 5));
    }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const statCards = [
    { label: 'Total Products', value: stats.products, icon: Package, color: 'bg-blush-100 text-blush-600', link: '/admin/products' },
    { label: 'Categories', value: stats.categories, icon: Tag, color: 'bg-purple-100 text-purple-600', link: '/admin/categories' },
    { label: 'Brands', value: stats.brands, icon: Award, color: 'bg-amber-100 text-amber-600', link: '/admin/brands' },
  ];

  if (loading) return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[1,2,3].map(i => <div key={i} className="bg-white rounded-2xl p-6 h-28 animate-pulse bg-gray-100" />)}
      </div>
    </div>
  );

  return (
    <div className="space-y-6 max-w-5xl">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl md:text-3xl text-gray-800">Dashboard</h1>
          <p className="text-gray-400 text-sm mt-1">Welcome back! Here's what's happening.</p>
        </div>
        <Link to="/admin/products/new" className="btn-primary flex items-center gap-2 text-sm">
          <Plus className="w-4 h-4" /> Add Product
        </Link>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {statCards.map(({ label, value, icon: Icon, color, link }) => (
          <Link key={label} to={link} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all group">
            <div className="flex items-center justify-between mb-4">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color}`}>
                <Icon className="w-5 h-5" />
              </div>
              <TrendingUp className="w-4 h-4 text-gray-200 group-hover:text-blush-300 transition-colors" />
            </div>
            <p className="text-3xl font-bold text-gray-800"><AnimatedNumber value={value} /></p>
            <p className="text-sm text-gray-400 mt-1">{label}</p>
          </Link>
        ))}
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: 'Add Product', to: '/admin/products/new', icon: '📦' },
          { label: 'Add Category', to: '/admin/categories', icon: '🏷️' },
          { label: 'Add Brand', to: '/admin/brands', icon: '⭐' },
          { label: 'Settings', to: '/admin/settings', icon: '⚙️' },
        ].map(({ label, to, icon }) => (
          <Link key={label} to={to}
            className="bg-white rounded-xl p-4 border border-gray-100 hover:border-blush-200 text-center text-sm font-medium text-gray-600 hover:text-blush-600 transition-all shadow-sm">
            <div className="text-2xl mb-2">{icon}</div>
            {label}
          </Link>
        ))}
      </div>

      {/* Recent products */}
      {recent.length > 0 && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-50">
            <h2 className="font-semibold text-gray-700 flex items-center gap-2">
              <Clock className="w-4 h-4 text-blush-400" /> Recent Products
            </h2>
            <Link to="/admin/products" className="text-sm text-blush-600 hover:text-blush-800 font-medium">View all</Link>
          </div>
          <div className="divide-y divide-gray-50">
            {recent.map(p => (
              <div key={p._id} className="flex items-center gap-4 px-6 py-4 hover:bg-gray-50 transition-colors">
                <div className="w-12 h-12 rounded-xl overflow-hidden bg-blush-50 flex-shrink-0">
                  {p.images?.[0] ? (
                    <img src={p.images[0].url} alt={p.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-blush-200 text-xl">📦</div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-700 truncate text-sm">{p.name}</p>
                  <p className="text-xs text-gray-400">{p.category?.name || 'No category'}</p>
                </div>
                <div className="flex gap-1.5">
                  {p.isFeatured && <span className="badge-featured text-xs">Featured</span>}
                  {p.isNewArrival && <span className="badge-new text-xs">New</span>}
                </div>
                <Link to={`/admin/products/edit/${p._id}`}
                  className="text-xs text-blush-600 hover:text-blush-800 font-medium px-3 py-1.5 bg-blush-50 rounded-lg">
                  Edit
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
