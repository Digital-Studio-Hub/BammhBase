import { useQuery } from "@tanstack/react-query";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "wouter";
import { ShoppingBag, Smartphone, TrendingUp, Shield, Truck, HeadphonesIcon, Star } from "lucide-react";
import type { Product } from "@shared/schema";
import { useEffect, useState } from "react";
import { trackEvent } from "@/lib/analytics";

const heroSlides = [
  {
    title: "Electronics for Every Need",
    subtitle: "Premium smartphones, laptops, and accessories from trusted sellers",
    cta: "Shop Electronics",
    link: "/products/electronics",
    image: "/logo-icon.png"
  },
  {
    title: "Fashion that Fits",
    subtitle: "Discover clothing from local brands and small businesses",
    cta: "Shop Clothing",
    link: "/products/clothing",
    image: "/logo-icon.png"
  },
  {
    title: "Support Local, Shop Smart",
    subtitle: "Connecting South African small businesses with customers nationwide",
    cta: "Learn More",
    link: "/about",
    image: "/logo-icon.png"
  }
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const { data: featuredProducts, isLoading } = useQuery<Product[]>({
    queryKey: ["/api/products?featured=true"],
  });

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        <section className="relative bg-gradient-to-br from-primary/10 via-background to-accent/5 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-transparent" />
          <div className="relative max-w-7xl mx-auto px-4 py-16 md:py-24">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="flex-1 text-center md:text-left">
                <h1 className="font-heading text-4xl md:text-6xl font-bold mb-4" data-testid="text-hero-title">
                  {heroSlides[currentSlide].title}
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground mb-6 max-w-2xl" data-testid="text-hero-subtitle">
                  {heroSlides[currentSlide].subtitle}
                </p>
                <Link href={heroSlides[currentSlide].link}>
                  <Button size="lg" variant="default" className="text-lg px-8" data-testid="button-hero-cta">
                    {heroSlides[currentSlide].cta}
                  </Button>
                </Link>
              </div>
              <div className="flex-1 flex justify-center">
                <img src={heroSlides[currentSlide].image} alt="Hero" className="w-64 h-64 object-contain" />
              </div>
            </div>
            <div className="flex justify-center gap-2 mt-8">
              {heroSlides.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentSlide(idx)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    idx === currentSlide ? 'bg-primary w-8' : 'bg-muted hover-elevate'
                  }`}
                  data-testid={`button-slide-${idx}`}
                />
              ))}
            </div>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 py-12">
          <h2 className="font-heading text-3xl font-bold mb-8 text-center">Shop by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <Link href="/products/electronics">
              <Card className="hover-elevate active-elevate-2 p-6 text-center cursor-pointer h-48 flex flex-col items-center justify-center" data-testid="card-category-electronics">
                <Smartphone className="w-12 h-12 mb-3 text-primary" />
                <h3 className="font-heading font-semibold text-lg">Electronics</h3>
                <p className="text-sm text-muted-foreground mt-1">Latest tech</p>
              </Card>
            </Link>
            <Link href="/products/clothing">
              <Card className="hover-elevate active-elevate-2 p-6 text-center cursor-pointer h-48 flex flex-col items-center justify-center" data-testid="card-category-clothing">
                <ShoppingBag className="w-12 h-12 mb-3 text-primary" />
                <h3 className="font-heading font-semibold text-lg">Clothing</h3>
                <p className="text-sm text-muted-foreground mt-1">Fashion trends</p>
              </Card>
            </Link>
            <Link href="/products/electronics">
              <Card className="hover-elevate active-elevate-2 p-6 text-center cursor-pointer h-48 flex flex-col items-center justify-center" data-testid="card-category-trending">
                <TrendingUp className="w-12 h-12 mb-3 text-primary" />
                <h3 className="font-heading font-semibold text-lg">Trending</h3>
                <p className="text-sm text-muted-foreground mt-1">Popular now</p>
              </Card>
            </Link>
            <Link href="/about">
              <Card className="hover-elevate active-elevate-2 p-6 text-center cursor-pointer h-48 flex flex-col items-center justify-center" data-testid="card-category-sellers">
                <Shield className="w-12 h-12 mb-3 text-primary" />
                <h3 className="font-heading font-semibold text-lg">Verified Sellers</h3>
                <p className="text-sm text-muted-foreground mt-1">Trusted quality</p>
              </Card>
            </Link>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 py-12">
          <h2 className="font-heading text-3xl font-bold mb-8">Featured Products</h2>
          {isLoading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => (
                <Card key={i} className="p-4 animate-pulse">
                  <div className="aspect-square bg-muted rounded-md mb-3" />
                  <div className="h-4 bg-muted rounded mb-2" />
                  <div className="h-4 bg-muted rounded w-2/3" />
                </Card>
              ))}
            </div>
          ) : featuredProducts && featuredProducts.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {featuredProducts.slice(0, 8).map((product) => (
                <Link key={product.id} href={`/product/${product.id}`}>
                  <Card className="hover-elevate active-elevate-2 overflow-hidden cursor-pointer" data-testid={`card-product-${product.id}`}>
                    <div className="aspect-square bg-muted relative">
                      {product.images && product.images[0] && (
                        <img 
                          src={product.images[0]} 
                          alt={product.title}
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                      )}
                      {!product.inStock && (
                        <div className="absolute top-2 right-2 bg-destructive text-destructive-foreground text-xs px-2 py-1 rounded">
                          Out of Stock
                        </div>
                      )}
                    </div>
                    <div className="p-4">
                      <p className="text-xs text-muted-foreground mb-1">{product.brand}</p>
                      <h3 className="font-medium text-sm mb-2 line-clamp-2">{product.title}</h3>
                      <div className="flex items-center gap-1 mb-2">
                        <Star className="w-4 h-4 fill-primary text-primary" />
                        <span className="text-sm font-medium">{product.rating?.toFixed(1) || '0.0'}</span>
                        <span className="text-xs text-muted-foreground">({product.reviewCount || 0})</span>
                      </div>
                      <div className="flex items-baseline gap-2">
                        <span className="text-lg font-bold text-primary">R{product.price.toFixed(2)}</span>
                        {product.originalPrice && product.originalPrice > product.price && (
                          <span className="text-sm text-muted-foreground line-through">
                            R{product.originalPrice.toFixed(2)}
                          </span>
                        )}
                      </div>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No featured products available at the moment.</p>
            </div>
          )}
          <div className="text-center mt-8">
            <Link href="/products/electronics">
              <Button variant="outline" size="lg" data-testid="button-view-all-products">
                View All Products
              </Button>
            </Link>
          </div>
        </section>

        <section className="bg-muted py-12 mt-12">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="font-heading text-3xl font-bold mb-8 text-center">Why Choose Bammhbase?</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-heading font-semibold text-xl mb-2">Secure Payments</h3>
                <p className="text-muted-foreground">
                  Safe and secure payment processing with multiple payment options
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Truck className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-heading font-semibold text-xl mb-2">Fast Delivery</h3>
                <p className="text-muted-foreground">
                  Nationwide delivery across South Africa in 2-5 business days
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <HeadphonesIcon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-heading font-semibold text-xl mb-2">Support Local</h3>
                <p className="text-muted-foreground">
                  Every purchase supports South African small businesses
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
