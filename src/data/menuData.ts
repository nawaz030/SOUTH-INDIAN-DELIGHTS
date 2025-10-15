import { MenuItem } from "@/types/menu";
import idliImg from "@/assets/idli.jpg";
import masalaDosaImg from "@/assets/masala-dosa.jpg";
import vadaImg from "@/assets/vada.jpg";
import filterCoffeeImg from "@/assets/filter-coffee.jpg";
import uttapamImg from "@/assets/uttapam.jpg";
import pongalImg from "@/assets/pongal.jpg";
import ravaDosaImg from "@/assets/rava-dosa.jpg";

export const menuItems: MenuItem[] = [
  // Breakfast Items
  {
    id: "idli",
    name: "Idli (3 pcs)",
    description: "Soft, fluffy steamed rice cakes served with coconut chutney and sambar. A South Indian breakfast staple made from fermented rice and lentil batter.",
    price: 60,
    image: idliImg,
    category: "breakfast",
    spiceLevel: "mild",
    accompaniments: ["Coconut Chutney", "Sambar", "Tomato Chutney"],
    isVegetarian: true,
    isVegan: true,
  },
  {
    id: "masala-dosa",
    name: "Masala Dosa",
    description: "Crispy golden rice crepe filled with spiced potato masala, served with coconut chutney and sambar. The most beloved South Indian dish.",
    price: 90,
    image: masalaDosaImg,
    category: "breakfast",
    spiceLevel: "medium",
    accompaniments: ["Coconut Chutney", "Sambar", "Red Chutney"],
    isVegetarian: true,
    isVegan: true,
  },
  {
    id: "medu-vada",
    name: "Medu Vada (2 pcs)",
    description: "Crispy deep-fried lentil donuts with a soft interior, flavored with curry leaves, ginger, and black pepper. Best enjoyed hot!",
    price: 70,
    image: vadaImg,
    category: "breakfast",
    spiceLevel: "medium",
    accompaniments: ["Coconut Chutney", "Sambar"],
    isVegetarian: true,
    isVegan: true,
  },
  {
    id: "rava-dosa",
    name: "Rava Dosa",
    description: "Thin, crispy crepe made from semolina, rice flour, and spices. Doesn't require fermentation and has a unique lacy texture.",
    price: 85,
    image: ravaDosaImg,
    category: "breakfast",
    spiceLevel: "medium",
    accompaniments: ["Coconut Chutney", "Sambar"],
    isVegetarian: true,
    isVegan: true,
  },
  {
    id: "pongal",
    name: "Ven Pongal",
    description: "Savory rice and lentil porridge tempered with cumin, black pepper, curry leaves, and cashews. Comfort food at its finest!",
    price: 75,
    image: pongalImg,
    category: "breakfast",
    spiceLevel: "mild",
    accompaniments: ["Coconut Chutney", "Sambar"],
    isVegetarian: true,
    isVegan: false,
  },
  {
    id: "uttapam",
    name: "Onion Tomato Uttapam",
    description: "Thick, soft pancake made from fermented batter, topped with onions, tomatoes, and green chilies. A South Indian pizza!",
    price: 80,
    image: uttapamImg,
    category: "breakfast",
    spiceLevel: "medium",
    accompaniments: ["Coconut Chutney", "Sambar"],
    isVegetarian: true,
    isVegan: true,
  },
  
  // Beverages
  {
    id: "filter-coffee",
    name: "Filter Coffee",
    description: "Traditional South Indian coffee made with dark roasted beans, brewed in a metal filter, and served with frothy milk. The perfect start to your day!",
    price: 40,
    image: filterCoffeeImg,
    category: "beverages",
    spiceLevel: "mild",
    isVegetarian: true,
    isVegan: false,
  },
  {
    id: "masala-chai",
    name: "Masala Chai",
    description: "Aromatic tea brewed with cardamom, ginger, and other spices. Warming and energizing.",
    price: 30,
    image: filterCoffeeImg,
    category: "beverages",
    spiceLevel: "mild",
    isVegetarian: true,
    isVegan: false,
  },
];
