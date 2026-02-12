import React, { useState, useMemo } from 'react';
import { Link, useParams, useNavigate, useLocation } from 'react-router-dom';
import { Star, Truck, ShieldCheck, Heart, Minus, Plus, Trash2, ArrowRight, CheckCircle, AlertCircle, PlayCircle, ShoppingBag, Search, ChevronRight, Package, MapPin, CreditCard, Clock, Check } from 'lucide-react';
import { useShop } from '../context';
import { Product, Category, ShippingAddress } from '../types';

// --- COMPONENTS ---

const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  const { addToCart } = useShop();

  return (
    <div className="bg-white rounded-lg md:rounded-2xl shadow-sm hover:shadow-xl md:hover:-translate-y-1 transition-all duration-300 overflow-hidden group border border-stone-200 flex flex-col h-full">
      <div className="relative aspect-square overflow-hidden bg-white p-2 md:p-0">
        <Link to={`/shop/${product.slug}`}>
          <img src={product.images[0]} alt={product.name} className="object-contain md:object-cover w-full h-full mix-blend-multiply group-hover:scale-110 transition-transform duration-700" />
        </Link>
        {product.stock === 0 && (
          <div className="absolute inset-0 bg-white/60 flex items-center justify-center backdrop-blur-sm">
            <span className="bg-stone-800 text-white px-2 py-1 md:px-4 md:py-2 text-[10px] md:text-sm font-bold rounded-full uppercase tracking-wider shadow-lg">Out of Stock</span>
          </div>
        )}
        {product.compareAtPrice && product.compareAtPrice > product.price && (
          <div className="absolute top-2 right-2 md:top-3 md:right-3 bg-red-500 text-white px-2 py-1 md:px-3 md:py-1.5 text-[10px] md:text-xs font-bold rounded-full shadow-md">
            -{Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)}%
          </div>
        )}
        {product.isBestseller && (
           <div className="absolute top-2 left-2 md:top-3 md:left-3 bg-amber-400 text-white px-2 py-1 md:px-3 md:py-1.5 text-[10px] md:text-xs font-bold rounded-full uppercase tracking-wide shadow-md">
             Best
           </div>
        )}
      </div>
      <div className="p-3 md:p-6 flex flex-col flex-grow">
        <div className="flex-grow">
          <Link to={`/shop/${product.slug}`} className="block">
             <h3 className="text-sm md:text-xl font-medium md:font-bold text-stone-900 mb-1 md:mb-2 group-hover:text-primary-600 transition-colors leading-tight line-clamp-2 min-h-[2.5rem] md:min-h-[3.5rem]">
               {product.name}
             </h3>
          </Link>
          <p className="hidden md:block text-stone-500 text-base mb-4 line-clamp-2 leading-relaxed">{product.shortDescription}</p>
          
          <div className="flex items-center gap-1 mb-2 md:mb-4">
             <Star className="w-3 h-3 md:w-5 md:h-5 fill-amber-400 text-amber-400" />
             <span className="text-xs md:text-base font-bold text-stone-900">{product.rating}</span>
             <span className="text-[10px] md:text-sm font-medium text-stone-400">({product.reviews})</span>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mt-1 md:mt-2 pt-2 md:pt-5 border-t border-stone-100 gap-2 md:gap-0">
           <div className="flex flex-row md:flex-col items-baseline gap-2 md:gap-0">
             <span className="text-lg md:text-3xl font-extrabold text-stone-900 tracking-tight">₹{product.price}</span>
             {product.compareAtPrice && (
               <span className="text-xs md:text-sm font-medium text-stone-400 line-through mb-1">₹{product.compareAtPrice}</span>
             )}
           </div>
           <button 
             onClick={() => addToCart(product.id, 1)}
             disabled={product.stock === 0}
             className="w-full md:w-auto bg-primary-600 text-white hover:bg-primary-700 active:scale-95 disabled:bg-stone-200 disabled:text-stone-400 disabled:hover:scale-100 disabled:cursor-not-allowed px-3 py-2 md:px-6 md:py-3 rounded-lg md:rounded-full text-sm md:text-base font-bold transition-all shadow-md shadow-primary-100/50 flex items-center justify-center gap-2"
           >
             Add
           </button>
        </div>
      </div>
    </div>
  );
};

// --- PAGES ---

