import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import {
  LayoutDashboard, ShoppingBag, Store, Users, CreditCard,
  Settings, Bell, Search, Menu, LogOut, TrendingUp, DollarSign,
  Eye, CheckCircle, XCircle, Clock,
  BarChart3, ArrowUpRight, ArrowDownRight, Filter,
  Download, MoreHorizontal, Star
} from 'lucide-react';
import { useStore } from '../stores/useStore';
import {
  AreaChart, Area, BarChart, Bar, PieChart as RePieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line
} from 'recharts';

const sidebarItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard/admin' },
  { icon: Store, label: 'Stores', path: '/dashboard/admin/stores' },
  { icon: ShoppingBag, label: 'Orders', path: '/dashboard/admin/orders' },
  { icon: Users, label: 'Users', path: '/dashboard/admin/users' },
  { icon: CreditCard, label: 'Subscriptions', path: '/dashboard/admin/subscriptions' },
  { icon: BarChart3, label: 'Analytics', path: '/dashboard/admin/analytics' },
  { icon: Settings, label: 'Settings', path: '/dashboard/admin/settings' },
];

const revenueData = [
  { month: 'Jan', revenue: 12000, orders: 320 },
  { month: 'Feb', revenue: 15000, orders: 410 },
  { month: 'Mar', revenue: 18000, orders: 480 },
  { month: 'Apr', revenue: 14000, orders: 350 },
  { month: 'May', revenue: 22000, orders: 590 },
  { month: 'Jun', revenue: 26000, orders: 720 },
  { month: 'Jul', revenue: 24000, orders: 650 },
  { month: 'Aug', revenue: 31000, orders: 840 },
  { month: 'Sep', revenue: 28000, orders: 760 },
  { month: 'Oct', revenue: 35000, orders: 920 },
  { month: 'Nov', revenue: 42000, orders: 1100 },
  { month: 'Dec', revenue: 48000, orders: 1350 },
];

const categoryData = [
  { name: 'Electronics', value: 35, color: '#009f9d' },
  { name: 'Food', value: 25, color: '#e5e91e' },
  { name: 'Fashion', value: 20, color: '#1a1a1a' },
  { name: 'Home', value: 15, color: '#8b8f18' },
  { name: 'Others', value: 5, color: '#ccc' },
];

const COLORS = ['#009f9d', '#e5e91e', '#1a1a1a', '#8b8f18', '#ccc'];

