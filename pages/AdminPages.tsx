import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Plus, Edit, Eye, EyeOff, Search, Save, ArrowLeft, Image, Video, Trash2, Upload, Package, User, MapPin, Truck, CheckSquare, XSquare } from 'lucide-react';
import { useShop } from '../context';
import { Product, Spec, Order } from '../types';

export const AdminDashboard = () => {
  const { products, toggleProductStatus } = useShop();
  const [filter, setFilter] = useState('');

  const filtered = products.filter(p => p.name.toLowerCase().includes(filter.toLowerCase()));

  return (
    <div className="min-h-screen bg-stone-50 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-stone-800">Admin Dashboard</h1>
            <p className="text-stone-500">Manage products and inventory</p>
          </div>
          <div className="flex gap-3">
             <Link to="/admin/orders" className="bg-white border border-stone-300 text-stone-700 px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-stone-50 transition-colors">
               <Package size={18} /> Manage Orders
             </Link>
             <Link to="/admin/products/new" className="bg-primary-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-primary-700 transition-colors">
               <Plus size={18} /> Add Product
             </Link>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-stone-200 overflow-hidden">
          <div className="p-4 border-b border-stone-100">
             <div className="relative max-w-sm">
               <Search className="absolute left-3 top-2.5 text-stone-400" size={18} />
               <input 
                 type="text" 
                 placeholder="Search products..." 
                 className="pl-10 pr-4 py-2 w-full border border-stone-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-primary-500"
                 value={filter}
                 onChange={(e) => setFilter(e.target.value)}
               />
             </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-stone-50 text-stone-500 font-medium uppercase text-xs">
                <tr>
                  <th className="px-6 py-4">Product</th>
                  <th className="px-6 py-4">SKU</th>
                  <th className="px-6 py-4">Category</th>
                  <th className="px-6 py-4">Price</th>
                  <th className="px-6 py-4">Stock</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {filtered.map(p => (
                  <tr key={p.id} className="hover:bg-stone-50/50">
                    <td className="px-6 py-4 flex items-center gap-3">
                      <img src={p.images[0]} className="w-10 h-10 rounded object-cover bg-stone-100" />
                      <span className="font-medium text-stone-900">{p.name}</span>
                    </td>
                    <td className="px-6 py-4 font-mono text-xs">{p.sku}</td>
                    <td className="px-6 py-4">{p.category}</td>
                    <td className="px-6 py-4">₹{p.price}</td>
                    <td className="px-6 py-4">{p.stock}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-bold ${p.isActive ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                        {p.isActive ? 'Active' : 'Disabled'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right flex justify-end gap-2">
                      <button onClick={() => toggleProductStatus(p.id)} className="p-1 text-stone-400 hover:text-stone-800" title="Toggle Status">
                        {p.isActive ? <Eye size={18}/> : <EyeOff size={18}/>}
                      </button>
                      <Link to={`/admin/products/${p.id}/edit`} className="p-1 text-primary-600 hover:text-primary-800" title="Edit">
                        <Edit size={18}/>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- NEW COMPONENT: ADMIN ORDERS LIST ---
export const AdminOrdersList = () => {
  const { orders } = useShop();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');

  const filteredOrders = orders.filter(o => {
    const matchesSearch = o.id.toLowerCase().includes(search.toLowerCase()) || 
                          o.shippingAddress.fullName.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'All' || o.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="min-h-screen bg-stone-50 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-6">
           <div className="flex items-center gap-4">
             <Link to="/admin" className="p-2 hover:bg-stone-200 rounded-full"><ArrowLeft size={20}/></Link>
             <h1 className="text-2xl font-bold text-stone-800">Customer Orders</h1>
           </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-stone-200">
           <div className="p-4 border-b border-stone-100 flex flex-col md:flex-row gap-4 justify-between">
              <div className="relative max-w-sm w-full">
                 <Search className="absolute left-3 top-2.5 text-stone-400" size={18} />
                 <input 
                   type="text" 
                   placeholder="Search Order ID or Customer..." 
                   className="pl-10 pr-4 py-2 w-full border border-stone-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-primary-500"
                   value={search}
                   onChange={(e) => setSearch(e.target.value)}
                 />
              </div>
              <div className="flex gap-2">
                 {['All', 'Processing', 'Shipped', 'Delivered'].map(status => (
                    <button 
                      key={status}
                      onClick={() => setStatusFilter(status)}
                      className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${statusFilter === status ? 'bg-primary-600 text-white' : 'bg-stone-100 text-stone-600 hover:bg-stone-200'}`}
                    >
                      {status}
                    </button>
                 ))}
              </div>
           </div>

           <div className="overflow-x-auto">
             <table className="w-full text-left text-sm">
               <thead className="bg-stone-50 text-stone-500 font-medium uppercase text-xs">
                 <tr>
                   <th className="px-6 py-4">Order ID</th>
                   <th className="px-6 py-4">Date</th>
                   <th className="px-6 py-4">Customer</th>
                   <th className="px-6 py-4">Total</th>
                   <th className="px-6 py-4">Payment</th>
                   <th className="px-6 py-4">Status</th>
                   <th className="px-6 py-4 text-right">Action</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-stone-100">
                 {filteredOrders.length === 0 ? (
                   <tr><td colSpan={7} className="px-6 py-8 text-center text-stone-400">No orders found.</td></tr>
                 ) : (
                   filteredOrders.map(order => (
                     <tr key={order.id} className="hover:bg-stone-50/50">
                       <td className="px-6 py-4 font-mono font-bold text-stone-700">{order.id}</td>
                       <td className="px-6 py-4 text-stone-500">{order.date}</td>
                       <td className="px-6 py-4">
                         <div className="font-medium text-stone-900">{order.shippingAddress.fullName}</div>
                         <div className="text-xs text-stone-400">{order.shippingAddress.city}</div>
                       </td>
                       <td className="px-6 py-4 font-medium">₹{order.total.toFixed(2)}</td>
                       <td className="px-6 py-4">
                          <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-bold ${order.paymentStatus === 'Paid' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                            {order.paymentStatus}
                          </span>
                       </td>
                       <td className="px-6 py-4">
                          <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-bold 
                            ${order.status === 'Processing' ? 'bg-amber-50 text-amber-700' : 
                              order.status === 'Shipped' ? 'bg-blue-50 text-blue-700' : 
                              'bg-green-50 text-green-700'}`}>
                             {order.status}
                          </span>
                       </td>
                       <td className="px-6 py-4 text-right">
                          <Link to={`/admin/orders/${order.id}`} className="text-primary-600 hover:text-primary-800 font-medium">Manage</Link>
                       </td>
                     </tr>
                   ))
                 )}
               </tbody>
             </table>
           </div>
        </div>
      </div>
    </div>
  );
};

// --- NEW COMPONENT: ADMIN ORDER DETAIL ---
export const AdminOrderDetail = () => {
  const { id } = useParams();
  const { orders, updateOrderStatus, generateShippingLabel } = useShop();
  const order = orders.find(o => o.id === id);

  if (!order) return <div className="p-10 text-center">Order Not Found</div>;

  return (
    <div className="min-h-screen bg-stone-50 p-8 pb-24">
      <div className="max-w-4xl mx-auto">
        <Link to="/admin/orders" className="inline-flex items-center text-stone-500 hover:text-stone-800 mb-6">
          <ArrowLeft size={16} className="mr-2" /> Back to Order List
        </Link>
        
        <div className="flex justify-between items-start mb-6">
           <div>
             <h1 className="text-2xl font-bold text-stone-800">Order #{order.id}</h1>
             <p className="text-stone-500 text-sm">Placed on {order.date}</p>
           </div>
           
           {/* STATUS CONTROL BUTTONS */}
           <div className="flex gap-2">
              <div className="bg-white border border-stone-200 rounded-lg p-1.5 flex items-center shadow-sm">
                 <span className="text-xs uppercase font-bold text-stone-400 px-3">Status:</span>
                 
                 <button 
                   onClick={() => updateOrderStatus(order.id, 'Processing')}
                   disabled={order.status === 'Processing'}
                   className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
                     order.status === 'Processing' 
                     ? 'bg-amber-100 text-amber-800 shadow-inner' 
                     : 'hover:bg-stone-50 text-stone-600'
                   }`}
                 >Processing</button>
                 
                 <button 
                   onClick={() => updateOrderStatus(order.id, 'Shipped')}
                   disabled={order.status === 'Shipped'}
                   className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
                     order.status === 'Shipped' 
                     ? 'bg-blue-100 text-blue-800 shadow-inner' 
                     : 'hover:bg-stone-50 text-stone-600'
                   }`}
                 >Shipped</button>
                 
                 <button 
                   onClick={() => updateOrderStatus(order.id, 'Delivered')}
                   disabled={order.status === 'Delivered'}
                   className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
                     order.status === 'Delivered' 
                     ? 'bg-green-600 text-white shadow-md' 
                     : 'hover:bg-stone-50 text-stone-600'
                   }`}
                 >Delivered</button>
              </div>
           </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
           {/* Main Info */}
           <div className="md:col-span-2 space-y-6">
              {/* Items */}
              <div className="bg-white rounded-xl border border-stone-200 p-6 shadow-sm">
                 <h3 className="font-bold text-stone-700 mb-4 flex items-center gap-2"><Package size={18}/> Ordered Items</h3>
                 <div className="space-y-4">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="flex justify-between items-center border-b border-stone-50 last:border-0 pb-2 last:pb-0">
                         <div>
                            <div className="font-medium text-stone-900">Product ID: {item.productId}</div>
                            <div className="text-sm text-stone-500">Qty: {item.quantity}</div>
                         </div>
                      </div>
                    ))}
                 </div>
                 <div className="mt-4 pt-4 border-t border-stone-100 flex justify-between items-center">
                    <span className="font-medium text-stone-500">Total Amount</span>
                    <span className="text-xl font-bold text-stone-900">₹{order.total.toFixed(2)}</span>
                 </div>
              </div>

              {/* Shipping Logic */}
              <div className="bg-white rounded-xl border border-stone-200 p-6 shadow-sm">
                 <h3 className="font-bold text-stone-700 mb-4 flex items-center gap-2"><Truck size={18}/> Shipping & Fulfillment</h3>
                 
                 {order.awb ? (
                   <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                      <div className="flex items-center gap-2 text-green-800 font-bold mb-2">
                        <CheckSquare size={18} /> Label Generated
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                         <div>
                           <div className="text-stone-500">AWB Number</div>
                           <div className="font-mono font-medium">{order.awb}</div>
                         </div>
                         <div>
                           <div className="text-stone-500">Tracking Link</div>
                           <a href={order.trackingLink} target="_blank" className="text-blue-600 underline truncate block">{order.trackingLink}</a>
                         </div>
                      </div>
                   </div>
                 ) : (
                   <div className="bg-stone-50 border border-stone-200 rounded-lg p-6 text-center">
                      <p className="text-stone-500 mb-4 text-sm">No shipping label generated yet.</p>
                      <button 
                        onClick={() => generateShippingLabel(order.id)}
                        className="bg-primary-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-primary-700 shadow-sm"
                      >
                        Generate Shipping Label
                      </button>
                   </div>
                 )}
              </div>
           </div>

           {/* Sidebar Info */}
           <div className="space-y-6">
              <div className="bg-white rounded-xl border border-stone-200 p-6 shadow-sm">
                 <h3 className="font-bold text-stone-700 mb-4 flex items-center gap-2"><User size={18}/> Customer Details</h3>
                 <div className="space-y-2 text-sm">
                    <div>
                      <span className="block text-xs text-stone-400">Name</span>
                      <span className="font-medium">{order.shippingAddress.fullName}</span>
                    </div>
                    <div>
                      <span className="block text-xs text-stone-400">Email</span>
                      <span className="font-medium">{order.shippingAddress.email}</span>
                    </div>
                    <div>
                      <span className="block text-xs text-stone-400">Phone</span>
                      <span className="font-medium">{order.shippingAddress.phone}</span>
                    </div>
                 </div>
              </div>

              <div className="bg-white rounded-xl border border-stone-200 p-6 shadow-sm">
                 <h3 className="font-bold text-stone-700 mb-4 flex items-center gap-2"><MapPin size={18}/> Delivery Address</h3>
                 <div className="text-sm text-stone-600">
                    <p>{order.shippingAddress.addressLine1}</p>
                    <p>{order.shippingAddress.city} - {order.shippingAddress.pincode}</p>
                    <p className="mt-2 font-medium text-stone-400">India</p>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

// Existing components...
export const AdminProductForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, addProduct, updateProduct } = useShop();
  
  const isEdit = !!id;
  const existingProduct = products.find(p => p.id === id);

  const [formData, setFormData] = useState<Partial<Product>>(
    isEdit && existingProduct ? { ...existingProduct } : {
      sku: '',
      name: '',
      slug: '',
      category: 'Herbal Supplements',
      shortDescription: '',
      fullDescription: '',
      price: 0,
      compareAtPrice: 0,
      stock: 0,
      specs: [{key: 'Origin', value: ''}],
      isActive: true,
      rating: 0,
      reviews: 0
    }
  );

  // Specific Media State
  // Default to empty string for new products to show upload UI
  const [img1, setImg1] = useState(existingProduct?.images[0] || '');
  const [img2, setImg2] = useState(existingProduct?.images[1] || '');
  const [img3, setImg3] = useState(existingProduct?.images[2] || '');
  const [videoUrl, setVideoUrl] = useState(existingProduct?.video || '');

  // Bulk Discount Rules
  const [bulkRules, setBulkRules] = useState(
    isEdit && existingProduct?.bulkDiscounts ? existingProduct.bulkDiscounts : {
      qty2: 5,
      qty3: 12,
      qty4: 15
    }
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const productData = {
      ...formData,
      id: isEdit ? id! : `new_${Date.now()}`,
      slug: formData.name?.toLowerCase().replace(/ /g, '-') || 'new-product',
      images: [img1, img2, img3].filter(Boolean),
      video: videoUrl,
      bulkDiscounts: bulkRules
    } as Product;

    if (isEdit) {
      updateProduct(productData);
    } else {
      addProduct(productData);
    }
    
    alert(`Product Saved!\nNote: Images are saved to your browser's Local Storage.`);
    navigate('/admin');
  };

  const handleSpecChange = (idx: number, field: keyof Spec, val: string) => {
    const newSpecs = [...(formData.specs || [])];
    newSpecs[idx] = { ...newSpecs[idx], [field]: val };
    setFormData({ ...formData, specs: newSpecs });
  };

  const addSpec = () => setFormData({ ...formData, specs: [...(formData.specs || []), { key: '', value: '' }] });
  const removeSpec = (idx: number) => setFormData({ ...formData, specs: formData.specs?.filter((_, i) => i !== idx) });

  return (
    <div className="min-h-screen bg-stone-50 p-8 pb-20">
      <div className="max-w-4xl mx-auto">
        <Link to="/admin" className="inline-flex items-center text-stone-500 hover:text-stone-800 mb-6">
          <ArrowLeft size={16} className="mr-2" /> Back to Dashboard
        </Link>
        <h1 className="text-2xl font-bold mb-6">{isEdit ? 'Edit Product' : 'New Product'}</h1>

        <form onSubmit={handleSubmit} className="space-y-8">
           {/* Basic Info */}
           <div className="bg-white p-6 rounded-xl border border-stone-200 shadow-sm">
             <h3 className="font-medium mb-4 text-stone-400 uppercase text-xs tracking-wider">Basic Information</h3>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="col-span-2">
                   <label className="block text-sm font-medium mb-1">Product Name</label>
                   <input required type="text" className="w-full border p-2 rounded" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                </div>
                <div>
                   <label className="block text-sm font-medium mb-1">SKU</label>
                   <input required type="text" className="w-full border p-2 rounded" value={formData.sku} onChange={e => setFormData({...formData, sku: e.target.value})} />
                </div>
                <div>
                   <label className="block text-sm font-medium mb-1">Category</label>
                   <select className="w-full border p-2 rounded" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value as any})}>
                     <option>Herbal Supplements</option>
                     <option>Sound Therapy</option>
                     <option>Wellness Merchandise</option>
                   </select>
                </div>
                <div className="col-span-2">
                   <label className="block text-sm font-medium mb-1">Short Description</label>
                   <input type="text" className="w-full border p-2 rounded" value={formData.shortDescription} onChange={e => setFormData({...formData, shortDescription: e.target.value})} />
                </div>
                <div className="col-span-2">
                   <label className="block text-sm font-medium mb-1">Full Description</label>
                   <textarea rows={4} className="w-full border p-2 rounded" value={formData.fullDescription} onChange={e => setFormData({...formData, fullDescription: e.target.value})} />
                </div>
             </div>
           </div>

           {/* Media Gallery (UPDATED) */}
           <div className="bg-white p-6 rounded-xl border border-stone-200 shadow-sm">
             <div className="flex justify-between items-center mb-4">
                <h3 className="font-medium text-stone-400 uppercase text-xs tracking-wider">Media Gallery</h3>
                <span className="text-xs text-stone-400 bg-stone-100 px-2 py-1 rounded">Files stored locally</span>
             </div>
             
             <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <MediaUploadSlot 
                  label="Image 1 (Main)" 
                  value={img1} 
                  onChange={setImg1} 
                  accept="image/*" 
                />
                <MediaUploadSlot 
                  label="Image 2" 
                  value={img2} 
                  onChange={setImg2} 
                  accept="image/*" 
                />
                <MediaUploadSlot 
                  label="Image 3" 
                  value={img3} 
                  onChange={setImg3} 
                  accept="image/*" 
                />
                <MediaUploadSlot 
                  label="Video" 
                  value={videoUrl} 
                  onChange={setVideoUrl} 
                  accept="video/*" 
                  isVideo={true} 
                />
             </div>
           </div>

           {/* Pricing & Stock */}
           <div className="bg-white p-6 rounded-xl border border-stone-200 shadow-sm">
             <h3 className="font-medium mb-4 text-stone-400 uppercase text-xs tracking-wider">Inventory & Pricing</h3>
             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                   <label className="block text-sm font-medium mb-1">Price (₹)</label>
                   <input required type="number" className="w-full border p-2 rounded" value={formData.price} onChange={e => setFormData({...formData, price: Number(e.target.value)})} />
                </div>
                <div>
                   <label className="block text-sm font-medium mb-1">Compare Price (₹)</label>
                   <input type="number" className="w-full border p-2 rounded" value={formData.compareAtPrice} onChange={e => setFormData({...formData, compareAtPrice: Number(e.target.value)})} />
                </div>
                <div>
                   <label className="block text-sm font-medium mb-1">Stock Qty</label>
                   <input required type="number" className="w-full border p-2 rounded" value={formData.stock} onChange={e => setFormData({...formData, stock: Number(e.target.value)})} />
                </div>
                <div className="col-span-3 border-t border-dashed border-stone-200 pt-4 mt-2">
                   <h4 className="text-sm font-bold text-stone-700 mb-3">Bulk Discount Settings (Active Rules)</h4>
                   <div className="flex gap-4">
                      <div className="flex-1 bg-stone-50 p-3 rounded-lg border border-stone-200">
                        <label className="block text-xs text-stone-500 mb-1">Buy 2 Items</label>
                        <div className="flex items-center gap-1">
                          <input type="number" className="w-full bg-white border p-1 rounded font-bold text-primary-600 text-center" value={bulkRules.qty2} onChange={e => setBulkRules({...bulkRules, qty2: Number(e.target.value)})} />
                          <span className="text-sm font-bold">% Off</span>
                        </div>
                      </div>
                      <div className="flex-1 bg-stone-50 p-3 rounded-lg border border-stone-200">
                        <label className="block text-xs text-stone-500 mb-1">Buy 3 Items</label>
                        <div className="flex items-center gap-1">
                          <input type="number" className="w-full bg-white border p-1 rounded font-bold text-primary-600 text-center" value={bulkRules.qty3} onChange={e => setBulkRules({...bulkRules, qty3: Number(e.target.value)})} />
                          <span className="text-sm font-bold">% Off</span>
                        </div>
                      </div>
                      <div className="flex-1 bg-stone-50 p-3 rounded-lg border border-stone-200">
                        <label className="block text-xs text-stone-500 mb-1">Buy 4+ Items</label>
                        <div className="flex items-center gap-1">
                          <input type="number" className="w-full bg-white border p-1 rounded font-bold text-primary-600 text-center" value={bulkRules.qty4} onChange={e => setBulkRules({...bulkRules, qty4: Number(e.target.value)})} />
                          <span className="text-sm font-bold">% Off</span>
                        </div>
                      </div>
                   </div>
                </div>
                <div className="col-span-3 pt-4">
                  <div className="flex gap-6">
                    <label className="flex items-center gap-2">
                      <input type="checkbox" checked={formData.isActive} onChange={e => setFormData({...formData, isActive: e.target.checked})} /> Active
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" checked={formData.isFeatured} onChange={e => setFormData({...formData, isFeatured: e.target.checked})} /> Featured
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" checked={formData.isBestseller} onChange={e => setFormData({...formData, isBestseller: e.target.checked})} /> Bestseller
                    </label>
                     <label className="flex items-center gap-2">
                      <input type="checkbox" checked={formData.isNew} onChange={e => setFormData({...formData, isNew: e.target.checked})} /> New Arrival
                    </label>
                  </div>
                </div>
             </div>
           </div>

           {/* Specs */}
           <div className="bg-white p-6 rounded-xl border border-stone-200 shadow-sm">
             <h3 className="font-medium mb-4 text-stone-400 uppercase text-xs tracking-wider">Specifications</h3>
             {formData.specs?.map((spec, i) => (
               <div key={i} className="flex gap-4 mb-2">
                 <input placeholder="Key (e.g. Material)" className="flex-1 border p-2 rounded" value={spec.key} onChange={e => handleSpecChange(i, 'key', e.target.value)} />
                 <input placeholder="Value (e.g. Cotton)" className="flex-1 border p-2 rounded" value={spec.value} onChange={e => handleSpecChange(i, 'value', e.target.value)} />
                 <button type="button" onClick={() => removeSpec(i)} className="text-red-500 hover:text-red-700">Remove</button>
               </div>
             ))}
             <button type="button" onClick={addSpec} className="text-sm text-primary-600 font-medium mt-2">+ Add Specification Row</button>
           </div>

           {/* Submit */}
           <div className="flex justify-end sticky bottom-6">
             <button type="submit" className="bg-primary-600 text-white px-8 py-3 rounded-full font-bold shadow-lg shadow-primary-200 hover:bg-primary-700 transition-all flex items-center gap-2">
               <Save size={18} /> Save Product
             </button>
           </div>
        </form>
      </div>
    </div>
  );
};

