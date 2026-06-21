import React, { useEffect, useState } from 'react';
import api from '../../utils/api';
import toast from 'react-hot-toast';
import { Plus, Edit, Trash2, Award, Check, X } from 'lucide-react';

export default function AdminBrands() {
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: '', description: '' });
  const [saving, setSaving] = useState(false);

  const fetch = () => {
    setLoading(true);
    api.get('/brands').then(r => setBrands(r.data.brands)).finally(() => setLoading(false));
  };

  useEffect(() => { fetch(); }, []);

  const openNew = () => { setEditing('new'); setForm({ name: '', description: '' }); };
  const openEdit = (b) => { setEditing(b); setForm({ name: b.name, description: b.description || '' }); };
  const closeEdit = () => { setEditing(null); };

  const handleSave = async () => {
    if (!form.name.trim()) return toast.error('Name required');
    setSaving(true);
    try {
      if (editing === 'new') {
        await api.post('/brands', form);
        toast.success('Brand added!');
      } else {
        await api.put(`/brands/${editing._id}`, form);
        toast.success('Brand updated!');
      }
      closeEdit();
      fetch();
    } catch { toast.error('Save failed'); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id, name) => {
    if (!confirm(`Delete brand "${name}"?`)) return;
    try {
      await api.delete(`/brands/${id}`);
      toast.success('Deleted');
      fetch();
    } catch { toast.error('Delete failed'); }
  };

  return (
    <div className="max-w-2xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl md:text-3xl text-gray-800">Brands</h1>
          <p className="text-gray-400 text-sm mt-1">{brands.length} brands</p>
        </div>
        <button onClick={openNew} className="btn-primary flex items-center gap-2 text-sm">
          <Plus className="w-4 h-4" /> Add Brand
        </button>
      </div>

      {editing && (
        <div className="bg-blush-50 border border-blush-200 rounded-2xl p-5 space-y-3">
          <h3 className="font-semibold text-gray-700 text-sm">{editing === 'new' ? 'New Brand' : 'Edit Brand'}</h3>
          <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
            placeholder="Brand name" className="input-field bg-white" />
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

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        {loading ? (
          <div className="p-6 text-center text-gray-400">Loading...</div>
        ) : brands.length === 0 ? (
          <div className="p-10 text-center">
            <Award className="w-12 h-12 text-gray-200 mx-auto mb-3" />
            <p className="text-gray-400 mb-4">No brands yet</p>
            <button onClick={openNew} className="btn-outline text-sm">Add your first brand</button>
          </div>
        ) : (
          <div className="divide-y divide-gray-50">
            {brands.map(b => (
              <div key={b._id} className="flex items-center gap-4 px-5 py-3.5 hover:bg-gray-50 transition-colors">
                <div className="w-9 h-9 bg-amber-100 rounded-xl flex items-center justify-center">
                  <Award className="w-4 h-4 text-amber-500" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-700 text-sm">{b.name}</p>
                  {b.description && <p className="text-xs text-gray-400">{b.description}</p>}
                </div>
                <div className="flex gap-2">
                  <button onClick={() => openEdit(b)} className="p-2 bg-blush-50 text-blush-600 hover:bg-blush-100 rounded-lg transition-all">
                    <Edit className="w-3.5 h-3.5" />
                  </button>
                  <button onClick={() => handleDelete(b._id, b.name)} className="p-2 bg-red-50 text-red-400 hover:bg-red-100 rounded-lg transition-all">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
