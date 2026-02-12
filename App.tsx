import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ShopProvider } from './context';
import { Layout } from './components/Layout';
import { 
  ShopLanding, 
  ProductDetails, 
  Cart, 
  Checkout, 
  PaymentDemo, 
  OrderSuccess, 
  PaymentFailed, 
  MyOrders,
  OrderDetails 
} from './pages/ShopPages';
import { AdminDashboard, AdminProductForm, AdminOrdersList, AdminOrderDetail } from './pages/AdminPages';

const App = () => {
  return (
    <ShopProvider>
      <HashRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Navigate to="/shop" replace />} />
            
            {/* Customer Routes */}
            <Route path="/shop" element={<ShopLanding />} />
            <Route path="/shop/:slug" element={<ProductDetails />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/payment-demo" element={<PaymentDemo />} />
            <Route path="/order-success" element={<OrderSuccess />} />
            <Route path="/payment-failed" element={<PaymentFailed />} />
            <Route path="/orders" element={<MyOrders />} />
            <Route path="/orders/:orderId" element={<OrderDetails />} />

            {/* Admin Routes */}
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/orders" element={<AdminOrdersList />} />
            <Route path="/admin/orders/:id" element={<AdminOrderDetail />} />
            <Route path="/admin/products/new" element={<AdminProductForm />} />
            <Route path="/admin/products/:id/edit" element={<AdminProductForm />} />
          </Routes>
        </Layout>
      </HashRouter>
    </ShopProvider>
  );
};

export default App;