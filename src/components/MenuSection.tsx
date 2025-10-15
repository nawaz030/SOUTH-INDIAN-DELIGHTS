import { useState } from "react";
import { menuItems } from "@/data/menuData";
import { MenuCard } from "./MenuCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

type Category = "all" | "breakfast" | "meals" | "snacks" | "beverages" | "sweets";

export const MenuSection = () => {
  const [selectedCategory, setSelectedCategory] = useState<Category>("all");
  const [searchTerm, setSearchTerm] = useState("");

  const categories: { value: Category; label: string }[] = [
    { value: "all", label: "All Items" },
    { value: "breakfast", label: "Breakfast" },
    { value: "meals", label: "Meals" },
    { value: "snacks", label: "Snacks" },
    { value: "beverages", label: "Beverages" },
    { value: "sweets", label: "Sweets" },
  ];

  const filteredItems = menuItems.filter((item) => {
    const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="menu" className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Our <span className="gradient-warm bg-clip-text text-transparent">Delicious</span> Menu
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our authentic South Indian dishes, each made with traditional recipes 
            and the finest ingredients
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-md mx-auto mb-8">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search for dishes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((category) => (
            <Button
              key={category.value}
              variant={selectedCategory === category.value ? "default" : "outline"}
              onClick={() => setSelectedCategory(category.value)}
              className={selectedCategory === category.value ? "gradient-warm text-foreground" : ""}
            >
              {category.label}
            </Button>
          ))}
        </div>

        {/* Menu Grid */}
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-lg text-muted-foreground">
              No items found. Try a different search or category.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};
