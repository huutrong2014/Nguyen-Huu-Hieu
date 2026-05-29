import React, { useState } from 'react';
import { useI18n } from '../i18n';
import { useProducts } from '../ProductContext';
import { ProductCard } from '../components/ProductCard';

export function Shop() {
  const { t } = useI18n();
  const { products } = useProducts();
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('default');

  const filteredProducts = products.filter(p => {
    if (filter === 'all') return true;
    if (filter === 'raw') return p.fermentationGroup === 'raw';
    if (filter === 'ripe') return p.fermentationGroup === 'ripe';
    if (filter === 'green') return p.type === 'green';
    if (filter === 'black') return p.type === 'black';
    return true;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price_asc') {
      return a.price - b.price;
    } else if (sortBy === 'price_desc') {
      return b.price - a.price;
    } else if (sortBy === 'year_asc') {
      const yearA = a.harvestYear || 9999;
      const yearB = b.harvestYear || 9999;
      return yearA - yearB;
    } else if (sortBy === 'year_desc') {
      const yearA = a.harvestYear || 0;
      const yearB = b.harvestYear || 0;
      return yearB - yearA;
    }
    return 0; // default
  });

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-12">
      <div className="mb-8">
        <h1 className="font-serif text-3xl font-bold text-tea-green mb-6">{t('nav.shop')}</h1>
        
        {/* Filters and Sorting */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8 border-b border-border pb-6">
          <div className="flex flex-wrap gap-2 md:gap-4">
            <button 
              onClick={() => setFilter('all')}
              className={`px-5 py-2 text-xs font-bold uppercase tracking-wider rounded border transition-colors ${filter === 'all' ? 'bg-tea-green border-tea-green text-white' : 'bg-transparent border-tea-light/30 text-tea-light hover:border-tea-green hover:text-tea-green'}`}
            >
              {t('shop.filter.all')}
            </button>
            <button 
              onClick={() => setFilter('raw')}
              className={`px-5 py-2 text-xs font-bold uppercase tracking-wider rounded border transition-colors ${filter === 'raw' ? 'bg-tea-green border-tea-green text-white' : 'bg-transparent border-tea-light/30 text-tea-light hover:border-tea-green hover:text-tea-green'}`}
            >
              {t('shop.filter.raw')}
            </button>
            <button 
              onClick={() => setFilter('ripe')}
              className={`px-5 py-2 text-xs font-bold uppercase tracking-wider rounded border transition-colors ${filter === 'ripe' ? 'bg-red-brown border-red-brown text-white' : 'bg-transparent border-tea-light/30 text-tea-light hover:border-red-brown hover:text-red-brown'}`}
            >
              {t('shop.filter.ripe')}
            </button>
            <button 
              onClick={() => setFilter('green')}
              className={`px-5 py-2 text-xs font-bold uppercase tracking-wider rounded border transition-colors ${filter === 'green' ? 'bg-tea-green border-tea-green text-white' : 'bg-transparent border-tea-light/30 text-tea-light hover:border-tea-green hover:text-tea-green'}`}
            >
              {t('shop.filter.green')}
            </button>
            <button 
              onClick={() => setFilter('black')}
              className={`px-5 py-2 text-xs font-bold uppercase tracking-wider rounded border transition-colors ${filter === 'black' ? 'bg-earth-brown border-earth-brown text-white' : 'bg-transparent border-tea-light/30 text-tea-light hover:border-earth-brown hover:text-earth-brown'}`}
            >
              {t('shop.filter.black')}
            </button>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <label htmlFor="sort" className="text-xs text-clay uppercase tracking-wider font-bold">{t('shop.sort.label')}</label>
            <div className="relative flex-1 md:flex-none">
              <select
                id="sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full md:w-auto appearance-none bg-white border border-border text-tea-green text-sm px-4 py-2 pr-8 rounded focus:outline-none focus:border-tea-green cursor-pointer transition-colors"
              >
                <option value="default">{t('shop.sort.default')}</option>
                <option value="price_asc">{t('shop.sort.priceAsc')}</option>
                <option value="price_desc">{t('shop.sort.priceDesc')}</option>
                <option value="year_desc">{t('shop.sort.yearDesc')}</option>
                <option value="year_asc">{t('shop.sort.yearAsc')}</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-clay">
                <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"/></svg>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {sortedProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      
      {sortedProducts.length === 0 && (
        <div className="text-center py-20 text-clay">
          {t('shop.empty')}
        </div>
      )}
    </div>
  );
}
