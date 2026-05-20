import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  ShoppingBag, Store, TrendingUp, Users, Package, 
  CreditCard, Headphones, Menu, ChevronRight,
  ArrowRight, Star, Shield, Truck, Zap, Globe, Heart
} from 'lucide-react';
import { useStore } from '../stores/useStore';

const mockStores = [
  { id: '1', name: 'مسقط الذهبية', category: 'تمور' },
  { id: '2', name: 'Salwa Delights', category: 'حلويات' },
  { id: '3', name: 'Luban House', category: 'بخور' },
  { id: '4', name: 'Khanjar Crafts', category: 'حرف' },
  { id: '5', name: 'Dallah Coffee', category: 'قهوة' },
  { id: '6', name: 'Omani Rugs', category: 'سجاد' },
  { id: '7', name: 'Tech Oman', category: 'إلكترونيات' },
  { id: '8', name: 'Fresh Market', category: 'خضروات' },
  { id: '9', name: 'Oman Perfumes', category: 'عطور' },
  { id: '10', name: 'Silver Jewelry', category: 'مجوهرات' },
];

gsap.registerPlugin(ScrollTrigger);

const heroImages = [
  '/images/hero-1.jpg', '/images/hero-2.jpg', '/images/hero-3.jpg', '/images/hero-4.jpg',
  '/images/hero-5.jpg', '/images/hero-6.jpg', '/images/hero-7.jpg', '/images/hero-8.jpg',
  '/images/vendor-1.jpg', '/images/vendor-2.jpg', '/images/vendor-3.jpg', '/images/vendor-4.jpg',
  '/images/hero-1.jpg', '/images/hero-2.jpg', '/images/hero-3.jpg', '/images/hero-4.jpg',
];

const vendorImages = [
  '/images/hero-1.jpg', '/images/vendor-1.jpg', '/images/hero-3.jpg', '/images/vendor-2.jpg',
  '/images/hero-5.jpg', '/images/vendor-3.jpg', '/images/hero-7.jpg', '/images/vendor-4.jpg',
  '/images/hero-2.jpg', '/images/hero-4.jpg',
];

