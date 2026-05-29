import React from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../i18n';
import { useProducts } from '../ProductContext';
import { useNews } from '../NewsContext';
import { ProductCard } from '../components/ProductCard';
import { Calendar, ArrowRight } from 'lucide-react';

export function Home() {
  const { t, lang } = useI18n();
  const { products } = useProducts();
  const { news } = useNews();

  const featuredProducts = products.filter(p => p.isFeatured);
  const rawProducts = products.filter(p => p.fermentationGroup === 'raw').slice(0, 3);
  const ripeProducts = products.filter(p => p.fermentationGroup === 'ripe').slice(0, 3);
  const recentNews = news.filter(n => n.isPublished).sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()).slice(0, 3);

  return (
    <div className="flex-1 flex flex-col pt-8 space-y-16">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 w-full">
        <div className="flex flex-col md:flex-row shadow-sm border border-border bg-white rounded-xl overflow-hidden min-h-[500px]">
          {/* Left Column: Branding & Categories */}
          <div className="w-full md:w-[420px] p-8 md:p-12 flex flex-col justify-center border-b md:border-b-0 md:border-r border-border bg-ivory">
            <h3 className="text-clay font-medium uppercase tracking-[0.3em] mb-4 text-xs">{t('hero.subtitle')}</h3>
            <h1 className="text-4xl md:text-5xl font-serif text-tea-green leading-[1.1] mb-6">
              {t('hero.title1')} <br/> <span className="italic font-normal text-red-brown">{t('hero.title2')}</span> {t('hero.title3')}
            </h1>
            <p className="text-tea-light text-sm leading-relaxed mb-10">
              {t('hero.desc')}
            </p>
            <div className="grid grid-cols-2 gap-4 mt-auto">
              <Link to="/shop?type=raw" className="group cursor-pointer">
                <div className="h-24 bg-bg-alt rounded-lg mb-2 flex items-center justify-center border border-transparent group-hover:border-tea-green transition-all">
                  <div className="w-16 h-16 rounded-full bg-tea-green/10 border border-tea-green/20 overflow-hidden shadow-inner">
                    <img src={rawProducts[0]?.images[0] || undefined} className="w-full h-full object-cover opacity-80" alt="Phổ nhĩ sống" />
                  </div>
                </div>
                <p className="text-center text-[11px] font-bold uppercase tracking-widest text-tea-green">{t('hero.raw')}</p>
              </Link>
              <Link to="/shop?type=ripe" className="group cursor-pointer">
                <div className="h-24 bg-bg-alt rounded-lg mb-2 flex items-center justify-center border border-transparent group-hover:border-red-brown transition-all">
                  <div className="w-16 h-16 rounded-full bg-red-brown/10 border border-red-brown/20 overflow-hidden shadow-inner">
                     <img src={ripeProducts[0]?.images[0] || undefined} className="w-full h-full object-cover opacity-80" alt="Phổ nhĩ chín" />
                  </div>
                </div>
                <p className="text-center text-[11px] font-bold uppercase tracking-widest text-red-brown">{t('hero.ripe')}</p>
              </Link>
            </div>
          </div>

          {/* Right Column: Hero Image Background */}
          <div className="flex-1 relative min-h-[300px]">
             <img 
              src="https://images.unsplash.com/photo-1544208462-fd82bffa3e0a?auto=format&fit=crop&q=80&w=2000" 
              alt="Tea plantation in mist" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 w-full mt-16">
        <div className="bg-bg-alt p-8 md:p-12 rounded-xl flex flex-col">
          <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-8 gap-4">
            <h2 className="text-2xl md:text-3xl font-serif text-tea-green">{t('home.featured.title')}</h2>
            <Link to="/shop" className="text-xs font-bold border-b border-tea-green pb-0.5 text-tea-green tracking-wider uppercase">{t('home.featured.viewAll')}</Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.slice(0, 4).map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Two Types Split Concept */}
      <section className="bg-ivory py-16 md:py-24 border-t border-border mt-16">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl text-tea-green mb-4">{t('home.split.title')}</h2>
            <p className="max-w-2xl mx-auto text-tea-light leading-relaxed">
              {t('home.split.desc')}
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 lg:gap-16">
            {/* Raw */}
            <div className="bg-white p-10 rounded-xl border border-border flex flex-col items-center text-center shadow-sm hover:shadow-md transition-all group">
              <div className="w-40 h-40 rounded-full overflow-hidden mb-8 border-4 border-white shadow-md relative">
                <div className="absolute inset-0 border-4 border-tea-green/10 rounded-full z-10 pointer-events-none group-hover:border-tea-green/30 transition-colors"></div>
                <img src="https://images.unsplash.com/photo-1596781216503-4cacaab07212?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="" />
              </div>
              <h3 className="font-serif text-2xl text-tea-green mb-3">{t('section.raw.title')}</h3>
              <p className="text-tea-light mb-8 leading-relaxed max-w-sm">{t('section.raw.desc')}</p>
              <Link to="/shop?type=raw" className="mt-auto text-tea-green font-bold text-[11px] uppercase tracking-widest border-b-2 border-transparent hover:border-tea-green transition-all pb-1">{t('home.split.exploreRaw')}</Link>
            </div>
            
            {/* Ripe */}
            <div className="bg-white p-10 rounded-xl border border-border flex flex-col items-center text-center shadow-sm hover:shadow-md transition-all group">
              <div className="w-40 h-40 rounded-full overflow-hidden mb-8 border-4 border-white shadow-md relative">
                <div className="absolute inset-0 border-4 border-red-brown/10 rounded-full z-10 pointer-events-none group-hover:border-red-brown/30 transition-colors"></div>
                <img src="https://images.unsplash.com/photo-1610636287903-82098696ecdd?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="" />
              </div>
              <h3 className="font-serif text-2xl text-tea-green mb-3">{t('section.ripe.title')}</h3>
              <p className="text-tea-light mb-8 leading-relaxed max-w-sm">{t('section.ripe.desc')}</p>
              <Link to="/shop?type=ripe" className="mt-auto text-red-brown font-bold text-[11px] uppercase tracking-widest border-b-2 border-transparent hover:border-red-brown transition-all pb-1">{t('home.split.exploreRipe')}</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured News */}
      {recentNews.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 md:px-8 w-full mt-16 mb-8">
          <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-8 gap-4">
            <h2 className="text-2xl md:text-3xl font-serif text-tea-green">{t('home.news.title')}</h2>
            <Link to="/news" className="text-xs font-bold border-b border-tea-green pb-0.5 text-tea-green tracking-wider uppercase">{t('home.news.viewAll')}</Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {recentNews.map(article => (
              <article key={article.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-shadow flex flex-col group">
                <div className="relative h-48 overflow-hidden">
                  <img src={article.image || undefined} alt={article.title[lang]} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center text-xs text-gray-500 mb-2 gap-2">
                    <Calendar size={14} />
                    <span>{new Date(article.publishedAt).toLocaleDateString(lang === 'vi' ? 'vi-VN' : 'en-US')}</span>
                  </div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2 line-clamp-2 group-hover:text-tea-green transition-colors">
                    <Link to={`/news/${article.slug}`}>{article.title[lang]}</Link>
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2 flex-1">
                    {article.summary[lang]}
                  </p>
                  <Link to={`/news/${article.slug}`} className="text-tea-green font-medium text-xs uppercase tracking-wider flex items-center gap-1 group-hover:gap-2 transition-all mt-auto">
                    {lang === 'vi' ? 'Đọc tiếp' : lang === 'en' ? 'Read more' : '阅读更多'} <ArrowRight size={14} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
      
      {/* Short About / B2B */}
      <section className="bg-tea-green text-ivory mt-16 px-4 md:px-12 py-16 flex flex-col md:flex-row items-center gap-12 lg:gap-16 border-y border-border">
        <div className="flex-1 md:border-r border-ivory/20 md:pr-12">
          <h4 className="text-[#E8C547] text-[10px] font-bold uppercase tracking-[0.4em] mb-3">{t('home.b2b.tag')}</h4>
          <h2 className="text-3xl font-serif mb-4 uppercase tracking-tight">{t('home.b2b.title')}</h2>
          <p className="text-white/70 text-sm leading-relaxed max-w-lg">
            {t('home.b2b.desc')}
          </p>
        </div>
        <div className="flex flex-wrap gap-4 items-center">
          <div className="flex flex-col items-center bg-white/5 border border-white/10 p-4 rounded-lg w-32 backdrop-blur-sm">
             <span className="text-[10px] uppercase opacity-50 mb-1">English</span>
             <span className="font-bold text-xs">Export Inquiry</span>
          </div>
          <div className="flex flex-col items-center bg-white/5 border border-white/10 p-4 rounded-lg w-32 backdrop-blur-sm">
             <span className="text-[10px] uppercase opacity-50 mb-1">简体中文</span>
             <span className="font-bold text-xs">茶叶批发</span>
          </div>
        </div>
        <Link to="/wholesale" className="bg-[#E8C547] text-earth-brown p-6 rounded-xl flex items-center gap-4 cursor-pointer hover:bg-[#F0D16B] transition-all ml-auto md:ml-0 mt-8 md:mt-0 shadow-lg">
          <div className="flex flex-col">
            <span className="text-[10px] font-black uppercase tracking-tighter opacity-80">{t('home.b2b.cta1')}</span>
            <span className="font-serif text-lg leading-none mt-1">{t('home.b2b.cta2')}</span>
          </div>
          <svg className="w-6 h-6 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
        </Link>
      </section>
    </div>
  );
}
