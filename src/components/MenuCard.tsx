import { MenuItem } from "@/types/menu";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Plus, Leaf, Flame } from "lucide-react";
import { useCart } from "@/contexts/CartContext";

interface MenuCardProps {
  item: MenuItem;
}

export const MenuCard = ({ item }: MenuCardProps) => {
  const { addItem } = useCart();

  const spiceColors = {
    mild: "bg-green-100 text-green-800",
    medium: "bg-orange-100 text-orange-800",
    spicy: "bg-red-100 text-red-800",
  };

  return (
    <Card className="overflow-hidden transition-all hover:shadow-warm hover:scale-[1.02] animate-fade-in">
      <div className="aspect-square overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          className="h-full w-full object-cover transition-transform hover:scale-110"
        />
      </div>
      
      <CardHeader>
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="text-xl">{item.name}</CardTitle>
          <div className="flex gap-1">
            {item.isVegetarian && (
              <Leaf className="h-5 w-5 text-green-600" />
            )}
          </div>
        </div>
        <CardDescription className="line-clamp-2">{item.description}</CardDescription>
      </CardHeader>
      
      <CardContent>
        <div className="flex flex-wrap gap-2 mb-3">
          <Badge className={spiceColors[item.spiceLevel]}>
            <Flame className="mr-1 h-3 w-3" />
            {item.spiceLevel}
          </Badge>
          <Badge variant="outline" className="capitalize">
            {item.category}
          </Badge>
        </div>
        
        {item.accompaniments && (
          <div className="text-sm text-muted-foreground">
            <span className="font-medium">Served with:</span>{" "}
            {item.accompaniments.join(", ")}
          </div>
        )}
      </CardContent>
      
      <CardFooter className="flex items-center justify-between">
        <div className="text-2xl font-bold text-primary">
          ₹{item.price}
        </div>
        <Button 
          onClick={() => addItem(item)}
          className="gradient-warm text-foreground shadow-warm hover:opacity-90"
        >
          <Plus className="mr-2 h-4 w-4" />
          Add to Cart
        </Button>
      </CardFooter>
    </Card>
  );
};