function Sidebar({ currentPath }: { currentPath: string }) {
  const navigate = useNavigate();
  const { sidebarOpen, toggleSidebar, logout } = useStore();

  return (
    <>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={toggleSidebar} />
      )}
      
      <aside className={`fixed top-0 left-0 z-50 h-screen bg-white border-r border-gray-100 transition-all duration-300 ${sidebarOpen ? 'w-64' : 'w-0 lg:w-20'} overflow-hidden`}>
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center gap-3 p-6 border-b border-gray-100">
            <div className="w-10 h-10 bg-[#009f9d] rounded-lg flex items-center justify-center flex-shrink-0">
              <ShoppingBag className="w-5 h-5 text-white" />
            </div>
            {sidebarOpen && <span className="text-xl font-bold text-[#009f9d]">بسطة</span>}
          </div>

          {/* Nav Items */}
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

          {/* Logout */}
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
            placeholder="Search anything..."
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
            <p className="text-sm font-semibold">{user?.name || 'Admin User'}</p>
            <p className="text-xs text-gray-500">Administrator</p>
          </div>
          <div className="w-9 h-9 bg-[#009f9d] rounded-full flex items-center justify-center text-white font-semibold text-sm">
            {user?.name?.[0] || 'A'}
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
  const { stores, orders } = useStore();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Dashboard Overview</h1>
        <p className="text-gray-500">Welcome back! Here&apos;s what&apos;s happening today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Revenue" value="OMR 48,000" change="+12.5%" changeType="up" icon={DollarSign} />
        <StatCard title="Total Orders" value="1,350" change="+8.2%" changeType="up" icon={ShoppingBag} />
        <StatCard title="Active Stores" value={stores.filter(s => s.status === 'active').length.toString()} change="+5" changeType="up" icon={Store} />
        <StatCard title="Total Users" value="12,450" change="+15.3%" changeType="up" icon={Users} />
      </div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl p-6 border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-semibold">Revenue Overview</h3>
            <select className="text-sm border border-gray-200 rounded-lg px-3 py-1 focus:outline-none focus:ring-2 focus:ring-[#009f9d]">
              <option>This Year</option>
              <option>Last Year</option>
            </select>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#009f9d" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#009f9d" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip 
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
              />
              <Area type="monotone" dataKey="revenue" stroke="#009f9d" fillOpacity={1} fill="url(#colorRevenue)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-100">
          <h3 className="font-semibold mb-6">Sales by Category</h3>
          <ResponsiveContainer width="100%" height={250}>
            <RePieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={5}
                dataKey="value"
              >
                {categoryData.map((_entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </RePieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-4">
            {categoryData.map((cat, i) => (
              <div key={cat.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                  <span>{cat.name}</span>
                </div>
                <span className="font-medium">{cat.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Orders */}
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
                <th className="text-left text-xs font-medium text-gray-500 uppercase px-6 py-3">Store</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase px-6 py-3">Total</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase px-6 py-3">Status</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase px-6 py-3">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {orders.slice(0, 5).map((order) => (
                <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 text-sm font-medium">{order.id}</td>
                  <td className="px-6 py-4 text-sm">{order.customer}</td>
                  <td className="px-6 py-4 text-sm">{order.storeName}</td>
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
                      {order.status === 'cancelled' && <XCircle className="w-3 h-3" />}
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

function StoresPage() {
  const { stores } = useStore();
  const [filter, setFilter] = useState('all');

  const filteredStores = filter === 'all' ? stores : stores.filter(s => s.status === filter);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Stores Management</h1>
          <p className="text-gray-500">Manage all vendor stores on the platform</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg text-sm hover:bg-gray-50">
            <Filter className="w-4 h-4" /> Filter
          </button>
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg text-sm hover:bg-gray-50">
            <Download className="w-4 h-4" /> Export
          </button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2">
        {['all', 'active', 'pending', 'suspended'].map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              filter === status ? 'bg-[#009f9d] text-white' : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
            }`}
          >
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredStores.map((store) => (
          <div key={store.id} className="bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow">
            <div className="h-32 bg-cover bg-center" style={{ backgroundImage: `url(${store.banner})` }} />
            <div className="p-5">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <img src={store.logo} alt={store.name} className="w-12 h-12 rounded-lg object-cover -mt-10 border-2 border-white shadow-sm" />
                  <div>
                    <h3 className="font-semibold text-sm">{store.name}</h3>
                    <p className="text-xs text-gray-500">{store.category}</p>
                  </div>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  store.status === 'active' ? 'bg-green-50 text-green-700' :
                  store.status === 'pending' ? 'bg-yellow-50 text-yellow-700' :
                  'bg-red-50 text-red-700'
                }`}>
                  {store.status}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-4 pt-3 border-t border-gray-100">
                <div className="text-center">
                  <p className="text-lg font-bold">{store.products}</p>
                  <p className="text-xs text-gray-500">Products</p>
                </div>
                <div className="text-center">
                  <p className="text-lg font-bold">{store.sales}</p>
                  <p className="text-xs text-gray-500">Sales</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    <p className="text-lg font-bold">{store.rating}</p>
                  </div>
                  <p className="text-xs text-gray-500">Rating</p>
                </div>
              </div>
              <div className="flex gap-2 mt-4">
                <button className="flex-1 py-2 text-sm font-medium text-[#009f9d] border border-[#009f9d] rounded-lg hover:bg-[#009f9d] hover:text-white transition-all">
                  View Store
                </button>
                <button className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50">
                  <MoreHorizontal className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

import { useState } from 'react';

function OrdersPage() {
  const { orders } = useStore();
  const [statusFilter, setStatusFilter] = useState('all');

  const filtered = statusFilter === 'all' ? orders : orders.filter(o => o.status === statusFilter);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Orders Management</h1>
        <p className="text-gray-500">Track and manage all platform orders</p>
      </div>

      <div className="flex gap-2 flex-wrap">
        {['all', 'pending', 'processing', 'shipped', 'delivered', 'cancelled'].map((status) => (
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
                <th className="text-left text-xs font-medium text-gray-500 uppercase px-6 py-3">Store</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase px-6 py-3">Items</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase px-6 py-3">Total</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase px-6 py-3">Payment</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase px-6 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 text-sm font-medium">{order.id}</td>
                  <td className="px-6 py-4 text-sm">{order.customer}</td>
                  <td className="px-6 py-4 text-sm">{order.storeName}</td>
                  <td className="px-6 py-4 text-sm">{order.items}</td>
                  <td className="px-6 py-4 text-sm font-medium">OMR {order.total.toFixed(2)}</td>
                  <td className="px-6 py-4 text-sm">{order.payment}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${
                      order.status === 'delivered' ? 'bg-green-50 text-green-700' :
                      order.status === 'processing' ? 'bg-blue-50 text-blue-700' :
                      order.status === 'shipped' ? 'bg-purple-50 text-purple-700' :
                      order.status === 'pending' ? 'bg-yellow-50 text-yellow-700' :
                      'bg-red-50 text-red-700'
                    }`}>
                      {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </span>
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

function UsersPage() {
  const users = [
    { id: 1, name: 'Ahmed Al-Rashdi', email: 'ahmed@example.com', role: 'Customer', stores: 0, orders: 12, joinDate: '2024-01-15' },
    { id: 2, name: 'Fatima Al-Balushi', email: 'fatima@example.com', role: 'Merchant', stores: 1, orders: 0, joinDate: '2024-02-20' },
    { id: 3, name: 'Khalid Al-Harthi', email: 'khalid@example.com', role: 'Customer', stores: 0, orders: 8, joinDate: '2024-03-10' },
    { id: 4, name: 'Mariam Al-Saadi', email: 'mariam@example.com', role: 'Merchant', stores: 1, orders: 0, joinDate: '2024-04-05' },
    { id: 5, name: 'Yousuf Al-Amri', email: 'yousuf@example.com', role: 'Customer', stores: 0, orders: 25, joinDate: '2024-05-12' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Users Management</h1>
        <p className="text-gray-500">Manage all platform users</p>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left text-xs font-medium text-gray-500 uppercase px-6 py-3">User</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase px-6 py-3">Role</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase px-6 py-3">Stores</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase px-6 py-3">Orders</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase px-6 py-3">Joined</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase px-6 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {users.map((u) => (
                <tr key={u.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 bg-[#009f9d] rounded-full flex items-center justify-center text-white font-semibold text-sm">
                        {u.name[0]}
                      </div>
                      <div>
                        <p className="text-sm font-medium">{u.name}</p>
                        <p className="text-xs text-gray-500">{u.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                      u.role === 'Merchant' ? 'bg-[#009f9d]/10 text-[#009f9d]' : 'bg-gray-100 text-gray-700'
                    }`}>
                      {u.role}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm">{u.stores}</td>
                  <td className="px-6 py-4 text-sm">{u.orders}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">{u.joinDate}</td>
                  <td className="px-6 py-4">
                    <button className="p-2 hover:bg-gray-100 rounded-lg">
                      <MoreHorizontal className="w-4 h-4 text-gray-400" />
                    </button>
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

function SubscriptionsPage() {
  const plans = [
    { name: 'Basic', price: '5 OMR', vendors: 850, commission: '5%', color: '#8b8f18' },
    { name: 'Pro', price: '15 OMR', vendors: 420, commission: '3%', color: '#009f9d' },
    { name: 'Premium', price: '30 OMR', vendors: 180, commission: '0%', color: '#1a1a1a' },
  ];

  const revenueByPlan = [
    { name: 'Basic', revenue: 4250, vendors: 850 },
    { name: 'Pro', revenue: 6300, vendors: 420 },
    { name: 'Premium', revenue: 5400, vendors: 180 },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Subscriptions</h1>
        <p className="text-gray-500">Manage subscription plans and revenue</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {plans.map((plan) => (
          <div key={plan.name} className="bg-white rounded-xl p-6 border border-gray-100">
            <div className="w-12 h-12 rounded-lg mb-4" style={{ backgroundColor: plan.color + '20' }}>
              <CreditCard className="w-6 h-6 m-3" style={{ color: plan.color }} />
            </div>
            <h3 className="text-xl font-bold mb-1">{plan.name}</h3>
            <p className="text-2xl font-bold mb-4">{plan.price}<span className="text-sm font-normal text-gray-500">/mo</span></p>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Vendors</span>
                <span className="font-medium">{plan.vendors}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Commission</span>
                <span className="font-medium">{plan.commission}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl p-6 border border-gray-100">
        <h3 className="font-semibold mb-6">Revenue by Plan</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={revenueByPlan}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="revenue" fill="#009f9d" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function AnalyticsPage() {
  const trafficData = [
    { day: 'Mon', visitors: 1200, pageViews: 3500 },
    { day: 'Tue', visitors: 1800, pageViews: 5200 },
    { day: 'Wed', visitors: 1500, pageViews: 4100 },
    { day: 'Thu', visitors: 2200, pageViews: 6800 },
    { day: 'Fri', visitors: 2800, pageViews: 8500 },
    { day: 'Sat', visitors: 3200, pageViews: 10200 },
    { day: 'Sun', visitors: 2600, pageViews: 7800 },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Analytics</h1>
        <p className="text-gray-500">Detailed platform performance metrics</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-5 border border-gray-100">
          <div className="flex items-center gap-2 mb-2">
            <Eye className="w-4 h-4 text-[#009f9d]" />
            <span className="text-xs text-gray-500">Page Views</span>
          </div>
          <p className="text-2xl font-bold">48.2K</p>
          <p className="text-xs text-[#009f9d]">+12.5% vs last week</p>
        </div>
        <div className="bg-white rounded-xl p-5 border border-gray-100">
          <div className="flex items-center gap-2 mb-2">
            <Users className="w-4 h-4 text-[#009f9d]" />
            <span className="text-xs text-gray-500">Unique Visitors</span>
          </div>
          <p className="text-2xl font-bold">15.3K</p>
          <p className="text-xs text-[#009f9d]">+8.2% vs last week</p>
        </div>
        <div className="bg-white rounded-xl p-5 border border-gray-100">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-4 h-4 text-[#009f9d]" />
            <span className="text-xs text-gray-500">Conversion Rate</span>
          </div>
          <p className="text-2xl font-bold">3.24%</p>
          <p className="text-xs text-[#009f9d]">+0.4% vs last week</p>
        </div>
        <div className="bg-white rounded-xl p-5 border border-gray-100">
          <div className="flex items-center gap-2 mb-2">
            <Clock className="w-4 h-4 text-[#009f9d]" />
            <span className="text-xs text-gray-500">Avg. Session</span>
          </div>
          <p className="text-2xl font-bold">4m 32s</p>
          <p className="text-xs text-red-500">-12s vs last week</p>
        </div>
      </div>

      <div className="bg-white rounded-xl p-6 border border-gray-100">
        <h3 className="font-semibold mb-6">Traffic Overview</h3>
        <ResponsiveContainer width="100%" height={350}>
          <LineChart data={trafficData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="visitors" stroke="#009f9d" strokeWidth={2} dot={{ r: 4 }} />
            <Line type="monotone" dataKey="pageViews" stroke="#e5e91e" strokeWidth={2} dot={{ r: 4 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="text-gray-500">Platform configuration and preferences</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-6 border border-gray-100">
          <h3 className="font-semibold mb-4">General Settings</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Platform Name</label>
              <input type="text" defaultValue="بسطة" className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#009f9d]" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Default Currency</label>
              <select className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#009f9d]">
                <option>OMR (Omani Rial)</option>
                <option>USD (US Dollar)</option>
                <option>AED (UAE Dirham)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Default Language</label>
              <select className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#009f9d]">
                <option>Arabic</option>
                <option>English</option>
                <option>Both (RTL)</option>
              </select>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-100">
          <h3 className="font-semibold mb-4">Payment Settings</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <CreditCard className="w-5 h-5 text-[#009f9d]" />
                <span className="text-sm font-medium">Stripe</span>
              </div>
              <span className="px-2 py-1 bg-green-50 text-green-700 text-xs rounded-full">Active</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <CreditCard className="w-5 h-5 text-blue-600" />
                <span className="text-sm font-medium">PayPal</span>
              </div>
              <span className="px-2 py-1 bg-green-50 text-green-700 text-xs rounded-full">Active</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <DollarSign className="w-5 h-5 text-green-600" />
                <span className="text-sm font-medium">Cash on Delivery</span>
              </div>
              <span className="px-2 py-1 bg-green-50 text-green-700 text-xs rounded-full">Active</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AdminDashboard() {
  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useStore();

  useEffect(() => {
    if (!isAuthenticated || user?.role !== 'admin') {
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
            <Route path="/stores" element={<StoresPage />} />
            <Route path="/orders" element={<OrdersPage />} />
            <Route path="/users" element={<UsersPage />} />
            <Route path="/subscriptions" element={<SubscriptionsPage />} />
            <Route path="/analytics" element={<AnalyticsPage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}
