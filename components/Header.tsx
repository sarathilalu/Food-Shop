
import React from 'react';
import { ShoppingBag, Sparkles, UtensilsCrossed, Menu as MenuIcon, X } from 'lucide-react';
import { View } from '../types';

interface HeaderProps {
  currentView: View;
  setView: (view: View) => void;
  cartCount: number;
  onCartToggle: () => void;
}

const Header: React.FC<HeaderProps> = ({ currentView, setView, cartCount, onCartToggle }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  const navItems = [
    { label: 'Home', view: 'home' as View, icon: <UtensilsCrossed size={18} /> },
    { label: 'Menu', view: 'menu' as View, icon: <MenuIcon size={18} /> },
    { label: 'AI Chef', view: 'ai-assistant' as View, icon: <Sparkles size={18} /> },
  ];

  return (
    <header className="sticky top-0 z-50 glass border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div 
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => setView('home')}
        >
          <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-emerald-200">
            <UtensilsCrossed size={24} />
          </div>
          <span className="text-2xl font-bold tracking-tight text-slate-800">Bistro<span className="text-emerald-600">AI</span></span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.view}
              onClick={() => setView(item.view)}
              className={`flex items-center gap-2 text-sm font-medium transition-colors ${
                currentView === item.view ? 'text-emerald-600' : 'text-slate-600 hover:text-emerald-500'
              }`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <button 
            onClick={onCartToggle}
            className="relative p-2 text-slate-600 hover:bg-slate-100 rounded-full transition-all"
          >
            <ShoppingBag size={24} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-emerald-600 text-white text-[10px] font-bold flex items-center justify-center rounded-full animate-in zoom-in duration-300">
                {cartCount}
              </span>
            )}
          </button>
          
          <button 
            className="md:hidden p-2 text-slate-600"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <MenuIcon size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden glass border-b border-slate-200 px-4 py-4 absolute w-full animate-in slide-in-from-top duration-300">
          <nav className="flex flex-col gap-4">
            {navItems.map((item) => (
              <button
                key={item.view}
                onClick={() => {
                  setView(item.view);
                  setIsMobileMenuOpen(false);
                }}
                className={`flex items-center gap-3 p-2 rounded-lg text-lg font-medium ${
                  currentView === item.view ? 'bg-emerald-50 text-emerald-600' : 'text-slate-600'
                }`}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
