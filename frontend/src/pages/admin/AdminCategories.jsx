import React, { useEffect, useState } from 'react';
import api from '../../utils/api';
import toast from 'react-hot-toast';
import { Plus, Edit, Trash2, Tag, Check, X } from 'lucide-react';

function CategoryRow({ cat, onEdit, onDelete }) {
  return (
    <div className="flex items-center gap-4 px-5 py-3.5 hover:bg-gray-50 transition-colors">
      <div className="w-9 h-9 bg-purple-100 rounded-xl flex items-center justify-center">
        <Tag className="w-4 h-4 text-purple-500" />
      </div>
      <div className="flex-1">
        <p className="font-medium text-gray-700 text-sm">{cat.name}</p>
        {cat.description && <p className="text-xs text-gray-400 truncate">{cat.description}</p>}
      </div>
      <div className="flex gap-2">
        <button onClick={() => onEdit(cat)} className="p-2 bg-blush-50 text-blush-600 hover:bg-blush-100 rounded-lg transition-all">
          <Edit className="w-3.5 h-3.5" />
        </button>
        <button onClick={() => onDelete(cat._id, cat.name)} className="p-2 bg-red-50 text-red-400 hover:bg-red-100 rounded-lg transition-all">
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}

export default function AdminCategories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null); // null | 'new' | { category }
  const [form, setForm] = useState({ name: '', description: '' });
  const [saving, setSaving] = useState(false);

  const fetch = () => {
    setLoading(true);
    api.get('/categories').then(r => setCategories(r.data.categories)).finally(() => setLoading(false));
  };

  useEffect(() => { fetch(); }, []);

  const openNew = () => { setEditing('new'); setForm({ name: '', description: '' }); };
  const openEdit = (cat) => { setEditing(cat); setForm({ name: cat.name, description: cat.description || '' }); };
  const closeEdit = () => { setEditing(null); setForm({ name: '', description: '' }); };

  const handleSeed = async () => {
    setSaving(true);
    try {
      await api.post('/categories/seed');
      toast.success('Default categories added!');
      fetch();
    } catch { toast.error('Seed failed'); }
    finally { setSaving(false); }
  };

  const handleSave = async () => {
    if (!form.name.trim()) return toast.error('Name required');
    setSaving(true);
    try {
      if (editing === 'new') {
        await api.post('/categories', form);
        toast.success('Category added!');
      } else {
        await api.put(`/categories/${editing._id}`, form);
        toast.success('Category updated!');
      }
      closeEdit();
      fetch();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Save failed');
    } finally { setSaving(false); }
  };

  const handleDelete = async (id, name) => {
    if (!confirm(`Delete category "${name}"?`)) return;
    try {
      await api.delete(`/categories/${id}`);
      toast.success('Deleted');
      fetch();
    } catch { toast.error('Delete failed'); }
  };

  return (
    <div className="max-w-2xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl md:text-3xl text-gray-800">Categories</h1>
          <p className="text-gray-400 text-sm mt-1">{categories.length} categories</p>
        </div>
        <div className="flex gap-2">
          {categories.length === 0 && (
            <button onClick={handleSeed} disabled={saving} className="btn-outline text-sm">
              Load Defaults
            </button>
          )}
          <button onClick={openNew} className="btn-primary flex items-center gap-2 text-sm">
            <Plus className="w-4 h-4" /> Add
          </button>
        </div>
      </div>

      {/* Form */}
      {editing && (
        <div className="bg-blush-50 border border-blush-200 rounded-2xl p-5 space-y-3">
          <h3 className="font-semibold text-gray-700 text-sm">{editing === 'new' ? 'New Category' : 'Edit Category'}</h3>
          <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
            placeholder="Category name" className="input-field bg-white" />
          <input value={form.description} onChange={e => setForm({ ...form, description: e.target.value })}
            placeholder="Description (optional)" className="input-field bg-white" />
          <div className="flex gap-2">
            <button onClick={handleSave} disabled={saving}
              className="btn-primary text-sm flex items-center gap-1.5">
              <Check className="w-4 h-4" /> {saving ? 'Saving...' : 'Save'}
            </button>
            <button onClick={closeEdit} className="btn-outline text-sm flex items-center gap-1.5">
              <X className="w-4 h-4" /> Cancel
            </button>
          </div>
        </div>
      )}

      {/* List */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        {loading ? (
          <div className="p-6 text-center text-gray-400">Loading...</div>
        ) : categories.length === 0 ? (
          <div className="p-10 text-center">
            <Tag className="w-12 h-12 text-gray-200 mx-auto mb-3" />
            <p className="text-gray-400 mb-4">No categories yet</p>
            <button onClick={handleSeed} className="btn-outline text-sm">Load default categories</button>
          </div>
        ) : (
          <div className="divide-y divide-gray-50">
            {categories.map(cat => (
              <CategoryRow key={cat._id} cat={cat} onEdit={openEdit} onDelete={handleDelete} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
