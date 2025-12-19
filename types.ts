
export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'Appetizers' | 'Main Course' | 'Desserts' | 'Beverages';
  image: string;
  calories: number;
  ingredients: string[];
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export interface UserMood {
  mood: string;
  preference: string;
}

export type View = 'home' | 'menu' | 'ai-assistant' | 'about';
