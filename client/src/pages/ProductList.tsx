import { useQuery } from "@tanstack/react-query";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link, useRoute } from "wouter";
import { Star, SlidersHorizontal } from "lucide-react";
import type { Product } from "@shared/schema";
import { useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function ProductList() {
  const [, params] = useRoute("/products/:category");
  const category = params?.category || "electronics";
  const [sortBy, setSortBy] = useState("relevance");

  const { data: products, isLoading } = useQuery<Product[]>({
    queryKey: [`/api/products?category=${category}`],
  });

  const sortedProducts = products ? [...products].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price;
      case "price-high":
        return b.price - a.price;
      case "rating":
        return (b.rating || 0) - (a.rating || 0);
      default:
        return 0;
    }
  }) : [];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 max-w-7xl mx-auto px-4 py-8 w-full">
        <div className="mb-6">
          <nav className="text-sm text-muted-foreground mb-4" data-testid="breadcrumb">
            <Link href="/">
              <a className="hover:text-foreground">Home</a>
            </Link>
            {" / "}
            <span className="text-foreground capitalize">{category}</span>
          </nav>
          
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h1 className="font-heading text-3xl font-bold capitalize mb-2" data-testid="text-category-title">
                {category}
              </h1>
              <p className="text-muted-foreground" data-testid="text-product-count">
                {products?.length || 0} products found
              </p>
            </div>
            
            <div className="flex items-center gap-4 w-full sm:w-auto">
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-full sm:w-48" data-testid="select-sort">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="relevance">Relevance</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                  <SelectItem value="rating">Top Rated</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[...Array(12)].map((_, i) => (
              <Card key={i} className="p-4 animate-pulse">
                <div className="aspect-square bg-muted rounded-md mb-3" />
                <div className="h-4 bg-muted rounded mb-2" />
                <div className="h-4 bg-muted rounded w-2/3 mb-2" />
                <div className="h-6 bg-muted rounded w-1/2" />
              </Card>
            ))}
          </div>
        ) : sortedProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {sortedProducts.map((product) => (
              <Link key={product.id} href={`/product/${product.id}`}>
                <Card className="hover-elevate active-elevate-2 overflow-hidden cursor-pointer h-full flex flex-col" data-testid={`card-product-${product.id}`}>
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
                  <div className="p-4 flex-1 flex flex-col">
                    <p className="text-xs text-muted-foreground mb-1">{product.brand}</p>
                    <h3 className="font-medium text-sm mb-2 line-clamp-2 flex-1">{product.title}</h3>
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
                    {product.inStock && product.stock && product.stock < 5 && (
                      <p className="text-xs text-destructive mt-2">Only {product.stock} left in stock</p>
                    )}
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-muted-foreground text-lg mb-4">No products found in this category.</p>
            <Link href="/">
              <Button variant="default" data-testid="button-back-home">
                Back to Home
              </Button>
            </Link>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