export default function LandingPage() {
  const navigate = useNavigate();
  const gridRef = useRef<HTMLDivElement>(null);
  const vendorGridRef = useRef<HTMLDivElement>(null);
  const howItWorksRef = useRef<HTMLDivElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const { isAuthenticated, user } = useStore();

  useEffect(() => {
    // Hero 3D Grid Animation
    const grid = gridRef.current;
    if (!grid) return;
    const images = grid.querySelectorAll<HTMLElement>('.grid__img');
    if (images.length === 0) return;

    const calculateInitialTransform = (element: HTMLElement, offsetDistance = 250, maxRotation = 300, maxZTranslation = 2000) => {
      const offsetLeft = element.offsetLeft;
      const offsetTop = element.offsetTop;
      const offsetWidth = element.offsetWidth;
      const offsetHeight = element.offsetHeight;
      const viewportCenter = { w: window.innerWidth / 2, h: window.innerHeight / 2 };
      const center = { x: offsetLeft + offsetWidth / 2, y: offsetTop + offsetHeight / 2 };
      const angle = Math.atan2(Math.abs(viewportCenter.h - center.y), Math.abs(viewportCenter.w - center.x));
      const translateX = Math.abs(Math.cos(angle) * offsetDistance);
      const translateY = Math.abs(Math.sin(angle) * offsetDistance);
      const rotationX = maxRotation * (center.x < viewportCenter.w ? -1 : 1);
      const rotationY = maxRotation * (center.y < viewportCenter.h ? -1 : 1);
      const translateZ = Math.abs(Math.tan(angle) * maxZTranslation);
      return {
        x: center.x < viewportCenter.w ? -translateX : translateX,
        y: center.y < viewportCenter.h ? -translateY : translateY,
        z: translateZ,
        rotateX: center.y < viewportCenter.h ? -rotationX : rotationX,
        rotateY: center.x < viewportCenter.w ? rotationY : -rotationY,
      };
    };

    gsap.set(grid, { perspective: 1200 });

    images.forEach((image) => {
      const { x, y, z, rotateX, rotateY } = calculateInitialTransform(image);
      gsap.set(image, { x, y, z, rotateX, rotateY, autoAlpha: 0 });
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: grid,
        start: 'top bottom+=5%',
        end: 'bottom top-=5%',
        scrub: true,
      },
    });

    tl.set(grid, { perspectiveOrigin: `50% 50%` })
      .to(images, { x: 0, y: 0, z: 0, rotateX: 0, rotateY: 0, autoAlpha: 1, ease: 'sine', stagger: 0.005 }, 0)
      .to(images, { z: 1500, rotateX: -70, rotateZ: 10, rotateY: -160, xPercent: -200, yPercent: 400, autoAlpha: 0, ease: 'sine.in', stagger: 0.005 }, '<');

    // How It Works Animation
    const howSection = howItWorksRef.current;
    if (howSection) {
      const cards = howSection.querySelectorAll('.how-card');
      gsap.fromTo(cards, 
        { y: 60, opacity: 0 },
        { 
          y: 0, opacity: 1, stagger: 0.2, duration: 0.8,
          scrollTrigger: { trigger: howSection, start: 'top 80%', toggleActions: 'play none none none' }
        }
      );
    }

    // Vendor Grid Animation
    const vendorGrid = vendorGridRef.current;
    if (vendorGrid) {
      const cols = vendorGrid.querySelectorAll('.vendor-column');
      if (cols.length >= 2) {
        gsap.set(cols[1], { yPercent: -30 });
        gsap.to(cols[0], {
          yPercent: -20,
          ease: 'none',
          scrollTrigger: { trigger: vendorGrid, start: 'top bottom', end: 'bottom top', scrub: true }
        });
        gsap.to(cols[1], {
          yPercent: 10,
          ease: 'none',
          scrollTrigger: { trigger: vendorGrid, start: 'top bottom', end: 'bottom top', scrub: true }
        });
      }
    }

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  const toggleMobileMenu = () => {
    if (mobileMenuRef.current) {
      mobileMenuRef.current.classList.toggle('hidden');
    }
  };

  const handleDashboardRedirect = () => {
    if (isAuthenticated && user) {
      if (user.role === 'admin') navigate('/dashboard/admin');
      else if (user.role === 'merchant') navigate('/dashboard/merchant');
    } else {
      navigate('/login');
    }
  };

  return (
    <div className="min-h-screen bg-[#f1f1f1] text-[#1a1a1a]">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#f1f1f1]/90 backdrop-blur-md border-b border-black/5">
        <div className="flex items-center justify-between px-6 lg:px-10 py-4">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-[#009f9d] rounded-lg flex items-center justify-center">
              <ShoppingBag className="w-5 h-5 text-white" />
            </div>
            <span className="text-2xl font-bold text-[#009f9d]">بسطة</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <a href="#explore" className="text-sm font-medium hover:text-[#009f9d] transition-colors">Explore</a>
            <a href="#vendors" className="text-sm font-medium hover:text-[#009f9d] transition-colors">Vendors</a>
            <a href="#features" className="text-sm font-medium hover:text-[#009f9d] transition-colors">Features</a>
            <a href="#pricing" className="text-sm font-medium hover:text-[#009f9d] transition-colors">Pricing</a>
          </div>
          
          <div className="hidden md:flex items-center gap-3">
            <button 
              onClick={() => navigate('/login')}
              className="px-5 py-2 text-sm font-semibold border-2 border-[#1a1a1a] rounded-full hover:bg-[#1a1a1a] hover:text-white transition-all"
            >
              Sign In
            </button>
            <button 
              onClick={handleDashboardRedirect}
              className="px-5 py-2 text-sm font-semibold bg-[#009f9d] text-white rounded-full hover:bg-[#008b89] transition-all"
            >
              Start Selling
            </button>
          </div>
          
          <button className="md:hidden" onClick={toggleMobileMenu}>
            <Menu className="w-6 h-6" />
          </button>
        </div>
        
        {/* Mobile Menu */}
        <div ref={mobileMenuRef} className="hidden md:hidden bg-white border-t">
          <div className="flex flex-col p-4 gap-3">
            <a href="#explore" className="py-2 text-sm font-medium">Explore</a>
            <a href="#vendors" className="py-2 text-sm font-medium">Vendors</a>
            <a href="#features" className="py-2 text-sm font-medium">Features</a>
            <a href="#pricing" className="py-2 text-sm font-medium">Pricing</a>
            <button onClick={() => navigate('/login')} className="py-2 text-sm font-semibold border rounded-lg">Sign In</button>
            <button onClick={handleDashboardRedirect} className="py-2 text-sm font-semibold bg-[#009f9d] text-white rounded-lg">Start Selling</button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-24 pb-20 overflow-hidden" style={{ minHeight: '100vh' }}>
        <div className="absolute top-28 left-6 lg:left-10 z-10 max-w-xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#009f9d]/10 rounded-full mb-6">
            <Star className="w-4 h-4 text-[#009f9d]" />
            <span className="text-sm font-medium text-[#009f9d]">Oman's #1 Marketplace</span>
          </div>
          <h1 className="text-5xl lg:text-7xl font-bold leading-tight mb-6">
            Oman's Premier<br />
            <span className="text-[#009f9d]">Marketplace</span>
          </h1>
          <p className="text-lg text-gray-600 mb-8 leading-relaxed">
            Launch your online store in 60 seconds. Join thousands of Omani vendors selling to millions of customers.
          </p>
          <div className="flex flex-wrap gap-4">
            <button 
              onClick={() => navigate('/register')}
              className="px-8 py-4 bg-[#009f9d] text-white font-semibold rounded-full hover:bg-[#008b89] transition-all flex items-center gap-2"
            >
              Start Your Store <ArrowRight className="w-5 h-5" />
            </button>
            <button 
              onClick={() => navigate('/store/golden-muscat')}
              className="px-8 py-4 border-2 border-[#1a1a1a] font-semibold rounded-full hover:bg-[#1a1a1a] hover:text-white transition-all"
            >
              Explore Stores
            </button>
          </div>
          <div className="flex items-center gap-8 mt-12">
            <div>
              <p className="text-3xl font-bold">2,500+</p>
              <p className="text-sm text-gray-500">Active Vendors</p>
            </div>
            <div className="w-px h-12 bg-gray-300" />
            <div>
              <p className="text-3xl font-bold">50K+</p>
              <p className="text-sm text-gray-500">Products</p>
            </div>
            <div className="w-px h-12 bg-gray-300" />
            <div>
              <p className="text-3xl font-bold">1M+</p>
              <p className="text-sm text-gray-500">Customers</p>
            </div>
          </div>
        </div>
        
        <div ref={gridRef} className="relative grid grid-cols-4 md:grid-cols-6 gap-3 w-full max-w-2xl ml-auto mr-6 mt-20 perspective-1200">
          {heroImages.map((img, i) => (
            <div 
              key={i} 
              className="grid__img w-full aspect-square bg-cover bg-center rounded-lg shadow-lg"
              style={{ backgroundImage: `url(${img})` }}
            />
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section id="explore" ref={howItWorksRef} className="py-24 px-6 lg:px-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">How It Works</h2>
          <p className="text-gray-600 max-w-xl mx-auto">From setup to your first sale in three simple steps</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="how-card bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow">
            <div className="w-14 h-14 bg-[#009f9d]/10 rounded-xl flex items-center justify-center mb-6">
              <Store className="w-7 h-7 text-[#009f9d]" />
            </div>
            <h3 className="text-2xl font-bold mb-3">Create</h3>
            <p className="text-gray-600 leading-relaxed">Build your online store in less than 60 seconds with our intuitive store builder.</p>
          </div>
          <div className="how-card bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow">
            <div className="w-14 h-14 bg-[#e5e91e]/20 rounded-xl flex items-center justify-center mb-6">
              <Package className="w-7 h-7 text-[#8b8f18]" />
            </div>
            <h3 className="text-2xl font-bold mb-3">Upload</h3>
            <p className="text-gray-600 leading-relaxed">Add your products with zero friction. Upload photos, set prices, and go live instantly.</p>
          </div>
          <div className="how-card bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow">
            <div className="w-14 h-14 bg-[#009f9d]/10 rounded-xl flex items-center justify-center mb-6">
              <TrendingUp className="w-7 h-7 text-[#009f9d]" />
            </div>
            <h3 className="text-2xl font-bold mb-3">Sell</h3>
            <p className="text-gray-600 leading-relaxed">Reach thousands of customers across Oman and grow your business exponentially.</p>
          </div>
        </div>
      </section>

      {/* Featured Vendors */}
      <section id="vendors" className="py-24 overflow-hidden" style={{ minHeight: '400vh' }}>
        <div className="sticky top-0 h-screen flex flex-col items-center justify-center px-6">
          <h2 className="text-4xl font-bold mb-4 text-center">Featured Vendors</h2>
          <p className="text-gray-600 mb-8">Discover the best Omani sellers</p>
          <div ref={vendorGridRef} className="grid grid-cols-2 gap-4 max-w-3xl w-full" style={{ maxHeight: '70vh', overflow: 'hidden' }}>
            <div className="vendor-column flex flex-col gap-4">
              {vendorImages.slice(0, 5).map((img, i) => (
                <div key={`left-${i}`} className="relative group overflow-hidden rounded-xl">
                  <img src={img} alt={`Vendor ${i + 1}`} className="w-full aspect-square object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <p className="text-white font-semibold">{mockStores[i]?.name || `Vendor ${i + 1}`}</p>
                    <p className="text-white/80 text-sm">{mockStores[i]?.category || 'General'}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="vendor-column flex flex-col gap-4">
              {vendorImages.slice(5).map((img, i) => (
                <div key={`right-${i}`} className="relative group overflow-hidden rounded-xl">
                  <img src={img} alt={`Vendor ${i + 6}`} className="w-full aspect-square object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <p className="text-white font-semibold">{mockStores[i + 5]?.name || `Vendor ${i + 6}`}</p>
                    <p className="text-white/80 text-sm">{mockStores[i + 5]?.category || 'General'}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Platform Features - Marquee */}
      <section id="features" className="py-24 bg-white overflow-hidden">
        <div className="text-center mb-12 px-6">
          <h2 className="text-4xl font-bold mb-4">Platform Features</h2>
          <p className="text-gray-600">Everything you need to succeed online</p>
        </div>
        
        {/* Marquee Row 1 */}
        <div className="relative mb-6">
          <div className="flex animate-marquee whitespace-nowrap">
            {['Multi-Vendor', 'Analytics', 'Fast Delivery', 'Secure Payments', 'Live Chat', 'Inventory Management', 'SEO Tools', 'Push Notifications'].map((feature, i) => (
              <span key={i} className="mx-6 text-5xl lg:text-7xl font-bold text-[#1a1a1a]/10 hover:text-[#009f9d] transition-colors cursor-default select-none">
                {feature}
              </span>
            ))}
            {['Multi-Vendor', 'Analytics', 'Fast Delivery', 'Secure Payments', 'Live Chat', 'Inventory Management', 'SEO Tools', 'Push Notifications'].map((feature, i) => (
              <span key={`dup-${i}`} className="mx-6 text-5xl lg:text-7xl font-bold text-[#1a1a1a]/10 hover:text-[#009f9d] transition-colors cursor-default select-none">
                {feature}
              </span>
            ))}
          </div>
        </div>
        
        {/* Marquee Row 2 - Reverse */}
        <div className="relative">
          <div className="flex animate-marquee-reverse whitespace-nowrap">
            {['Oman Delivery', 'Cash on Delivery', 'Stripe & PayPal', 'Vendor Dashboard', 'Customer Reviews', 'Coupon System', 'Order Tracking', '24/7 Support'].map((feature, i) => (
              <span key={i} className="mx-6 text-5xl lg:text-7xl font-bold text-[#009f9d]/10 hover:text-[#e5e91e] transition-colors cursor-default select-none">
                {feature}
              </span>
            ))}
            {['Oman Delivery', 'Cash on Delivery', 'Stripe & PayPal', 'Vendor Dashboard', 'Customer Reviews', 'Coupon System', 'Order Tracking', '24/7 Support'].map((feature, i) => (
              <span key={`dup-${i}`} className="mx-6 text-5xl lg:text-7xl font-bold text-[#009f9d]/10 hover:text-[#e5e91e] transition-colors cursor-default select-none">
                {feature}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Cards Grid */}
      <section className="py-24 px-6 lg:px-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          <div className="bg-white rounded-2xl p-6 hover:shadow-lg transition-all group">
            <Shield className="w-10 h-10 text-[#009f9d] mb-4 group-hover:scale-110 transition-transform" />
            <h4 className="font-bold text-lg mb-2">Secure Payments</h4>
            <p className="text-sm text-gray-600">SSL encrypted transactions with Stripe, PayPal & Cash on Delivery</p>
          </div>
          <div className="bg-white rounded-2xl p-6 hover:shadow-lg transition-all group">
            <Truck className="w-10 h-10 text-[#009f9d] mb-4 group-hover:scale-110 transition-transform" />
            <h4 className="font-bold text-lg mb-2">Fast Delivery</h4>
            <p className="text-sm text-gray-600">Integrated logistics with real-time tracking across all Oman</p>
          </div>
          <div className="bg-white rounded-2xl p-6 hover:shadow-lg transition-all group">
            <Zap className="w-10 h-10 text-[#e5e91e] mb-4 group-hover:scale-110 transition-transform" />
            <h4 className="font-bold text-lg mb-2">Instant Setup</h4>
            <p className="text-sm text-gray-600">Go from signup to live store in under 60 seconds</p>
          </div>
          <div className="bg-white rounded-2xl p-6 hover:shadow-lg transition-all group">
            <Globe className="w-10 h-10 text-[#009f9d] mb-4 group-hover:scale-110 transition-transform" />
            <h4 className="font-bold text-lg mb-2">Bilingual</h4>
            <p className="text-sm text-gray-600">Full Arabic & English support with RTL layout</p>
          </div>
          <div className="bg-white rounded-2xl p-6 hover:shadow-lg transition-all group">
            <Headphones className="w-10 h-10 text-[#009f9d] mb-4 group-hover:scale-110 transition-transform" />
            <h4 className="font-bold text-lg mb-2">Live Chat</h4>
            <p className="text-sm text-gray-600">Direct messaging between customers and vendors</p>
          </div>
          <div className="bg-white rounded-2xl p-6 hover:shadow-lg transition-all group">
            <CreditCard className="w-10 h-10 text-[#009f9d] mb-4 group-hover:scale-110 transition-transform" />
            <h4 className="font-bold text-lg mb-2">Flexible Pricing</h4>
            <p className="text-sm text-gray-600">Basic, Pro & Premium plans for every business size</p>
          </div>
          <div className="bg-white rounded-2xl p-6 hover:shadow-lg transition-all group">
            <Users className="w-10 h-10 text-[#e5e91e] mb-4 group-hover:scale-110 transition-transform" />
            <h4 className="font-bold text-lg mb-2">Multi-Vendor</h4>
            <p className="text-sm text-gray-600">One platform, unlimited vendors, seamless experience</p>
          </div>
          <div className="bg-white rounded-2xl p-6 hover:shadow-lg transition-all group">
            <Heart className="w-10 h-10 text-[#009f9d] mb-4 group-hover:scale-110 transition-transform" />
            <h4 className="font-bold text-lg mb-2">Wishlist</h4>
            <p className="text-sm text-gray-600">Save favorites and share with friends & family</p>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 px-6 lg:px-10 bg-white">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Simple Pricing</h2>
          <p className="text-gray-600">Choose the plan that fits your business</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="bg-[#f1f1f1] rounded-2xl p-8">
            <h3 className="text-xl font-bold mb-2">Basic</h3>
            <p className="text-gray-600 text-sm mb-6">For small businesses</p>
            <p className="text-4xl font-bold mb-6">5 OMR<span className="text-base font-normal text-gray-500">/mo</span></p>
            <ul className="space-y-3 mb-8">
              <li className="flex items-center gap-2 text-sm"><ChevronRight className="w-4 h-4 text-[#009f9d]" /> Up to 50 products</li>
              <li className="flex items-center gap-2 text-sm"><ChevronRight className="w-4 h-4 text-[#009f9d]" /> Basic analytics</li>
              <li className="flex items-center gap-2 text-sm"><ChevronRight className="w-4 h-4 text-[#009f9d]" /> 5% commission</li>
              <li className="flex items-center gap-2 text-sm"><ChevronRight className="w-4 h-4 text-[#009f9d]" /> Email support</li>
            </ul>
            <button className="w-full py-3 border-2 border-[#1a1a1a] rounded-full font-semibold hover:bg-[#1a1a1a] hover:text-white transition-all">
              Get Started
            </button>
          </div>
          
          <div className="bg-[#009f9d] rounded-2xl p-8 text-white relative">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#e5e91e] text-[#1a1a1a] text-xs font-bold px-4 py-1 rounded-full">
              MOST POPULAR
            </div>
            <h3 className="text-xl font-bold mb-2">Pro</h3>
            <p className="text-white/80 text-sm mb-6">For growing stores</p>
            <p className="text-4xl font-bold mb-6">15 OMR<span className="text-base font-normal text-white/70">/mo</span></p>
            <ul className="space-y-3 mb-8">
              <li className="flex items-center gap-2 text-sm"><ChevronRight className="w-4 h-4" /> Unlimited products</li>
              <li className="flex items-center gap-2 text-sm"><ChevronRight className="w-4 h-4" /> Advanced analytics</li>
              <li className="flex items-center gap-2 text-sm"><ChevronRight className="w-4 h-4" /> 3% commission</li>
              <li className="flex items-center gap-2 text-sm"><ChevronRight className="w-4 h-4" /> Priority support</li>
              <li className="flex items-center gap-2 text-sm"><ChevronRight className="w-4 h-4" /> Custom domain</li>
            </ul>
            <button className="w-full py-3 bg-white text-[#009f9d] rounded-full font-semibold hover:bg-[#f1f1f1] transition-all">
              Get Started
            </button>
          </div>
          
          <div className="bg-[#f1f1f1] rounded-2xl p-8">
            <h3 className="text-xl font-bold mb-2">Premium</h3>
            <p className="text-gray-600 text-sm mb-6">For enterprises</p>
            <p className="text-4xl font-bold mb-6">30 OMR<span className="text-base font-normal text-gray-500">/mo</span></p>
            <ul className="space-y-3 mb-8">
              <li className="flex items-center gap-2 text-sm"><ChevronRight className="w-4 h-4 text-[#009f9d]" /> Everything in Pro</li>
              <li className="flex items-center gap-2 text-sm"><ChevronRight className="w-4 h-4 text-[#009f9d]" /> 0% commission</li>
              <li className="flex items-center gap-2 text-sm"><ChevronRight className="w-4 h-4 text-[#009f9d]" /> Dedicated manager</li>
              <li className="flex items-center gap-2 text-sm"><ChevronRight className="w-4 h-4 text-[#009f9d]" /> API access</li>
              <li className="flex items-center gap-2 text-sm"><ChevronRight className="w-4 h-4 text-[#009f9d]" /> White-label option</li>
            </ul>
            <button className="w-full py-3 border-2 border-[#1a1a1a] rounded-full font-semibold hover:bg-[#1a1a1a] hover:text-white transition-all">
              Contact Sales
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1a1a1a] text-white py-20 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl lg:text-7xl font-bold mb-8">Ready to launch<br />your store?</h2>
            <button 
              onClick={() => navigate('/register')}
              className="px-10 py-5 bg-[#009f9d] text-white text-lg font-semibold rounded-full hover:bg-[#008b89] transition-all inline-flex items-center gap-3"
            >
              Start Selling Today <ArrowRight className="w-6 h-6" />
            </button>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8 pt-12 border-t border-white/10">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-[#009f9d] rounded-lg flex items-center justify-center">
                  <ShoppingBag className="w-4 h-4 text-white" />
                </div>
                <span className="text-xl font-bold">بسطة</span>
              </div>
              <p className="text-sm text-gray-400">Oman's premier multi-vendor marketplace. Empowering local businesses to reach millions.</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Platform</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">For Vendors</a></li>
                <li><a href="#" className="hover:text-white transition-colors">For Customers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Enterprise</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">API Docs</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Status</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
              </ul>
            </div>
          </div>
          
          <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-500"> 2025 بسطة. All rights reserved.</p>
            <div className="flex gap-4">
              <a href="#" className="text-gray-500 hover:text-white transition-colors">Terms</a>
              <a href="#" className="text-gray-500 hover:text-white transition-colors">Privacy</a>
              <a href="#" className="text-gray-500 hover:text-white transition-colors">Cookies</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
