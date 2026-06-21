import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../utils/api';

const SettingsContext = createContext();

export const SettingsProvider = ({ children }) => {
  const [settings, setSettings] = useState({
    whatsapp_number: '918200900200',
    whatsapp_number_secondary: '919924160798',
    whatsapp_active_number: 'primary',
    store_name: "Ma'am Saab",
    tagline: 'Elegance for Every Woman',
    hero_title: 'Discover Your Style',
    hero_subtitle: 'Premium lingerie, nightwear & clothing — curated with love.',
    about_text: "Ma'am Saab is your trusted destination for premium women's clothing."
  });

  useEffect(() => {
    api.get('/settings').then(res => {
      if (res.data.settings) setSettings(prev => ({ ...prev, ...res.data.settings }));
    }).catch(() => {});
  }, []);

  const whatsappLink = (productName = '') => {
    const activeNum = settings.whatsapp_active_number === 'secondary'
      ? settings.whatsapp_number_secondary
      : settings.whatsapp_number;
    const num = activeNum?.replace(/\D/g, '');
    const msg = productName
      ? `Hello Ma'am Saab, I am interested in ${productName}. Please share available sizes and colors.`
      : `Hello Ma'am Saab, I would like to inquire about your products.`;
    return `https://wa.me/${num}?text=${encodeURIComponent(msg)}`;
  };

  return (
    <SettingsContext.Provider value={{ settings, setSettings, whatsappLink }}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => useContext(SettingsContext);
