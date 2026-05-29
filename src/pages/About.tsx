import React from 'react';
import { useI18n } from '../i18n';

export function About() {
  const { t } = useI18n();

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 lg:py-20">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h1 className="font-serif text-4xl font-bold text-tea-green mb-6">{t('nav.about')} - {t('about.title1')}</h1>
      </div>

      <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
        <div>
          <img src="https://images.unsplash.com/photo-1544208462-fd82bffa3e0a?auto=format&fit=crop&q=80&w=1000" alt="Mountain" className="rounded-lg shadow-sm" />
        </div>
        <div className="space-y-6 text-gray-700 text-lg leading-relaxed">
          <p dangerouslySetInnerHTML={{ __html: t('about.p1') }}></p>
          <p dangerouslySetInnerHTML={{ __html: t('about.p2') }}></p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="order-2 md:order-1 space-y-6 text-gray-700 text-lg leading-relaxed">
          <p dangerouslySetInnerHTML={{ __html: t('about.p3') }}></p>
          <p dangerouslySetInnerHTML={{ __html: t('about.p4') }}></p>
        </div>
        <div className="order-1 md:order-2">
          <img src="https://images.unsplash.com/photo-1563822249548-9a72b6353d2e?auto=format&fit=crop&q=80&w=1000" alt="Making tea" className="rounded-lg shadow-sm" />
        </div>
      </div>
    </div>
  );
}
