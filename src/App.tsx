/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Shop } from './pages/Shop';
import { ProductDetail } from './pages/ProductDetail';
import { Wholesale } from './pages/Wholesale';
import { Checkout } from './pages/Checkout';
import { About } from './pages/About';
import { AdminLayout } from './components/AdminLayout';
import { AdminDashboard } from './pages/admin/Dashboard';
import { AdminProducts } from './pages/admin/Products';
import { AdminOrders } from './pages/admin/Orders';
import { AdminSettings } from './pages/admin/Settings';
import { I18nProvider } from './i18n';
import { CartProvider } from './CartContext';
import { ProductProvider } from './ProductContext';
import { OrderProvider } from './OrderContext';
import { NewsProvider } from './NewsContext';
import { AuthProvider } from './AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { AdminLogin } from './pages/admin/Login';
import { News } from './pages/News';
import { NewsDetail } from './pages/NewsDetail';
import { AdminNews } from './pages/admin/News';
import { useEffect } from 'react';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <AuthProvider>
      <I18nProvider>
        <NewsProvider>
          <ProductProvider>
            <OrderProvider>
              <CartProvider>
                <BrowserRouter>
                  <ScrollToTop />
                  <Routes>
                    <Route path="/" element={<Layout />}>
                      <Route index element={<Home />} />
                      <Route path="shop" element={<Shop />} />
                      <Route path="product/:slug" element={<ProductDetail />} />
                      <Route path="news" element={<News />} />
                      <Route path="news/:slug" element={<NewsDetail />} />
                      <Route path="wholesale" element={<Wholesale />} />
                      <Route path="checkout" element={<Checkout />} />
                      <Route path="about" element={<About />} />
                    </Route>

                    {/* Admin Routes */}
                    <Route path="/admin/login" element={<AdminLogin />} />
                    <Route path="/admin" element={<ProtectedRoute />}>
                      <Route element={<AdminLayout />}>
                        <Route index element={<AdminDashboard />} />
                        <Route path="products" element={<AdminProducts />} />
                        <Route path="orders" element={<AdminOrders />} />
                        <Route path="news" element={<AdminNews />} />
                        <Route path="settings" element={<AdminSettings />} />
                      </Route>
                    </Route>
                  </Routes>
                </BrowserRouter>
              </CartProvider>
            </OrderProvider>
          </ProductProvider>
        </NewsProvider>
      </I18nProvider>
    </AuthProvider>
  );
}
