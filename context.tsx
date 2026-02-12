import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Product, CartItem, Order, Category, ShippingAddress } from './types';
import { INITIAL_PRODUCTS } from './data';

interface ShopContextType {
  products: Product[];
  cart: CartItem[];
  orders: Order[];
  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;
  toggleProductStatus: (id: string) => void;
  addToCart: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  placeOrder: (shippingDetails: ShippingAddress) => Promise<Order>;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
  generateShippingLabel: (orderId: string) => void;
  getCartTotal: () => { subtotal: number; discount: number; shipping: number; gst: number; total: number; bulkDiscountRate: number };
}

const ShopContext = createContext<ShopContextType | undefined>(undefined);

export const ShopProvider = ({ children }: { children?: ReactNode }) => {
  // Initialize products from LocalStorage
  const [products, setProducts] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem('manas360_products');
      return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
    } catch (error) {
      return INITIAL_PRODUCTS;
    }
  });

  const [cart, setCart] = useState<CartItem[]>([]);
  
  // Initialize orders from LocalStorage
  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const saved = localStorage.getItem('manas360_orders');
      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      return [];
    }
  });

  // Persist Data
  useEffect(() => {
    localStorage.setItem('manas360_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('manas360_orders', JSON.stringify(orders));
  }, [orders]);

  // Admin Product Actions
  const addProduct = (product: Product) => {
    setProducts([...products, product]);
  };

  const updateProduct = (updatedProduct: Product) => {
    setProducts(products.map(p => p.id === updatedProduct.id ? updatedProduct : p));
  };

  const toggleProductStatus = (id: string) => {
    setProducts(products.map(p => p.id === id ? { ...p, isActive: !p.isActive } : p));
  };

  // Cart Actions
  const addToCart = (productId: string, quantity: number) => {
    setCart(prev => {
      const existing = prev.find(item => item.productId === productId);
      if (existing) {
        return prev.map(item => 
          item.productId === productId 
            ? { ...item, quantity: item.quantity + quantity } 
            : item
        );
      }
      return [...prev, { productId, quantity }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.productId !== productId));
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prev => prev.map(item => item.productId === productId ? { ...item, quantity } : item));
  };

  const clearCart = () => setCart([]);

  // Calculations
  const getCartTotal = () => {
    let subtotal = 0;
    let totalDiscountAmount = 0;

    cart.forEach(item => {
      const product = products.find(p => p.id === item.productId);
      if (product) {
        const itemTotal = product.price * item.quantity;
        subtotal += itemTotal;

        // Bulk Discount Logic
        let rate = 0;
        
        // Use product-specific bulk discounts if available
        if (product.bulkDiscounts) {
          if (item.quantity >= 4) rate = product.bulkDiscounts.qty4 / 100;
          else if (item.quantity === 3) rate = product.bulkDiscounts.qty3 / 100;
          else if (item.quantity === 2) rate = product.bulkDiscounts.qty2 / 100;
        } else {
          // Fallback to default demo logic
          if (item.quantity >= 4) rate = 0.15;
          else if (item.quantity === 3) rate = 0.12;
          else if (item.quantity === 2) rate = 0.05;
        }

        totalDiscountAmount += itemTotal * rate;
      }
    });

    const shipping = subtotal > 0 ? 50 : 0; // Flat Demo rate
    const taxableAmount = subtotal - totalDiscountAmount;
    const gst = taxableAmount * 0.18; // 18% GST Demo
    const total = taxableAmount + shipping + gst;

    return { 
      subtotal, 
      discount: totalDiscountAmount, 
      shipping, 
      gst, 
      total,
      bulkDiscountRate: 0 
    };
  };

  // Order Management
  const placeOrder = async (shippingDetails: ShippingAddress) => {
    return new Promise<Order>((resolve) => {
      setTimeout(() => {
        const { total } = getCartTotal();
        const date = new Date();
        const orderId = `ORD-${date.toISOString().slice(0,10).replace(/-/g, '')}-${Math.floor(1000 + Math.random() * 9000)}`;
        
        // 1. Create Order Object
        const newOrder: Order = {
          id: orderId,
          date: date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
          status: 'Processing',
          paymentStatus: 'Paid',
          total: total,
          items: [...cart],
          shippingAddress: shippingDetails,
          trackingHistory: [{ status: 'Order Placed', date: new Date().toLocaleString() }]
        };

        // 2. Decrement Inventory
        const updatedProducts = products.map(p => {
          const cartItem = cart.find(c => c.productId === p.id);
          if (cartItem) {
            return { ...p, stock: Math.max(0, p.stock - cartItem.quantity) };
          }
          return p;
        });

        // 3. Update State
        setProducts(updatedProducts);
        setOrders([newOrder, ...orders]);
        
        resolve(newOrder);
      }, 1000);
    });
  };

  const updateOrderStatus = (orderId: string, status: Order['status']) => {
    setOrders(prev => prev.map(o => {
      if (o.id === orderId) {
        return {
          ...o,
          status,
          trackingHistory: [...(o.trackingHistory || []), { status: status, date: new Date().toLocaleString() }]
        };
      }
      return o;
    }));
  };

  const generateShippingLabel = (orderId: string) => {
    setOrders(prev => prev.map(o => {
      if (o.id === orderId) {
        const awb = `AWB-MANS-${Math.floor(100000 + Math.random() * 900000)}`;
        return {
          ...o,
          awb,
          trackingLink: `https://track.manas360.demo/${awb}`,
          status: 'Shipped', // Auto move to shipped when label generated
          trackingHistory: [...(o.trackingHistory || []), { status: 'Label Generated & Shipped', date: new Date().toLocaleString() }]
        };
      }
      return o;
    }));
  };

  return (
    <ShopContext.Provider value={{
      products, cart, orders,
      addProduct, updateProduct, toggleProductStatus,
      addToCart, removeFromCart, updateCartQuantity, clearCart,
      placeOrder, updateOrderStatus, generateShippingLabel,
      getCartTotal
    }}>
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) throw new Error("useShop must be used within ShopProvider");
  return context;
};