import { useNavigate } from 'react-router-dom';
import { ShoppingBag, Minus, Plus, Trash2, ArrowLeft, ArrowRight, Tag, XCircle } from 'lucide-react';
import { useStore } from '../stores/useStore';
import { useState } from 'react';

export default function CartPage() {
  const navigate = useNavigate();
  const { cart, removeFromCart, updateQuantity, cartTotal, clearCart } = useStore();
  const [couponCode, setCouponCode] = useState('');
  const [couponApplied, setCouponApplied] = useState(false);

  const subtotal = cartTotal();
  const discount = couponApplied ? subtotal * 0.1 : 0;
  const shipping = subtotal > 20 ? 0 : 2;
  const total = subtotal - discount + shipping;

  const applyCoupon = () => {
    if (couponCode.toLowerCase() === 'welcome20' || couponCode.toLowerCase() === 'oman15') {
      setCouponApplied(true);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-[#f1f1f1]">
        <div className="bg-white border-b border-gray-100 sticky top-0 z-30">
          <div className="max-w-7xl mx-auto px-6 py-4">
            <button 
              onClick={() => navigate('/')}
              className="flex items-center gap-2 text-gray-600 hover:text-[#1a1a1a] transition-colors"
            >
              <ArrowLeft className="w-5 h-5" /> Back to Shopping
            </button>
          </div>
        </div>
        <div className="flex flex-col items-center justify-center py-32">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-6">
            <ShoppingBag className="w-12 h-12 text-gray-400" />
          </div>
          <h2 className="text-2xl font-bold mb-2">Your Cart is Empty</h2>
          <p className="text-gray-500 mb-8">Looks like you haven&apos;t added anything yet.</p>
          <button 
            onClick={() => navigate('/')}
            className="px-8 py-3 bg-[#009f9d] text-white font-semibold rounded-xl hover:bg-[#008b89] transition-all"
          >
            Start Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f1f1f1]">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <button 
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-gray-600 hover:text-[#1a1a1a] transition-colors"
          >
            <ArrowLeft className="w-5 h-5" /> Continue Shopping
          </button>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#009f9d] rounded-lg flex items-center justify-center">
              <ShoppingBag className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-[#009f9d]">بسطة</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <h1 className="text-3xl font-bold mb-8">Shopping Cart ({cart.length} items)</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => (
              <div key={item.product.id} className="bg-white rounded-xl p-4 border border-gray-100 flex gap-4">
                <img 
                  src={item.product.image} 
                  alt={item.product.name} 
                  className="w-24 h-24 rounded-lg object-cover flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 
                        className="font-semibold hover:text-[#009f9d] cursor-pointer transition-colors"
                        onClick={() => navigate(`/product/${item.product.id}`)}
                      >
                        {item.product.name}
                      </h3>
                      <p className="text-sm text-gray-500">{item.product.storeName}</p>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.product.id)}
                      className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all flex-shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        className="w-8 h-8 border border-gray-200 rounded-lg flex items-center justify-center hover:bg-gray-50"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-8 text-center font-semibold">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        className="w-8 h-8 border border-gray-200 rounded-lg flex items-center justify-center hover:bg-gray-50"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <p className="font-bold text-lg">OMR {(item.product.price * item.quantity).toFixed(2)}</p>
                  </div>
                </div>
              </div>
            ))}

            <button 
              onClick={clearCart}
              className="text-sm text-red-500 hover:text-red-700 transition-colors flex items-center gap-1"
            >
              <XCircle className="w-4 h-4" /> Clear Cart
            </button>
          </div>

          {/* Order Summary */}
          <div className="space-y-4">
            <div className="bg-white rounded-xl p-6 border border-gray-100">
              <h2 className="text-lg font-bold mb-4">Order Summary</h2>
              
              {/* Coupon */}
              <div className="flex gap-2 mb-6">
                <div className="relative flex-1">
                  <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    placeholder="Coupon code"
                    className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#009f9d]"
                  />
                </div>
                <button 
                  onClick={applyCoupon}
                  className="px-4 py-2.5 bg-[#009f9d] text-white rounded-lg text-sm font-medium hover:bg-[#008b89] transition-all"
                >
                  Apply
                </button>
              </div>
              {couponApplied && (
                <div className="mb-4 p-2 bg-green-50 text-green-700 text-sm rounded-lg flex items-center justify-between">
                  <span>Coupon applied: 10% off</span>
                  <button onClick={() => setCouponApplied(false)}><XCircle className="w-4 h-4" /></button>
                </div>
              )}

              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Subtotal</span>
                  <span className="font-medium">OMR {subtotal.toFixed(2)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Discount</span>
                    <span className="font-medium">-OMR {discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-gray-500">Shipping</span>
                  <span className="font-medium">{shipping === 0 ? 'Free' : `OMR ${shipping.toFixed(2)}`}</span>
                </div>
                <div className="border-t pt-3 flex justify-between">
                  <span className="font-semibold">Total</span>
                  <span className="text-xl font-bold text-[#009f9d]">OMR {total.toFixed(2)}</span>
                </div>
              </div>

              <button 
                onClick={() => navigate('/checkout')}
                className="w-full mt-6 py-3.5 bg-[#009f9d] text-white font-semibold rounded-xl hover:bg-[#008b89] transition-all flex items-center justify-center gap-2"
              >
                Proceed to Checkout <ArrowRight className="w-5 h-5" />
              </button>

              <p className="text-xs text-gray-500 text-center mt-3">
                Free shipping on orders over OMR 20
              </p>
            </div>

            {/* Payment Methods */}
            <div className="bg-white rounded-xl p-6 border border-gray-100">
              <h3 className="font-semibold text-sm mb-3">We Accept</h3>
              <div className="flex gap-3">
                <div className="px-3 py-1.5 bg-gray-50 rounded-lg text-xs font-medium">Visa</div>
                <div className="px-3 py-1.5 bg-gray-50 rounded-lg text-xs font-medium">Mastercard</div>
                <div className="px-3 py-1.5 bg-gray-50 rounded-lg text-xs font-medium">PayPal</div>
                <div className="px-3 py-1.5 bg-gray-50 rounded-lg text-xs font-medium">Cash</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
