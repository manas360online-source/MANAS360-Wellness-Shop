import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, User, Menu, X, Settings, Home, Package, Search } from 'lucide-react';
import { useShop } from '../context';

export const Navbar = () => {
  const { cart } = useShop();
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav className="sticky top-0 z-50 bg-stone-50/95 backdrop-blur-md border-b border-stone-200 shadow-sm md:shadow-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-14 md:h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <span className="text-xl md:text-2xl font-light tracking-widest text-primary-700">MANAS<span className="font-bold">360</span></span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/shop" className="text-stone-600 hover:text-primary-600 font-medium transition-colors">Shop</Link>
            <Link to="/orders" className="text-stone-600 hover:text-primary-600 font-medium transition-colors">My Orders</Link>
            <Link to="/admin" className="flex items-center gap-1 text-xs uppercase tracking-wider font-bold text-stone-400 hover:text-primary-600 border border-stone-300 px-3 py-1 rounded-full transition-all">
              <Settings size={12} /> Admin
            </Link>
            <Link to="/cart" className="relative p-2 text-stone-600 hover:text-primary-600 transition-colors">
              <ShoppingCart size={24} />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-primary-600 rounded-full">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>

          {/* Mobile Right: Cart Only (Search is in sub-header) */}
          <div className="md:hidden flex items-center gap-3">
             <Link to="/cart" className="relative text-stone-700 p-1">
               <ShoppingCart size={24} />
               {cartCount > 0 && (
                 <span className="absolute -top-1 -right-1 inline-flex items-center justify-center w-5 h-5 text-[10px] font-bold text-white bg-primary-600 rounded-full border-2 border-stone-50">
                   {cartCount}
                 </span>
               )}
             </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export const BottomNav = () => {
    const location = useLocation();
    const { cart } = useShop();
    const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

    const isActive = (path: string) => location.pathname === path ? "text-primary-700" : "text-stone-500";

    return (
        <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-stone-200 z-[60] px-2 py-2 pb-safe shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
            <div className="grid grid-cols-4 items-center">
                <Link to="/shop" className={`flex flex-col items-center gap-1 py-1 ${isActive('/shop')}`}>
                    <Home size={22} className={isActive('/shop').includes('primary') ? "fill-current" : ""} />
                    <span className="text-[10px] font-medium">Home</span>
                </Link>
                <Link to="/orders" className={`flex flex-col items-center gap-1 py-1 ${isActive('/orders')}`}>
                    <Package size={22} className={isActive('/orders').includes('primary') ? "fill-current" : ""} />
                    <span className="text-[10px] font-medium">Orders</span>
                </Link>
                <Link to="/cart" className={`flex flex-col items-center gap-1 py-1 relative ${isActive('/cart')}`}>
                    <div className="relative">
                        <ShoppingCart size={22} className={isActive('/cart').includes('primary') ? "fill-current" : ""} />
                        {cartCount > 0 && (
                            <span className="absolute -top-2 -right-2 bg-primary-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full border border-white">
                                {cartCount}
                            </span>
                        )}
                    </div>
                    <span className="text-[10px] font-medium">Cart</span>
                </Link>
                 <Link to="/admin" className={`flex flex-col items-center gap-1 py-1 ${isActive('/admin')}`}>
                    <Menu size={22} />
                    <span className="text-[10px] font-medium">Menu</span>
                </Link>
            </div>
        </div>
    );
};

export const Footer = () => (
  <footer className="bg-stone-100 border-t border-stone-200 py-12 mt-auto mb-16 md:mb-0">
    <div className="max-w-7xl mx-auto px-4 text-center">
      <p className="text-stone-500 mb-4">Wellness Products to Support Your Therapy</p>
      <div className="text-stone-400 text-sm">
        &copy; {new Date().getFullYear()} MANAS360. All rights reserved. <br/>
        <span className="text-xs opacity-60">Demo Project for UI/UX Evaluation</span>
      </div>
    </div>
  </footer>
);

export const Layout = ({ children }: { children?: React.ReactNode }) => {
  return (
    <div className="min-h-screen flex flex-col bg-stone-50 font-sans text-stone-800">
      <Navbar />
      <main className="flex-grow pb-16 md:pb-0">
        {children}
      </main>
      <BottomNav />
      <Footer />
    </div>
  );
};