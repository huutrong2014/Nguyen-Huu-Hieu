import React from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../i18n';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  key?: React.Key;
}

export function ProductCard({ product }: ProductCardProps) {
  const { lang, t } = useI18n();

  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-border flex flex-col justify-between group hover:shadow-md transition-shadow">
      <Link to={`/product/${product.slug}`} className="relative flex justify-center mb-4 cursor-pointer">
        {product.fermentationGroup && (
          <div className={`absolute -top-2 left-0 ${product.fermentationGroup === 'raw' ? 'bg-tea-green' : 'bg-red-brown'} text-white text-[10px] px-2 py-0.5 rounded-sm uppercase tracking-tighter z-10 shadow-sm`}>
            {product.fermentationGroup === 'raw' ? t('nav.raw') : t('nav.ripe')}
          </div>
        )}
        <div className="w-36 h-36 md:w-48 md:h-48 rounded-full bg-ivory border-4 border-border shadow-inner flex items-center justify-center overflow-hidden transition-transform group-hover:scale-[1.02]">
          <img 
            src={product.images[0] || undefined} 
            alt={product.name[lang]} 
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>
      </Link>
      <div className="flex flex-col flex-grow">
        <h4 className="font-bold text-tea-green text-sm mb-1 line-clamp-2">
          <Link to={`/product/${product.slug}`} className="hover:text-red-brown transition-colors">
            {product.name[lang]}
          </Link>
        </h4>
        <p className="text-[11px] text-clay mb-3 uppercase tracking-wide italic flex-grow">
          {product.form === 'cake' ? t('card.form.cake') : product.form === 'loose' ? t('card.form.loose') : t('card.form.box')} • {product.weight}g
        </p>
        <div className="flex justify-between items-center pt-3 border-t border-bg-alt mt-auto">
          <span className="font-serif text-lg text-red-brown">
            {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(product.price)}
          </span>
          <Link to={`/product/${product.slug}`} className="p-2 rounded-full border border-tea-green text-tea-green hover:bg-tea-green hover:text-white transition-all">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
          </Link>
        </div>
      </div>
    </div>
  );
}