// Helper Component for Upload Slots
const MediaUploadSlot = ({ 
  label, 
  value, 
  onChange, 
  isVideo = false, 
  accept 
}: { 
  label: string, 
  value: string, 
  onChange: (val: string) => void, 
  isVideo?: boolean,
  accept: string
}) => {
  
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert("File size exceeds 5MB limit for local storage.");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        onChange(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="relative aspect-square rounded-xl border-2 border-dashed border-stone-200 bg-stone-50 hover:border-primary-400 transition-colors flex flex-col justify-center items-center overflow-hidden group">
      {value ? (
        <>
          {isVideo ? (
            <video src={value} className="w-full h-full object-cover" />
          ) : (
            <img src={value} alt="Upload" className="w-full h-full object-cover" />
          )}
          
          {/* Action Overlay */}
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
             <label className="cursor-pointer p-2 bg-white/20 hover:bg-white/40 rounded-full text-white backdrop-blur-sm transition-colors" title="Replace">
                <input type="file" accept={accept} className="hidden" onChange={handleFileChange} />
                <Upload size={16} />
             </label>
             <button 
               type="button" 
               onClick={() => onChange('')} 
               className="p-2 bg-red-500/80 hover:bg-red-600 rounded-full text-white backdrop-blur-sm transition-colors" 
               title="Remove"
             >
                <Trash2 size={16} />
             </button>
          </div>
          {isVideo && (
            <div className="absolute top-2 right-2 pointer-events-none text-white drop-shadow-md">
              <Video size={16} />
            </div>
          )}
        </>
      ) : (
        <label className="cursor-pointer w-full h-full flex flex-col items-center justify-center text-stone-400 hover:text-primary-600 transition-colors">
          <div className="w-10 h-10 rounded-full bg-stone-200 flex items-center justify-center mb-2 group-hover:bg-primary-100 group-hover:text-primary-600 transition-colors">
            <Plus size={20} />
          </div>
          <span className="text-xs font-bold">{label}</span>
          <input type="file" accept={accept} className="hidden" onChange={handleFileChange} />
        </label>
      )}
    </div>
  );
};