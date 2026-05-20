import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'merchant' | 'customer';
  avatar?: string;
  phone?: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  storeId: string;
  storeName: string;
  rating: number;
  reviews: number;
  stock: number;
  description?: string;
}

export interface Store {
  id: string;
  name: string;
  slug: string;
  logo: string;
  banner: string;
  category: string;
  rating: number;
  products: number;
  sales: number;
  status: 'active' | 'pending' | 'suspended';
  joinDate: string;
  description?: string;
}

export interface Order {
  id: string;
  customer: string;
  storeId: string;
  storeName: string;
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  date: string;
  items: number;
  payment: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

interface AppState {
  // Auth
  user: User | null;
  isAuthenticated: boolean;
  login: (user: User) => void;
  logout: () => void;
  
  // UI
  sidebarOpen: boolean;
  toggleSidebar: () => void;
  darkMode: boolean;
  toggleDarkMode: () => void;
  activePage: string;
  setActivePage: (page: string) => void;
  
  // Cart
  cart: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  cartTotal: () => number;
  
  // Mock data
  stores: Store[];
  products: Product[];
  orders: Order[];
}

const mockStores: Store[] = [
  { id: '1', name: 'مسقط الذهبية', slug: 'golden-muscat', logo: '/images/hero-1.jpg', banner: '/images/hero-1.jpg', category: 'تمور', rating: 4.8, products: 45, sales: 1250, status: 'active', joinDate: '2024-01-15', description: 'أجود أنواع التمور العمانية' },
  { id: '2', name: 'Salwa Delights', slug: 'salwa-delights', logo: '/images/hero-2.jpg', banner: '/images/hero-2.jpg', category: 'حلويات', rating: 4.6, products: 32, sales: 890, status: 'active', joinDate: '2024-02-20', description: 'Traditional Omani Halwa' },
  { id: '3', name: 'Luban House', slug: 'luban-house', logo: '/images/hero-3.jpg', banner: '/images/hero-3.jpg', category: 'بخور', rating: 4.9, products: 28, sales: 2100, status: 'active', joinDate: '2024-03-10', description: 'Premium Frankincense' },
  { id: '4', name: 'Khanjar Crafts', slug: 'khanjar-crafts', logo: '/images/hero-4.jpg', banner: '/images/hero-4.jpg', category: 'حرف', rating: 4.7, products: 15, sales: 450, status: 'active', joinDate: '2024-04-05', description: 'Traditional Omani Daggers' },
  { id: '5', name: 'Dallah Coffee', slug: 'dallah-coffee', logo: '/images/hero-5.jpg', banner: '/images/hero-5.jpg', category: 'قهوة', rating: 4.5, products: 22, sales: 780, status: 'pending', joinDate: '2024-05-12' },
  { id: '6', name: 'Omani Rugs', slug: 'omani-rugs', logo: '/images/hero-6.jpg', banner: '/images/hero-6.jpg', category: 'سجاد', rating: 4.8, products: 38, sales: 560, status: 'active', joinDate: '2024-06-01' },
  { id: '7', name: 'Tech Oman', slug: 'tech-oman', logo: '/images/hero-7.jpg', banner: '/images/hero-7.jpg', category: 'إلكترونيات', rating: 4.3, products: 120, sales: 3200, status: 'active', joinDate: '2024-06-15' },
  { id: '8', name: 'Fresh Market', slug: 'fresh-market', logo: '/images/hero-8.jpg', banner: '/images/hero-8.jpg', category: 'خضروات', rating: 4.6, products: 85, sales: 4500, status: 'active', joinDate: '2024-07-01' },
];

const mockProducts: Product[] = [
  { id: '1', name: 'تمور خلاص عمانية فاخرة', price: 12.5, image: '/images/hero-1.jpg', category: 'تمور', storeId: '1', storeName: 'مسقط الذهبية', rating: 4.9, reviews: 234, stock: 150 },
  { id: '2', name: 'حلوى عمانية تقليدية', price: 8.0, image: '/images/hero-2.jpg', category: 'حلويات', storeId: '2', storeName: 'Salwa Delights', rating: 4.7, reviews: 189, stock: 80 },
  { id: '3', name: 'لبان عماني بخور', price: 25.0, image: '/images/hero-3.jpg', category: 'بخور', storeId: '3', storeName: 'Luban House', rating: 4.9, reviews: 567, stock: 200 },
  { id: '4', name: 'خنجر عماني فضي', price: 150.0, image: '/images/hero-4.jpg', category: 'حرف', storeId: '4', storeName: 'Khanjar Crafts', rating: 4.8, reviews: 45, stock: 12 },
  { id: '5', name: 'دلة قهوة عمانية', price: 35.0, image: '/images/hero-5.jpg', category: 'قهوة', storeId: '5', storeName: 'Dallah Coffee', rating: 4.6, reviews: 123, stock: 30 },
  { id: '6', name: 'سجاد عماني يدوي', price: 200.0, image: '/images/hero-6.jpg', category: 'سجاد', storeId: '6', storeName: 'Omani Rugs', rating: 4.8, reviews: 89, stock: 8 },
  { id: '7', name: 'سماعات لاسلكية', price: 45.0, image: '/images/hero-7.jpg', category: 'إلكترونيات', storeId: '7', storeName: 'Tech Oman', rating: 4.4, reviews: 312, stock: 50 },
  { id: '8', name: 'خضروات طازجة عضوية', price: 5.5, image: '/images/hero-8.jpg', category: 'خضروات', storeId: '8', storeName: 'Fresh Market', rating: 4.7, reviews: 456, stock: 100 },
  { id: '9', name: 'عطر عود فاخر', price: 85.0, image: '/images/vendor-1.jpg', category: 'عطور', storeId: '1', storeName: 'مسقط الذهبية', rating: 4.9, reviews: 178, stock: 25 },
  { id: '10', name: 'مجوهرات فضية عمانية', price: 120.0, image: '/images/vendor-2.jpg', category: 'مجوهرات', storeId: '4', storeName: 'Khanjar Crafts', rating: 4.7, reviews: 67, stock: 15 },
  { id: '11', name: 'فخار عماني تقليدي', price: 55.0, image: '/images/vendor-3.jpg', category: 'فخار', storeId: '6', storeName: 'Omani Rugs', rating: 4.6, reviews: 94, stock: 20 },
  { id: '12', name: 'قهوة عربية مختصة', price: 18.0, image: '/images/vendor-4.jpg', category: 'قهوة', storeId: '5', storeName: 'Dallah Coffee', rating: 4.8, reviews: 145, stock: 40 },
];

const mockOrders: Order[] = [
  { id: 'ORD-001', customer: 'Ahmed Al-Rashdi', storeId: '1', storeName: 'مسقط الذهبية', total: 37.5, status: 'delivered', date: '2024-12-15', items: 3, payment: 'بطاقة ائتمان' },
  { id: 'ORD-002', customer: 'Fatima Al-Balushi', storeId: '2', storeName: 'Salwa Delights', total: 24.0, status: 'processing', date: '2024-12-16', items: 2, payment: 'كاش' },
  { id: 'ORD-003', customer: 'Khalid Al-Harthi', storeId: '3', storeName: 'Luban House', total: 75.0, status: 'shipped', date: '2024-12-17', items: 1, payment: 'PayPal' },
  { id: 'ORD-004', customer: 'Mariam Al-Saadi', storeId: '4', storeName: 'Khanjar Crafts', total: 150.0, status: 'pending', date: '2024-12-18', items: 1, payment: 'بطاقة ائتمان' },
  { id: 'ORD-005', customer: 'Yousuf Al-Amri', storeId: '7', storeName: 'Tech Oman', total: 90.0, status: 'delivered', date: '2024-12-14', items: 2, payment: 'Stripe' },
  { id: 'ORD-006', customer: 'Aisha Al-Maskari', storeId: '8', storeName: 'Fresh Market', total: 22.0, status: 'processing', date: '2024-12-19', items: 4, payment: 'كاش' },
];

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      login: (user) => set({ user, isAuthenticated: true }),
      logout: () => set({ user: null, isAuthenticated: false }),
      