export const ShopLanding = () => {
  const { products, addToCart } = useShop();
  const [filterCat, setFilterCat] = useState<Category | 'All'>('All');
  const [sortBy, setSortBy] = useState('newest');
  const [search, setSearch] = useState('');

  const filteredProducts = useMemo(() => {
    let res = products.filter(p => p.isActive);
    if (filterCat !== 'All') res = res.filter(p => p.category === filterCat);
    if (search) res = res.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));
    
    // Sort
    if (sortBy === 'low-high') res.sort((a,b) => a.price - b.price);
    if (sortBy === 'high-low') res.sort((a,b) => b.price - a.price);
    if (sortBy === 'rating') res.sort((a,b) => b.rating - a.rating);
    
    return res;
  }, [products, filterCat, sortBy, search]);

  return (
    <div className="min-h-screen">
      {/* Hero (Mobile: Hidden or very small?) -> Kept as header branding */}
      <div className="bg-gradient-to-r from-primary-50 to-stone-100 py-6 md:py-16 px-4 border-b border-primary-100">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-2xl md:text-5xl font-light text-stone-800 mb-2 md:mb-4 tracking-tight">Wellness Products to <br/><span className="font-semibold text-primary-700">Support Your Therapy</span></h1>
          <p className="hidden md:block text-stone-600 max-w-2xl mx-auto text-lg mb-8">Curated tools for mindfulness, healing frequencies, and holistic health.</p>
          
          <div className="flex overflow-x-auto no-scrollbar pb-2 md:pb-0 justify-start md:justify-center gap-2 md:gap-3 px-1">
            {['Herbal Supplements', 'Sound Therapy', 'Wellness Merchandise'].map(cat => (
              <button key={cat} onClick={() => setFilterCat(cat as Category)} className={`flex-shrink-0 px-4 py-1.5 md:px-6 md:py-2 rounded-full text-xs md:text-sm font-medium transition-all whitespace-nowrap ${filterCat === cat ? 'bg-primary-600 text-white shadow-md' : 'bg-white text-stone-600 hover:bg-stone-50 border border-stone-200'}`}>
                {cat}
              </button>
            ))}
             <button onClick={() => setFilterCat('All')} className={`flex-shrink-0 px-4 py-1.5 md:px-6 md:py-2 rounded-full text-xs md:text-sm font-medium transition-all whitespace-nowrap ${filterCat === 'All' ? 'bg-primary-600 text-white shadow-md' : 'bg-white text-stone-600 hover:bg-stone-50 border border-stone-200'}`}>
                View All
              </button>
          </div>
        </div>
      </div>

      {/* Controls / Search Bar - Amazon Mobile Style */}
      <div className="sticky top-14 md:top-16 z-30 bg-stone-50/95 backdrop-blur border-b border-stone-200 px-2 py-2 md:px-4 md:py-4 shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2 md:gap-4">
          <div className="relative w-full md:w-96">
             <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search size={18} className="text-stone-400" />
             </div>
             <input 
               type="text" 
               placeholder="Search products..." 
               className="w-full pl-10 pr-4 py-2 md:py-3 rounded-lg md:rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white text-sm md:text-lg shadow-inner"
               value={search}
               onChange={(e) => setSearch(e.target.value)}
             />
          </div>
          <select 
            className="hidden md:block w-full md:w-auto px-4 py-3 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white font-medium"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="newest">Newest Arrivals</option>
            <option value="low-high">Price: Low to High</option>
            <option value="high-low">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-2 md:px-4 py-4 md:py-12">
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 text-stone-400">No products found matching your criteria.</div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2 md:gap-8">
            {filteredProducts.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </div>
    </div>
  );
};

