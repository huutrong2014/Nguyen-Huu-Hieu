import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useI18n } from '../i18n';
import { useCart } from '../CartContext';
import { useProducts } from '../ProductContext';
import { ShieldCheck, Leaf, Clock, Package } from 'lucide-react';

export function ProductDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { lang, t } = useI18n();
  const { addToCart } = useCart();
  const { products } = useProducts();
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'desc'|'brew'|'storage'>('desc');

  const product = products.find(p => p.slug === slug);

  if (!product) {
    return <div className="text-center py-20">Sản phẩm không tồn tại.</div>;
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    navigate('/checkout');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-12">
      <div className="grid md:grid-cols-2 gap-10 lg:gap-16">
        {/* Images */}
        <div className="space-y-4">
          <div className="aspect-square bg-gray-100 rounded overflow-hidden">
            <img src={product.images[0] || undefined} alt={product.name[lang]} className="w-full h-full object-cover" />
          </div>
          {product.images.length > 1 && (
            <div className="grid grid-cols-4 gap-4">
              {product.images.slice(1).map((img, i) => (
                <div key={i} className="aspect-square bg-gray-100 rounded overflow-hidden cursor-pointer">
                  <img src={img || undefined} alt="" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex flex-col">
          <p className="text-sm text-tea-light uppercase tracking-wider font-medium mb-2">
            {product.origin}
          </p>
          <h1 className="font-serif text-3xl md:text-4xl text-tea-green font-bold mb-4 leading-tight">
            {product.name[lang]}
          </h1>
          
          <div className="text-2xl text-red-brown font-semibold mb-6 flex items-center gap-4">
            {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(product.price)}
            <span className="text-sm text-gray-500 font-normal">/ {product.weight}g</span>
          </div>

          <p className="text-gray-600 mb-8 leading-relaxed">
            {product.shortDescription[lang]}
          </p>

          <div className="grid grid-cols-2 gap-y-4 gap-x-8 mb-8 text-sm">
            <div className="flex items-center gap-2 text-gray-700">
              <Leaf size={16} className="text-tea-light" />
              <span>Loại: {product.fermentationGroup === 'raw' ? t('product.type.raw') : product.fermentationGroup === 'ripe' ? t('product.type.ripe') : t('product.type.other')}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-700">
              <Package size={16} className="text-tea-light" />
              <span>Dạng: {product.form === 'cake' ? t('product.form.cake') : product.form === 'loose' ? t('product.form.loose') : t('product.type.other')}</span>
            </div>
            {product.harvestYear && (
              <div className="flex items-center gap-2 text-gray-700">
                <Clock size={16} className="text-tea-light" />
                <span>{t('product.harvest')}: {product.harvestYear}</span>
              </div>
            )}
            <div className="flex items-center gap-2 text-gray-700">
              <ShieldCheck size={16} className="text-tea-light" />
              <span>{t('product.origin')}: {product.origin}</span>
            </div>
          </div>

          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center border border-gray-300 rounded h-12">
              <button 
                className="px-4 h-full hover:bg-gray-50 text-xl font-medium"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
              >-</button>
              <div className="w-12 text-center text-lg">{quantity}</div>
              <button 
                className="px-4 h-full hover:bg-gray-50 text-xl font-medium"
                onClick={() => setQuantity(quantity + 1)}
              >+</button>
            </div>
            <p className="text-sm text-gray-500">{t('product.available')}</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mt-auto">
            <button 
              onClick={handleAddToCart}
              className="flex-1 border-2 border-tea-green text-tea-green hover:bg-tea-green hover:text-white transition-colors py-3 px-6 rounded font-medium text-center"
            >
              {t('btn.addToCart')}
            </button>
            <button 
              onClick={handleBuyNow}
              className="flex-1 bg-red-brown hover:bg-red-brown/90 text-white transition-colors py-3 px-6 rounded font-medium text-center"
            >
              {t('btn.buyNow')}
            </button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-16 md:mt-24 border-t border-gray-200 pt-8">
        <div className="flex gap-8 mb-8 border-b border-gray-200">
          <button 
            className={`pb-4 text-lg font-serif font-medium border-b-2 transition-colors ${activeTab === 'desc' ? 'border-tea-green text-tea-green' : 'border-transparent text-gray-500 hover:text-gray-800'}`}
            onClick={() => setActiveTab('desc')}
          >
            {t('product.tab.desc')}
          </button>
          <button 
            className={`pb-4 text-lg font-serif font-medium border-b-2 transition-colors ${activeTab === 'brew' ? 'border-tea-green text-tea-green' : 'border-transparent text-gray-500 hover:text-gray-800'}`}
            onClick={() => setActiveTab('brew')}
          >
            {t('product.tab.brew')}
          </button>
          <button 
            className={`pb-4 text-lg font-serif font-medium border-b-2 transition-colors ${activeTab === 'storage' ? 'border-tea-green text-tea-green' : 'border-transparent text-gray-500 hover:text-gray-800'}`}
            onClick={() => setActiveTab('storage')}
          >
            {t('product.tab.storage')}
          </button>
        </div>

        <div className="max-w-3xl text-gray-700 leading-relaxed text-lg">
          {activeTab === 'desc' && (
            <div className="space-y-4">
              <p>{t('product.feature.desc')}</p>
              <ul className="list-disc pl-6 space-y-2 mt-4">
                {product.flavorNotes[lang].map((note, idx) => (
                  <li key={idx}>{note}</li>
                ))}
              </ul>
            </div>
          )}
          {activeTab === 'brew' && (
            <p>{product.brewingGuide[lang]}</p>
          )}
          {activeTab === 'storage' && (
            <p>{product.storageGuide[lang]}</p>
          )}
        </div>
      </div>
    </div>
  );
}
