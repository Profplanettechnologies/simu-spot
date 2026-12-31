import { Route, Routes, useNavigate } from 'react-router';
import { BasketPanel } from './components/BasketPanel';
import { Layout } from './components/Layout';
import { CheckoutPage } from './pages/CheckoutPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ProductPage } from './pages/ProductPage';
import { ShopPage } from './pages/ShopPage';
import { WishlistPage } from './pages/WishlistPage';
import { TypingDrill } from './practice/TypingDrill';

function App() {
  const navigate = useNavigate();

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<ShopPage />} />
        <Route path="products/:id" element={<ProductPage />} />
        <Route path="basket" element={
          <BasketPanel onCheckout={() => navigate('/checkout')} />
        } />
        <Route path="wishlist" element={<WishlistPage />} />
        <Route path="checkout" element={<CheckoutPage />} />
        <Route path="practice" element={<TypingDrill />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;