export const ProductDetails = () => {
  const { slug } = useParams();
  const { products, addToCart } = useShop();
  const [qty, setQty] = useState(1);
  const [activeMediaIndex, setActiveMediaIndex] = useState(0);
  const navigate = useNavigate();

  const product = products.find(p => p.slug === slug);

  if (!product) return <div className="p-20 text-center">Product not found</div>;

  // Use configured bulk discounts or fallback to defaults
  const bulkRules = product.bulkDiscounts || { qty2: 5, qty3: 12, qty4: 15 };

  const discountRate = qty >= 4 ? bulkRules.qty4 : qty === 3 ? bulkRules.qty3 : qty === 2 ? bulkRules.qty2 : 0;
  
  // Combine images and video for the gallery
  const mediaItems = useMemo(() => {
    const items = [...product.images];
    if (product.video) items.push('VIDEO_PLACEHOLDER');
    return items;
  }, [product]);

  const handleBuyNow = () => {
    addToCart(product.id, qty);
    navigate('/cart');
  };

  const isVideoActive = product.video && activeMediaIndex === product.images.length;

  return (
    <div className="max-w-7xl mx-auto px-0 md:px-4 py-0 md:py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-12">
        {/* Gallery */}
        <div className="space-y-4 bg-white md:bg-transparent pb-4 md:pb-0">
          <div className="aspect-square bg-white md:rounded-2xl overflow-hidden md:shadow-sm md:border border-stone-100 relative">
             {isVideoActive ? (
                <div className="w-full h-full bg-stone-50 flex items-center justify-center">
                  <video 
                    src={product.video} 
                    controls 
                    autoPlay 
                    className="w-full h-full object-contain"
                  />
                </div>
             ) : (
                <img src={mediaItems[activeMediaIndex]} alt={product.name} className="w-full h-full object-contain md:object-cover" />
             )}
          </div>
          <div className="flex gap-2 md:gap-4 overflow-x-auto px-4 md:px-0 no-scrollbar">
            {product.images.map((img, idx) => (
              <button 
                key={idx} 
                onClick={() => setActiveMediaIndex(idx)} 
                className={`flex-shrink-0 w-16 h-16 md:w-20 md:h-20 rounded-lg overflow-hidden border-2 transition-all ${activeMediaIndex === idx ? 'border-primary-600 ring-2 ring-primary-100' : 'border-stone-200'}`}
              >
                <img src={img} className="w-full h-full object-cover" />
              </button>
            ))}
            {product.video && (
              <button 
                onClick={() => setActiveMediaIndex(product.images.length)} 
                className={`flex-shrink-0 w-16 h-16 md:w-20 md:h-20 rounded-lg overflow-hidden border-2 flex items-center justify-center bg-primary-50 transition-all ${activeMediaIndex === product.images.length ? 'border-primary-600 ring-2 ring-primary-100' : 'border-stone-200'}`}
              >
                <div className="text-primary-600 flex flex-col items-center gap-1">
                  <PlayCircle size={20} />
                  <span className="text-[8px] md:text-[10px] font-bold">VIDEO</span>
                </div>
              </button>
            )}
          </div>
        </div>

        {/* Info */}
        <div className="px-4 md:px-0 pb-8">
          <div className="mb-2 flex items-center gap-2">
             <span className="bg-primary-50 text-primary-700 text-xs font-bold px-2 py-1 rounded uppercase tracking-wider">{product.category}</span>
             {product.stock > 0 ? (
               <span className="text-green-600 text-xs font-bold flex items-center gap-1"><CheckCircle size={12}/> In Stock</span>
             ) : (
                <span className="text-red-500 text-xs font-bold flex items-center gap-1"><AlertCircle size={12}/> Out of Stock</span>
             )}
          </div>
          <h1 className="text-2xl md:text-4xl font-bold text-stone-900 mb-2 md:mb-4">{product.name}</h1>
          <div className="flex items-center gap-2 mb-4 md:mb-6">
             <div className="flex text-amber-400"><Star className="fill-current w-5 h-5 md:w-6 md:h-6"/></div>
             <span className="text-lg md:text-xl font-bold text-stone-800">{product.rating}</span>
             <span className="text-stone-500 border-l border-stone-300 pl-2 ml-1 text-sm md:text-base">{product.reviews} Reviews</span>
          </div>

          <p className="text-stone-600 leading-relaxed text-base md:text-lg mb-6 md:mb-8">{product.fullDescription}</p>

          <div className="bg-stone-50 p-4 md:p-6 rounded-2xl border border-stone-100 mb-8">
             <div className="flex items-end gap-3 mb-6">
                <span className="text-4xl md:text-5xl font-bold text-stone-900">₹{product.price}</span>
                {product.compareAtPrice && <span className="text-xl md:text-2xl text-stone-400 line-through mb-1">₹{product.compareAtPrice}</span>}
             </div>

             {/* Bulk Discount Badge */}
             <div className="bg-white border border-stone-200 rounded-xl p-3 md:p-4 mb-6">
                <h4 className="text-xs font-bold uppercase text-stone-400 mb-2 tracking-wider">Bulk Savings</h4>
                <div className="flex justify-between text-sm">
                   <div className={`text-center ${qty === 2 ? 'text-primary-600 font-bold' : 'text-stone-500'}`}>Buy 2<br/><span className="text-xs">Save {bulkRules.qty2}%</span></div>
                   <div className="w-px bg-stone-200"></div>
                   <div className={`text-center ${qty === 3 ? 'text-primary-600 font-bold' : 'text-stone-500'}`}>Buy 3<br/><span className="text-xs">Save {bulkRules.qty3}%</span></div>
                   <div className="w-px bg-stone-200"></div>
                   <div className={`text-center ${qty >= 4 ? 'text-primary-600 font-bold' : 'text-stone-500'}`}>Buy 4+<br/><span className="text-xs">Save {bulkRules.qty4}%</span></div>
                </div>
                {discountRate > 0 && (
                  <div className="mt-3 text-center text-primary-600 text-sm font-medium bg-primary-50 py-1 rounded">
                    You are saving {discountRate}% on this item!
                  </div>
                )}
             </div>

             <div className="flex flex-col md:flex-row gap-4">
                <div className="flex items-center border-2 border-stone-200 rounded-full bg-white px-2 justify-between md:justify-start">
                   <span className="md:hidden text-stone-500 font-medium pl-2">Qty:</span>
                   <div className="flex items-center">
                     <button onClick={() => setQty(Math.max(1, qty-1))} className="w-10 h-10 flex items-center justify-center text-stone-500 hover:text-stone-900"><Minus size={20}/></button>
                     <span className="w-10 text-center font-bold text-lg">{qty}</span>
                     <button onClick={() => setQty(qty+1)} className="w-10 h-10 flex items-center justify-center text-stone-500 hover:text-stone-900"><Plus size={20}/></button>
                   </div>
                </div>
                <button 
                  onClick={() => { addToCart(product.id, qty); alert('Added!'); }}
                  disabled={product.stock === 0}
                  className="flex-1 bg-white border-2 border-primary-600 text-primary-600 text-lg rounded-full font-bold hover:bg-primary-50 disabled:border-stone-200 disabled:text-stone-300 disabled:bg-white disabled:cursor-not-allowed transition-colors py-3"
                >
                  Add to Cart
                </button>
                <button 
                  onClick={handleBuyNow}
                  disabled={product.stock === 0}
                  className="flex-1 bg-primary-600 text-white text-lg rounded-full font-bold hover:bg-primary-700 disabled:bg-primary-300 disabled:cursor-not-allowed transition-colors shadow-lg shadow-primary-200 py-3"
                >
                  Buy Now
                </button>
             </div>
          </div>

          <div className="border-t border-stone-200 pt-8">
             <h3 className="text-xl font-bold mb-4">Specifications</h3>
             {product.specs.length > 0 ? (
               <div className="grid grid-cols-1 md:grid-cols-2 gap-y-3 gap-x-8">
                  {product.specs.map((spec, i) => (
                    <div key={i} className="flex justify-between py-2 border-b border-stone-100">
                       <span className="text-stone-500 font-medium">{spec.key}</span>
                       <span className="font-bold text-stone-800">{spec.value}</span>
                    </div>
                  ))}
               </div>
             ) : (
                <p className="text-stone-400 italic">No specifications available.</p>
             )}
          </div>
        </div>
      </div>
    </div>
  );
};

