import { useParams, useNavigate } from 'react-router-dom';
import { ShoppingBag, Star, Search, ArrowLeft, Heart, MapPin, Phone, Clock } from 'lucide-react';
import { useStore } from '../stores/useStore';
import { useState } from 'react';

export default function Storefront() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { stores, products, addToCart } = useStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [wishlist, setWishlist] = useState<string[]>([]);

  const store = stores.find(s => s.slug === slug) || stores[0];
  const storeProducts = products.filter(p => p.storeId === store.id);
  
  const categories = ['all', ...new Set(storeProducts.map(p => p.category))];
  
  const filtered = storeProducts.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchCategory = selectedCategory === 'all' || p.category === selectedCategory;
    return matchSearch && matchCategory;
  });

  const toggleWishlist = (id: string) => {
    setWishlist(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  return (
    <div className="min-h-screen bg-[#f1f1f1]">
      {/* Store Header Banner */}
      <div className="relative h-64 bg-cover bg-center" style={{ backgroundImage: `url(${store.banner})` }}>
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 flex flex-col justify-end p-6 lg:p-10">
          <button 
            onClick={() => navigate('/')}
            className="absolute top-6 left-6 flex items-center gap-2 text-white/80 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-5 h-5" /> Back
          </button>
          <div className="flex items-end gap-4">
            <img src={store.logo} alt={store.name} className="w-20 h-20 rounded-xl object-cover border-2 border-white shadow-lg" />
            <div className="text-white">
              <h1 className="text-3xl font-bold">{store.name}</h1>
              <div className="flex items-center gap-4 mt-2 text-sm text-white/80">
                <span className="flex items-center gap-1"><Star className="w-4 h-4 fill-yellow-400 text-yellow-400" /> {store.rating}</span>
                <span className="flex items-center gap-1"><ShoppingBag className="w-4 h-4" /> {store.products} products</span>
                <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> Muscat, Oman</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Store Info Bar */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-6 text-sm text-gray-600">
            <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> Open now</span>
            <span className="flex items-center gap-1"><Phone className="w-4 h-4" /> +968 9123 4567</span>
            <span className="flex items-center gap-1"><Star className="w-4 h-4" /> {store.rating} rating</span>
          </div>
          <div className="flex gap-3">
            <button className="px-4 py-2 bg-[#009f9d] text-white rounded-lg text-sm font-medium hover:bg-[#008b89] transition-all">
              Follow Store
            </button>
            <button className="px-4 py-2 border border-gray-200 rounded-lg text-sm hover:bg-gray-50 transition-all">
              Share
            </button>
          </div>
        </div>
      </div>

      {/* Products Section */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Search & Filter */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#009f9d]"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                  selectedCategory === cat ? 'bg-[#009f9d] text-white' : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
                }`}
              >
                {cat === 'all' ? 'All Products' : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((product) => (
            <div key={product.id} className="bg-white rounded-xl overflow-hidden border border-gray-100 hover:shadow-lg transition-all group">
              <div className="relative">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full aspect-square object-cover cursor-pointer"
                  onClick={() => navigate(`/product/${product.id}`)}
                />
                <button 
                  onClick={() => toggleWishlist(product.id)}
                  className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-sm hover:bg-red-50 transition-all"
                >
                  <Heart className={`w-4 h-4 ${wishlist.includes(product.id) ? 'fill-red-500 text-red-500' : 'text-gray-400'}`} />
                </button>
                {product.stock < 20 && (
                  <span className="absolute top-3 left-3 px-2 py-1 bg-red-500 text-white text-xs rounded-lg font-medium">
                    Low Stock
                  </span>
                )}
              </div>
              <div className="p-4">
                <h3 
                  className="font-semibold mb-1 cursor-pointer hover:text-[#009f9d] transition-colors"
                  onClick={() => navigate(`/product/${product.id}`)}
                >
                  {product.name}
                </h3>
                <div className="flex items-center gap-1 mb-3">
                  <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                  <span className="text-xs text-gray-500">{product.rating} ({product.reviews} reviews)</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-[#009f9d]">OMR {product.price.toFixed(2)}</span>
                  <button 
                    onClick={() => addToCart(product)}
                    className="px-4 py-2 bg-[#1a1a1a] text-white rounded-lg text-sm font-medium hover:bg-[#009f9d] transition-all"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <ShoppingBag className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-500">No products found</h3>
            <p className="text-gray-400 mt-2">Try adjusting your search or filter</p>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-[#1a1a1a] text-white py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#009f9d] rounded-lg flex items-center justify-center">
                <ShoppingBag className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold">بسطة</span>
            </div>
            <div className="flex gap-6 text-sm text-gray-400">
              <button onClick={() => navigate('/')} className="hover:text-white transition-colors">Home</button>
              <button onClick={() => navigate('/login')} className="hover:text-white transition-colors">Sign In</button>
              <button onClick={() => navigate('/cart')} className="hover:text-white transition-colors">Cart</button>
            </div>
            <p className="text-sm text-gray-500"> 2025 بسطة. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
