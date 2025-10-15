export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: "breakfast" | "meals" | "snacks" | "beverages" | "sweets";
  spiceLevel: "mild" | "medium" | "spicy";
  accompaniments?: string[];
  isVegetarian: boolean;
  isVegan: boolean;
}

export interface CartItem extends MenuItem {
  quantity: number;
}