export const Cart = () => {
  const { cart, products, updateCartQuantity, removeFromCart, getCartTotal } = useShop();
  const totals = getCartTotal();

  if (cart.length === 0) return (
    <div className="max-w-7xl mx-auto px-4 py-20 text-center">
      <h2 className="text-2xl font-light mb-4">Your cart is empty</h2>
      <Link to="/shop" className="inline-block bg-primary-600 text-white px-8 py-3 rounded-full font-medium hover:bg-primary-700">Continue Shopping</Link>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
      <h1 className="text-2xl md:text-3xl font-light mb-8">Shopping Cart</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12">
        {/* Items */}
        <div className="lg:col-span-2 space-y-4 md:space-y-6">
          {cart.map(item => {
            const product = products.find(p => p.id === item.productId);
            if (!product) return null;
            return (
              <div key={item.productId} className="flex gap-4 md:gap-6 bg-white p-3 md:p-4 rounded-xl shadow-sm border border-stone-100">
                <img src={product.images[0]} className="w-20 h-20 md:w-24 md:h-24 object-cover rounded-lg bg-stone-100" />
                <div className="flex-grow">
                  <div className="flex justify-between mb-2">
                    <h3 className="font-medium text-base md:text-lg line-clamp-1">{product.name}</h3>
                    <button onClick={() => removeFromCart(item.productId)} className="text-stone-400 hover:text-red-500"><Trash2 size={18}/></button>
                  </div>
                  <div className="text-stone-500 text-xs md:text-sm mb-4 line-clamp-1">{product.shortDescription}</div>
                  <div className="flex justify-between items-end">
                    <div className="flex items-center border border-stone-200 rounded-lg">
                      <button onClick={() => updateCartQuantity(item.productId, item.quantity - 1)} className="px-2 md:px-3 py-1 hover:bg-stone-50"><Minus size={14}/></button>
                      <span className="w-6 md:w-8 text-center text-sm font-medium">{item.quantity}</span>
                      <button onClick={() => updateCartQuantity(item.productId, item.quantity + 1)} className="px-2 md:px-3 py-1 hover:bg-stone-50"><Plus size={14}/></button>
                    </div>
                    <div className="text-right">
                       <div className="font-bold text-base md:text-lg">₹{product.price * item.quantity}</div>
                       <div className="text-xs text-stone-400">₹{product.price} each</div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Summary */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100 h-fit">
          <h3 className="text-lg font-medium mb-6">Order Summary</h3>
          <div className="space-y-3 mb-6">
            <div className="flex justify-between text-stone-600">
              <span>Subtotal</span>
              <span>₹{totals.subtotal.toFixed(2)}</span>
            </div>
            {totals.discount > 0 && (
              <div className="flex justify-between text-green-600">
                <span>Bulk Savings</span>
                <span>-₹{totals.discount.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between text-stone-600">
              <span>Shipping Estimate</span>
              <span>₹{totals.shipping.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-stone-600">
              <span>GST (18%)</span>
              <span>₹{totals.gst.toFixed(2)}</span>
            </div>
            <div className="border-t border-stone-100 pt-3 flex justify-between font-bold text-2xl text-stone-900">
              <span>Total</span>
              <span>₹{totals.total.toFixed(2)}</span>
            </div>
          </div>
          <Link to="/checkout" className="block w-full bg-primary-600 text-white text-center py-4 rounded-full font-bold text-lg hover:bg-primary-700 transition-colors shadow-lg shadow-primary-200">
            Proceed to Checkout
          </Link>
        </div>
      </div>
    </div>
  );
};

export const Checkout = () => {
  const navigate = useNavigate();
  const { getCartTotal } = useShop();
  const totals = getCartTotal();

  const [formData, setFormData] = useState<ShippingAddress>({
    fullName: '',
    phone: '',
    email: '',
    addressLine1: '',
    city: '',
    pincode: ''
  });

  const [isServiceable, setIsServiceable] = useState<boolean | null>(null);

  const handlePinCheck = (val: string) => {
    setFormData({...formData, pincode: val});
    if (val.length === 6) {
      setIsServiceable(true); 
    } else {
      setIsServiceable(null);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Navigate to Payment Demo with the captured data
    navigate('/payment-demo', { state: { shippingAddress: formData } });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 md:py-12">
      <h1 className="text-2xl md:text-3xl font-light mb-8">Checkout</h1>
      <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-stone-100">
        <h2 className="text-xl font-medium mb-6">Shipping Address</h2>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-8">
           <input type="text" placeholder="Full Name" className="border p-3 rounded-lg" required value={formData.fullName} onChange={e => setFormData({...formData, fullName: e.target.value})} />
           <input type="tel" placeholder="Phone Number" className="border p-3 rounded-lg" required value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})}/>
           <input type="email" placeholder="Email Address" className="border p-3 rounded-lg md:col-span-2" required value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})}/>
           <input type="text" placeholder="Address Line 1" className="border p-3 rounded-lg md:col-span-2" required value={formData.addressLine1} onChange={e => setFormData({...formData, addressLine1: e.target.value})}/>
           <input type="text" placeholder="City" className="border p-3 rounded-lg" required value={formData.city} onChange={e => setFormData({...formData, city: e.target.value})}/>
           <div className="relative">
             <input 
               type="text" 
               placeholder="Pincode" 
               className={`border p-3 rounded-lg w-full ${isServiceable ? 'border-green-500' : ''}`} 
               maxLength={6}
               value={formData.pincode}
               onChange={(e) => handlePinCheck(e.target.value)}
               required 
             />
             {isServiceable && <span className="absolute right-3 top-3.5 text-xs text-green-600 font-bold">Serviceable</span>}
           </div>

          <div className="col-span-1 md:col-span-2 mt-4 pt-6 border-t">
             <div className="flex justify-between items-center">
                <div className="text-lg">Total to Pay: <span className="font-bold text-2xl">₹{totals.total.toFixed(2)}</span></div>
                <button type="submit" className="bg-primary-600 text-white px-8 py-3 rounded-full font-medium hover:bg-primary-700 shadow-md shadow-primary-200">
                  Proceed to Pay
                </button>
             </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export const PaymentDemo = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { placeOrder, clearCart } = useShop();

  const shippingAddress = location.state?.shippingAddress;

  if (!shippingAddress) {
    return <div className="p-8 text-center">Missing Shipping Information. <Link to="/checkout" className="text-blue-600 underline">Go back</Link></div>;
  }

  const handleSuccess = async () => {
    await placeOrder(shippingAddress);
    clearCart();
    navigate('/order-success');
  };

  return (
    <div className="min-h-screen bg-stone-50 flex items-center justify-center px-4">
      <div className="bg-white p-8 rounded-2xl shadow-lg border border-stone-100 max-w-md w-full text-center">
        <div className="w-16 h-16 bg-blue-50 text-blue-500 rounded-full flex items-center justify-center mx-auto mb-6">
          <ShieldCheck size={32} />
        </div>
        <h1 className="text-2xl font-bold mb-2">Payment Demo</h1>
        <p className="text-stone-500 mb-8">Confirming payment for {shippingAddress.fullName}</p>
        
        <div className="space-y-4">
          <button onClick={handleSuccess} className="w-full bg-green-600 text-white py-3 rounded-lg font-medium hover:bg-green-700 shadow-lg shadow-green-100 transition-all">
            Simulate Payment SUCCESS
          </button>
          <button onClick={() => navigate('/payment-failed')} className="w-full bg-red-50 text-red-600 py-3 rounded-lg font-medium hover:bg-red-100 transition-all">
            Simulate Payment FAILURE
          </button>
        </div>
      </div>
    </div>
  );
};

export const OrderSuccess = () => {
  const { orders } = useShop();
  const latestOrder = orders[0];

  return (
    <div className="min-h-screen bg-stone-50 flex items-center justify-center px-4">
       <div className="bg-white p-10 rounded-2xl shadow-sm border border-stone-100 max-w-lg w-full text-center">
         <div className="w-20 h-20 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
           <Heart size={40} className="fill-current" />
         </div>
         <h1 className="text-3xl font-light mb-2 text-stone-900">Thank You!</h1>
         <p className="text-stone-600 mb-6">Your order has been placed successfully.</p>
         
         <div className="bg-stone-50 p-4 rounded-lg mb-8 text-sm">
           <div className="flex justify-between mb-2">
             <span className="text-stone-500">Order Number</span>
             <span className="font-mono font-bold">{latestOrder?.id || 'ORD-DEMO'}</span>
           </div>
           <div className="flex justify-between">
             <span className="text-stone-500">Estimated Delivery</span>
             <span className="font-medium">5-7 Days</span>
           </div>
         </div>

         <div className="flex gap-4 justify-center">
           <Link to="/orders" className="text-primary-600 font-medium hover:underline px-4 py-2">View My Orders</Link>
           <Link to="/shop" className="bg-primary-600 text-white px-6 py-2 rounded-full hover:bg-primary-700 shadow-md shadow-primary-200">Continue Shopping</Link>
         </div>
       </div>
    </div>
  );
};

export const PaymentFailed = () => {
  return (
    <div className="min-h-screen bg-stone-50 flex items-center justify-center px-4">
      <div className="bg-white p-10 rounded-2xl shadow-sm border border-stone-100 max-w-md w-full text-center">
        <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
          <AlertCircle size={32} />
        </div>
        <h1 className="text-2xl font-bold mb-2">Payment Failed</h1>
        <p className="text-stone-500 mb-8">Something went wrong. Please try again.</p>
        <div className="flex gap-4 justify-center">
           <Link to="/cart" className="text-stone-500 hover:text-stone-800 px-4 py-2">Back to Cart</Link>
           <Link to="/payment-demo" className="bg-primary-600 text-white px-6 py-2 rounded-full hover:bg-primary-700 shadow-md shadow-primary-200">Retry Payment</Link>
        </div>
      </div>
    </div>
  );
};

export const MyOrders = () => {
  const { orders, products } = useShop();

  return (
    <div className="max-w-5xl mx-auto px-2 md:px-4 py-8 pb-20">
      <div className="flex items-center gap-2 mb-4 md:mb-6">
        <h1 className="text-xl md:text-3xl font-light">Your Orders</h1>
      </div>
      
      {orders.length === 0 ? (
        <div className="text-center text-stone-500 py-12 bg-white rounded-lg border border-stone-200">
          <p className="mb-4">You have no orders yet.</p>
          <Link to="/shop" className="inline-block bg-primary-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-primary-700">Start Shopping</Link>
        </div>
      ) : (
        <div className="space-y-4 md:space-y-6">
          {orders.map(order => {
            // Logic to determine display date/status based on tracking history
            const deliveredLog = order.trackingHistory?.find(h => h.status === 'Delivered');
            const isDelivered = order.status === 'Delivered';
            
            // Format Delivery Date (use actual delivery time if avail, else order date as fallback)
            let dateStr = order.date;
            if (deliveredLog) {
                const d = new Date(deliveredLog.date);
                dateStr = d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
                // Check if today
                const today = new Date();
                if (d.getDate() === today.getDate() && d.getMonth() === today.getMonth() && d.getFullYear() === today.getFullYear()) {
                   dateStr = "Today";
                }
            }

            return (
            <div key={order.id} className="bg-white rounded-lg md:rounded-xl border border-stone-200 overflow-hidden shadow-sm">
               {/* Desktop Header */}
               <div className="hidden md:flex bg-stone-100 px-6 py-3 justify-between text-xs text-stone-600 border-b border-stone-200">
                  <div className="flex gap-8">
                     <div>
                       <div className="uppercase mb-0.5 font-medium">Order Placed</div>
                       <div className="text-stone-800">{order.date}</div>
                     </div>
                     <div>
                       <div className="uppercase mb-0.5 font-medium">Total</div>
                       <div className="text-stone-800">₹{order.total.toFixed(2)}</div>
                     </div>
                     <div>
                       <div className="uppercase mb-0.5 font-medium">Ship To</div>
                       <div className="text-primary-700 hover:underline cursor-pointer group relative">
                         {order.shippingAddress?.fullName || 'Customer'}
                         <div className="hidden group-hover:block absolute top-full left-0 bg-white p-2 shadow-lg border border-stone-200 z-10 w-40 mt-1 rounded text-stone-500">
                           {order.shippingAddress?.addressLine1}, {order.shippingAddress?.city}
                         </div>
                       </div>
                     </div>
                  </div>
                  <div className="text-right">
                     <div className="uppercase mb-0.5 font-medium">Order # {order.id}</div>
                     <Link to={`/orders/${order.id}`} className="text-primary-700 hover:underline">View Order Details</Link>
                  </div>
               </div>

               {/* Mobile Header (Simplified) */}
               <div className="md:hidden bg-stone-100 px-4 py-3 text-sm border-b border-stone-200 flex flex-col gap-1">
                  <div className="flex justify-between items-center font-bold text-stone-800">
                     <span>Order Placed: {order.date}</span>
                  </div>
                  <div className="flex justify-between text-stone-600 text-xs">
                     <span>Total: ₹{order.total.toFixed(2)}</span>
                     <span>#{order.id.slice(-8)}</span>
                  </div>
               </div>

               {/* Body */}
               <div className="p-4 md:p-6">
                  <h3 className={`text-lg md:text-xl font-bold mb-2 flex items-start gap-2 ${isDelivered ? 'text-stone-900' : 'text-green-700'}`}>
                     {isDelivered ? (
                        <div className="flex flex-col">
                            <span>Delivered {dateStr}</span>
                            <span className="text-sm font-normal text-stone-500">Package was handed to resident</span>
                        </div>
                     ) : (
                        <span>{order.status === 'Shipped' ? 'On the way' : 'Arriving soon'}</span>
                     )}
                  </h3>

                  {order.items.map((item, idx) => {
                     const product = products.find(p => p.id === item.productId);
                     if(!product) return null;
                     return (
                        <div key={idx} className="flex flex-col md:flex-row gap-4 mb-6 last:mb-0">
                           <div className="flex-shrink-0">
                              <Link to={`/shop/${product.slug}`}>
                                <img src={product.images[0]} alt={product.name} className="w-20 h-20 md:w-24 md:h-24 object-contain border border-stone-100 rounded bg-white" />
                              </Link>
                           </div>
                           <div className="flex-grow">
                              <Link to={`/shop/${product.slug}`} className="font-medium text-primary-700 hover:underline hover:text-primary-800 line-clamp-2 mb-1">
                                 {product.name}
                              </Link>
                              <div className="text-xs text-stone-500 mb-2">Qty: {item.quantity}</div>
                              <div className="md:hidden flex gap-2 mt-2">
                                <Link to={`/shop/${product.slug}`} className="flex-1 bg-amber-400 text-stone-900 text-center text-sm font-medium py-2 rounded-lg shadow-sm">Buy it again</Link>
                              </div>
                           </div>
                           <div className="hidden md:flex flex-col gap-2 w-48 flex-shrink-0">
                              <Link to={`/shop/${product.slug}`} className="flex items-center justify-center gap-1 w-full border border-stone-300 rounded-lg py-1.5 text-sm hover:bg-stone-50 font-medium">
                                 <ShoppingBag size={14}/> Buy it again
                              </Link>
                              <button className="w-full border border-stone-300 rounded-lg py-1.5 text-sm hover:bg-stone-50">Track package</button>
                           </div>
                        </div>
                     )
                  })}
               </div>
               
               {/* Mobile Footer Actions */}
               <div className="md:hidden border-t border-stone-100 p-3">
                  <Link to={`/orders/${order.id}`} className="block w-full text-center py-2 text-primary-700 font-medium border border-stone-200 rounded-lg bg-stone-50">
                    View Order Details
                  </Link>
               </div>
            </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export const OrderDetails = () => {
  const { orderId } = useParams();
  const { orders, products } = useShop();
  const order = orders.find(o => o.id === orderId);

  if (!order) return <div className="p-8 text-center">Order not found</div>;

  // Calculate Progress for Timeline
  const steps = ['Processing', 'Shipped', 'Delivered'];
  const currentStepIdx = steps.indexOf(order.status);
  
  // Format Date for Delivered Header
  let deliveryHeader = "Arriving Soon";
  if (order.status === 'Delivered') {
      const deliveredLog = order.trackingHistory?.find(h => h.status === 'Delivered');
      let dStr = order.date;
      if (deliveredLog) {
          const d = new Date(deliveredLog.date);
          dStr = d.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'short' });
      }
      deliveryHeader = `Delivered ${dStr}`;
  } else if (order.status === 'Shipped') {
      deliveryHeader = "On the way";
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 pb-24">
      <div className="flex items-center gap-2 text-sm text-stone-500 mb-4">
        <Link to="/orders" className="hover:underline">Your Account</Link> 
        <ChevronRight size={14} /> 
        <Link to="/orders" className="hover:underline">Your Orders</Link>
        <ChevronRight size={14} /> 
        <span className="text-primary-700 font-bold">Order Details</span>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <h1 className="text-2xl font-medium text-stone-800">Order Details</h1>
        <div className="text-sm text-stone-500 mt-1 md:mt-0">
          Ordered on {order.date} | Order # {order.id}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-8">
        {/* Shipping Address */}
        <div className="bg-white border border-stone-200 rounded-lg p-4">
          <h3 className="font-bold text-sm text-stone-800 mb-2">Shipping Address</h3>
          <div className="text-sm text-stone-600 space-y-1">
            <div className="font-medium">{order.shippingAddress.fullName}</div>
            <div>{order.shippingAddress.addressLine1}</div>
            <div>{order.shippingAddress.city}, {order.shippingAddress.pincode}</div>
            <div>India</div>
            <div className="pt-2 text-xs text-stone-400">Phone: {order.shippingAddress.phone}</div>
          </div>
        </div>

        {/* Payment Method */}
        <div className="bg-white border border-stone-200 rounded-lg p-4">
          <h3 className="font-bold text-sm text-stone-800 mb-2">Payment Method</h3>
          <div className="flex items-center gap-2 text-sm text-stone-600 mb-1">
            <CreditCard size={16} />
            <span>Visa ending in 4242</span>
          </div>
          <div className={`text-xs font-bold mt-2 ${order.paymentStatus === 'Paid' ? 'text-green-600' : 'text-red-600'}`}>
             Status: {order.paymentStatus}
          </div>
        </div>

        {/* Order Summary */}
        <div className="bg-white border border-stone-200 rounded-lg p-4">
          <h3 className="font-bold text-sm text-stone-800 mb-2">Order Summary</h3>
          <div className="text-sm space-y-1">
            <div className="flex justify-between">
              <span className="text-stone-600">Item(s) Subtotal:</span>
              <span>₹{order.total.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-600">Shipping:</span>
              <span>₹0.00</span>
            </div>
             <div className="flex justify-between border-t border-stone-100 pt-1 mt-1">
              <span className="text-stone-800 font-bold">Grand Total:</span>
              <span className="font-bold text-stone-900">₹{order.total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Shipment & Timeline */}
      <div className="bg-white border border-stone-200 rounded-lg p-4 md:p-6 mb-8">
        <h2 className="text-lg font-bold text-stone-900 mb-6 flex items-center gap-2">
           {order.status === 'Delivered' && <CheckCircle className="text-green-600" size={24} />}
           {deliveryHeader}
        </h2>

        {/* Visual Timeline */}
        <div className="relative mb-8 px-2 md:px-12">
            <div className="absolute top-1/2 left-0 w-full h-1 bg-stone-200 -translate-y-1/2 z-0"></div>
            <div className="absolute top-1/2 left-0 h-1 bg-green-600 -translate-y-1/2 z-0 transition-all duration-500" style={{ width: `${(currentStepIdx / (steps.length - 1)) * 100}%` }}></div>
            
            <div className="relative z-10 flex justify-between w-full">
                {steps.map((step, idx) => {
                    const isCompleted = idx <= currentStepIdx;
                    return (
                        <div key={step} className="flex flex-col items-center">
                            <div className={`w-4 h-4 rounded-full border-2 transition-colors duration-300 ${isCompleted ? 'bg-green-600 border-green-600' : 'bg-white border-stone-300'}`}></div>
                            <span className={`text-xs mt-2 font-medium ${isCompleted ? 'text-green-700' : 'text-stone-400'}`}>{step}</span>
                        </div>
                    )
                })}
            </div>
        </div>
        
        {/* Tracking Details (If Shipped) */}
        {order.awb && (
            <div className="bg-stone-50 border border-stone-200 rounded-md p-4 mb-6">
                <div className="flex items-start gap-3">
                    <Truck className="text-primary-600 mt-1" size={20} />
                    <div>
                        <h4 className="font-bold text-sm text-stone-800">Tracking Information</h4>
                        <p className="text-xs text-stone-500 mt-1">Carrier: Delivery Partner</p>
                        <p className="text-xs text-stone-500">AWB Number: <span className="font-mono text-stone-800 bg-white px-1 border rounded">{order.awb}</span></p>
                        {order.trackingLink && (
                           <a href="#" className="text-xs text-blue-600 underline mt-1 block">Track Package</a>
                        )}
                    </div>
                </div>
            </div>
        )}

        {/* Items List */}
        <div className="space-y-6">
           {order.items.map((item, idx) => {
              const product = products.find(p => p.id === item.productId);
              if(!product) return null;
              return (
                <div key={idx} className="flex gap-4 md:gap-6 border-b border-stone-100 pb-6 last:pb-0 last:border-0">
                   <div className="w-20 h-20 md:w-24 md:h-24 flex-shrink-0">
                      <img src={product.images[0]} className="w-full h-full object-contain bg-stone-50 border border-stone-100 rounded-md"/>
                   </div>
                   <div className="flex-grow">
                      <Link to={`/shop/${product.slug}`} className="font-bold text-primary-700 hover:underline block mb-1">
                        {product.name}
                      </Link>
                      <div className="text-sm text-stone-500 mb-2">Sold by: MANAS360 Retail</div>
                      <div className="font-bold text-stone-900 mb-2">₹{product.price.toFixed(2)}</div>
                      <div className="flex gap-3 mt-2">
                        <Link to={`/shop/${product.slug}`} className="bg-primary-600 text-white px-4 py-1.5 rounded-lg text-sm font-medium shadow-sm hover:bg-primary-700">
                          Buy it again
                        </Link>
                      </div>
                   </div>
                </div>
              )
           })}
        </div>
      </div>
    </div>
  );
};