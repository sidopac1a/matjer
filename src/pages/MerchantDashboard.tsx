import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import {
  LayoutDashboard, ShoppingBag, Package, BarChart3, MessageSquare,
  Settings, Bell, Search, Menu, LogOut, DollarSign,
  Plus, Edit, Trash2, Eye, CheckCircle, XCircle,
  Clock, Star, ArrowUpRight, ArrowDownRight, Image, Upload,
  Send, Megaphone, Tag, Truck, CreditCard
} from 'lucide-react';
import { useStore } from '../stores/useStore';
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer
} from 'recharts';

const sidebarItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard/merchant' },
  { icon: Package, label: 'Products', path: '/dashboard/merchant/products' },
  { icon: ShoppingBag, label: 'Orders', path: '/dashboard/merchant/orders' },
  { icon: BarChart3, label: 'Analytics', path: '/dashboard/merchant/analytics' },
  { icon: MessageSquare, label: 'Messages', path: '/dashboard/merchant/messages' },
  { icon: Megaphone, label: 'Marketing', path: '/dashboard/merchant/marketing' },
  { icon: Settings, label: 'Settings', path: '/dashboard/merchant/settings' },
];

const salesData = [
  { day: 'Mon', sales: 120, orders: 8 },
  { day: 'Tue', sales: 180, orders: 12 },
  { day: 'Wed', sales: 150, orders: 10 },
  { day: 'Thu', sales: 220, orders: 15 },
  { day: 'Fri', sales: 280, orders: 20 },
  { day: 'Sat', sales: 320, orders: 24 },
  { day: 'Sun', sales: 260, orders: 18 },
];

