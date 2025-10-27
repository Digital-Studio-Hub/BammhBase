import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export default function Privacy() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        <div className="bg-primary text-primary-foreground py-12">
          <div className="max-w-7xl mx-auto px-4">
            <h1 className="font-heading text-4xl font-bold">Privacy Policy</h1>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 py-12">
          <div className="prose prose-lg max-w-none">
            <p className="text-sm text-muted-foreground mb-6">Last updated: {new Date().toLocaleDateString()}</p>

            <h2 className="font-heading text-2xl font-bold mt-8 mb-4">1. Introduction</h2>
            <p className="text-muted-foreground mb-4">
              Bammhbase.co.za ("we," "our," or "us") is committed to protecting your privacy. This Privacy 
              Policy explains how we collect, use, disclose, and safeguard your information when you use our 
              platform.
            </p>

            <h2 className="font-heading text-2xl font-bold mt-8 mb-4">2. Information We Collect</h2>
            <p className="text-muted-foreground mb-4">
              We collect information that you provide directly to us, including:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground mb-4">
              <li>Name and contact information (email, phone number, address)</li>
              <li>Account credentials (username and password)</li>
              <li>Payment information</li>
              <li>Shipping addresses</li>
              <li>Communication preferences</li>
              <li>Product reviews and ratings</li>
            </ul>

            <h2 className="font-heading text-2xl font-bold mt-8 mb-4">3. Automatically Collected Information</h2>
            <p className="text-muted-foreground mb-4">
              When you access our platform, we may automatically collect:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground mb-4">
              <li>Device information (IP address, browser type, operating system)</li>
              <li>Usage data (pages visited, time spent, clicks)</li>
              <li>Location information</li>
              <li>Cookies and similar technologies</li>
            </ul>

            <h2 className="font-heading text-2xl font-bold mt-8 mb-4">4. How We Use Your Information</h2>
            <p className="text-muted-foreground mb-4">
              We use the information we collect to:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground mb-4">
              <li>Process and fulfill your orders</li>
              <li>Communicate with you about your account and orders</li>
              <li>Provide customer support</li>
              <li>Improve and personalize your experience</li>
              <li>Send marketing communications (with your consent)</li>
              <li>Detect and prevent fraud</li>
              <li>Comply with legal obligations</li>
            </ul>

            <h2 className="font-heading text-2xl font-bold mt-8 mb-4">5. Information Sharing</h2>
            <p className="text-muted-foreground mb-4">
              We may share your information with:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground mb-4">
              <li>Sellers to fulfill your orders</li>
              <li>Payment processors to process transactions</li>
              <li>Shipping companies to deliver products</li>
              <li>Service providers who assist in our operations</li>
              <li>Law enforcement when required by law</li>
            </ul>

            <h2 className="font-heading text-2xl font-bold mt-8 mb-4">6. Data Security</h2>
            <p className="text-muted-foreground mb-4">
              We implement appropriate technical and organizational measures to protect your personal 
              information. However, no method of transmission over the Internet is 100% secure, and we 
              cannot guarantee absolute security.
            </p>

            <h2 className="font-heading text-2xl font-bold mt-8 mb-4">7. Your Rights</h2>
            <p className="text-muted-foreground mb-4">
              You have the right to:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground mb-4">
              <li>Access your personal information</li>
              <li>Correct inaccurate information</li>
              <li>Request deletion of your information</li>
              <li>Opt-out of marketing communications</li>
              <li>Object to processing of your information</li>
              <li>Request data portability</li>
            </ul>

            <h2 className="font-heading text-2xl font-bold mt-8 mb-4">8. Cookies</h2>
            <p className="text-muted-foreground mb-4">
              We use cookies and similar technologies to enhance your experience, analyze usage, and deliver 
              personalized content. You can control cookie settings through your browser.
            </p>

            <h2 className="font-heading text-2xl font-bold mt-8 mb-4">9. Third-Party Links</h2>
            <p className="text-muted-foreground mb-4">
              Our platform may contain links to third-party websites. We are not responsible for the privacy 
              practices of these websites and encourage you to review their privacy policies.
            </p>

            <h2 className="font-heading text-2xl font-bold mt-8 mb-4">10. Children's Privacy</h2>
            <p className="text-muted-foreground mb-4">
              Our platform is not intended for children under 18. We do not knowingly collect information 
              from children. If you believe we have collected information from a child, please contact us 
              immediately.
            </p>

            <h2 className="font-heading text-2xl font-bold mt-8 mb-4">11. POPIA Compliance</h2>
            <p className="text-muted-foreground mb-4">
              As a South African business, we comply with the Protection of Personal Information Act (POPIA). 
              We process your information lawfully, reasonably, and in a manner that does not infringe on 
              your privacy.
            </p>

            <h2 className="font-heading text-2xl font-bold mt-8 mb-4">12. Changes to Privacy Policy</h2>
            <p className="text-muted-foreground mb-4">
              We may update this Privacy Policy periodically. We will notify you of any material changes by 
              posting the new policy on this page with an updated effective date.
            </p>

            <h2 className="font-heading text-2xl font-bold mt-8 mb-4">13. Contact Us</h2>
            <p className="text-muted-foreground mb-4">
              If you have questions about this Privacy Policy, please contact us at:
              <br />
              Email: info@bammhbase.co.za
              <br />
              Phone: 072 966 2236 / 060 894 3214
              <br />
              Owner: Kamogelo Seema
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
