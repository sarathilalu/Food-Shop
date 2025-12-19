
import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import MenuCard from './components/MenuCard';
import Cart from './components/Cart';
import { MENU_ITEMS } from './constants';
import { MenuItem, CartItem, View } from './types';
import { getChefRecommendation, getNutritionDetails } from './services/geminiService';
// Fix: Added missing ShoppingBag, UtensilsCrossed, and X imports from lucide-react
import { Sparkles, BrainCircuit, Camera, Utensils, Info, CheckCircle2, ShoppingBag, UtensilsCrossed, X } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setView] = useState<View>('home');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [isNutritionModalOpen, setIsNutritionModalOpen] = useState(false);
  const [nutritionData, setNutritionData] = useState<any>(null);
  const [loadingNutrition, setLoadingNutrition] = useState(false);
  
  // AI Assistant State
  const [mood, setMood] = useState('');
  const [aiRecommendation, setAiRecommendation] = useState<string | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);

  const addToCart = (item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(0, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const handleShowDetails = async (item: MenuItem) => {
    setSelectedItem(item);
    setIsNutritionModalOpen(true);
    setLoadingNutrition(true);
    try {
      const data = await getNutritionDetails(item.name, item.ingredients);
      setNutritionData(data);
    } catch (error) {
      console.error("Failed to fetch nutrition data", error);
    } finally {
      setLoadingNutrition(false);
    }
  };

  const handleGetRecommendation = async () => {
    if (!mood.trim()) return;
    setIsAiLoading(true);
    try {
      const rec = await getChefRecommendation(mood, MENU_ITEMS);
      setAiRecommendation(rec);
    } catch (error) {
      console.error("AI Error:", error);
    } finally {
      setIsAiLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 selection:bg-emerald-100 selection:text-emerald-900">
      <Header 
        currentView={currentView} 
        setView={setView} 
        cartCount={cart.reduce((acc, i) => acc + i.quantity, 0)}
        onCartToggle={() => setIsCartOpen(true)}
      />

      <main className="pb-24">
        {currentView === 'home' && (
          <div className="animate-in fade-in duration-700">
            {/* Hero Section */}
            <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 z-0">
                <img 
                  src="https://picsum.photos/seed/restaurant/1920/1080" 
                  alt="Background" 
                  className="w-full h-full object-cover brightness-50"
                />
              </div>
              <div className="relative z-10 text-center text-white px-4 max-w-4xl">
                <div className="inline-flex items-center gap-2 bg-emerald-600/30 backdrop-blur-md px-4 py-2 rounded-full mb-8 border border-emerald-400/30">
                  <Sparkles size={16} className="text-emerald-300" />
                  <span className="text-sm font-semibold tracking-wide uppercase">AI-Powered Culinary Experience</span>
                </div>
                <h1 className="text-6xl md:text-8xl font-bold mb-6 tracking-tight leading-tight">
                  Taste the Future <br/> 
                  <span className="text-emerald-400 italic">Of Fine Dining</span>
                </h1>
                <p className="text-xl md:text-2xl text-slate-200 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
                  Discover curated gourmet dishes crafted by world-class chefs, enhanced with AI for your unique palate.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <button 
                    onClick={() => setView('menu')}
                    className="w-full sm:w-auto px-10 py-5 bg-emerald-600 hover:bg-emerald-500 rounded-2xl font-bold text-lg shadow-xl shadow-emerald-900/40 transition-all active:scale-95"
                  >
                    Explore Our Menu
                  </button>
                  <button 
                    onClick={() => setView('ai-assistant')}
                    className="w-full sm:w-auto px-10 py-5 glass hover:bg-white/20 rounded-2xl font-bold text-lg transition-all active:scale-95"
                  >
                    Meet AI Chef
                  </button>
                </div>
              </div>
            </section>

            {/* Featured Section */}
            <section className="max-w-7xl mx-auto px-4 py-24">
              <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-6">
                <div>
                  <h2 className="text-4xl font-bold text-slate-900 mb-4">Chef's Signature Selections</h2>
                  <p className="text-slate-500 max-w-lg text-lg">Hand-picked seasonal favorites that define our culinary philosophy: fresh, local, and innovative.</p>
                </div>
                <button onClick={() => setView('menu')} className="text-emerald-600 font-bold hover:underline">View Full Menu &rarr;</button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {MENU_ITEMS.slice(0, 3).map(item => (
                  <MenuCard 
                    key={item.id} 
                    item={item} 
                    onAddToCart={addToCart}
                    onShowDetails={handleShowDetails}
                  />
                ))}
              </div>
            </section>
          </div>
        )}

        {currentView === 'menu' && (
          <section className="max-w-7xl mx-auto px-4 py-12 animate-in slide-in-from-bottom-4 duration-500">
            <div className="mb-12 text-center">
              <h1 className="text-5xl font-bold mb-4">The Menu</h1>
              <p className="text-slate-500 max-w-xl mx-auto text-lg">Every dish is a masterpiece. Use our category filters to find your perfect craving.</p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {MENU_ITEMS.map(item => (
                <MenuCard 
                  key={item.id} 
                  item={item} 
                  onAddToCart={addToCart}
                  onShowDetails={handleShowDetails}
                />
              ))}
            </div>
          </section>
        )}

        {currentView === 'ai-assistant' && (
          <section className="max-w-4xl mx-auto px-4 py-12 animate-in zoom-in-95 duration-500">
            <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-2xl border border-emerald-50 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-50 rounded-full -mr-32 -mt-32 opacity-50 blur-3xl"></div>
              
              <div className="relative z-10">
                <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-600 mb-8">
                  <BrainCircuit size={36} />
                </div>
                
                <h2 className="text-4xl font-bold text-slate-900 mb-6">Personalize Your Palate</h2>
                <p className="text-slate-500 text-lg mb-8 leading-relaxed">
                  Tell our AI Chef how you're feeling today, and we'll craft the perfect meal recommendation tailored to your mood and cravings.
                </p>

                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-3 uppercase tracking-wider">How are you feeling?</label>
                    <textarea 
                      value={mood}
                      onChange={(e) => setMood(e.target.value)}
                      placeholder="e.g. I'm feeling stressed and need something healthy but comforting..."
                      className="w-full h-32 px-6 py-4 rounded-3xl bg-slate-50 border border-slate-200 focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all outline-none resize-none text-lg"
                    />
                  </div>
                  
                  <button 
                    onClick={handleGetRecommendation}
                    disabled={isAiLoading || !mood.trim()}
                    className="w-full bg-slate-900 hover:bg-emerald-600 disabled:bg-slate-300 text-white font-bold py-5 rounded-2xl text-lg flex items-center justify-center gap-3 transition-all shadow-xl shadow-slate-200 active:scale-95"
                  >
                    {isAiLoading ? (
                      <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
                    ) : (
                      <>
                        <Sparkles size={24} />
                        Get Chef's Recommendation
                      </>
                    )}
                  </button>
                </div>

                {aiRecommendation && (
                  <div className="mt-12 p-8 bg-emerald-50 rounded-[2rem] border border-emerald-100 animate-in slide-in-from-top-4 duration-500">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-emerald-600 shadow-sm">
                        <Utensils size={20} />
                      </div>
                      <h3 className="text-xl font-bold text-emerald-900 uppercase tracking-wide text-sm">Chef's Advice</h3>
                    </div>
                    <div className="prose prose-emerald max-w-none text-emerald-800 text-lg leading-relaxed">
                      {aiRecommendation.split('\n').map((para, i) => (
                        <p key={i} className="mb-4 last:mb-0">{para}</p>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
            
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-8 bg-white rounded-[2rem] border border-slate-100 flex gap-6 items-start">
                <div className="bg-emerald-50 p-4 rounded-2xl text-emerald-600">
                  <Camera size={28} />
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-2">Visual Scan</h4>
                  <p className="text-slate-500">Upload a photo of food you like, and we'll find its twin on our menu.</p>
                  <button className="mt-4 text-emerald-600 font-bold hover:underline text-sm uppercase">Try Visual Search</button>
                </div>
              </div>
              <div className="p-8 bg-white rounded-[2rem] border border-slate-100 flex gap-6 items-start">
                <div className="bg-orange-50 p-4 rounded-2xl text-orange-600">
                  <Info size={28} />
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-2">Smart Nutrition</h4>
                  <p className="text-slate-500">Get deep biochemical insights into every ingredient we use.</p>
                  <button className="mt-4 text-orange-600 font-bold hover:underline text-sm uppercase">Learn More</button>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>

      <Cart 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cart}
        onUpdateQuantity={updateQuantity}
        onRemove={removeFromCart}
      />

      {/* Nutrition Modal */}
      {isNutritionModalOpen && selectedItem && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setIsNutritionModalOpen(false)} />
          <div className="relative bg-white w-full max-w-2xl rounded-[2.5rem] overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300">
            <div className="h-48 relative">
              <img src={selectedItem.image} alt={selectedItem.name} className="w-full h-full object-cover" />
              <button onClick={() => setIsNutritionModalOpen(false)} className="absolute top-4 right-4 p-2 bg-black/20 hover:bg-black/40 text-white rounded-full transition-colors backdrop-blur-sm">
                <X size={20} />
              </button>
            </div>
            
            <div className="p-8">
              <div className="mb-8">
                <h3 className="text-3xl font-bold text-slate-900 mb-2">{selectedItem.name}</h3>
                <p className="text-slate-500 italic">Chef's Analysis & Nutritional Breakdown</p>
              </div>

              {loadingNutrition ? (
                <div className="py-12 flex flex-col items-center justify-center gap-4 text-slate-400">
                  <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-emerald-600"></div>
                  <p className="font-medium animate-pulse">Gemini is analyzing the plate...</p>
                </div>
              ) : nutritionData ? (
                <div className="space-y-8">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {[
                      { label: 'Calories', value: nutritionData.calories, color: 'emerald' },
                      { label: 'Protein', value: nutritionData.protein, color: 'blue' },
                      { label: 'Carbs', value: nutritionData.carbs, color: 'orange' },
                      { label: 'Fats', value: nutritionData.fats, color: 'rose' }
                    ].map(stat => (
                      <div key={stat.label} className={`p-4 rounded-2xl bg-${stat.color}-50 border border-${stat.color}-100`}>
                        <p className={`text-${stat.color}-600 text-xs font-bold uppercase mb-1`}>{stat.label}</p>
                        <p className="text-xl font-bold text-slate-800">{stat.value}</p>
                      </div>
                    ))}
                  </div>

                  <div>
                    <h4 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                      <CheckCircle2 size={20} className="text-emerald-600" />
                      Health & Wellness Benefits
                    </h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {nutritionData.benefits.map((benefit: string, idx: number) => (
                        <li key={idx} className="flex items-start gap-2 text-slate-600 text-sm">
                          <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full mt-1.5 flex-shrink-0" />
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button 
                    onClick={() => {
                      addToCart(selectedItem);
                      setIsNutritionModalOpen(false);
                    }}
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-4 rounded-2xl transition-all shadow-lg shadow-emerald-200"
                  >
                    Add to Cart - ${selectedItem.price.toFixed(2)}
                  </button>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      )}

      {/* Floating Cart Button for Mobile */}
      {cart.length > 0 && !isCartOpen && (
        <button 
          onClick={() => setIsCartOpen(true)}
          className="fixed bottom-6 right-6 z-40 bg-slate-900 text-white p-5 rounded-3xl shadow-2xl flex items-center gap-3 animate-in slide-in-from-bottom-8 duration-500 hover:scale-105 active:scale-95 transition-all md:hidden"
        >
          <div className="relative">
            <ShoppingBag size={24} />
            <span className="absolute -top-3 -right-3 w-6 h-6 bg-emerald-600 text-white text-xs font-bold flex items-center justify-center rounded-full border-2 border-slate-900">
              {cart.reduce((acc, i) => acc + i.quantity, 0)}
            </span>
          </div>
          <span className="font-bold">View Cart</span>
        </button>
      )}

      {/* Basic Footer */}
      <footer className="bg-white border-t border-slate-200 py-12 mt-12">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center text-white">
              <UtensilsCrossed size={18} />
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-800">Bistro<span className="text-emerald-600">AI</span></span>
          </div>
          <p className="text-slate-400 text-sm">© 2024 BistroAI Fine Dining. Powered by Gemini.</p>
          <div className="flex gap-6">
            <a href="#" className="text-slate-400 hover:text-emerald-600 transition-colors">Privacy</a>
            <a href="#" className="text-slate-400 hover:text-emerald-600 transition-colors">Terms</a>
            <a href="#" className="text-slate-400 hover:text-emerald-600 transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
