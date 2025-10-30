import { Search, ShoppingCart, Menu, Phone, User, LogOut } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useState } from "react";
import { trackEvent } from "@/lib/analytics";
import { useAuth } from "@/hooks/use-auth";

export function Header() {
  const [location, setLocation] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();

  const handleWhatsAppClick = () => {
    trackEvent("whatsapp_click", "engagement", "header_whatsapp");
    window.open("https://wa.me/27729662236", "_blank");
  };

  return (
    <>
      <header className="sticky top-0 z-50 bg-background border-b border-border">
        <div className="bg-primary text-primary-foreground py-2">
          <div className="max-w-7xl mx-auto px-4 flex items-center justify-between text-sm">
            <div className="flex items-center gap-4">
              <a
                href="tel:0729662236"
                className="flex items-center gap-2 hover-elevate px-2 py-1 rounded-md"
                data-testid="link-phone-header"
              >
                <Phone className="w-4 h-4" />
                <span className="hidden sm:inline">072 966 2236</span>
              </a>
            </div>
            <p className="text-xs sm:text-sm font-medium">
              Supporting Small Businesses Across South Africa
            </p>
          </div>
        </div>

        <div className="hidden md:block">
          <div className="max-w-7xl mx-auto px-4 py-4">
            <div className="flex items-center justify-between gap-6">
              <Link href="/">
                <a className="flex items-center" data-testid="link-logo">
                  <img
                    src="/logo-main.png"
                    alt="Bammhbase.co.za Logo"
                    className="h-24"
                  />
                </a>
              </Link>

              <div className="flex-1 max-w-2xl">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    placeholder="Search for electronics, clothing, and more..."
                    className="pl-10 pr-4"
                    data-testid="input-search-desktop"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleWhatsAppClick}
                  data-testid="button-whatsapp-desktop"
                >
                  <SiWhatsapp className="w-5 h-5" />
                </Button>
                <Link href="/cart">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="relative"
                    data-testid="button-cart-desktop"
                  >
                    <ShoppingCart className="w-5 h-5" />
                    <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center">
                      0
                    </span>
                  </Button>
                </Link>
                {isAuthenticated ? (
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="ghost"
                        size="icon"
                        data-testid="button-user-menu"
                      >
                        <User className="w-5 h-5" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>{user?.name}</DropdownMenuLabel>
                      <DropdownMenuLabel className="font-normal text-sm text-muted-foreground">
                        {user?.email}
                      </DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem
                        onClick={logout}
                        data-testid="button-logout"
                      >
                        <LogOut className="w-4 h-4 mr-2" />
                        Logout
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                ) : (
                  <>
                    <Link href="/login">
                      <Button
                        variant="ghost"
                        data-testid="button-login-desktop"
                      >
                        Login
                      </Button>
                    </Link>
                    <Link href="/register">
                      <Button data-testid="button-register-desktop">
                        Sign Up
                      </Button>
                    </Link>
                  </>
                )}
              </div>
            </div>

            <nav className="flex items-center gap-6 mt-4 border-t border-border pt-4">
              <Link href="/products/electronics">
                <a
                  className={`text-sm font-medium hover-elevate px-3 py-2 rounded-md ${location === "/products/electronics" ? "bg-accent" : ""}`}
                  data-testid="link-electronics"
                >
                  Electronics
                </a>
              </Link>
              <Link href="/products/clothing">
                <a
                  className={`text-sm font-medium hover-elevate px-3 py-2 rounded-md ${location === "/products/clothing" ? "bg-accent" : ""}`}
                  data-testid="link-clothing"
                >
                  Clothing
                </a>
              </Link>
              <Link href="/about">
                <a
                  className={`text-sm font-medium hover-elevate px-3 py-2 rounded-md ${location === "/about" ? "bg-accent" : ""}`}
                  data-testid="link-about"
                >
                  About Us
                </a>
              </Link>
              <Link href="/contact">
                <a
                  className={`text-sm font-medium hover-elevate px-3 py-2 rounded-md ${location === "/contact" ? "bg-accent" : ""}`}
                  data-testid="link-contact"
                >
                  Contact
                </a>
              </Link>
            </nav>
          </div>
        </div>

        <div className="md:hidden">
          <div className="px-4 py-3 flex items-center justify-between">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="button-menu-mobile"
            >
              <Menu className="w-6 h-6" />
            </Button>

            <Link href="/">
              <a className="flex items-center" data-testid="link-logo-mobile">
                <img
                  src="/logo-icon.png"
                  alt="Bammhbase.co.za"
                  className="h-8"
                />
              </a>
            </Link>

            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={handleWhatsAppClick}
                data-testid="button-whatsapp-mobile"
              >
                <SiWhatsapp className="w-5 h-5" />
              </Button>
              <Link href="/cart">
                <Button
                  variant="ghost"
                  size="icon"
                  className="relative"
                  data-testid="button-cart-mobile"
                >
                  <ShoppingCart className="w-5 h-5" />
                  <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    0
                  </span>
                </Button>
              </Link>
              {isAuthenticated ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      data-testid="button-user-menu-mobile"
                    >
                      <User className="w-5 h-5" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuLabel>{user?.name}</DropdownMenuLabel>
                    <DropdownMenuLabel className="font-normal text-sm text-muted-foreground">
                      {user?.email}
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      onClick={logout}
                      data-testid="button-logout-mobile"
                    >
                      <LogOut className="w-4 h-4 mr-2" />
                      Logout
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setLocation("/login")}
                  data-testid="button-login-mobile"
                >
                  <User className="w-5 h-5" />
                </Button>
              )}
            </div>
          </div>

          <div className="px-4 pb-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                placeholder="Search products..."
                className="pl-10 pr-4"
                data-testid="input-search-mobile"
              />
            </div>
          </div>

          {mobileMenuOpen && (
            <nav className="px-4 pb-4 flex flex-col gap-2 border-t border-border pt-4">
              <Link href="/products/electronics">
                <a
                  className="text-sm font-medium hover-elevate px-3 py-2 rounded-md block"
                  data-testid="link-electronics-mobile"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Electronics
                </a>
              </Link>
              <Link href="/products/clothing">
                <a
                  className="text-sm font-medium hover-elevate px-3 py-2 rounded-md block"
                  data-testid="link-clothing-mobile"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Clothing
                </a>
              </Link>
              <Link href="/about">
                <a
                  className="text-sm font-medium hover-elevate px-3 py-2 rounded-md block"
                  data-testid="link-about-mobile"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  About Us
                </a>
              </Link>
              <Link href="/contact">
                <a
                  className="text-sm font-medium hover-elevate px-3 py-2 rounded-md block"
                  data-testid="link-contact-mobile"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Contact
                </a>
              </Link>
            </nav>
          )}
        </div>
      </header>
    </>
  );
}
