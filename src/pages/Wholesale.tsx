import React from 'react';
import { useI18n } from '../i18n';
import { Globe, MapPin, Mail, Phone } from 'lucide-react';

export function Wholesale() {
  const { t } = useI18n();

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 lg:py-20">
      
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h1 className="font-serif text-4xl font-bold text-tea-green mb-6">{t('wholesale.title')}</h1>
        <p className="text-lg text-gray-600 leading-relaxed">
          {t('wholesale.desc')}
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
        
        {/* Info */}
        <div className="space-y-12">
          <div>
            <h2 className="font-serif text-2xl text-tea-green mb-6">{t('wholesale.capability')}</h2>
            <div className="space-y-4 text-gray-700">
              <div className="flex gap-4 items-start">
                <Globe className="text-tea-light mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-medium">{t('wholesale.core')}</h3>
                  <p className="text-sm mt-1">{t('wholesale.core_desc')}</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <span className="bg-tea-light/10 text-tea-light p-1 rounded mt-1 flex-shrink-0 text-xs font-bold px-2">DOC</span>
                <div>
                  <h3 className="font-medium">{t('wholesale.docs')}</h3>
                  <p className="text-sm mt-1">{t('wholesale.docs_desc')}</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <MapPin className="text-tea-light mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-medium">{t('wholesale.origin')}</h3>
                  <p className="text-sm mt-1">{t('wholesale.origin_desc')}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-ivory p-6 md:p-8 rounded border border-clay/30">
            <h2 className="font-serif text-xl text-tea-green mb-4">{t('wholesale.contact')}</h2>
            <ul className="space-y-3 text-gray-700 text-sm">
              <li className="flex items-center gap-3"><Phone size={18} className="text-tea-light" /> +84 123 456 789 (Zalo / WeChat / WhatsApp)</li>
              <li className="flex items-center gap-3"><Mail size={18} className="text-tea-light" /> export@htvtea.com</li>
            </ul>
          </div>
        </div>

        {/* Form */}
        <div className="bg-white p-6 md:p-8 rounded-lg shadow-sm border border-gray-100">
          <h2 className="text-2xl font-serif text-tea-green mb-8">{t('wholesale.form_title')}</h2>
          <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); alert('Cảm ơn. Chúng tôi sẽ liên hệ sớm.'); }}>
            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">{t('wholesale.form.company')}</label>
                <input required type="text" className="w-full border border-gray-300 rounded px-4 py-2.5 focus:ring-1 focus:ring-tea-green outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">{t('wholesale.form.contactName')}</label>
                <input required type="text" className="w-full border border-gray-300 rounded px-4 py-2.5 focus:ring-1 focus:ring-tea-green outline-none" />
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
                <input required type="email" className="w-full border border-gray-300 rounded px-4 py-2.5 focus:ring-1 focus:ring-tea-green outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone / WhatsApp / Zalo *</label>
                <input required type="tel" className="w-full border border-gray-300 rounded px-4 py-2.5 focus:ring-1 focus:ring-tea-green outline-none" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t('wholesale.form.products')}</label>
              <select className="w-full border border-gray-300 rounded px-4 py-2.5 focus:ring-1 focus:ring-tea-green outline-none">
                <option>{t('shop.filter.raw')}</option>
                <option>{t('shop.filter.ripe')}</option>
                <option>{t('shop.filter.green')}</option>
                <option>{t('wholesale.title')}</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t('wholesale.form.message')}</label>
              <textarea rows={4} className="w-full border border-gray-300 rounded px-4 py-2.5 focus:ring-1 focus:ring-tea-green outline-none" placeholder={t('wholesale.form.message_ph')}></textarea>
            </div>
            <button type="submit" className="w-full bg-tea-green hover:bg-earth-brown text-white py-4 rounded font-medium transition-colors mt-4">
              {t('wholesale.form.submit')}
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}
