import { useState, useMemo, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChefHat, 
  Users, 
  Mail, 
  Clock, 
  Instagram, 
  Facebook, 
  Twitter, 
  CheckCircle2, 
  Settings, 
  X, 
  Plus, 
  Trash2, 
  ChevronRight, 
  ArrowRight,
  Utensils,
  Sparkles,
  Smartphone,
  ShieldCheck,
  Zap,
  Phone
} from 'lucide-react';
import { INITIAL_DISHES, INITIAL_PACKAGES } from './data';
import { Dish, Package, AdminSettings, Category } from './types';

// --- Components ---

const Header = ({ onAdminClick }: { onAdminClick: () => void }) => (
  <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
    <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="w-10 h-10 bg-emerald-800 rounded-lg flex items-center justify-center text-white">
          <ChefHat size={24} />
        </div>
        <span className="font-bold text-xl text-emerald-900 tracking-tight">Harin Curry House</span>
      </div>
      <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
        <a href="#packages" className="hover:text-emerald-700 transition-colors">Packages</a>
        <a href="#quote-builder" className="hover:text-emerald-700 transition-colors font-semibold text-emerald-800">Quote Builder</a>
        <a href="#features" className="hover:text-emerald-700 transition-colors">Features</a>
        <a href="#contact" className="hover:text-emerald-700 transition-colors">Contact</a>
      </nav>
      <button 
        onClick={onAdminClick}
        className="p-2 text-gray-400 hover:text-emerald-600 transition-colors rounded-full hover:bg-emerald-50"
        title="Admin Demo Panel"
      >
        <Settings size={20} />
      </button>
    </div>
  </header>
);

