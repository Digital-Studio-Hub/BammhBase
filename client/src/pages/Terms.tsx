import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export default function Terms() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        <div className="bg-primary text-primary-foreground py-12">
          <div className="max-w-7xl mx-auto px-4">
            <h1 className="font-heading text-4xl font-bold">Terms & Conditions</h1>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 py-12">
          <div className="prose prose-lg max-w-none">
            <p className="text-sm text-muted-foreground mb-6">Last updated: {new Date().toLocaleDateString()}</p>

            <h2 className="font-heading text-2xl font-bold mt-8 mb-4">1. Acceptance of Terms</h2>
            <p className="text-muted-foreground mb-4">
              By accessing and using Bammhbase.co.za, you accept and agree to be bound by the terms and 
              provision of this agreement. If you do not agree to these terms, please do not use our services.
            </p>

            <h2 className="font-heading text-2xl font-bold mt-8 mb-4">2. Use of Platform</h2>
            <p className="text-muted-foreground mb-4">
              Bammhbase.co.za provides an online marketplace platform that connects buyers with sellers of 
              electronics and clothing. We facilitate transactions but do not directly sell products unless 
              otherwise specified.
            </p>

            <h2 className="font-heading text-2xl font-bold mt-8 mb-4">3. User Accounts</h2>
            <p className="text-muted-foreground mb-4">
              Users may be required to create an account to access certain features. You are responsible for:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground mb-4">
              <li>Maintaining the confidentiality of your account credentials</li>
              <li>All activities that occur under your account</li>
              <li>Providing accurate and current information</li>
              <li>Notifying us immediately of any unauthorized use</li>
            </ul>

            <h2 className="font-heading text-2xl font-bold mt-8 mb-4">4. Product Listings</h2>
            <p className="text-muted-foreground mb-4">
              Product descriptions, images, and prices are provided by sellers. While we strive for accuracy, 
              we cannot guarantee that all information is complete, reliable, current, or error-free.
            </p>

            <h2 className="font-heading text-2xl font-bold mt-8 mb-4">5. Orders and Payments</h2>
            <p className="text-muted-foreground mb-4">
              All orders are subject to availability and acceptance. We reserve the right to refuse or cancel 
              any order for any reason. Payment must be received before order processing begins.
            </p>

            <h2 className="font-heading text-2xl font-bold mt-8 mb-4">6. Shipping and Delivery</h2>
            <p className="text-muted-foreground mb-4">
              Standard delivery times are 2-5 business days within South Africa. Delivery times may vary 
              based on location and product availability. Risk of loss transfers to you upon delivery.
            </p>

            <h2 className="font-heading text-2xl font-bold mt-8 mb-4">7. Returns and Refunds</h2>
            <p className="text-muted-foreground mb-4">
              We offer a 30-day return policy on eligible items. Items must be unused, in original packaging, 
              and with all tags attached. Refunds will be processed within 7-10 business days of receiving 
              the returned item.
            </p>

            <h2 className="font-heading text-2xl font-bold mt-8 mb-4">8. Seller Responsibilities</h2>
            <p className="text-muted-foreground mb-4">
              Sellers on our platform must:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground mb-4">
              <li>Provide accurate product descriptions and images</li>
              <li>Honor listed prices and availability</li>
              <li>Ship products within stated timeframes</li>
              <li>Respond to customer inquiries promptly</li>
              <li>Comply with all applicable laws and regulations</li>
            </ul>

            <h2 className="font-heading text-2xl font-bold mt-8 mb-4">9. Prohibited Activities</h2>
            <p className="text-muted-foreground mb-4">
              Users may not:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground mb-4">
              <li>Use the platform for any illegal purposes</li>
              <li>Sell counterfeit or stolen goods</li>
              <li>Engage in fraudulent activities</li>
              <li>Violate intellectual property rights</li>
              <li>Harass or abuse other users or staff</li>
            </ul>

            <h2 className="font-heading text-2xl font-bold mt-8 mb-4">10. Limitation of Liability</h2>
            <p className="text-muted-foreground mb-4">
              Bammhbase.co.za shall not be liable for any indirect, incidental, special, consequential, or 
              punitive damages resulting from your use of or inability to use the platform.
            </p>

            <h2 className="font-heading text-2xl font-bold mt-8 mb-4">11. Changes to Terms</h2>
            <p className="text-muted-foreground mb-4">
              We reserve the right to modify these terms at any time. Changes will be effective immediately 
              upon posting. Continued use of the platform constitutes acceptance of modified terms.
            </p>

            <h2 className="font-heading text-2xl font-bold mt-8 mb-4">12. Contact Information</h2>
            <p className="text-muted-foreground mb-4">
              For questions about these terms, please contact us at:
              <br />
              Email: info@bammhbase.co.za
              <br />
              Phone: 072 966 2236 / 060 894 3214
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
