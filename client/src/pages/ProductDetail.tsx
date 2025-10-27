import { useQuery } from "@tanstack/react-query";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link, useRoute } from "wouter";
import { Star, ShoppingCart, Truck, Shield, ChevronLeft, ChevronRight } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import type { Product } from "@shared/schema";
import { useState } from "react";
import { trackEvent } from "@/lib/analytics";
import { useToast } from "@/hooks/use-toast";

export default function ProductDetail() {
  const [, params] = useRoute("/product/:id");
  const productId = params?.id;
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const { toast } = useToast();

  const { data: product, isLoading } = useQuery<Product>({
    queryKey: [`/api/products/${productId}`],
    enabled: !!productId,
  });

  const handleAddToCart = () => {
    trackEvent('add_to_cart', 'ecommerce', product?.title, product?.price);
    toast({
      title: "Added to cart!",
      description: `${quantity} x ${product?.title}`,
    });
  };

  const handleWhatsAppSeller = () => {
    trackEvent('whatsapp_seller', 'engagement', product?.seller);
    window.open(`https://wa.me/27729662236?text=Hi, I'm interested in ${product?.title}`, '_blank');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 max-w-7xl mx-auto px-4 py-8 w-full">
          <div className="animate-pulse">
            <div className="h-6 bg-muted rounded w-64 mb-8" />
            <div className="grid md:grid-cols-2 gap-8">
              <div className="aspect-square bg-muted rounded-lg" />
              <div className="space-y-4">
                <div className="h-8 bg-muted rounded w-3/4" />
                <div className="h-6 bg-muted rounded w-1/2" />
                <div className="h-12 bg-muted rounded w-1/3" />
                <div className="h-40 bg-muted rounded" />
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 max-w-7xl mx-auto px-4 py-8 text-center">
          <h1 className="text-2xl font-bold mb-4">Product not found</h1>
          <Link href="/">
            <Button>Back to Home</Button>
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const images = product.images || [];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 max-w-7xl mx-auto px-4 py-8 w-full">
        <nav className="text-sm text-muted-foreground mb-6" data-testid="breadcrumb">
          <Link href="/">
            <a className="hover:text-foreground">Home</a>
          </Link>
          {" / "}
          <Link href={`/products/${product.category}`}>
            <a className="hover:text-foreground capitalize">{product.category}</a>
          </Link>
          {" / "}
          <span className="text-foreground">{product.title}</span>
        </nav>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          <div>
            {images.length > 0 ? (
              <>
                <div className="aspect-square bg-muted rounded-lg mb-4 relative overflow-hidden">
                  <img 
                    src={images[currentImageIndex]} 
                    alt={product.title}
                    className="w-full h-full object-cover"
                  />
                  {images.length > 1 && (
                    <>
                      <Button
                        variant="outline"
                        size="icon"
                        className="absolute left-2 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur-sm"
                        onClick={() => setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length)}
                        data-testid="button-prev-image"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="icon"
                        className="absolute right-2 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur-sm"
                        onClick={() => setCurrentImageIndex((prev) => (prev + 1) % images.length)}
                        data-testid="button-next-image"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </Button>
                    </>
                  )}
                </div>
                {images.length > 1 && (
                  <div className="flex gap-2 overflow-x-auto">
                    {images.map((img, idx) => (
                      <button
                        key={idx}
                        onClick={() => setCurrentImageIndex(idx)}
                        className={`w-20 h-20 rounded-md overflow-hidden flex-shrink-0 border-2 ${
                          idx === currentImageIndex ? 'border-primary' : 'border-transparent'
                        }`}
                        data-testid={`button-thumbnail-${idx}`}
                      >
                        <img src={img} alt={`${product.title} ${idx + 1}`} className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <div className="aspect-square bg-muted rounded-lg flex items-center justify-center">
                <p className="text-muted-foreground">No image available</p>
              </div>
            )}
          </div>

          <div>
            <h1 className="font-heading text-3xl font-bold mb-4" data-testid="text-product-title">
              {product.title}
            </h1>
            
            <div className="flex items-center gap-2 mb-4">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`w-5 h-5 ${i < Math.floor(product.rating || 0) ? 'fill-primary text-primary' : 'text-muted'}`}
                  />
                ))}
              </div>
              <span className="text-sm font-medium">{product.rating?.toFixed(1) || '0.0'}</span>
              <span className="text-sm text-muted-foreground">({product.reviewCount || 0} reviews)</span>
            </div>

            <div className="mb-6">
              <div className="flex items-baseline gap-3 mb-2">
                <span className="text-4xl font-bold text-primary" data-testid="text-product-price">
                  R{product.price.toFixed(2)}
                </span>
                {product.originalPrice && product.originalPrice > product.price && (
                  <>
                    <span className="text-xl text-muted-foreground line-through">
                      R{product.originalPrice.toFixed(2)}
                    </span>
                    <span className="text-sm font-semibold text-green-600 bg-green-50 dark:bg-green-950 px-2 py-1 rounded">
                      Save {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                    </span>
                  </>
                )}
              </div>
              <p className="text-sm text-muted-foreground">Brand: <span className="text-foreground font-medium">{product.brand}</span></p>
              <p className="text-sm text-muted-foreground">Seller: <span className="text-foreground font-medium">{product.seller}</span></p>
            </div>

            <div className="mb-6">
              {product.inStock ? (
                <div className="flex items-center gap-2 text-green-600">
                  <Shield className="w-5 h-5" />
                  <span className="font-medium">In Stock</span>
                  {product.stock && product.stock < 10 && (
                    <span className="text-sm text-muted-foreground">({product.stock} available)</span>
                  )}
                </div>
              ) : (
                <div className="flex items-center gap-2 text-destructive">
                  <Shield className="w-5 h-5" />
                  <span className="font-medium">Out of Stock</span>
                </div>
              )}
            </div>

            <div className="mb-6">
              <label className="text-sm font-medium mb-2 block">Quantity</label>
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={!product.inStock}
                  data-testid="button-decrease-quantity"
                >
                  -
                </Button>
                <span className="w-12 text-center font-medium" data-testid="text-quantity">{quantity}</span>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity(Math.min(product.stock || 99, quantity + 1))}
                  disabled={!product.inStock}
                  data-testid="button-increase-quantity"
                >
                  +
                </Button>
              </div>
            </div>

            <div className="space-y-3 mb-6">
              <Button 
                className="w-full" 
                size="lg"
                disabled={!product.inStock}
                onClick={handleAddToCart}
                data-testid="button-add-to-cart"
              >
                <ShoppingCart className="w-5 h-5 mr-2" />
                Add to Cart
              </Button>
              <Button 
                variant="outline" 
                className="w-full" 
                size="lg"
                disabled={!product.inStock}
                data-testid="button-buy-now"
              >
                Buy Now
              </Button>
              <Button 
                variant="outline" 
                className="w-full gap-2" 
                size="lg"
                onClick={handleWhatsAppSeller}
                data-testid="button-whatsapp-seller"
              >
                <SiWhatsapp className="w-5 h-5" />
                Contact Seller on WhatsApp
              </Button>
            </div>

            <Card className="p-4 mb-6">
              <div className="flex items-start gap-3 mb-3">
                <Truck className="w-5 h-5 text-primary mt-0.5" />
                <div>
                  <p className="font-medium mb-1">Delivery Information</p>
                  <p className="text-sm text-muted-foreground">{product.delivery || "2-5 business days"}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Shield className="w-5 h-5 text-primary mt-0.5" />
                <div>
                  <p className="font-medium mb-1">Return Policy</p>
                  <p className="text-sm text-muted-foreground">30-day return policy for eligible items</p>
                </div>
              </div>
            </Card>

            <div className="prose prose-sm max-w-none">
              <h3 className="font-heading font-semibold text-lg mb-3">Product Description</h3>
              <p className="text-muted-foreground whitespace-pre-line">{product.description}</p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