function Sidebar({ currentPath }: { currentPath: string }) {
  const navigate = useNavigate();
  const { sidebarOpen, toggleSidebar, logout } = useStore();

  return (
    <>
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={toggleSidebar} />
      )}
      
      <aside className={`fixed top-0 left-0 z-50 h-screen bg-white border-r border-gray-100 transition-all duration-300 ${sidebarOpen ? 'w-64' : 'w-0 lg:w-20'} overflow-hidden`}>
        <div className="flex flex-col h-full">
          <div className="flex items-center gap-3 p-6 border-b border-gray-100">
            <div className="w-10 h-10 bg-[#009f9d] rounded-lg flex items-center justify-center flex-shrink-0">
              <ShoppingBag className="w-5 h-5 text-white" />
            </div>
            {sidebarOpen && <span className="text-xl font-bold text-[#009f9d]">بسطة</span>}
          </div>

          <nav className="flex-1 py-4 px-3 space-y-1">
            {sidebarItems.map((item) => {
              const isActive = currentPath === item.path;
              return (
                <button
                  key={item.path}
                  onClick={() => navigate(item.path)}
                  className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all ${
                    isActive
                      ? 'bg-[#009f9d] text-white'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-[#1a1a1a]'
                  }`}
                >
                  <item.icon className="w-5 h-5 flex-shrink-0" />
                  {sidebarOpen && <span className="text-sm font-medium whitespace-nowrap">{item.label}</span>}
                </button>
              );
            })}
          </nav>

          <div className="p-3 border-t border-gray-100">
            <button
              onClick={() => { logout(); navigate('/'); }}
              className="w-full flex items-center gap-3 px-3 py-3 rounded-xl text-gray-600 hover:bg-red-50 hover:text-red-600 transition-all"
            >
              <LogOut className="w-5 h-5 flex-shrink-0" />
              {sidebarOpen && <span className="text-sm font-medium whitespace-nowrap">Logout</span>}
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}

function TopBar() {
  const { toggleSidebar, user } = useStore();

  return (
    <header className="h-16 bg-white border-b border-gray-100 flex items-center justify-between px-6 sticky top-0 z-30">
      <div className="flex items-center gap-4">
        <button onClick={toggleSidebar} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <Menu className="w-5 h-5" />
        </button>
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search..."
            className="pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm w-64 focus:outline-none focus:ring-2 focus:ring-[#009f9d]"
          />
        </div>
      </div>
      <div className="flex items-center gap-4">
        <button className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <Bell className="w-5 h-5 text-gray-600" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
        </button>
        <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold">{user?.name || 'Merchant'}</p>
            <p className="text-xs text-gray-500">Store Owner</p>
          </div>
          <div className="w-9 h-9 bg-[#009f9d] rounded-full flex items-center justify-center text-white font-semibold text-sm">
            {user?.name?.[0] || 'M'}
          </div>
        </div>
      </div>
    </header>
  );
}

function StatCard({ title, value, change, changeType, icon: Icon }: any) {
  return (
    <div className="bg-white rounded-xl p-6 border border-gray-100 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className={`p-3 rounded-lg ${changeType === 'up' ? 'bg-[#009f9d]/10' : 'bg-red-50'}`}>
          <Icon className={`w-5 h-5 ${changeType === 'up' ? 'text-[#009f9d]' : 'text-red-500'}`} />
        </div>
        <div className={`flex items-center gap-1 text-xs font-medium ${changeType === 'up' ? 'text-[#009f9d]' : 'text-red-500'}`}>
          {changeType === 'up' ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
          {change}
        </div>
      </div>
      <p className="text-2xl font-bold">{value}</p>
      <p className="text-sm text-gray-500 mt-1">{title}</p>
    </div>
  );
}

function DashboardHome() {
  const { products, orders } = useStore();
  const myProducts = products.filter(p => p.storeId === '1');
  const myOrders = orders.filter(o => o.storeId === '1');

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Store Dashboard</h1>
          <p className="text-gray-500">Welcome back! Here&apos;s how your store is performing.</p>
        </div>
        <button className="px-5 py-2.5 bg-[#009f9d] text-white rounded-xl text-sm font-medium hover:bg-[#008b89] transition-all flex items-center gap-2">
          <Plus className="w-4 h-4" /> Add Product
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Sales" value="OMR 12,450" change="+15.3%" changeType="up" icon={DollarSign} />
        <StatCard title="Orders" value="156" change="+8.7%" changeType="up" icon={ShoppingBag} />
        <StatCard title="Products" value={myProducts.length.toString()} change="+3" changeType="up" icon={Package} />
        <StatCard title="Store Views" value="3,240" change="+22.1%" changeType="up" icon={Eye} />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl p-6 border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-semibold">Sales Overview</h3>
            <select className="text-sm border border-gray-200 rounded-lg px-3 py-1 focus:outline-none focus:ring-2 focus:ring-[#009f9d]">
              <option>This Week</option>
              <option>Last Week</option>
            </select>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={salesData}>
              <defs>
                <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#009f9d" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#009f9d" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="day" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
              <Area type="monotone" dataKey="sales" stroke="#009f9d" fillOpacity={1} fill="url(#colorSales)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-100">
          <h3 className="font-semibold mb-4">Top Products</h3>
          <div className="space-y-4">
            {myProducts.slice(0, 5).map((product, i) => (
              <div key={product.id} className="flex items-center gap-3">
                <span className="text-xs text-gray-400 w-4">#{i + 1}</span>
                <img src={product.image} alt={product.name} className="w-10 h-10 rounded-lg object-cover" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{product.name}</p>
                  <p className="text-xs text-gray-500">{product.stock} in stock</p>
                </div>
                <span className="text-sm font-semibold">OMR {product.price}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <h3 className="font-semibold">Recent Orders</h3>
          <button className="text-sm text-[#009f9d] hover:underline">View All</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left text-xs font-medium text-gray-500 uppercase px-6 py-3">Order ID</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase px-6 py-3">Customer</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase px-6 py-3">Total</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase px-6 py-3">Status</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase px-6 py-3">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {myOrders.slice(0, 5).map((order) => (
                <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 text-sm font-medium">{order.id}</td>
                  <td className="px-6 py-4 text-sm">{order.customer}</td>
                  <td className="px-6 py-4 text-sm font-medium">OMR {order.total.toFixed(2)}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${
                      order.status === 'delivered' ? 'bg-green-50 text-green-700' :
                      order.status === 'processing' ? 'bg-blue-50 text-blue-700' :
                      order.status === 'shipped' ? 'bg-purple-50 text-purple-700' :
                      order.status === 'pending' ? 'bg-yellow-50 text-yellow-700' :
                      'bg-red-50 text-red-700'
                    }`}>
                      {order.status === 'delivered' && <CheckCircle className="w-3 h-3" />}
                      {order.status === 'pending' && <Clock className="w-3 h-3" />}
                      {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">{order.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function ProductsPage() {
  const { products } = useStore();
  const myProducts = products.filter(p => p.storeId === '1');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newProduct, setNewProduct] = useState({ name: '', price: '', category: '', stock: '', description: '' });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Products</h1>
          <p className="text-gray-500">Manage your store products</p>
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="px-5 py-2.5 bg-[#009f9d] text-white rounded-xl text-sm font-medium hover:bg-[#008b89] transition-all flex items-center gap-2"
        >
          <Plus className="w-4 h-4" /> Add Product
        </button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {myProducts.map((product) => (
          <div key={product.id} className="bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow group">
            <div className="relative">
              <img src={product.image} alt={product.name} className="w-full aspect-square object-cover" />
              <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="p-2 bg-white rounded-lg shadow-sm hover:bg-gray-50">
                  <Edit className="w-4 h-4" />
                </button>
                <button className="p-2 bg-white rounded-lg shadow-sm hover:bg-red-50 text-red-500">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="p-4">
              <h3 className="font-semibold text-sm mb-1 truncate">{product.name}</h3>
              <div className="flex items-center gap-1 mb-2">
                <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                <span className="text-xs text-gray-500">{product.rating} ({product.reviews})</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-bold text-[#009f9d]">OMR {product.price.toFixed(2)}</span>
                <span className={`text-xs px-2 py-1 rounded-full ${product.stock > 20 ? 'bg-green-50 text-green-700' : 'bg-yellow-50 text-yellow-700'}`}>
                  {product.stock} left
                </span>
              </div>
            </div>
          </div>
        ))}

        {/* Add Product Card */}
        <button 
          onClick={() => setShowAddModal(true)}
          className="bg-white rounded-xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center gap-3 p-8 hover:border-[#009f9d] hover:bg-[#009f9d]/5 transition-all min-h-[280px]"
        >
          <div className="w-14 h-14 bg-[#009f9d]/10 rounded-full flex items-center justify-center">
            <Plus className="w-7 h-7 text-[#009f9d]" />
          </div>
          <span className="font-medium text-gray-600">Add New Product</span>
        </button>
      </div>

      {/* Add Product Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold">Add New Product</h2>
              <button onClick={() => setShowAddModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Product Name</label>
                <input
                  type="text"
                  value={newProduct.name}
                  onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#009f9d]"
                  placeholder="Enter product name"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Price (OMR)</label>
                  <input
                    type="number"
                    value={newProduct.price}
                    onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#009f9d]"
                    placeholder="0.00"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Stock</label>
                  <input
                    type="number"
                    value={newProduct.stock}
                    onChange={(e) => setNewProduct({ ...newProduct, stock: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#009f9d]"
                    placeholder="0"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                <select
                  value={newProduct.category}
                  onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#009f9d]"
                >
                  <option value="">Select category</option>
                  <option value="dates">Dates</option>
                  <option value="halwa">Halwa</option>
                  <option value="perfumes">Perfumes</option>
                  <option value="crafts">Crafts</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea
                  value={newProduct.description}
                  onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#009f9d] h-24 resize-none"
                  placeholder="Product description..."
                />
              </div>

              <div className="border-2 border-dashed border-gray-200 rounded-lg p-6 text-center hover:border-[#009f9d] transition-colors cursor-pointer">
                <Image className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-500">Drag images here or click to upload</p>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 py-2.5 border border-gray-200 rounded-xl text-sm font-medium hover:bg-gray-50 transition-all"
                >
                  Cancel
                </button>
                <button
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 py-2.5 bg-[#009f9d] text-white rounded-xl text-sm font-medium hover:bg-[#008b89] transition-all"
                >
                  Add Product
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function OrdersPage() {
  const { orders } = useStore();
  const myOrders = orders.filter(o => o.storeId === '1');
  const [statusFilter, setStatusFilter] = useState('all');

  const filtered = statusFilter === 'all' ? myOrders : myOrders.filter(o => o.status === statusFilter);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Orders</h1>
        <p className="text-gray-500">Manage your store orders</p>
      </div>

      <div className="flex gap-2 flex-wrap">
        {['all', 'pending', 'processing', 'shipped', 'delivered'].map((status) => (
          <button
            key={status}
            onClick={() => setStatusFilter(status)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              statusFilter === status ? 'bg-[#009f9d] text-white' : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
            }`}
          >
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left text-xs font-medium text-gray-500 uppercase px-6 py-3">Order ID</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase px-6 py-3">Customer</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase px-6 py-3">Total</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase px-6 py-3">Payment</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase px-6 py-3">Status</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase px-6 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 text-sm font-medium">{order.id}</td>
                  <td className="px-6 py-4 text-sm">{order.customer}</td>
                  <td className="px-6 py-4 text-sm font-medium">OMR {order.total.toFixed(2)}</td>
                  <td className="px-6 py-4 text-sm">{order.payment}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${
                      order.status === 'delivered' ? 'bg-green-50 text-green-700' :
                      order.status === 'processing' ? 'bg-blue-50 text-blue-700' :
                      order.status === 'shipped' ? 'bg-purple-50 text-purple-700' :
                      'bg-yellow-50 text-yellow-700'
                    }`}>
                      {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button className="text-sm text-[#009f9d] hover:underline">Update</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function AnalyticsPage() {
  const visitorData = [
    { hour: '6AM', visitors: 45, views: 120 },
    { hour: '9AM', visitors: 180, views: 450 },
    { hour: '12PM', visitors: 320, views: 780 },
    { hour: '3PM', visitors: 280, views: 650 },
    { hour: '6PM', visitors: 420, views: 980 },
    { hour: '9PM', visitors: 350, views: 820 },
    { hour: '12AM', visitors: 120, views: 340 },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Analytics</h1>
        <p className="text-gray-500">Track your store performance</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-5 border border-gray-100">
          <div className="flex items-center gap-2 mb-2">
            <Eye className="w-4 h-4 text-[#009f9d]" />
            <span className="text-xs text-gray-500">Store Views</span>
          </div>
          <p className="text-2xl font-bold">3,240</p>
          <p className="text-xs text-[#009f9d]">+18.2% this week</p>
        </div>
        <div className="bg-white rounded-xl p-5 border border-gray-100">
          <div className="flex items-center gap-2 mb-2">
            <ShoppingBag className="w-4 h-4 text-[#009f9d]" />
            <span className="text-xs text-gray-500">Conversion</span>
          </div>
          <p className="text-2xl font-bold">4.8%</p>
          <p className="text-xs text-[#009f9d]">+0.6% this week</p>
        </div>
        <div className="bg-white rounded-xl p-5 border border-gray-100">
          <div className="flex items-center gap-2 mb-2">
            <DollarSign className="w-4 h-4 text-[#009f9d]" />
            <span className="text-xs text-gray-500">Avg. Order</span>
          </div>
          <p className="text-2xl font-bold">OMR 24.5</p>
          <p className="text-xs text-red-500">-2.1% this week</p>
        </div>
        <div className="bg-white rounded-xl p-5 border border-gray-100">
          <div className="flex items-center gap-2 mb-2">
            <Star className="w-4 h-4 text-[#009f9d]" />
            <span className="text-xs text-gray-500">Avg. Rating</span>
          </div>
          <p className="text-2xl font-bold">4.7</p>
          <p className="text-xs text-[#009f9d]">+0.1 this week</p>
        </div>
      </div>

      <div className="bg-white rounded-xl p-6 border border-gray-100">
        <h3 className="font-semibold mb-6">Hourly Traffic</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={visitorData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="hour" />
            <YAxis />
            <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
            <Bar dataKey="visitors" fill="#009f9d" radius={[6, 6, 0, 0]} />
            <Bar dataKey="views" fill="#e5e91e" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function MessagesPage() {
  const [activeChat, setActiveChat] = useState(0);
  const [messageInput, setMessageInput] = useState('');
  
  const conversations = [
    { id: 1, name: 'Ahmed Al-Rashdi', avatar: 'A', lastMessage: 'When will my order arrive?', time: '2 min ago', unread: 2 },
    { id: 2, name: 'Fatima Al-Balushi', avatar: 'F', lastMessage: 'Thank you for the fast delivery!', time: '1 hour ago', unread: 0 },
    { id: 3, name: 'Khalid Al-Harthi', avatar: 'K', lastMessage: 'Do you have this in stock?', time: '3 hours ago', unread: 1 },
  ];

  const chatMessages = [
    { sender: 'customer', text: 'Hi, I placed an order yesterday', time: '10:00 AM' },
    { sender: 'me', text: 'Hello! Yes, I can see your order. It\'s being processed.', time: '10:05 AM' },
    { sender: 'customer', text: 'When will my order arrive?', time: '10:10 AM' },
    { sender: 'me', text: 'Expected delivery is within 2-3 business days. I\'ll update you once it ships!', time: '10:15 AM' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Messages</h1>
        <p className="text-gray-500">Chat with your customers</p>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden" style={{ height: '500px' }}>
        <div className="flex h-full">
          {/* Conversations List */}
          <div className="w-80 border-r border-gray-100 flex flex-col">
            <div className="p-4 border-b border-gray-100">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search conversations..."
                  className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#009f9d]"
                />
              </div>
            </div>
            <div className="flex-1 overflow-y-auto">
              {conversations.map((conv, i) => (
                <button
                  key={conv.id}
                  onClick={() => setActiveChat(i)}
                  className={`w-full flex items-center gap-3 p-4 hover:bg-gray-50 transition-colors text-left ${activeChat === i ? 'bg-[#009f9d]/5 border-l-2 border-[#009f9d]' : ''}`}
                >
                  <div className="w-10 h-10 bg-[#009f9d] rounded-full flex items-center justify-center text-white font-semibold text-sm flex-shrink-0">
                    {conv.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium truncate">{conv.name}</p>
                      <span className="text-xs text-gray-400">{conv.time}</span>
                    </div>
                    <p className="text-xs text-gray-500 truncate">{conv.lastMessage}</p>
                  </div>
                  {conv.unread > 0 && (
                    <span className="w-5 h-5 bg-[#009f9d] text-white text-xs rounded-full flex items-center justify-center flex-shrink-0">
                      {conv.unread}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Chat Area */}
          <div className="flex-1 flex flex-col">
            <div className="flex items-center gap-3 p-4 border-b border-gray-100">
              <div className="w-9 h-9 bg-[#009f9d] rounded-full flex items-center justify-center text-white font-semibold text-sm">
                {conversations[activeChat]?.avatar}
              </div>
              <div>
                <p className="text-sm font-medium">{conversations[activeChat]?.name}</p>
                <p className="text-xs text-green-600">Online</p>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {chatMessages.map((msg, i) => (
                <div key={i} className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[70%] px-4 py-2.5 rounded-2xl ${
                    msg.sender === 'me' 
                      ? 'bg-[#009f9d] text-white rounded-br-md' 
                      : 'bg-gray-100 text-gray-700 rounded-bl-md'
                  }`}>
                    <p className="text-sm">{msg.text}</p>
                    <p className={`text-xs mt-1 ${msg.sender === 'me' ? 'text-white/70' : 'text-gray-400'}`}>{msg.time}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 border-t border-gray-100">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  placeholder="Type a message..."
                  className="flex-1 px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#009f9d]"
                  onKeyPress={(e) => e.key === 'Enter' && setMessageInput('')}
                />
                <button 
                  onClick={() => setMessageInput('')}
                  className="px-4 py-2.5 bg-[#009f9d] text-white rounded-xl hover:bg-[#008b89] transition-all"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MarketingPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Marketing</h1>
        <p className="text-gray-500">Promote your store and products</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-6 border border-gray-100">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-[#e5e91e]/20 rounded-lg flex items-center justify-center">
              <Tag className="w-5 h-5 text-[#8b8f18]" />
            </div>
            <div>
              <h3 className="font-semibold">Coupon Codes</h3>
              <p className="text-xs text-gray-500">Create discount coupons</p>
            </div>
          </div>
          <div className="space-y-3">
            {[
              { code: 'WELCOME20', discount: '20%', usage: '45/100', status: 'active' },
              { code: 'OMAN15', discount: '15%', usage: '23/50', status: 'active' },
              { code: 'SUMMER10', discount: '10%', usage: '0/200', status: 'expired' },
            ].map((coupon) => (
              <div key={coupon.code} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="text-sm font-semibold">{coupon.code}</p>
                  <p className="text-xs text-gray-500">{coupon.discount} off</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-500">{coupon.usage} used</p>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    coupon.status === 'active' ? 'bg-green-50 text-green-700' : 'bg-gray-200 text-gray-500'
                  }`}>
                    {coupon.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-4 py-2.5 border-2 border-dashed border-gray-200 rounded-lg text-sm text-gray-500 hover:border-[#009f9d] hover:text-[#009f9d] transition-all">
            + Create New Coupon
          </button>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-100">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-[#009f9d]/10 rounded-lg flex items-center justify-center">
              <Megaphone className="w-5 h-5 text-[#009f9d]" />
            </div>
            <div>
              <h3 className="font-semibold">Push Notifications</h3>
              <p className="text-xs text-gray-500">Send notifications to customers</p>
            </div>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Notification Title</label>
              <input type="text" className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#009f9d]" placeholder="New collection arrived!" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
              <textarea className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#009f9d] h-24 resize-none" placeholder="Check out our latest products..." />
            </div>
            <button className="w-full py-2.5 bg-[#009f9d] text-white rounded-xl text-sm font-medium hover:bg-[#008b89] transition-all">
              Send Notification
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Store Settings</h1>
        <p className="text-gray-500">Manage your store configuration</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-6 border border-gray-100">
          <h3 className="font-semibold mb-4">Store Information</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Store Name</label>
              <input type="text" defaultValue="مسقط الذهبية" className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#009f9d]" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea defaultValue="أجود أنواع التمور العمانية" className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#009f9d] h-20 resize-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
              <select className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#009f9d]">
                <option>تمور</option>
                <option>حلويات</option>
                <option>بخور</option>
              </select>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-100">
          <h3 className="font-semibold mb-4">Store Appearance</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Store Logo</label>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center">
                  <Image className="w-6 h-6 text-gray-400" />
                </div>
                <button className="px-4 py-2 border border-gray-200 rounded-lg text-sm hover:bg-gray-50">
                  Change Logo
                </button>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Banner Image</label>
              <div className="h-24 bg-gray-100 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-200">
                <div className="text-center">
                  <Upload className="w-6 h-6 text-gray-400 mx-auto mb-1" />
                  <p className="text-xs text-gray-500">Upload banner</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-100">
          <h3 className="font-semibold mb-4">Shipping Settings</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <Truck className="w-5 h-5 text-[#009f9d]" />
                <span className="text-sm">Free Delivery</span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" defaultChecked />
                <div className="w-11 h-6 bg-gray-200 peer-focus:ring-4 peer-focus:ring-[#009f9d]/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#009f9d]"></div>
              </label>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Delivery Radius (km)</label>
              <input type="number" defaultValue="50" className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#009f9d]" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Delivery Fee (OMR)</label>
              <input type="number" defaultValue="2.0" className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#009f9d]" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-100">
          <h3 className="font-semibold mb-4">Payment Methods</h3>
          <div className="space-y-3">
            {[
              { name: 'Cash on Delivery', icon: DollarSign, active: true },
              { name: 'Credit Card (Stripe)', icon: CreditCard, active: true },
              { name: 'PayPal', icon: CreditCard, active: false },
            ].map((method) => (
              <div key={method.name} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <method.icon className="w-5 h-5 text-[#009f9d]" />
                  <span className="text-sm">{method.name}</span>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked={method.active} />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:ring-4 peer-focus:ring-[#009f9d]/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#009f9d]"></div>
                </label>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <button className="px-6 py-2.5 bg-[#009f9d] text-white rounded-xl font-medium hover:bg-[#008b89] transition-all">
          Save Changes
        </button>
      </div>
    </div>
  );
}

export default function MerchantDashboard() {
  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useStore();

  useEffect(() => {
    if (!isAuthenticated || (user?.role !== 'merchant' && user?.role !== 'admin')) {
      navigate('/login');
    }
  }, [isAuthenticated, user, navigate]);

  return (
    <div className="min-h-screen bg-[#f1f1f1]">
      <Sidebar currentPath={location.pathname} />
      
      <main className="transition-all duration-300 lg:ml-64">
        <TopBar />
        <div className="p-6">
          <Routes>
            <Route path="/" element={<DashboardHome />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/orders" element={<OrdersPage />} />
            <Route path="/analytics" element={<AnalyticsPage />} />
            <Route path="/messages" element={<MessagesPage />} />
            <Route path="/marketing" element={<MarketingPage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}
