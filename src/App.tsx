import {HashRouter, Route, Routes} from 'react-router-dom';
import {Layout} from './components/Layout';
import {StoreProvider} from './context/StoreContext';
import {ThemeProvider} from './context/ThemeContext';
import {AboutPage} from './pages/AboutPage';
import {CartPage} from './pages/CartPage';
import {CheckoutPage} from './pages/CheckoutPage';
import {ContactPage} from './pages/ContactPage';
import {FaqPage} from './pages/FaqPage';
import {HomePage} from './pages/HomePage';
import {NotFoundPage} from './pages/NotFoundPage';
import {PrivacyPage} from './pages/PrivacyPage';
import {ProductDetailPage} from './pages/ProductDetailPage';
import {ShippingReturnsPage} from './pages/ShippingReturnsPage';
import {ShopPage} from './pages/ShopPage';
import {WishlistPage} from './pages/WishlistPage';

export default function App() {
  return (
    <ThemeProvider>
      <StoreProvider>
        <HashRouter>
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<HomePage />} />
              <Route path="/shop" element={<ShopPage />} />
              <Route path="/product/:id" element={<ProductDetailPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/wishlist" element={<WishlistPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/faq" element={<FaqPage />} />
              <Route path="/shipping-returns" element={<ShippingReturnsPage />} />
              <Route path="/privacy" element={<PrivacyPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </HashRouter>
      </StoreProvider>
    </ThemeProvider>
  );
}
