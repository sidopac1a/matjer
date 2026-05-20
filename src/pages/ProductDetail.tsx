import { useParams, useNavigate } from 'react-router-dom';
import { ShoppingBag, Star, ArrowLeft, Heart, Share2, Minus, Plus, Truck, Shield, Clock, ChevronRight, MapPin } from 'lucide-react';
import { useStore } from '../stores/useStore';
import { useState } from 'react';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, addToCart } = useStore();
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [activeTab, setActiveTab] = useState<'description' | 'reviews' | 'shipping'>('description');

  const product = products.find(p => p.id === id);
  const relatedProducts = products.filter(p => p.category === product?.category && p.id !== id).slice(0, 4);

  if (!product) {
    return (
      <div className="min-h-screen bg-[#f1f1f1] flex items-center justify-center">
        <div className="text-center">
          <ShoppingBag className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-500">Product not found</h2>
          <button onClick={() => navigate('/')} className="mt-4 text-[#009f9d] hover:underline">Back to Home</button>
        </div>
      </div>
    );
  }

  const reviews = [
    { name: 'Ahmed Al-Rashdi', rating: 5, date: '2024-12-10', comment: 'Excellent quality! Will definitely order again.' },
    { name: 'Fatima Al-Balushi', rating: 4, date: '2024-12-08', comment: 'Good product, fast delivery. Recommended!' },
    { name: 'Khalid Al-Harthi', rating: 5, date: '2024-12-05', comment: 'The best quality I have found in Muscat.' },
  ];

  return (
    <div className="min-h-screen bg-[#f1f1f1]">
      {/* Top Navigation */}
      <div className="bg-white border-b border-gray-100 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <button 
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-gray-600 hover:text-[#1a1a1a] transition-colors"
          >
            <ArrowLeft className="w-5 h-5" /> Back
          </button>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#009f9d] rounded-lg flex items-center justify-center">
              <ShoppingBag className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-[#009f9d]">بسطة</span>
          </div>
          <button 
            onClick={() => navigate('/cart')}
            className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ShoppingBag className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
          <button onClick={() => navigate('/')} className="hover:text-[#009f9d]">Home</button>
          <ChevronRight className="w-4 h-4" />
          <button onClick={() => navigate(`/store/${product.storeId}`)} className="hover:text-[#009f9d]">{product.storeName}</button>
          <ChevronRight className="w-4 h-4" />
          <span className="text-[#1a1a1a]">{product.name}</span>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Product Image */}
          <div className="space-y-4">
            <div className="bg-white rounded-2xl overflow-hidden border border-gray-100">
              <img src={product.image} alt={product.name} className="w-full aspect-square object-cover" />
            </div>
            <div className="grid grid-cols-4 gap-3">
              {[product.image, product.image, product.image, product.image].map((img, i) => (
                <div key={i} className={`bg-white rounded-xl overflow-hidden border-2 cursor-pointer ${i === 0 ? 'border-[#009f9d]' : 'border-gray-100'}`}>
                  <img src={img} alt="" className="w-full aspect-square object-cover" />
                </div>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="px-3 py-1 bg-[#009f9d]/10 text-[#009f9d] text-xs font-medium rounded-full">{product.category}</span>
                <span className="px-3 py-1 bg-green-50 text-green-700 text-xs font-medium rounded-full">{product.stock > 0 ? 'In Stock' : 'Out of Stock'}</span>
              </div>
              <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className={`w-4 h-4 ${star <= Math.floor(product.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} />
                  ))}
                  <span className="text-sm text-gray-600 ml-1">{product.rating} ({product.reviews} reviews)</span>
                </div>
              </div>
            </div>

            <div className="border-t border-b border-gray-200 py-4">
              <p className="text-4xl font-bold text-[#009f9d]">OMR {product.price.toFixed(2)}</p>
              <p className="text-sm text-gray-500 mt-1">Tax included. Shipping calculated at checkout.</p>
            </div>

            {/* Quantity */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Quantity</label>
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 border border-gray-200 rounded-lg flex items-center justify-center hover:bg-gray-50 transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-12 text-center font-semibold">{quantity}</span>
                <button 
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  className="w-10 h-10 border border-gray-200 rounded-lg flex items-center justify-center hover:bg-gray-50 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
                <span className="text-sm text-gray-500 ml-2">{product.stock} available</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <button 
                onClick={() => {
                  for (let i = 0; i < quantity; i++) addToCart(product);
                }}
                className="flex-1 py-4 bg-[#009f9d] text-white font-semibold rounded-xl hover:bg-[#008b89] transition-all flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-5 h-5" /> Add to Cart
              </button>
              <button 
                onClick={() => setIsWishlisted(!isWishlisted)}
                className="w-14 h-14 border border-gray-200 rounded-xl flex items-center justify-center hover:bg-red-50 hover:border-red-200 transition-all"
              >
                <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-red-500 text-red-500' : 'text-gray-400'}`} />
              </button>
              <button className="w-14 h-14 border border-gray-200 rounded-xl flex items-center justify-center hover:bg-gray-50 transition-all">
                <Share2 className="w-5 h-5 text-gray-400" />
              </button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4">
              <div className="flex flex-col items-center gap-2 p-4 bg-white rounded-xl border border-gray-100">
                <Truck className="w-6 h-6 text-[#009f9d]" />
                <span className="text-xs text-gray-600 text-center">Fast Delivery</span>
              </div>
              <div className="flex flex-col items-center gap-2 p-4 bg-white rounded-xl border border-gray-100">
                <Shield className="w-6 h-6 text-[#009f9d]" />
                <span className="text-xs text-gray-600 text-center">Secure Payment</span>
              </div>
              <div className="flex flex-col items-center gap-2 p-4 bg-white rounded-xl border border-gray-100">
                <Clock className="w-6 h-6 text-[#009f9d]" />
                <span className="text-xs text-gray-600 text-center">24h Support</span>
              </div>
            </div>

            {/* Store Info */}
            <div className="bg-white rounded-xl p-5 border border-gray-100">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#009f9d] rounded-lg flex items-center justify-center text-white font-semibold text-sm">
                    {product.storeName[0]}
                  </div>
                  <div>
                    <p className="font-semibold text-sm">{product.storeName}</p>
                    <p className="text-xs text-gray-500 flex items-center gap-1"><MapPin className="w-3 h-3" /> Muscat, Oman</p>
                  </div>
                </div>
                <button 
                  onClick={() => navigate(`/store/${product.storeId}`)}
                  className="px-4 py-2 border border-[#009f9d] text-[#009f9d] rounded-lg text-sm hover:bg-[#009f9d] hover:text-white transition-all"
                >
                  Visit Store
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-12">
          <div className="flex gap-6 border-b border-gray-200">
            {(['description', 'reviews', 'shipping'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-4 text-sm font-medium transition-all ${
                  activeTab === tab ? 'text-[#009f9d] border-b-2 border-[#009f9d]' : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          <div className="py-6">
            {activeTab === 'description' && (
              <div className="max-w-2xl">
                <p className="text-gray-600 leading-relaxed">
                  {product.description || `Premium quality ${product.name} sourced directly from the finest producers in Oman. 
                  This product represents the rich cultural heritage and craftsmanship that Oman is known for worldwide.
                  Each item is carefully selected and quality-checked to ensure the highest standards.`}
                </p>
                <div className="mt-6 space-y-3">
                  <h4 className="font-semibold">Product Details</h4>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex justify-between py-2 border-b border-gray-100"><span className="text-gray-500">Category</span><span>{product.category}</span></div>
                    <div className="flex justify-between py-2 border-b border-gray-100"><span className="text-gray-500">SKU</span><span>BST-{product.id}-OM</span></div>
                    <div className="flex justify-between py-2 border-b border-gray-100"><span className="text-gray-500">Stock</span><span>{product.stock} units</span></div>
                    <div className="flex justify-between py-2 border-b border-gray-100"><span className="text-gray-500">Weight</span><span>500g</span></div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="max-w-2xl space-y-4">
                {reviews.map((review, i) => (
                  <div key={i} className="bg-white rounded-xl p-5 border border-gray-100">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-[#009f9d] rounded-full flex items-center justify-center text-white font-semibold text-sm">
                          {review.name[0]}
                        </div>
                        <div>
                          <p className="font-semibold text-sm">{review.name}</p>
                          <p className="text-xs text-gray-500">{review.date}</p>
                        </div>
                      </div>
                      <div className="flex">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star key={star} className={`w-4 h-4 ${star <= review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} />
                        ))}
                      </div>
                    </div>
                    <p className="text-gray-600 text-sm">{review.comment}</p>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'shipping' && (
              <div className="max-w-2xl space-y-4">
                <div className="bg-white rounded-xl p-5 border border-gray-100">
                  <div className="flex items-center gap-3 mb-3">
                    <Truck className="w-5 h-5 text-[#009f9d]" />
                    <h4 className="font-semibold">Delivery Information</h4>
                  </div>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between py-2 border-b border-gray-100"><span className="text-gray-500">Delivery Time</span><span>2-3 business days</span></div>
                    <div className="flex justify-between py-2 border-b border-gray-100"><span className="text-gray-500">Delivery Cost</span><span>OMR 2.00 (Free over OMR 20)</span></div>
                    <div className="flex justify-between py-2 border-b border-gray-100"><span className="text-gray-500">Delivery Areas</span><span>All governorates of Oman</span></div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-12">
            <h2 className="text-2xl font-bold mb-6">Related Products</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((rp) => (
                <div key={rp.id} className="bg-white rounded-xl overflow-hidden border border-gray-100 hover:shadow-lg transition-all">
                  <img 
                    src={rp.image} 
                    alt={rp.name} 
                    className="w-full aspect-square object-cover cursor-pointer"
                    onClick={() => navigate(`/product/${rp.id}`)}
                  />
                  <div className="p-4">
                    <h3 
                      className="font-semibold text-sm mb-1 cursor-pointer hover:text-[#009f9d]"
                      onClick={() => navigate(`/product/${rp.id}`)}
                    >
                      {rp.name}
                    </h3>
                    <div className="flex items-center justify-between mt-2">
                      <span className="font-bold text-[#009f9d]">OMR {rp.price.toFixed(2)}</span>
                      <button 
                        onClick={() => addToCart(rp)}
                        className="px-3 py-1.5 bg-[#1a1a1a] text-white rounded-lg text-xs hover:bg-[#009f9d] transition-all"
                      >
                        Add
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