      sidebarOpen: true,
      toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
      darkMode: false,
      toggleDarkMode: () => set((state) => ({ darkMode: !state.darkMode })),
      activePage: 'dashboard',
      setActivePage: (page) => set({ activePage: page }),
      
      cart: [],
      addToCart: (product) => set((state) => {
        const existing = state.cart.find((item) => item.product.id === product.id);
        if (existing) {
          return {
            cart: state.cart.map((item) =>
              item.product.id === product.id
                ? { ...item, quantity: item.quantity + 1 }
                : item
            ),
          };
        }
        return { cart: [...state.cart, { product, quantity: 1 }] };
      }),
      removeFromCart: (productId) =>
        set((state) => ({
          cart: state.cart.filter((item) => item.product.id !== productId),
        })),
      updateQuantity: (productId, quantity) =>
        set((state) => ({
          cart: quantity <= 0
            ? state.cart.filter((item) => item.product.id !== productId)
            : state.cart.map((item) =>
                item.product.id === productId ? { ...item, quantity } : item
              ),
        })),
      clearCart: () => set({ cart: [] }),
      cartTotal: () => {
        const state = get();
        return state.cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
      },
      
      stores: mockStores,
      products: mockProducts,
      orders: mockOrders,
    }),
    {
      name: 'basta-store',
      partialize: (state) => ({ user: state.user, isAuthenticated: state.isAuthenticated, darkMode: state.darkMode, cart: state.cart }),
    }
  )
);
