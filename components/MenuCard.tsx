
import React from 'react';
import { Plus, Info } from 'lucide-react';
import { MenuItem } from '../types';

interface MenuCardProps {
  item: MenuItem;
  onAddToCart: (item: MenuItem) => void;
  onShowDetails: (item: MenuItem) => void;
}

const MenuCard: React.FC<MenuCardProps> = ({ item, onAddToCart, onShowDetails }) => {
  return (
    <div className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100">
      <div className="relative h-64 overflow-hidden">
        <img 
          src={item.image} 
          alt={item.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-emerald-700 font-bold text-sm">
          ${item.price.toFixed(2)}
        </div>
        <div className="absolute bottom-4 left-4">
          <span className="bg-emerald-600 text-white px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
            {item.category}
          </span>
        </div>
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-bold mb-2 text-slate-800">{item.name}</h3>
        <p className="text-slate-500 text-sm line-clamp-2 mb-6">
          {item.description}
        </p>
        
        <div className="flex items-center justify-between pt-4 border-t border-slate-50">
          <button 
            onClick={() => onShowDetails(item)}
            className="flex items-center gap-1.5 text-slate-400 hover:text-emerald-600 transition-colors text-sm font-medium"
          >
            <Info size={18} />
            Nutrition
          </button>
          <button 
            onClick={() => onAddToCart(item)}
            className="bg-slate-900 hover:bg-emerald-600 text-white p-2.5 rounded-2xl flex items-center gap-2 transition-all active:scale-95"
          >
            <Plus size={20} />
            <span className="hidden sm:inline">Add to Cart</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default MenuCard;
