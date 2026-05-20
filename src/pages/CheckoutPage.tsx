import { useNavigate } from 'react-router-dom';
import { ShoppingBag, CheckCircle, CreditCard, MapPin, Truck, ArrowLeft, Lock } from 'lucide-react';
import { useStore } from '../stores/useStore';
import { useState } from 'react';

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { cart, cartTotal, clearCart } = useStore();
  const [step, setStep] = useState<'shipping' | 'payment' | 'confirm'>('shipping');
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'paypal' | 'cod'>('card');

  const subtotal = cartTotal();
  const shipping = subtotal > 20 ? 0 : 2;
  const total = subtotal + shipping;

  if (cart.length === 0 && !orderPlaced) {
    navigate('/cart');
    return null;
  }

  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-[#f1f1f1] flex items-center justify-center p-4">
        <div className="text-center max-w-md">
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-12 h-12 text-green-600" />
          </div>
          <h1 className="text-3xl font-bold mb-2">Order Confirmed!</h1>
          <p className="text-gray-600 mb-2">Thank you for your purchase.</p>
          <p className="text-sm text-gray-500 mb-8">Order #BST-{Date.now().toString().slice(-6)}</p>
          <div className="space-y-3">
            <button 
              onClick={() => navigate('/')}
              className="w-full py-3 bg-[#009f9d] text-white font-semibold rounded-xl hover:bg-[#008b89] transition-all"
            >
              Continue Shopping
            </button>
            <button 
              onClick={() => navigate('/dashboard/merchant/orders')}
              className="w-full py-3 border border-gray-200 font-semibold rounded-xl hover:bg-gray-50 transition-all"
            >
              View Orders
            </button>
          </div>
        </div>
      </div>
    );
  }

  const handlePlaceOrder = () => {
    setOrderPlaced(true);
    clearCart();
  };

  return (
    <div className="min-h-screen bg-[#f1f1f1]">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <button 
            onClick={() => navigate('/cart')}
            className="flex items-center gap-2 text-gray-600 hover:text-[#1a1a1a] transition-colors"
          >
            <ArrowLeft className="w-5 h-5" /> Back to Cart
          </button>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#009f9d] rounded-lg flex items-center justify-center">
              <ShoppingBag className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-[#009f9d]">بسطة</span>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-8">
        {/* Progress Steps */}
        <div className="flex items-center justify-center mb-10">
          <div className="flex items-center gap-4">
            <div className={`flex items-center gap-2 ${step === 'shipping' ? 'text-[#009f9d]' : 'text-green-600'}`}>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${step === 'shipping' ? 'bg-[#009f9d] text-white' : 'bg-green-100'}`}>
                {step === 'shipping' ? <MapPin className="w-5 h-5" /> : <CheckCircle className="w-5 h-5" />}
              </div>
              <span className="font-medium hidden sm:block">Shipping</span>
            </div>
            <div className="w-12 h-0.5 bg-gray-200">
              <div className={`h-full transition-all ${step !== 'shipping' ? 'bg-[#009f9d]' : ''}`} style={{ width: step !== 'shipping' ? '100%' : '0%' }} />
            </div>
            <div className={`flex items-center gap-2 ${step === 'payment' ? 'text-[#009f9d]' : step === 'confirm' ? 'text-green-600' : 'text-gray-400'}`}>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${step === 'payment' ? 'bg-[#009f9d] text-white' : step === 'confirm' ? 'bg-green-100' : 'bg-gray-100'}`}>
                {step === 'confirm' ? <CheckCircle className="w-5 h-5" /> : <CreditCard className="w-5 h-5" />}
              </div>
              <span className="font-medium hidden sm:block">Payment</span>
            </div>
            <div className="w-12 h-0.5 bg-gray-200">
              <div className={`h-full transition-all ${step === 'confirm' ? 'bg-[#009f9d]' : ''}`} style={{ width: step === 'confirm' ? '100%' : '0%' }} />
            </div>
            <div className={`flex items-center gap-2 ${step === 'confirm' ? 'text-[#009f9d]' : 'text-gray-400'}`}>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${step === 'confirm' ? 'bg-[#009f9d] text-white' : 'bg-gray-100'}`}>
                <CheckCircle className="w-5 h-5" />
              </div>
              <span className="font-medium hidden sm:block">Confirm</span>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Form */}
          <div className="lg:col-span-2">
            {step === 'shipping' && (
              <div className="bg-white rounded-xl p-6 border border-gray-100 space-y-6">
                <h2 className="text-xl font-bold">Shipping Information</h2>
                
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                    <input type="text" className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#009f9d]" placeholder="Ahmed" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                    <input type="text" className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#009f9d]" placeholder="Al-Rashdi" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input type="email" className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#009f9d]" placeholder="ahmed@example.com" />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                  <input type="tel" className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#009f9d]" placeholder="+968 XXXX XXXX" />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                  <input type="text" className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#009f9d]" placeholder="Street address" />
                </div>

                <div className="grid sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                    <select className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#009f9d]">
                      <option>Muscat</option>
                      <option>Salalah</option>
                      <option>Sohar</option>
                      <option>Nizwa</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Governorate</label>
                    <select className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#009f9d]">
                      <option>Muscat</option>
                      <option>Dhofar</option>
                      <option>Al Batinah</option>
                      <option>Ad Dakhiliyah</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Postal Code</label>
                    <input type="text" className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#009f9d]" placeholder="100" />
                  </div>
                </div>

                <button 
                  onClick={() => setStep('payment')}
                  className="w-full py-3.5 bg-[#009f9d] text-white font-semibold rounded-xl hover:bg-[#008b89] transition-all"
                >
                  Continue to Payment
                </button>
              </div>
            )}

            {step === 'payment' && (
              <div className="bg-white rounded-xl p-6 border border-gray-100 space-y-6">
                <h2 className="text-xl font-bold">Payment Method</h2>

                <div className="space-y-3">
                  <button 
                    onClick={() => setPaymentMethod('card')}
                    className={`w-full flex items-center gap-4 p-4 border-2 rounded-xl transition-all ${paymentMethod === 'card' ? 'border-[#009f9d] bg-[#009f9d]/5' : 'border-gray-200 hover:border-gray-300'}`}
                  >
                    <div className="w-10 h-10 bg-[#009f9d]/10 rounded-lg flex items-center justify-center">
                      <CreditCard className="w-5 h-5 text-[#009f9d]" />
                    </div>
                    <div className="text-left flex-1">
                      <p className="font-semibold">Credit / Debit Card</p>
                      <p className="text-sm text-gray-500">Visa, Mastercard</p>
                    </div>
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'card' ? 'border-[#009f9d]' : 'border-gray-300'}`}>
                      {paymentMethod === 'card' && <div className="w-2.5 h-2.5 bg-[#009f9d] rounded-full" />}
                    </div>
                  </button>

                  <button 
                    onClick={() => setPaymentMethod('paypal')}
                    className={`w-full flex items-center gap-4 p-4 border-2 rounded-xl transition-all ${paymentMethod === 'paypal' ? 'border-[#009f9d] bg-[#009f9d]/5' : 'border-gray-200 hover:border-gray-300'}`}
                  >
                    <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                      <span className="text-blue-600 font-bold text-sm">Pay</span>
                    </div>
                    <div className="text-left flex-1">
                      <p className="font-semibold">PayPal</p>
                      <p className="text-sm text-gray-500">Pay with your PayPal account</p>
                    </div>
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'paypal' ? 'border-[#009f9d]' : 'border-gray-300'}`}>
                      {paymentMethod === 'paypal' && <div className="w-2.5 h-2.5 bg-[#009f9d] rounded-full" />}
                    </div>
                  </button>

                  <button 
                    onClick={() => setPaymentMethod('cod')}
                    className={`w-full flex items-center gap-4 p-4 border-2 rounded-xl transition-all ${paymentMethod === 'cod' ? 'border-[#009f9d] bg-[#009f9d]/5' : 'border-gray-200 hover:border-gray-300'}`}
                  >
                    <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
                      <Truck className="w-5 h-5 text-green-600" />
                    </div>
                    <div className="text-left flex-1">
                      <p className="font-semibold">Cash on Delivery</p>
                      <p className="text-sm text-gray-500">Pay when you receive</p>
                    </div>
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'cod' ? 'border-[#009f9d]' : 'border-gray-300'}`}>
                      {paymentMethod === 'cod' && <div className="w-2.5 h-2.5 bg-[#009f9d] rounded-full" />}
                    </div>
                  </button>
                </div>

                {paymentMethod === 'card' && (
                  <div className="space-y-4 p-4 bg-gray-50 rounded-xl">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Card Number</label>
                      <input type="text" className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#009f9d]" placeholder="1234 5678 9012 3456" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Expiry</label>
                        <input type="text" className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#009f9d]" placeholder="MM/YY" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">CVV</label>
                        <input type="text" className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#009f9d]" placeholder="123" />
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex gap-3">
                  <button 
                    onClick={() => setStep('shipping')}
                    className="flex-1 py-3.5 border border-gray-200 font-semibold rounded-xl hover:bg-gray-50 transition-all"
                  >
                    Back
                  </button>
                  <button 
                    onClick={() => setStep('confirm')}
                    className="flex-1 py-3.5 bg-[#009f9d] text-white font-semibold rounded-xl hover:bg-[#008b89] transition-all"
                  >
                    Review Order
                  </button>
                </div>
              </div>
            )}

            {step === 'confirm' && (
              <div className="bg-white rounded-xl p-6 border border-gray-100 space-y-6">
                <h2 className="text-xl font-bold">Order Confirmation</h2>

                <div className="space-y-4">
                  <div className="p-4 bg-gray-50 rounded-xl">
                    <h3 className="font-semibold text-sm mb-2">Shipping Address</h3>
                    <p className="text-sm text-gray-600">Ahmed Al-Rashdi</p>
                    <p className="text-sm text-gray-600">123 Main Street, Muscat, Oman</p>
                    <p className="text-sm text-gray-600">+968 9123 4567</p>
                  </div>

                  <div className="p-4 bg-gray-50 rounded-xl">
                    <h3 className="font-semibold text-sm mb-2">Payment Method</h3>
                    <p className="text-sm text-gray-600">
                      {paymentMethod === 'card' && 'Credit / Debit Card ending in 3456'}
                      {paymentMethod === 'paypal' && 'PayPal'}
                      {paymentMethod === 'cod' && 'Cash on Delivery'}
                    </p>
                  </div>

                  <div className="p-4 bg-gray-50 rounded-xl">
                    <h3 className="font-semibold text-sm mb-2">Order Items</h3>
                    {cart.map((item) => (
                      <div key={item.product.id} className="flex items-center justify-between py-2">
                        <div className="flex items-center gap-3">
                          <img src={item.product.image} alt="" className="w-10 h-10 rounded-lg object-cover" />
                          <div>
                            <p className="text-sm font-medium">{item.product.name}</p>
                            <p className="text-xs text-gray-500">x{item.quantity}</p>
                          </div>
                        </div>
                        <p className="text-sm font-medium">OMR {(item.product.price * item.quantity).toFixed(2)}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3">
                  <button 
                    onClick={() => setStep('payment')}
                    className="flex-1 py-3.5 border border-gray-200 font-semibold rounded-xl hover:bg-gray-50 transition-all"
                  >
                    Back
                  </button>
                  <button 
                    onClick={handlePlaceOrder}
                    className="flex-1 py-3.5 bg-[#009f9d] text-white font-semibold rounded-xl hover:bg-[#008b89] transition-all flex items-center justify-center gap-2"
                  >
                    <Lock className="w-4 h-4" /> Place Order
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <div className="space-y-4">
            <div className="bg-white rounded-xl p-6 border border-gray-100">
              <h3 className="font-semibold mb-4">Order Summary</h3>
              <div className="space-y-3 mb-4">
                {cart.map((item) => (
                  <div key={item.product.id} className="flex items-center gap-3">
                    <img src={item.product.image} alt="" className="w-12 h-12 rounded-lg object-cover" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{item.product.name}</p>
                      <p className="text-xs text-gray-500">x{item.quantity}</p>
                    </div>
                    <p className="text-sm font-medium">OMR {(item.product.price * item.quantity).toFixed(2)}</p>
                  </div>
                ))}
              </div>
              <div className="border-t pt-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Subtotal</span>
                  <span className="font-medium">OMR {subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Shipping</span>
                  <span className="font-medium">{shipping === 0 ? 'Free' : `OMR ${shipping.toFixed(2)}`}</span>
                </div>
                <div className="border-t pt-2 flex justify-between">
                  <span className="font-semibold">Total</span>
                  <span className="text-xl font-bold text-[#009f9d]">OMR {total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
