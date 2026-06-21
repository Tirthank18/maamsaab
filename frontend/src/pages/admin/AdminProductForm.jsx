import React, { useEffect, useState, useRef } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import api from '../../utils/api';
import toast from 'react-hot-toast';
import { ArrowLeft, Upload, X, Star, Sparkles, Loader } from 'lucide-react';

const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '2XL', '28', '30', '32', '34', '36', '38', '40'];
const COLORS = ['Red', 'Pink', 'Rose', 'White', 'Black', 'Beige', 'Cream', 'Blue', 'Green', 'Purple', 'Grey', 'Brown', 'Yellow', 'Orange', 'Multicolor'];

export default function AdminProductForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const fileRef = useRef();
  const isEdit = Boolean(id);

  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [fetchingProduct, setFetchingProduct] = useState(isEdit);

  const [form, setForm] = useState({
    name: '', code: '', description: '', category: '', brand: '',
    price: '', sizes: [], colors: [], images: [],
    isFeatured: false, isNewArrival: false, isActive: true
  });

  const [customColor, setCustomColor] = useState('');

  useEffect(() => {
    api.get('/categories').then(r => setCategories(r.data.categories)).catch(() => {});
    api.get('/brands').then(r => setBrands(r.data.brands)).catch(() => {});
    if (isEdit) {
      // Fetch product by id using admin route
      api.get('/products/admin/all?limit=1000').then(r => {
        const p = r.data.products.find(x => x._id === id);
        if (p) {
          setForm({
            name: p.name || '', code: p.code || '', description: p.description || '',
            category: p.category?._id || '', brand: p.brand?._id || '',
            price: p.price || '', sizes: p.sizes || [], colors: p.colors || [],
            images: p.images || [], isFeatured: p.isFeatured, isNewArrival: p.isNewArrival, isActive: p.isActive
          });
        }
      }).finally(() => setFetchingProduct(false));
    }
  }, [id]);

  const handleImageUpload = async (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;
    setUploading(true);
    try {
      const formData = new FormData();
      files.forEach(f => formData.append('images', f));
      const res = await api.post('/upload/images', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setForm(prev => ({ ...prev, images: [...prev.images, ...res.data.images] }));
      toast.success(`${res.data.images.length} image(s) uploaded`);
    } catch (err) {
      console.error('Image upload error:', err);
      toast.error(err.response?.data?.message || 'Image upload failed');
    } finally {
      setUploading(false);
    }
  };

  const removeImage = (idx) => {
    setForm(prev => ({ ...prev, images: prev.images.filter((_, i) => i !== idx) }));
  };

  const toggleSize = (s) => {
    setForm(prev => ({
      ...prev,
      sizes: prev.sizes.includes(s) ? prev.sizes.filter(x => x !== s) : [...prev.sizes, s]
    }));
  };

  const toggleColor = (c) => {
    setForm(prev => ({
      ...prev,
      colors: prev.colors.includes(c) ? prev.colors.filter(x => x !== c) : [...prev.colors, c]
    }));
  };

  const addCustomColor = () => {
    if (customColor.trim() && !form.colors.includes(customColor.trim())) {
      setForm(prev => ({ ...prev, colors: [...prev.colors, customColor.trim()] }));
      setCustomColor('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) return toast.error('Product name is required');
    if (!form.category) return toast.error('Please select a category');
    setLoading(true);
    try {
      const payload = {
        ...form,
        price: form.price ? Number(form.price) : undefined,
        brand: form.brand || undefined
      };
      if (isEdit) {
        await api.put(`/products/${id}`, payload);
        toast.success('Product updated!');
      } else {
        await api.post('/products', payload);
        toast.success('Product added!');
      }
      navigate('/admin/products');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Save failed');
    } finally {
      setLoading(false);
    }
  };

  if (fetchingProduct) return (
    <div className="flex items-center justify-center py-20 text-blush-400">
      <Loader className="w-6 h-6 animate-spin" />
    </div>
  );

  return (
    <div className="max-w-3xl">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <Link to="/admin/products" className="p-2 bg-white border border-gray-200 rounded-xl hover:border-blush-200 transition-all">
          <ArrowLeft className="w-4 h-4 text-gray-500" />
        </Link>
        <div>
          <h1 className="font-display text-2xl text-gray-800">{isEdit ? 'Edit Product' : 'Add New Product'}</h1>
          <p className="text-gray-400 text-sm mt-0.5">Fill in the details below</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Info */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-4">
          <h2 className="font-semibold text-gray-700 text-sm">Basic Information</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide block mb-1.5">
                Product Name <span className="text-red-400">*</span>
              </label>
              <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                placeholder="e.g. Floral Cotton Nightie" className="input-field" required />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide block mb-1.5">Product Code</label>
              <input value={form.code} onChange={e => setForm({ ...form, code: e.target.value })}
                placeholder="e.g. MS-001" className="input-field" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide block mb-1.5">
                Category <span className="text-red-400">*</span>
              </label>
              <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}
                className="input-field" required>
                <option value="">Select category</option>
                {categories.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide block mb-1.5">Brand</label>
              <select value={form.brand} onChange={e => setForm({ ...form, brand: e.target.value })}
                className="input-field">
                <option value="">Select brand (optional)</option>
                {brands.map(b => <option key={b._id} value={b._id}>{b.name}</option>)}
              </select>
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide block mb-1.5">Price (₹) — Optional</label>
            <input type="number" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })}
              placeholder="e.g. 599" min="0" className="input-field" />
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide block mb-1.5">Description</label>
            <textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })}
              placeholder="Describe the product..." rows={3}
              className="input-field resize-none" />
          </div>
        </div>

        {/* Images */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h2 className="font-semibold text-gray-700 text-sm mb-4">Product Images</h2>

          {/* Preview */}
          {form.images.length > 0 && (
            <div className="flex flex-wrap gap-3 mb-4">
              {form.images.map((img, i) => (
                <div key={i} className="relative w-24 h-24 rounded-xl overflow-hidden border border-gray-100 group">
                  <img src={img.url} alt="" className="w-full h-full object-cover" />
                  <button type="button" onClick={() => removeImage(i)}
                    className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <X className="w-3 h-3" />
                  </button>
                  {i === 0 && <div className="absolute bottom-0 left-0 right-0 bg-blush-600 text-white text-center text-xs py-0.5">Main</div>}
                </div>
              ))}
            </div>
          )}

          <button type="button" onClick={() => fileRef.current?.click()} disabled={uploading}
            className="flex items-center gap-3 border-2 border-dashed border-blush-200 rounded-xl px-6 py-4 w-full hover:border-blush-400 transition-all text-left">
            {uploading ? <Loader className="w-5 h-5 text-blush-400 animate-spin" /> : <Upload className="w-5 h-5 text-blush-400" />}
            <div>
              <p className="text-sm font-medium text-gray-600">{uploading ? 'Uploading...' : 'Click to upload images'}</p>
              <p className="text-xs text-gray-400">JPG, PNG, WebP — up to 10 images, 10MB each</p>
            </div>
          </button>
          <input ref={fileRef} type="file" accept="image/*" multiple onChange={handleImageUpload} className="hidden" />
        </div>

        {/* Sizes */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h2 className="font-semibold text-gray-700 text-sm mb-4">Available Sizes</h2>
          <div className="flex flex-wrap gap-2">
            {SIZES.map(s => (
              <button key={s} type="button" onClick={() => toggleSize(s)}
                className={`px-4 py-2 rounded-xl text-sm font-medium border transition-all ${
                  form.sizes.includes(s) ? 'bg-blush-600 text-white border-blush-600' : 'border-gray-200 text-gray-500 hover:border-blush-300'
                }`}>
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Colors */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h2 className="font-semibold text-gray-700 text-sm mb-4">Available Colors</h2>
          <div className="flex flex-wrap gap-2 mb-3">
            {COLORS.map(c => (
              <button key={c} type="button" onClick={() => toggleColor(c)}
                className={`px-4 py-2 rounded-xl text-sm font-medium border transition-all ${
                  form.colors.includes(c) ? 'bg-blush-600 text-white border-blush-600' : 'border-gray-200 text-gray-500 hover:border-blush-300'
                }`}>
                {c}
              </button>
            ))}
          </div>
          <div className="flex gap-2 mt-3">
            <input value={customColor} onChange={e => setCustomColor(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addCustomColor())}
              placeholder="Add custom color..." className="input-field text-sm flex-1" />
            <button type="button" onClick={addCustomColor}
              className="px-4 py-2 bg-blush-50 text-blush-600 rounded-xl text-sm font-medium hover:bg-blush-100 transition-all">
              Add
            </button>
          </div>
          {form.colors.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-3">
              {form.colors.map(c => (
                <span key={c} className="bg-blush-100 text-blush-700 text-xs px-3 py-1.5 rounded-full flex items-center gap-1">
                  {c}
                  <button type="button" onClick={() => toggleColor(c)}><X className="w-3 h-3" /></button>
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Flags */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h2 className="font-semibold text-gray-700 text-sm mb-4">Display Options</h2>
          <div className="space-y-3">
            {[
              { field: 'isFeatured', icon: Star, label: 'Featured Product', desc: 'Show in Featured section on homepage' },
              { field: 'isNewArrival', icon: Sparkles, label: 'New Arrival', desc: 'Show in New Arrivals section on homepage' },
              { field: 'isActive', icon: null, label: 'Active (visible to customers)', desc: 'Uncheck to hide product from store' },
            ].map(({ field, icon: Icon, label, desc }) => (
              <label key={field} className="flex items-center gap-4 cursor-pointer p-3 rounded-xl hover:bg-gray-50 transition-all">
                <div className="relative flex-shrink-0">
                  <input type="checkbox" checked={form[field]} onChange={e => setForm({ ...form, [field]: e.target.checked })}
                    className="sr-only" />
                  <div className={`w-12 h-6 rounded-full transition-all ${form[field] ? 'bg-blush-500' : 'bg-gray-200'}`} />
                  <div className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${form[field] ? 'translate-x-6' : ''}`} />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-700 flex items-center gap-1.5">
                    {Icon && <Icon className="w-3.5 h-3.5 text-blush-400" />}
                    {label}
                  </p>
                  <p className="text-xs text-gray-400">{desc}</p>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Submit */}
        <div className="flex gap-3">
          <Link to="/admin/products" className="btn-outline flex-1 text-center">Cancel</Link>
          <button type="submit" disabled={loading || uploading}
            className="btn-primary flex-1 flex items-center justify-center gap-2">
            {loading && <Loader className="w-4 h-4 animate-spin" />}
            {loading ? 'Saving...' : isEdit ? 'Save Changes' : 'Add Product'}
          </button>
        </div>
      </form>
    </div>
  );
}
