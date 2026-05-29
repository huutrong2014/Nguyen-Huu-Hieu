import React from 'react';
import { Link, Outlet } from 'react-router-dom';
import { ShoppingCart, Menu, X, Globe, Phone, Mail } from 'lucide-react';
import { useI18n } from '../i18n';
import { useCart } from '../CartContext';
import { Language } from '../types';

export function Layout() {
  const { lang, setLang, t } = useI18n();
  const { items, isCartOpen, setIsCartOpen, updateQuantity, removeFromCart, totalPrice } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  // Close mobile menu on route change
  React.useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [window.location.pathname]);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top bar */}
      <div className="h-10 border-b border-border px-4 md:px-8 flex justify-between items-center text-xs tracking-widest text-tea-light">
        <div className="hidden md:flex gap-6 uppercase">
          <span>Hà Giang, Việt Nam</span>
          <span className="flex items-center gap-1"><Phone size={12} /> +84 123 456 789</span>
        </div>
        <div className="flex-1 md:flex-none flex justify-center md:justify-end gap-4">
          <button onClick={() => setLang('vi')} className={`uppercase transition-opacity ${lang === 'vi' ? 'font-bold text-tea-green' : 'opacity-50 hover:opacity-100'}`}>VI</button>
          <button onClick={() => setLang('en')} className={`uppercase transition-opacity ${lang === 'en' ? 'font-bold text-tea-green' : 'opacity-50 hover:opacity-100'}`}>EN</button>
          <button onClick={() => setLang('zh')} className={`uppercase transition-opacity ${lang === 'zh' ? 'font-bold text-tea-green' : 'opacity-50 hover:opacity-100'}`}>中文</button>
        </div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 h-16 md:h-20 px-4 md:px-8 flex justify-between items-center bg-white shadow-sm border-b border-border shadow-gray-200/50">
        <div className="flex items-center gap-3">
          <button className="md:hidden text-tea-green mr-2" onClick={() => setIsMobileMenuOpen(true)}>
            <Menu />
          </button>
          <Link to="/" className="flex items-center gap-3">
            <div className="w-8 h-8 md:w-10 md:h-10 bg-tea-green flex items-center justify-center rounded-sm">
              <span className="text-ivory font-serif text-lg md:text-xl font-bold">HTV</span>
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-lg md:text-xl font-bold leading-none tracking-tight text-tea-green">TRÀ SHAN MỘC</span>
              <span className="text-[9px] md:text-[10px] uppercase tracking-[0.2em] text-clay">Ha Giang Fermented Tea</span>
            </div>
          </Link>
        </div>

        <nav className="hidden md:flex gap-8 text-sm font-medium uppercase tracking-wider">
          <Link to="/" className="text-clay hover:text-tea-green transition-colors pb-1">{t('nav.home')}</Link>
          <Link to="/shop" className="text-clay hover:text-tea-green transition-colors pb-1">{t('nav.shop')}</Link>
          <Link to="/wholesale" className="text-clay hover:text-tea-green transition-colors pb-1">{t('nav.wholesale')}</Link>
          <Link to="/news" className="text-clay hover:text-tea-green transition-colors pb-1">{t('nav.news')}</Link>
          <Link to="/about" className="text-clay hover:text-tea-green transition-colors pb-1">{t('nav.about')}</Link>
        </nav>

        <div className="flex items-center gap-5">
          <button 
            className="relative p-2 text-tea-green transition-colors"
            onClick={() => setIsCartOpen(true)}
          >
            <ShoppingCart size={20} />
            {items.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-brown text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
                {items.reduce((acc, item) => acc + item.quantity, 0)}
              </span>
            )}
          </button>
          <Link to="/contact" className="hidden md:block bg-tea-green text-ivory px-5 py-2 text-xs font-bold rounded-sm hover:bg-tea-green/90 transition-all uppercase tracking-wider">
            {t('layout.header.consult')}
          </Link>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex">
          <div className="w-64 bg-ivory h-full p-6 flex flex-col shadow-xl">
            <button className="self-end mb-6 text-earth-brown" onClick={() => setIsMobileMenuOpen(false)}>
              <X />
            </button>
            <nav className="flex flex-col gap-4 font-serif text-lg text-tea-green">
              <Link to="/" onClick={() => setIsMobileMenuOpen(false)}>{t('nav.home')}</Link>
              <Link to="/shop" onClick={() => setIsMobileMenuOpen(false)}>{t('nav.shop')}</Link>
              <Link to="/wholesale" onClick={() => setIsMobileMenuOpen(false)}>{t('nav.wholesale')}</Link>
              <Link to="/news" onClick={() => setIsMobileMenuOpen(false)}>{t('nav.news')}</Link>
              <Link to="/about" onClick={() => setIsMobileMenuOpen(false)}>{t('nav.about')}</Link>
            </nav>
          </div>
        </div>
      )}

      {/* Cart Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 flex justify-end">
          <div className="w-full max-w-sm bg-white h-full flex flex-col shadow-2xl animate-in slide-in-from-right-full">
            <div className="p-4 border-b flex justify-between items-center bg-ivory">
              <h2 className="font-serif text-lg font-medium text-tea-green">{t('cart.title')}</h2>
              <button onClick={() => setIsCartOpen(false)} className="text-gray-500 hover:text-black">
                <X size={20} />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4">
              {items.length === 0 ? (
                <p className="text-center text-gray-500 mt-10">{t('cart.empty')}</p>
              ) : (
                <div className="flex flex-col gap-4">
                  {items.map(item => (
                    <div key={item.product.id} className="flex gap-4 border-b pb-4">
                      <img src={item.product.images[0] || undefined} alt="" className="w-20 h-20 object-cover rounded bg-gray-100" />
                      <div className="flex-1 flex flex-col">
                        <h4 className="font-medium text-sm text-tea-green line-clamp-2">{item.product.name[lang]}</h4>
                        <div className="text-sm text-earth-brown mt-1">
                          {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(item.product.price)}
                        </div>
                        <div className="mt-auto flex items-center gap-2">
                          <button 
                            className="w-6 h-6 border rounded flex items-center justify-center bg-gray-50"
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          >-</button>
                          <span className="text-sm w-4 text-center">{item.quantity}</span>
                          <button 
                            className="w-6 h-6 border rounded flex items-center justify-center bg-gray-50"
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          >+</button>
                          <button 
                            className="ml-auto text-xs text-red-500 hover:underline"
                            onClick={() => removeFromCart(item.product.id)}
                          >
                            {t('cart.remove')}
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {items.length > 0 && (
              <div className="p-4 border-t bg-gray-50">
                <div className="flex justify-between mb-4 font-medium text-lg">
                  <span>{t('cart.total')}</span>
                  <span className="text-red-brown">
                    {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(totalPrice)}
                  </span>
                </div>
                <Link 
                  to="/checkout" 
                  onClick={() => setIsCartOpen(false)}
                  className="block w-full bg-tea-green hover:bg-earth-brown text-white text-center py-3 rounded transition-colors font-medium"
                >
                  {t('cart.checkout')}
                </Link>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-tea-green text-clay mt-12 py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-serif text-2xl text-ivory mb-4">Trà Shan Mộc</h3>
            <p className="text-sm text-clay/80 leading-relaxed mb-4 max-w-sm">
              {t('footer.description')}
            </p>
          </div>
          <div>
            <h4 className="text-ivory font-medium mb-4 uppercase tracking-wider text-sm">{t('footer.contact')}</h4>
            <ul className="space-y-2 text-sm text-clay/80">
              <li>Địa chỉ: Thôn XYZ, Huyện Hoàng Su Phì, Hà Giang</li>
              <li>Điện thoại: +84 123 456 789</li>
              <li>Email: contact@htvtea.com</li>
              <li>Zalo: 0123 456 789</li>
            </ul>
          </div>
          <div>
            <h4 className="text-ivory font-medium mb-4 uppercase tracking-wider text-sm">{t('footer.products')}</h4>
            <ul className="space-y-2 text-sm text-clay/80">
              <li>{t('nav.fermented')}</li>
              <li>{t('shop.filter.raw')}</li>
              <li>{t('shop.filter.ripe')}</li>
              <li>{t('nav.wholesale')}</li>
              <li className="pt-4"><Link to="/admin" className="text-tea-light hover:text-white transition-colors">↳ Quản trị viên (Admin)</Link></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 md:px-6 mt-12 pt-6 border-t border-clay/20 text-xs text-clay/60 text-center">
          &copy; {new Date().getFullYear()} HTV Trà Shan Mộc. All rights reserved.
        </div>
      </footer>

      {/* Floating Zalo */}
      <a 
        href="#" 
        className="fixed bottom-6 right-6 w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white shadow-lg hover:scale-110 transition-transform z-40 font-bold"
        title="Chat Zalo"
      >
        Zalo
      </a>
    </div>
  );
}
