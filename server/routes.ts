import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactSchema, emailRequestSchema, insertUserSchema, type User } from "@shared/schema";
import { SendMailClient } from "zeptomail";
import bcrypt from "bcryptjs";
import passport from "./auth";
import { requireAuth, requireRole } from "./auth";

export async function registerRoutes(app: Express): Promise<Server> {
  app.get("/api/products", async (req, res) => {
    try {
      const { category, featured } = req.query;
      
      let products;
      if (featured === "true") {
        products = await storage.getFeaturedProducts();
      } else if (category) {
        products = await storage.getProductsByCategory(category as string);
      } else {
        products = await storage.getAllProducts();
      }
      
      res.json(products);
    } catch (error) {
      console.error("Error fetching products:", error);
      res.status(500).json({ error: "Failed to fetch products" });
    }
  });

  app.get("/api/products/:id", async (req, res) => {
    try {
      const product = await storage.getProductById(req.params.id);
      
      if (!product) {
        return res.status(404).json({ error: "Product not found" });
      }
      
      res.json(product);
    } catch (error) {
      console.error("Error fetching product:", error);
      res.status(500).json({ error: "Failed to fetch product" });
    }
  });

  // Authentication routes
  app.post("/api/auth/register", async (req, res) => {
    try {
      const validatedData = insertUserSchema.parse(req.body);
      
      const existingUser = await storage.getUserByEmail(validatedData.email);
      if (existingUser) {
        return res.status(400).json({ message: "Email already registered" });
      }

      const hashedPassword = await bcrypt.hash(validatedData.password, 10);
      
      const user = await storage.createUser({
        ...validatedData,
        password: hashedPassword,
      });

      req.login(user, (err) => {
        if (err) {
          console.error("Error logging in after registration:", err);
          return res.status(500).json({ message: "Registration successful but login failed" });
        }
        
        const { password: _, ...userWithoutPassword } = user;
        res.status(201).json({
          message: "Registration successful",
          user: userWithoutPassword,
        });
      });
    } catch (error: any) {
      console.error("Registration error:", error);
      if (error.name === "ZodError") {
        return res.status(400).json({ message: "Invalid input data", errors: error.errors });
      }
      res.status(500).json({ message: "Registration failed" });
    }
  });

  app.post("/api/auth/login", (req, res, next) => {
    passport.authenticate("local", (err: any, user: Express.User | false, info: any) => {
      if (err) {
        console.error("Login error:", err);
        return res.status(500).json({ message: "Login failed" });
      }
      
      if (!user) {
        return res.status(401).json({ message: info?.message || "Invalid credentials" });
      }

      req.login(user, (loginErr) => {
        if (loginErr) {
          console.error("Session creation error:", loginErr);
          return res.status(500).json({ message: "Login failed" });
        }

        const { password: _, ...userWithoutPassword } = user as User;
        res.json({
          message: "Login successful",
          user: userWithoutPassword,
        });
      });
    })(req, res, next);
  });

  app.post("/api/auth/logout", (req, res) => {
    req.logout((err) => {
      if (err) {
        console.error("Logout error:", err);
        return res.status(500).json({ message: "Logout failed" });
      }
      res.json({ message: "Logout successful" });
    });
  });

  app.get("/api/auth/me", requireAuth, (req, res) => {
    const { password: _, ...userWithoutPassword } = req.user as User;
    res.json({ user: userWithoutPassword });
  });

  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = insertContactSchema.parse(req.body);
      const submission = await storage.createContactSubmission(validatedData);
      
      const emailHtml = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: linear-gradient(135deg, #EAB308 0%, #CA8A04 100%); padding: 30px; text-align: center;">
            <h1 style="color: white; margin: 0;">New Contact Form Submission</h1>
          </div>
          <div style="padding: 30px; background: #f9f9f9;">
            <h2 style="color: #333; margin-top: 0;">Contact Details</h2>
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 10px; background: white; border: 1px solid #ddd;"><strong>Name:</strong></td>
                <td style="padding: 10px; background: white; border: 1px solid #ddd;">${validatedData.name}</td>
              </tr>
              <tr>
                <td style="padding: 10px; background: white; border: 1px solid #ddd;"><strong>Email:</strong></td>
                <td style="padding: 10px; background: white; border: 1px solid #ddd;">${validatedData.email}</td>
              </tr>
              ${validatedData.phone ? `
              <tr>
                <td style="padding: 10px; background: white; border: 1px solid #ddd;"><strong>Phone:</strong></td>
                <td style="padding: 10px; background: white; border: 1px solid #ddd;">${validatedData.phone}</td>
              </tr>
              ` : ''}
              <tr>
                <td style="padding: 10px; background: white; border: 1px solid #ddd;"><strong>Subject:</strong></td>
                <td style="padding: 10px; background: white; border: 1px solid #ddd;">${validatedData.subject}</td>
              </tr>
            </table>
            <h3 style="color: #333; margin-top: 20px;">Message:</h3>
            <div style="padding: 15px; background: white; border: 1px solid #ddd; white-space: pre-wrap;">${validatedData.message}</div>
          </div>
          <div style="padding: 20px; background: #333; color: white; text-align: center;">
            <p style="margin: 0;">Bammhbase.co.za - Supporting South African Small Businesses</p>
          </div>
        </div>
      `;

      const confirmationHtml = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: linear-gradient(135deg, #EAB308 0%, #CA8A04 100%); padding: 30px; text-align: center;">
            <h1 style="color: white; margin: 0;">Thank You for Contacting Us!</h1>
          </div>
          <div style="padding: 30px; background: #f9f9f9;">
            <p style="font-size: 16px; color: #333;">Dear ${validatedData.name},</p>
            <p style="font-size: 16px; color: #333;">Thank you for reaching out to Bammhbase.co.za. We have received your message and will respond within 24 hours.</p>
            <h3 style="color: #333;">Your Message Details:</h3>
            <div style="padding: 15px; background: white; border-left: 4px solid #EAB308;">
              <p style="margin: 5px 0;"><strong>Subject:</strong> ${validatedData.subject}</p>
              <p style="margin: 5px 0;"><strong>Message:</strong></p>
              <p style="margin: 10px 0; white-space: pre-wrap;">${validatedData.message}</p>
            </div>
            <p style="font-size: 16px; color: #333; margin-top: 20px;">If you need immediate assistance, please contact us at:</p>
            <p style="font-size: 16px; color: #333;">📞 072 966 2236 / 060 894 3214</p>
          </div>
          <div style="padding: 20px; background: #333; color: white; text-align: center;">
            <p style="margin: 0;">Bammhbase.co.za - Supporting South African Small Businesses</p>
            <p style="margin: 5px 0; font-size: 12px;">Owner: Kamogelo Seema</p>
          </div>
        </div>
      `;

      fetch(`${req.protocol}://${req.get('host')}/api/send-mail`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          to: 'raymond@digitalstudiohub.com',
          toName: 'Bammhbase Admin',
          subject: `New Contact Form: ${validatedData.subject}`,
          htmlBody: emailHtml,
        }),
      }).catch(err => console.error("Failed to send admin notification email:", err));

      fetch(`${req.protocol}://${req.get('host')}/api/send-mail`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          to: validatedData.email,
          toName: validatedData.name,
          subject: 'Thank you for contacting Bammhbase.co.za',
          htmlBody: confirmationHtml,
        }),
      }).catch(err => console.error("Failed to send confirmation email:", err));
      
      res.json(submission);
    } catch (error) {
      console.error("Error processing contact submission:", error);
      res.status(400).json({ error: "Invalid contact data" });
    }
  });

  app.post("/api/send-mail", async (req, res) => {
    try {
      const validatedData = emailRequestSchema.parse(req.body);
      
      const token = process.env.ZEPTOMAIL_TOKEN;
      if (!token) {
        console.error("ZEPTOMAIL_TOKEN not configured");
        return res.status(500).json({ error: "Email service not configured" });
      }

      const url = "https://api.zeptomail.com/v1.1/email";
      const client = new SendMailClient({ url, token });

      await client.sendMail({
        from: {
          address: "noreply@bammhbase.co.za",
          name: "Bammhbase"
        },
        to: [
          {
            email_address: {
              address: validatedData.to,
              name: validatedData.toName
            }
          }
        ],
        subject: validatedData.subject,
        htmlbody: validatedData.htmlBody,
      });

      res.json({ success: true, message: "Email sent successfully" });
    } catch (error) {
      console.error("Error sending email:", error);
      res.status(500).json({ error: "Failed to send email" });
    }
  });

  app.get("/api/schema/organization", (req, res) => {
    const schema = {
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "Bammhbase",
      "url": "https://bammhbase.co.za",
      "logo": "https://bammhbase.co.za/logo-main.png",
      "description": "South Africa's trusted online marketplace for electronics and clothing, supporting small businesses nationwide",
      "address": {
        "@type": "PostalAddress",
        "addressCountry": "ZA",
        "addressRegion": "Gauteng"
      },
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "+27-72-966-2236",
        "contactType": "customer service",
        "areaServed": "ZA",
        "availableLanguage": ["en", "af"]
      },
      "founder": {
        "@type": "Person",
        "name": "Kamogelo Seema"
      }
    };
    res.json(schema);
  });

  app.get("/sitemap.xml", (req, res) => {
    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://bammhbase.co.za/</loc>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://bammhbase.co.za/products/electronics</loc>
    <changefreq>daily</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://bammhbase.co.za/products/clothing</loc>
    <changefreq>daily</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://bammhbase.co.za/about</loc>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>https://bammhbase.co.za/contact</loc>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>https://bammhbase.co.za/terms</loc>
    <changefreq>yearly</changefreq>
    <priority>0.5</priority>
  </url>
  <url>
    <loc>https://bammhbase.co.za/privacy</loc>
    <changefreq>yearly</changefreq>
    <priority>0.5</priority>
  </url>
</urlset>`;
    res.header('Content-Type', 'application/xml');
    res.send(sitemap);
  });

  app.get("/robots.txt", (req, res) => {
    const robots = `User-agent: *
Allow: /
Sitemap: https://bammhbase.co.za/sitemap.xml`;
    res.header('Content-Type', 'text/plain');
    res.send(robots);
  });

  const httpServer = createServer(app);
  return httpServer;
}
