import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useState } from "react";
import { Cart } from "@/components/Cart";
import { CartProvider } from "@/contexts/CartContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [cartOpen, setCartOpen] = useState(false);
  const navigate = useNavigate();
  
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const [signupData, setSignupData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Welcome back! Login successful.");
    navigate("/");
  };

  const handleSignupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (signupData.password !== signupData.confirmPassword) {
      toast.error("Passwords don't match!");
      return;
    }
    
    if (signupData.password.length < 6) {
      toast.error("Password must be at least 6 characters!");
      return;
    }
    
    toast.success("Account created successfully! Welcome to South Indian Delights.");
    navigate("/");
  };

  return (
    <CartProvider>
      <div className="min-h-screen flex flex-col">
        <Header onCartClick={() => setCartOpen(true)} />
        
        <main className="flex-1 py-16 md:py-24 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-md mx-auto">
              <div className="text-center mb-8 animate-fade-in">
                <h1 className="text-4xl font-bold mb-4">
                  Welcome <span className="gradient-warm bg-clip-text text-transparent">Back</span>
                </h1>
                <p className="text-muted-foreground">
                  Sign in to your account or create a new one
                </p>
              </div>

              <Card className="shadow-warm">
                <CardHeader>
                  <CardTitle>Account Access</CardTitle>
                  <CardDescription>
                    Login to track your orders and save your favorite dishes
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Tabs defaultValue="login" className="w-full">
                    <TabsList className="grid w-full grid-cols-2">
                      <TabsTrigger value="login">Login</TabsTrigger>
                      <TabsTrigger value="signup">Sign Up</TabsTrigger>
                    </TabsList>

                    {/* Login Tab */}
                    <TabsContent value="login">
                      <form onSubmit={handleLoginSubmit} className="space-y-4">
                        <div>
                          <label htmlFor="login-email" className="block text-sm font-medium mb-2">
                            Email *
                          </label>
                          <Input
                            id="login-email"
                            type="email"
                            required
                            value={loginData.email}
                            onChange={(e) =>
                              setLoginData({ ...loginData, email: e.target.value })
                            }
                            placeholder="your.email@example.com"
                          />
                        </div>

                        <div>
                          <label htmlFor="login-password" className="block text-sm font-medium mb-2">
                            Password *
                          </label>
                          <Input
                            id="login-password"
                            type="password"
                            required
                            value={loginData.password}
                            onChange={(e) =>
                              setLoginData({ ...loginData, password: e.target.value })
                            }
                            placeholder="Enter your password"
                          />
                        </div>

                        <Button
                          type="submit"
                          className="w-full gradient-warm text-foreground shadow-warm hover:opacity-90"
                          size="lg"
                        >
                          Login
                        </Button>

                        <div className="text-center">
                          <button
                            type="button"
                            className="text-sm text-primary hover:underline"
                            onClick={() => toast.info("Password reset feature coming soon!")}
                          >
                            Forgot password?
                          </button>
                        </div>
                      </form>
                    </TabsContent>

                    {/* Sign Up Tab */}
                    <TabsContent value="signup">
                      <form onSubmit={handleSignupSubmit} className="space-y-4">
                        <div>
                          <label htmlFor="signup-name" className="block text-sm font-medium mb-2">
                            Full Name *
                          </label>
                          <Input
                            id="signup-name"
                            type="text"
                            required
                            value={signupData.name}
                            onChange={(e) =>
                              setSignupData({ ...signupData, name: e.target.value })
                            }
                            placeholder="Your name"
                          />
                        </div>

                        <div>
                          <label htmlFor="signup-email" className="block text-sm font-medium mb-2">
                            Email *
                          </label>
                          <Input
                            id="signup-email"
                            type="email"
                            required
                            value={signupData.email}
                            onChange={(e) =>
                              setSignupData({ ...signupData, email: e.target.value })
                            }
                            placeholder="your.email@example.com"
                          />
                        </div>

                        <div>
                          <label htmlFor="signup-phone" className="block text-sm font-medium mb-2">
                            Phone Number *
                          </label>
                          <Input
                            id="signup-phone"
                            type="tel"
                            required
                            value={signupData.phone}
                            onChange={(e) =>
                              setSignupData({ ...signupData, phone: e.target.value })
                            }
                            placeholder="+91 98765 43210"
                          />
                        </div>

                        <div>
                          <label htmlFor="signup-password" className="block text-sm font-medium mb-2">
                            Password *
                          </label>
                          <Input
                            id="signup-password"
                            type="password"
                            required
                            value={signupData.password}
                            onChange={(e) =>
                              setSignupData({ ...signupData, password: e.target.value })
                            }
                            placeholder="Create a password (min. 6 characters)"
                          />
                        </div>

                        <div>
                          <label htmlFor="signup-confirm" className="block text-sm font-medium mb-2">
                            Confirm Password *
                          </label>
                          <Input
                            id="signup-confirm"
                            type="password"
                            required
                            value={signupData.confirmPassword}
                            onChange={(e) =>
                              setSignupData({ ...signupData, confirmPassword: e.target.value })
                            }
                            placeholder="Confirm your password"
                          />
                        </div>

                        <Button
                          type="submit"
                          className="w-full gradient-warm text-foreground shadow-warm hover:opacity-90"
                          size="lg"
                        >
                          Create Account
                        </Button>
                      </form>
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>

        <Footer />
        <Cart open={cartOpen} onClose={() => setCartOpen(false)} />
      </div>
    </CartProvider>
  );
};

export default Login;
