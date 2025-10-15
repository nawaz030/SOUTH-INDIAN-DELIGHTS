import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroImage from "@/assets/hero-dosa.jpg";

export const Hero = () => {
  const scrollToMenu = () => {
    document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="relative overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="South Indian cuisine" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/70" />
      </div>

      {/* Content */}
      <div className="container relative z-10 mx-auto px-4 py-20 md:py-32">
        <div className="max-w-2xl animate-fade-in">
          <div className="mb-6 inline-block rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
            Authentic South Indian Cuisine
          </div>
          
          <h1 className="mb-6 text-4xl font-bold tracking-tight text-foreground md:text-6xl lg:text-7xl text-shadow-soft">
            Experience the Rich Flavors of{" "}
            <span className="gradient-warm bg-clip-text text-transparent">
              South India
            </span>
          </h1>
          
          <p className="mb-8 text-lg text-muted-foreground md:text-xl">
            From crispy dosas to fluffy idlis, savor traditional South Indian delicacies 
            made with authentic spices and time-honored recipes. Order now and bring 
            the taste of South India to your home!
          </p>

          <div className="flex flex-col gap-4 sm:flex-row">
            <Button 
              size="lg" 
              className="gradient-warm text-foreground shadow-warm hover:opacity-90 transition-opacity"
              onClick={scrollToMenu}
            >
              Explore Menu
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            
            <Button 
              size="lg" 
              variant="outline"
              className="border-2"
            >
              Learn More
            </Button>
          </div>

          {/* Features */}
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <span className="text-2xl">🌿</span>
              </div>
              <div>
                <h3 className="font-semibold">100% Vegetarian</h3>
                <p className="text-sm text-muted-foreground">Pure & authentic</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <span className="text-2xl">🔥</span>
              </div>
              <div>
                <h3 className="font-semibold">Fresh & Hot</h3>
                <p className="text-sm text-muted-foreground">Made to order</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <span className="text-2xl">⚡</span>
              </div>
              <div>
                <h3 className="font-semibold">Quick Delivery</h3>
                <p className="text-sm text-muted-foreground">30 mins or less</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
