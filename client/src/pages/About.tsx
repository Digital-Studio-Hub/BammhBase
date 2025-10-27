import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Shield, Heart, TrendingUp, Users } from "lucide-react";
import { Link } from "wouter";

export default function About() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        <div className="bg-primary text-primary-foreground py-12">
          <div className="max-w-7xl mx-auto px-4">
            <h1 className="font-heading text-4xl font-bold mb-4">About Bammhbase</h1>
            <p className="text-lg opacity-90">Empowering South African small businesses through e-commerce</p>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 py-12">
          <div className="prose prose-lg max-w-none">
            <h2 className="font-heading text-3xl font-bold mb-6">Our Story</h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Bammhbase.co.za was founded by Kamogelo Seema with a vision to create a thriving online marketplace 
              that connects South African small businesses with customers nationwide. We believe in the power of 
              local entrepreneurship and the importance of supporting homegrown talent.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Similar to established platforms like Takealot, but with a focus on empowering small businesses, 
              Bammhbase provides a reliable, user-friendly platform where sellers can reach a wider audience 
              and customers can discover quality products from trusted local brands.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 my-12">
            <Card className="p-6">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Heart className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-heading text-xl font-semibold mb-2">Our Mission</h3>
              <p className="text-muted-foreground">
                To empower South African small businesses with a platform that enables them to compete 
                in the digital marketplace while providing customers with quality products and exceptional service.
              </p>
            </Card>

            <Card className="p-6">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-heading text-xl font-semibold mb-2">Our Vision</h3>
              <p className="text-muted-foreground">
                To become South Africa's leading e-commerce platform for small businesses, creating 
                economic opportunities and fostering entrepreneurship across the nation.
              </p>
            </Card>
          </div>

          <div className="bg-muted rounded-lg p-8 my-12">
            <h2 className="font-heading text-3xl font-bold mb-6 text-center">Why Choose Bammhbase?</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Verified Sellers</h3>
                <p className="text-sm text-muted-foreground">
                  All our sellers are verified and vetted to ensure quality and reliability
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Community Focused</h3>
                <p className="text-sm text-muted-foreground">
                  Supporting local businesses means supporting our communities
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Customer Care</h3>
                <p className="text-sm text-muted-foreground">
                  Dedicated support to ensure your shopping experience is seamless
                </p>
              </div>
            </div>
          </div>

          <div className="prose prose-lg max-w-none">
            <h2 className="font-heading text-3xl font-bold mb-6">What We Offer</h2>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">✓</span>
                <span>Wide range of electronics from smartphones to laptops and accessories</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">✓</span>
                <span>Fashion and clothing from local brands and designers</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">✓</span>
                <span>Secure payment processing with multiple payment options</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">✓</span>
                <span>Fast and reliable delivery across South Africa (2-5 business days)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">✓</span>
                <span>30-day return policy for peace of mind</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">✓</span>
                <span>Dedicated customer support via phone, email, and WhatsApp</span>
              </li>
            </ul>
          </div>

          <div className="bg-primary/5 rounded-lg p-8 my-12 text-center">
            <h2 className="font-heading text-3xl font-bold mb-4">Become a Seller</h2>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Are you a small business owner looking to expand your reach? Join our growing community 
              of sellers and start selling to customers across South Africa today.
            </p>
            <Link href="/contact">
              <Button size="lg" data-testid="button-become-seller">
                Get Started as a Seller
              </Button>
            </Link>
          </div>

          <div className="text-center my-12">
            <img 
              src="/lekker-badge.png" 
              alt="Lekker Network Level 1 Certified" 
              className="w-32 h-32 mx-auto mb-4"
            />
            <p className="text-sm text-muted-foreground">
              Bammhbase is proud to be Lekker Network Level 1 Verified
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
