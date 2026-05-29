import React, { useState } from 'react';
import { useCart } from '../CartContext';
import { useI18n } from '../i18n';
import { Link } from 'react-router-dom';
import { useOrders } from '../OrderContext';
import { Order } from '../types';

export function Checkout() {
  const { items, totalPrice, clearCart } = useCart();
  const { t, lang } = useI18n();
  const { addOrder } = useOrders();
  const [isSuccess, setIsSuccess] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    note: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newOrder: Order = {
      id: `ORD-${Date.now().toString().slice(-6)}`,
      customerName: formData.name,
      email: '', // Not collected in UI yet
      phone: formData.phone,
      address: formData.address,
      note: formData.note,
      items: items.map(item => ({
        product: item.product,
        quantity: item.quantity
      })),
      total: totalPrice,
      status: 'pending',
      createdAt: new Date().toISOString()
    };

    addOrder(newOrder);

    // Simulate API call
    setTimeout(() => {
      clearCart();
      setIsSuccess(true);
    }, 500);
  };

  if (isSuccess) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <h1 className="font-serif text-4xl text-tea-green mb-6">{t('checkout.success.title')}</h1>
        <p className="text-lg text-gray-600 mb-8">
          {t('checkout.success.desc')}
        </p>
        <Link to="/" className="inline-block bg-tea-green text-white px-8 py-3 rounded font-medium">
          {t('checkout.success.home')}
        </Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <p className="text-xl text-gray-500 mb-6">{t('checkout.empty.desc')}</p>
        <Link to="/shop" className="text-tea-light hover:underline font-medium">{t('checkout.empty.shop')}</Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-12">
      <h1 className="font-serif text-3xl font-bold text-tea-green mb-8">{t('cart.checkout')}</h1>
      
      <div className="grid md:grid-cols-2 gap-12 lg:gap-24">
        {/* Form */}
        <div>
          <h2 className="text-xl font-medium mb-6">{t('checkout.shipping')}</h2>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t('form.name')} *</label>
              <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full border border-gray-300 rounded px-4 py-2 focus:ring-1 focus:ring-tea-green outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t('form.phone')} *</label>
              <input required type="tel" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="w-full border border-gray-300 rounded px-4 py-2 focus:ring-1 focus:ring-tea-green outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t('form.address')} *</label>
              <input required type="text" value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} className="w-full border border-gray-300 rounded px-4 py-2 focus:ring-1 focus:ring-tea-green outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t('form.note')}</label>
              <textarea rows={3} value={formData.note} onChange={e => setFormData({...formData, note: e.target.value})} className="w-full border border-gray-300 rounded px-4 py-2 focus:ring-1 focus:ring-tea-green outline-none"></textarea>
            </div>
            <button type="submit" className="w-full bg-tea-green hover:bg-earth-brown text-white py-4 rounded font-medium text-lg transition-colors mt-4">
              {t('form.submit')}
            </button>
          </form>
        </div>

        {/* Order Summary */}
        <div className="bg-gray-50 p-6 md:p-8 rounded">
          <h2 className="text-xl font-medium mb-6">{t('checkout.summary')}</h2>
          <div className="space-y-4 mb-6">
            {items.map(item => (
              <div key={item.product.id} className="flex justify-between items-center gap-4">
                <div className="flex items-center gap-4 flex-1">
                  <div className="relative">
                    <img src={item.product.images[0] || undefined} alt="" className="w-16 h-16 object-cover rounded border" />
                    <span className="absolute -top-2 -right-2 bg-gray-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                      {item.quantity}
                    </span>
                  </div>
                  <span className="text-sm font-medium line-clamp-2">{item.product.name[lang]}</span>
                </div>
                <span className="text-sm font-medium whitespace-nowrap">
                  {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(item.product.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>
          
          <div className="border-t border-gray-200 pt-4 flex justify-between items-center font-bold text-lg">
            <span>{t('checkout.total')}</span>
            <span className="text-red-brown text-xl">
              {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(totalPrice)}
            </span>
          </div>
          <p className="text-xs text-gray-500 mt-4 text-center">
            {t('checkout.demo')}
          </p>
        </div>
      </div>
    </div>
  );
}
