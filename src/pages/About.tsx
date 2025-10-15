import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useState } from "react";
import { Cart } from "@/components/Cart";
import { CartProvider } from "@/contexts/CartContext";

const About = () => {
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <CartProvider>
      <div className="min-h-screen flex flex-col">
        <Header onCartClick={() => setCartOpen(true)} />
        
        <main className="flex-1 py-16 md:py-24">
          <div className="container mx-auto px-4">
            {/* Header Section */}
            <div className="text-center mb-12 animate-fade-in">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                About <span className="gradient-warm bg-clip-text text-transparent">Us</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Bringing the authentic taste of South India to your table
              </p>
            </div>

            {/* Story Section */}
            <div className="max-w-4xl mx-auto space-y-12">
              <div className="bg-card rounded-lg p-8 shadow-warm">
                <h2 className="text-2xl font-bold mb-4 text-primary">Our Story</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  South Indian Delights was born from a passion for authentic South Indian cuisine 
                  and a desire to share these incredible flavors with food lovers everywhere. 
                  Our journey began in the heart of Chennai, where traditional recipes have been 
                  passed down through generations.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Every dish we serve is crafted with the same care and attention to detail that 
                  our grandmothers used in their kitchens. From the perfectly fermented idli batter 
                  to the crispy, golden dosas, we maintain the authentic taste that makes South 
                  Indian cuisine so beloved.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-card rounded-lg p-8 shadow-warm">
                  <div className="text-4xl mb-4">🌿</div>
                  <h3 className="text-xl font-bold mb-3">100% Vegetarian</h3>
                  <p className="text-muted-foreground">
                    All our dishes are purely vegetarian, prepared with fresh ingredients 
                    and traditional South Indian spices.
                  </p>
                </div>

                <div className="bg-card rounded-lg p-8 shadow-warm">
                  <div className="text-4xl mb-4">👨‍🍳</div>
                  <h3 className="text-xl font-bold mb-3">Expert Chefs</h3>
                  <p className="text-muted-foreground">
                    Our chefs have decades of experience in preparing authentic South 
                    Indian delicacies with perfection.
                  </p>
                </div>

                <div className="bg-card rounded-lg p-8 shadow-warm">
                  <div className="text-4xl mb-4">🔥</div>
                  <h3 className="text-xl font-bold mb-3">Fresh & Hot</h3>
                  <p className="text-muted-foreground">
                    Every order is prepared fresh and delivered hot to ensure the best 
                    taste and quality.
                  </p>
                </div>

                <div className="bg-card rounded-lg p-8 shadow-warm">
                  <div className="text-4xl mb-4">⚡</div>
                  <h3 className="text-xl font-bold mb-3">Fast Delivery</h3>
                  <p className="text-muted-foreground">
                    We ensure your food reaches you within 30 minutes, maintaining its 
                    freshness and flavor.
                  </p>
                </div>
              </div>

              <div className="bg-card rounded-lg p-8 shadow-warm">
                <h2 className="text-2xl font-bold mb-4 text-primary">Our Mission</h2>
                <p className="text-muted-foreground leading-relaxed">
                  To preserve and share the rich culinary heritage of South India by serving 
                  authentic, delicious food that brings joy to every meal. We believe that good 
                  food brings people together, and we're honored to be part of your dining experience.
                </p>
              </div>
            </div>
          </div>
        </main>

        <Footer />
        <Cart open={cartOpen} onClose={() => setCartOpen(false)} />
      </div>
    </CartProvider>
  );
};

export default About;
