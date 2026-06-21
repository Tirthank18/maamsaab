import React, { useEffect, useState } from 'react';
import api from '../../utils/api';
import toast from 'react-hot-toast';
import { Save, Loader, Phone, Type, MessageSquare, Lock } from 'lucide-react';
import { useSettings } from '../../context/SettingsContext';

export default function AdminSettings() {
  const { setSettings: setGlobalSettings } = useSettings();
  const [settings, setSettings] = useState({
    whatsapp_number: '',
    whatsapp_number_secondary: '',
    whatsapp_active_number: 'primary',
    store_name: '',
    tagline: '',
    hero_title: '',
    hero_subtitle: '',
    about_text: ''
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [pwForm, setPwForm] = useState({ currentPassword: '', newPassword: '', confirm: '' });
  const [pwSaving, setPwSaving] = useState(false);

  useEffect(() => {
    api.get('/settings').then(res => {
      setSettings(s => ({ ...s, ...res.data.settings }));
    }).finally(() => setLoading(false));
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.put('/settings', settings);
      setGlobalSettings(prev => ({ ...prev, ...settings }));
      toast.success('Settings saved!');
    } catch { toast.error('Save failed'); }
    finally { setSaving(false); }
  };

  const handleSeedSettings = async () => {
    try {
      await api.post('/settings/seed');
      const res = await api.get('/settings');
      setSettings(s => ({ ...s, ...res.data.settings }));
      setGlobalSettings(prev => ({ ...prev, ...res.data.settings }));
      toast.success('Default settings loaded!');
    } catch { toast.error('Failed'); }
  };

  const handlePwChange = async (e) => {
    e.preventDefault();
    if (pwForm.newPassword !== pwForm.confirm) return toast.error('Passwords do not match');
    if (pwForm.newPassword.length < 6) return toast.error('Password must be at least 6 characters');
    setPwSaving(true);
    try {
      await api.post('/auth/change-password', {
        currentPassword: pwForm.currentPassword,
        newPassword: pwForm.newPassword
      });
      toast.success('Password changed!');
      setPwForm({ currentPassword: '', newPassword: '', confirm: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to change password');
    } finally { setPwSaving(false); }
  };

  if (loading) return <div className="text-center py-20 text-gray-400">Loading...</div>;

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="font-display text-2xl md:text-3xl text-gray-800">Settings</h1>
        <p className="text-gray-400 text-sm mt-1">Manage your store settings</p>
      </div>

      {/* Store settings */}
      <form onSubmit={handleSave} className="space-y-5">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-4">
          <h2 className="font-semibold text-gray-700 text-sm flex items-center gap-2">
            <Phone className="w-4 h-4 text-green-500" /> WhatsApp & Contact
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide block mb-1.5">
                Primary WhatsApp Number (Chirag Shah)
              </label>
              <input value={settings.whatsapp_number}
                onChange={e => setSettings({ ...settings, whatsapp_number: e.target.value })}
                placeholder="918200900200"
                className="input-field" />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide block mb-1.5">
                Secondary WhatsApp Number (Dhwani Shah)
              </label>
              <input value={settings.whatsapp_number_secondary}
                onChange={e => setSettings({ ...settings, whatsapp_number_secondary: e.target.value })}
                placeholder="919924160798"
                className="input-field" />
            </div>
          </div>
          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide block mb-1.5">
              Active WhatsApp Contact
            </label>
            <div className="flex gap-4 mt-2">
              <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
                <input type="radio" name="whatsapp_active_number" value="primary"
                  checked={settings.whatsapp_active_number === 'primary'}
                  onChange={e => setSettings({ ...settings, whatsapp_active_number: e.target.value })}
                  className="text-blush-600 focus:ring-blush-505" />
                Primary (Chirag Shah)
              </label>
              <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
                <input type="radio" name="whatsapp_active_number" value="secondary"
                  checked={settings.whatsapp_active_number === 'secondary'}
                  onChange={e => setSettings({ ...settings, whatsapp_active_number: e.target.value })}
                  className="text-blush-600 focus:ring-blush-505" />
                Secondary (Dhwani Shah)
              </label>
            </div>
          </div>
          <p className="text-xs text-gray-400 mt-1">Include country code. For India: 91 then 10-digit number. Example: 918200900200</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-4">
          <h2 className="font-semibold text-gray-700 text-sm flex items-center gap-2">
            <Type className="w-4 h-4 text-blush-500" /> Store Information
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide block mb-1.5">Store Name</label>
              <input value={settings.store_name}
                onChange={e => setSettings({ ...settings, store_name: e.target.value })}
                placeholder="Ma'am Saab" className="input-field" />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide block mb-1.5">Tagline</label>
              <input value={settings.tagline}
                onChange={e => setSettings({ ...settings, tagline: e.target.value })}
                placeholder="Elegance for Every Woman" className="input-field" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-4">
          <h2 className="font-semibold text-gray-700 text-sm flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-purple-500" /> Homepage Content
          </h2>
          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide block mb-1.5">Hero Title</label>
            <input value={settings.hero_title}
              onChange={e => setSettings({ ...settings, hero_title: e.target.value })}
              placeholder="Discover Your Style" className="input-field" />
          </div>
          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide block mb-1.5">Hero Subtitle</label>
            <input value={settings.hero_subtitle}
              onChange={e => setSettings({ ...settings, hero_subtitle: e.target.value })}
              placeholder="Premium lingerie, nightwear & clothing..." className="input-field" />
          </div>
          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide block mb-1.5">About Text</label>
            <textarea value={settings.about_text}
              onChange={e => setSettings({ ...settings, about_text: e.target.value })}
              rows={4} className="input-field resize-none"
              placeholder="Write about your store..." />
          </div>
        </div>

        <div className="flex gap-3">
          <button type="button" onClick={handleSeedSettings}
            className="btn-outline text-sm">Reset to Defaults</button>
          <button type="submit" disabled={saving}
            className="btn-primary flex-1 flex items-center justify-center gap-2">
            {saving ? <Loader className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            {saving ? 'Saving...' : 'Save Settings'}
          </button>
        </div>
      </form>

      {/* Change password */}
      <form onSubmit={handlePwChange} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-4">
        <h2 className="font-semibold text-gray-700 text-sm flex items-center gap-2">
          <Lock className="w-4 h-4 text-red-400" /> Change Password
        </h2>
        <div>
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide block mb-1.5">Current Password</label>
          <input type="password" value={pwForm.currentPassword}
            onChange={e => setPwForm({ ...pwForm, currentPassword: e.target.value })}
            className="input-field" placeholder="Enter current password" />
        </div>
        <div>
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide block mb-1.5">New Password</label>
          <input type="password" value={pwForm.newPassword}
            onChange={e => setPwForm({ ...pwForm, newPassword: e.target.value })}
            className="input-field" placeholder="At least 6 characters" />
        </div>
        <div>
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide block mb-1.5">Confirm New Password</label>
          <input type="password" value={pwForm.confirm}
            onChange={e => setPwForm({ ...pwForm, confirm: e.target.value })}
            className="input-field" placeholder="Repeat new password" />
        </div>
        <button type="submit" disabled={pwSaving}
          className="btn-primary text-sm flex items-center gap-2">
          {pwSaving ? <Loader className="w-4 h-4 animate-spin" /> : <Lock className="w-4 h-4" />}
          {pwSaving ? 'Changing...' : 'Change Password'}
        </button>
      </form>
    </div>
  );
}
