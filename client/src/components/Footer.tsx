import { Link } from "wouter";
import { SiWhatsapp, SiFacebook, SiInstagram, SiX } from "react-icons/si";
import { Mail, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Footer() {
  return (
    <footer className="bg-card border-t border-card-border mt-20">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          <div className="col-span-2 md:col-span-1">
            <img
              src="/logo-main.png"
              alt="Bammhbase.co.za Logo"
              className="h-16 mb-4"
            />
            <p className="text-sm text-muted-foreground mb-4">
              South Africa's trusted online marketplace supporting small
              businesses with electronics and clothing.
            </p>
            <div className="space-y-2">
              <a
                href="tel:0729662236"
                className="flex items-center gap-2 text-sm hover-elevate px-2 py-1 rounded-md -ml-2"
                data-testid="link-phone-footer"
              >
                <Phone className="w-4 h-4" />
                <span>072 966 2236</span>
              </a>
              <a
                href="tel:0608943214"
                className="flex items-center gap-2 text-sm hover-elevate px-2 py-1 rounded-md -ml-2"
                data-testid="link-phone-footer-2"
              >
                <Phone className="w-4 h-4" />
                <span>060 894 3214</span>
              </a>
              <a
                href="mailto:info@bammhbase.co.za"
                className="flex items-center gap-2 text-sm hover-elevate px-2 py-1 rounded-md -ml-2"
                data-testid="link-email-footer"
              >
                <Mail className="w-4 h-4" />
                <span>info@bammhbase.co.za</span>
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-heading font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/products/electronics">
                  <a
                    className="text-sm text-muted-foreground hover:text-foreground hover-elevate px-2 py-1 rounded-md -ml-2 inline-block"
                    data-testid="link-shop-electronics-footer"
                  >
                    Shop Electronics
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/products/clothing">
                  <a
                    className="text-sm text-muted-foreground hover:text-foreground hover-elevate px-2 py-1 rounded-md -ml-2 inline-block"
                    data-testid="link-shop-clothing-footer"
                  >
                    Shop Clothing
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/about">
                  <a
                    className="text-sm text-muted-foreground hover:text-foreground hover-elevate px-2 py-1 rounded-md -ml-2 inline-block"
                    data-testid="link-become-seller-footer"
                  >
                    Become a Seller
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/about">
                  <a
                    className="text-sm text-muted-foreground hover:text-foreground hover-elevate px-2 py-1 rounded-md -ml-2 inline-block"
                    data-testid="link-track-order-footer"
                  >
                    Track Order
                  </a>
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-semibold mb-4">
              Customer Service
            </h3>
            <ul className="space-y-2">
              <li>
                <Link href="/contact">
                  <a
                    className="text-sm text-muted-foreground hover:text-foreground hover-elevate px-2 py-1 rounded-md -ml-2 inline-block"
                    data-testid="link-faq-footer"
                  >
                    FAQs
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/about">
                  <a
                    className="text-sm text-muted-foreground hover:text-foreground hover-elevate px-2 py-1 rounded-md -ml-2 inline-block"
                    data-testid="link-shipping-footer"
                  >
                    Shipping Info
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/privacy">
                  <a
                    className="text-sm text-muted-foreground hover:text-foreground hover-elevate px-2 py-1 rounded-md -ml-2 inline-block"
                    data-testid="link-privacy-footer"
                  >
                    Privacy Policy
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/terms">
                  <a
                    className="text-sm text-muted-foreground hover:text-foreground hover-elevate px-2 py-1 rounded-md -ml-2 inline-block"
                    data-testid="link-terms-footer"
                  >
                    Terms & Conditions
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/contact">
                  <a
                    className="text-sm text-muted-foreground hover:text-foreground hover-elevate px-2 py-1 rounded-md -ml-2 inline-block"
                    data-testid="link-contact-footer"
                  >
                    Contact Us
                  </a>
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-semibold mb-4">Newsletter</h3>
            <p className="text-sm text-muted-foreground mb-3">
              Subscribe for deals and updates
            </p>
            <div className="flex gap-2 mb-4">
              <Input
                type="email"
                placeholder="Your email"
                className="text-sm"
                data-testid="input-newsletter-email"
              />
              <Button
                variant="default"
                size="sm"
                data-testid="button-newsletter-subscribe"
              >
                Subscribe
              </Button>
            </div>
            <div className="flex gap-2">
              <Button
                variant="ghost"
                size="icon"
                className="hover-elevate"
                data-testid="button-facebook"
              >
                <SiFacebook className="w-5 h-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="hover-elevate"
                data-testid="button-instagram"
              >
                <SiInstagram className="w-5 h-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="hover-elevate"
                data-testid="button-twitter"
              >
                <SiX className="w-5 h-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="hover-elevate"
                onClick={() =>
                  window.open("https://wa.me/27729662236", "_blank")
                }
                data-testid="button-whatsapp-footer"
              >
                <SiWhatsapp className="w-5 h-5" />
              </Button>
            </div>
          </div>

          <div className="flex flex-col items-center">
            <h3 className="font-heading font-semibold mb-4">Verified Badge</h3>
            <a
              href="https://lekker.network/the-lekker-network-verified"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-2 hover-elevate p-4 rounded-lg"
              data-testid="link-lekker-badge"
            >
              <img
                src="/lekker-badge.png"
                alt="Lekker Network Level 1 Certified Badge"
                className="w-32 h-32"
              />
              <p className="text-xs text-center font-medium text-muted-foreground">
                Lekker Network Verified
              </p>
            </a>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} Bammhbase.co.za. All rights
              reserved. Owner: Kamogelo Seema
            </p>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <MapPin className="w-4 h-4" />
              <span>Proudly South African</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