const Hero = () => (
  <section className="relative pt-32 pb-20 overflow-hidden bg-emerald-900">
    <div className="absolute inset-0 opacity-20">
      <img 
        src="https://picsum.photos/seed/curry/1920/1080?blur=4" 
        alt="Background" 
        className="w-full h-full object-cover"
        referrerPolicy="no-referrer"
      />
    </div>
    <div className="max-w-7xl mx-auto px-4 relative z-10">
      <div className="max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-orange-500/20 text-orange-400 text-sm font-semibold mb-6">
            Premium Catering Service
          </span>
          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-6">
            Build Your Perfect <span className="text-orange-400">Catering Package</span> in Minutes
          </h1>
          <p className="text-xl text-emerald-100/80 mb-10 leading-relaxed">
            Authentic flavors, professional service, and a custom quote builder designed to make your event planning effortless.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href="#quote-builder"
              className="px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-xl transition-all transform hover:scale-105 flex items-center justify-center gap-2"
            >
              Build Your Catering Quote <ArrowRight size={20} />
            </a>
            <a 
              href="#packages"
              className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl transition-all backdrop-blur-sm border border-white/20 flex items-center justify-center"
            >
              View Packages
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

const Features = () => {
  const features = [
    { icon: Smartphone, title: 'Mobile Friendly', desc: 'Build your quote on any device, anywhere.' },
    { icon: Zap, title: 'Easy Quote Builder', desc: 'Interactive tool with real-time price updates.' },
    { icon: Sparkles, title: 'Seasonal Pricing', desc: 'Automatic discounts and special offers.' },
    { icon: ShieldCheck, title: 'Admin Management', desc: 'Full control over dishes and pricing.' },
    { icon: Mail, title: 'Email Notifications', desc: 'Instant quote confirmation to your inbox.' },
    { icon: Utensils, title: 'Authentic Taste', desc: 'Traditional recipes with a modern touch.' },
  ];

  return (
    <section id="features" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-emerald-900 mb-4">Why Choose Harin Curry House?</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">We combine traditional culinary expertise with modern technology to provide a seamless catering experience.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -5 }}
              className="p-8 rounded-2xl bg-emerald-50 border border-emerald-100"
            >
              <div className="w-12 h-12 bg-emerald-800 rounded-xl flex items-center justify-center text-white mb-6">
                <f.icon size={24} />
              </div>
              <h3 className="text-xl font-bold text-emerald-900 mb-3">{f.title}</h3>
              <p className="text-gray-600 leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- Main App ---

export default function App() {
  // State
  const [dishes, setDishes] = useState<Dish[]>(INITIAL_DISHES);
  const [adminSettings, setAdminSettings] = useState<AdminSettings>({
    seasonalDiscountPercent: 10,
    isSeasonalOfferEnabled: true,
    isPromotionsEnabled: true,
  });
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Quote Builder State
  const [eventSize, setEventSize] = useState<'10-20' | '20-50' | '50+'>('20-50');
  const [selectedDishIds, setSelectedDishIds] = useState<string[]>([]);
  const [isSeasonalApplied, setIsSeasonalApplied] = useState(false);
  const [customerDetails, setCustomerDetails] = useState({
    name: '',
    email: '',
    phone: '',
    eventDate: '',
    notes: ''
  });

  // Calculations
  const guestCount = useMemo(() => {
    if (eventSize === '10-20') return 15;
    if (eventSize === '20-50') return 35;
    return 75;
  }, [eventSize]);

  const subtotalPerPerson = useMemo(() => {
    return selectedDishIds.reduce((acc, id) => {
      const dish = dishes.find(d => d.id === id);
      return acc + (dish?.pricePerPerson || 0);
    }, 0);
  }, [selectedDishIds, dishes]);

  const discountAmount = useMemo(() => {
    if (!isSeasonalApplied || !adminSettings.isSeasonalOfferEnabled) return 0;
    return subtotalPerPerson * (adminSettings.seasonalDiscountPercent / 100);
  }, [subtotalPerPerson, isSeasonalApplied, adminSettings]);

  const totalPerPerson = subtotalPerPerson - discountAmount;
  const finalTotal = totalPerPerson * guestCount;

  // Handlers
  const toggleDish = (id: string) => {
    setSelectedDishIds(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleCustomizePackage = (pkg: Package) => {
    setSelectedDishIds(pkg.includedDishes);
    setEventSize(pkg.guestRange as any);
    document.getElementById('quote-builder')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSuccess(true);
    setTimeout(() => setIsSuccess(false), 5000);
  };

  // Admin Handlers
  const updateDishPrice = (id: string, price: number) => {
    setDishes(prev => prev.map(d => d.id === id ? { ...d, pricePerPerson: price } : d));
  };

  const removeDish = (id: string) => {
    setDishes(prev => prev.filter(d => d.id !== id));
    setSelectedDishIds(prev => prev.filter(i => i !== id));
  };

  const addDish = (category: Category) => {
    const newDish: Dish = {
      id: Math.random().toString(36).substr(2, 9),
      name: 'New ' + category + ' Item',
      category,
      pricePerPerson: 5.00,
      image: 'https://picsum.photos/seed/' + Math.random() + '/400/300'
    };
    setDishes(prev => [...prev, newDish]);
  };

  return (
    <div className="min-h-screen bg-emerald-50/30 font-sans text-gray-900 selection:bg-emerald-100 selection:text-emerald-900">
      <Header onAdminClick={() => setIsAdminOpen(true)} />
      
      <main>
        {/* Promotion Banner */}
        <AnimatePresence>
          {adminSettings.isPromotionsEnabled && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="bg-orange-600 text-white py-2 px-4 text-center text-sm font-bold overflow-hidden sticky top-16 z-40 shadow-md"
            >
              <div className="flex items-center justify-center gap-2">
                <Sparkles size={16} />
                <span>LIMITED TIME: Free Mango Lassi with every Large Event booking!</span>
                <Sparkles size={16} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <Hero />

        {/* Packages Section */}
        <section id="packages" className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-emerald-900 mb-4">Popular Catering Packages</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">Start with one of our curated packages and customize it to fit your needs perfectly.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {INITIAL_PACKAGES.map((pkg) => (
                <div key={pkg.id} className="group relative bg-emerald-50 rounded-3xl p-8 border border-emerald-100 hover:border-emerald-300 transition-all hover:shadow-xl">
                  <div className="mb-6">
                    <h3 className="text-2xl font-bold text-emerald-900 mb-2">{pkg.name}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed mb-4">{pkg.description}</p>
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl font-bold text-emerald-800">£{pkg.basePrice.toFixed(2)}</span>
                      <span className="text-gray-500 text-sm">/ person</span>
                    </div>
                  </div>
                  <ul className="space-y-3 mb-8">
                    <li className="flex items-center gap-2 text-sm text-gray-700">
                      <Users size={16} className="text-emerald-600" /> {pkg.guestRange} Guests
                    </li>
                    <li className="flex items-center gap-2 text-sm text-gray-700">
                      <CheckCircle2 size={16} className="text-emerald-600" /> {pkg.includedDishes.length} Items Included
                    </li>
                  </ul>
                  <button 
                    onClick={() => handleCustomizePackage(pkg)}
                    className="w-full py-3 bg-white border-2 border-emerald-800 text-emerald-800 font-bold rounded-xl hover:bg-emerald-800 hover:text-white transition-all flex items-center justify-center gap-2"
                  >
                    Customize This Package <ChevronRight size={18} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Quote Builder */}
        <section id="quote-builder" className="py-24 bg-emerald-50">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              
              {/* Left Column: Selection */}
              <div className="lg:col-span-2 space-y-12">
                <div>
                  <h2 className="text-3xl font-bold text-emerald-900 mb-2">Build Your Quote</h2>
                  <p className="text-gray-600">Select your event size and choose from our authentic menu.</p>
                </div>

                {/* Step 1: Event Size */}
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-emerald-100">
                  <h3 className="text-xl font-bold text-emerald-900 mb-6 flex items-center gap-2">
                    <span className="w-8 h-8 bg-emerald-800 text-white rounded-full flex items-center justify-center text-sm">1</span>
                    Select Event Size
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {(['10-20', '20-50', '50+'] as const).map((size) => (
                      <button
                        key={size}
                        onClick={() => setEventSize(size)}
                        className={`p-4 rounded-2xl border-2 transition-all text-center ${
                          eventSize === size 
                            ? 'border-emerald-800 bg-emerald-50 text-emerald-900' 
                            : 'border-gray-100 bg-gray-50 text-gray-500 hover:border-emerald-200'
                        }`}
                      >
                        <Users className="mx-auto mb-2" size={24} />
                        <span className="font-bold">{size} Guests</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Step 2: Dishes */}
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-emerald-100">
                  <h3 className="text-xl font-bold text-emerald-900 mb-6 flex items-center gap-2">
                    <span className="w-8 h-8 bg-emerald-800 text-white rounded-full flex items-center justify-center text-sm">2</span>
                    Select Dishes
                  </h3>
                  
                  <div className="space-y-10">
                    {(['Starters', 'Main Course', 'Breads', 'Rice', 'Desserts', 'Drinks'] as Category[]).map((cat) => (
                      <div key={cat}>
                        <h4 className="text-lg font-bold text-emerald-800 mb-4 border-b border-emerald-50 pb-2">{cat}</h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {dishes.filter(d => d.category === cat).map((dish) => (
                            <div 
                              key={dish.id}
                              onClick={() => toggleDish(dish.id)}
                              className={`group cursor-pointer p-3 rounded-2xl border-2 transition-all flex items-center gap-4 ${
                                selectedDishIds.includes(dish.id)
                                  ? 'border-emerald-800 bg-emerald-50'
                                  : 'border-gray-50 bg-white hover:border-emerald-100'
                              }`}
                            >
                              <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0">
                                <img src={dish.image} alt={dish.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                              </div>
                              <div className="flex-grow">
                                <h5 className="font-bold text-emerald-900 text-sm">{dish.name}</h5>
                                <p className="text-emerald-700 font-semibold text-xs">£{dish.pricePerPerson.toFixed(2)} / person</p>
                              </div>
                              <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                                selectedDishIds.includes(dish.id)
                                  ? 'bg-emerald-800 border-emerald-800 text-white'
                                  : 'border-gray-200'
                              }`}>
                                {selectedDishIds.includes(dish.id) && <CheckCircle2 size={14} />}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Step 3: Seasonal Offer */}
                {adminSettings.isSeasonalOfferEnabled && (
                  <div className="bg-orange-50 p-8 rounded-3xl border border-orange-100 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-orange-500 rounded-2xl flex items-center justify-center text-white">
                        <Sparkles size={24} />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-orange-900">Seasonal Offer</h3>
                        <p className="text-orange-800/70">Get {adminSettings.seasonalDiscountPercent}% off your total quote today!</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => setIsSeasonalApplied(!isSeasonalApplied)}
                      className={`w-14 h-8 rounded-full transition-all relative ${isSeasonalApplied ? 'bg-orange-500' : 'bg-gray-300'}`}
                    >
                      <div className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-all ${isSeasonalApplied ? 'left-7' : 'left-1'}`} />
                    </button>
                  </div>
                )}
              </div>

              {/* Right Column: Summary & Form */}
              <div className="space-y-8">
                <div className="bg-emerald-900 text-white p-8 rounded-3xl shadow-xl sticky top-24">
                  <h3 className="text-2xl font-bold mb-6">Quote Summary</h3>
                  
                  <div className="space-y-4 mb-8">
                    <div className="flex justify-between text-emerald-100/70">
                      <span>Total Guests (est.)</span>
                      <span className="font-bold text-white">{guestCount}</span>
                    </div>
                    <div className="flex justify-between text-emerald-100/70">
                      <span>Items Selected</span>
                      <span className="font-bold text-white">{selectedDishIds.length}</span>
                    </div>
                    <div className="h-px bg-white/10 my-4" />
                    <div className="flex justify-between text-emerald-100/70">
                      <span>Price Per Person</span>
                      <span className="font-bold text-white">£{subtotalPerPerson.toFixed(2)}</span>
                    </div>
                    {isSeasonalApplied && (
                      <div className="flex justify-between text-orange-400">
                        <span>Seasonal Discount ({adminSettings.seasonalDiscountPercent}%)</span>
                        <span className="font-bold">-£{discountAmount.toFixed(2)}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-xl font-bold pt-4">
                      <span>Final Quote</span>
                      <span className="text-orange-400">£{finalTotal.toFixed(2)}</span>
                    </div>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <input 
                      type="text" 
                      placeholder="Your Name" 
                      required
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:border-orange-400 text-white placeholder:text-white/40"
                      value={customerDetails.name}
                      onChange={e => setCustomerDetails({...customerDetails, name: e.target.value})}
                    />
                    <input 
                      type="email" 
                      placeholder="Email Address" 
                      required
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:border-orange-400 text-white placeholder:text-white/40"
                      value={customerDetails.email}
                      onChange={e => setCustomerDetails({...customerDetails, email: e.target.value})}
                    />
                    <div className="grid grid-cols-2 gap-4">
                      <input 
                        type="tel" 
                        placeholder="Phone" 
                        required
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:border-orange-400 text-white placeholder:text-white/40"
                        value={customerDetails.phone}
                        onChange={e => setCustomerDetails({...customerDetails, phone: e.target.value})}
                      />
                      <input 
                        type="date" 
                        required
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:border-orange-400 text-white placeholder:text-white/40"
                        value={customerDetails.eventDate}
                        onChange={e => setCustomerDetails({...customerDetails, eventDate: e.target.value})}
                      />
                    </div>
                    <textarea 
                      placeholder="Additional Notes" 
                      rows={3}
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:border-orange-400 text-white placeholder:text-white/40 resize-none"
                      value={customerDetails.notes}
                      onChange={e => setCustomerDetails({...customerDetails, notes: e.target.value})}
                    />
                    <button 
                      type="submit"
                      disabled={selectedDishIds.length === 0}
                      className="w-full py-4 bg-orange-500 hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold rounded-xl transition-all shadow-lg shadow-orange-500/20"
                    >
                      Generate Catering Quote
                    </button>
                  </form>

                  {isSuccess && (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="mt-6 p-4 bg-emerald-800 border border-emerald-700 rounded-xl text-center"
                    >
                      <CheckCircle2 className="mx-auto mb-2 text-emerald-400" size={32} />
                      <p className="font-bold text-emerald-50">Quote Sent Successfully!</p>
                      <p className="text-xs text-emerald-200/70 mt-1">Harin Curry House will contact you shortly.</p>
                    </motion.div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        <Features />
      </main>

      {/* Footer */}
      <footer id="contact" className="bg-emerald-950 text-white py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-10 h-10 bg-emerald-800 rounded-lg flex items-center justify-center text-white">
                  <ChefHat size={24} />
                </div>
                <span className="font-bold text-2xl tracking-tight">Harin Curry House</span>
              </div>
              <p className="text-emerald-100/60 max-w-sm mb-8">
                Bringing the authentic taste of tradition to your special events. Professional catering services for any occasion.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 bg-white/5 hover:bg-white/10 rounded-full flex items-center justify-center transition-colors"><Instagram size={20} /></a>
                <a href="#" className="w-10 h-10 bg-white/5 hover:bg-white/10 rounded-full flex items-center justify-center transition-colors"><Facebook size={20} /></a>
                <a href="#" className="w-10 h-10 bg-white/5 hover:bg-white/10 rounded-full flex items-center justify-center transition-colors"><Twitter size={20} /></a>
              </div>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-6">Contact Us</h4>
              <ul className="space-y-4 text-emerald-100/60">
                <li className="flex items-center gap-3"><Phone size={18} className="text-orange-400" /> +44 20 1234 5678</li>
                <li className="flex items-center gap-3"><Mail size={18} className="text-orange-400" /> catering@harincurry.com</li>
                <li className="flex items-center gap-3"><Clock size={18} className="text-orange-400" /> Mon - Sun: 9am - 9pm</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-6">Quick Links</h4>
              <ul className="space-y-4 text-emerald-100/60">
                <li><a href="#packages" className="hover:text-orange-400 transition-colors">Catering Packages</a></li>
                <li><a href="#quote-builder" className="hover:text-orange-400 transition-colors">Quote Builder</a></li>
                <li><a href="#features" className="hover:text-orange-400 transition-colors">Our Features</a></li>
                <li><a href="#" className="hover:text-orange-400 transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-white/10 text-center text-emerald-100/40 text-sm">
            © 2026 Harin Curry House. All rights reserved. Professional Catering Solutions.
          </div>
        </div>
      </footer>

      {/* Admin Panel Modal */}
      <AnimatePresence>
        {isAdminOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAdminOpen(false)}
              className="absolute inset-0 bg-emerald-950/80 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
            >
              <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-emerald-50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-emerald-800 rounded-xl flex items-center justify-center text-white">
                    <Settings size={20} />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-emerald-900">Admin Demo Panel</h2>
                    <p className="text-xs text-emerald-700 font-medium">Simulating Shopify Backend Control</p>
                  </div>
                </div>
                <button 
                  onClick={() => setIsAdminOpen(false)}
                  className="p-2 hover:bg-white rounded-full transition-colors text-gray-400 hover:text-gray-600"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="flex-grow overflow-y-auto p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  
                  {/* Global Settings */}
                  <div className="space-y-8">
                    <div>
                      <h3 className="text-lg font-bold text-emerald-900 mb-4 flex items-center gap-2">
                        <Zap size={18} className="text-orange-500" /> Global Rules
                      </h3>
                      <div className="space-y-4">
                        <div className="p-4 bg-gray-50 rounded-2xl flex items-center justify-between">
                          <div>
                            <p className="font-bold text-emerald-900">Seasonal Offer</p>
                            <p className="text-xs text-gray-500">Enable/Disable 10% discount</p>
                          </div>
                          <button 
                            onClick={() => setAdminSettings({...adminSettings, isSeasonalOfferEnabled: !adminSettings.isSeasonalOfferEnabled})}
                            className={`w-12 h-6 rounded-full transition-all relative ${adminSettings.isSeasonalOfferEnabled ? 'bg-emerald-600' : 'bg-gray-300'}`}
                          >
                            <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-all ${adminSettings.isSeasonalOfferEnabled ? 'left-6.5' : 'left-0.5'}`} />
                          </button>
                        </div>
                        <div className="p-4 bg-gray-50 rounded-2xl flex items-center justify-between">
                          <div>
                            <p className="font-bold text-emerald-900">Promotions Banner</p>
                            <p className="text-xs text-gray-500">Show/Hide special promo banner</p>
                          </div>
                          <button 
                            onClick={() => setAdminSettings({...adminSettings, isPromotionsEnabled: !adminSettings.isPromotionsEnabled})}
                            className={`w-12 h-6 rounded-full transition-all relative ${adminSettings.isPromotionsEnabled ? 'bg-emerald-600' : 'bg-gray-300'}`}
                          >
                            <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-all ${adminSettings.isPromotionsEnabled ? 'left-6.5' : 'left-0.5'}`} />
                          </button>
                        </div>
                        <div className="p-4 bg-gray-50 rounded-2xl">
                          <p className="font-bold text-emerald-900 mb-2">Discount Percentage</p>
                          <div className="flex items-center gap-4">
                            <input 
                              type="range" 
                              min="0" 
                              max="50" 
                              value={adminSettings.seasonalDiscountPercent}
                              onChange={(e) => setAdminSettings({...adminSettings, seasonalDiscountPercent: parseInt(e.target.value)})}
                              className="flex-grow accent-emerald-600"
                            />
                            <span className="font-bold text-emerald-800 w-12">{adminSettings.seasonalDiscountPercent}%</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-bold text-emerald-900 mb-4 flex items-center gap-2">
                        <Plus size={18} className="text-emerald-600" /> Quick Add Dish
                      </h3>
                      <div className="grid grid-cols-2 gap-2">
                        {(['Starters', 'Main Course', 'Breads', 'Rice', 'Desserts', 'Drinks'] as Category[]).map(cat => (
                          <button 
                            key={cat}
                            onClick={() => addDish(cat)}
                            className="p-3 text-xs font-bold bg-emerald-50 text-emerald-800 rounded-xl hover:bg-emerald-100 transition-colors flex items-center justify-center gap-2"
                          >
                            <Plus size={14} /> {cat}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Dish Management */}
                  <div>
                    <h3 className="text-lg font-bold text-emerald-900 mb-4 flex items-center gap-2">
                      <Utensils size={18} className="text-emerald-600" /> Manage Dishes & Prices
                    </h3>
                    <div className="space-y-3">
                      {dishes.map(dish => (
                        <div key={dish.id} className="p-3 bg-gray-50 rounded-xl flex items-center gap-3">
                          <img src={dish.image} className="w-10 h-10 rounded-lg object-cover" referrerPolicy="no-referrer" />
                          <div className="flex-grow">
                            <p className="text-xs font-bold text-emerald-900">{dish.name}</p>
                            <p className="text-[10px] text-gray-500 uppercase tracking-wider">{dish.category}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-gray-400">£</span>
                            <input 
                              type="number" 
                              step="0.5"
                              value={dish.pricePerPerson}
                              onChange={(e) => updateDishPrice(dish.id, parseFloat(e.target.value))}
                              className="w-16 p-1 text-xs font-bold border rounded bg-white text-emerald-900"
                            />
                            <button 
                              onClick={() => removeDish(dish.id)}
                              className="p-1.5 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-gray-50 border-t border-gray-100 flex justify-end">
                <button 
                  onClick={() => setIsAdminOpen(false)}
                  className="px-8 py-3 bg-emerald-800 text-white font-bold rounded-xl hover:bg-emerald-900 transition-all"
                >
                  Save & Close Demo Panel
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
