import { type Product, type InsertProduct, type ContactSubmission, type InsertContact } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getAllProducts(): Promise<Product[]>;
  getProductsByCategory(category: string): Promise<Product[]>;
  getProductById(id: string): Promise<Product | undefined>;
  getFeaturedProducts(): Promise<Product[]>;
  createProduct(product: InsertProduct): Promise<Product>;
  createContactSubmission(contact: InsertContact): Promise<ContactSubmission>;
}

export class MemStorage implements IStorage {
  private products: Map<string, Product>;
  private contactSubmissions: Map<string, ContactSubmission>;

  constructor() {
    this.products = new Map();
    this.contactSubmissions = new Map();
    this.seedProducts();
  }

  private seedProducts() {
    const sampleProducts: InsertProduct[] = [
      {
        title: "Samsung Galaxy S23 Ultra 256GB",
        description: "Experience the pinnacle of mobile innovation with the Samsung Galaxy S23 Ultra. Featuring a stunning 6.8-inch Dynamic AMOLED display, powerful Snapdragon processor, and revolutionary 200MP camera system. Perfect for photography enthusiasts and power users who demand the best. Includes S Pen for enhanced productivity. 5G connectivity ensures blazing-fast internet speeds. Long-lasting 5000mAh battery keeps you connected all day.",
        category: "electronics",
        price: 21999.99,
        originalPrice: 24999.99,
        brand: "Samsung",
        seller: "TechHub SA",
        stock: 15,
        inStock: true,
        rating: 4.8,
        reviewCount: 124,
        images: ["/logo-icon.png"],
        delivery: "2-3 business days",
        featured: true,
      },
      {
        title: "Apple iPhone 14 Pro 128GB Space Black",
        description: "The Apple iPhone 14 Pro delivers cutting-edge performance with the A16 Bionic chip, ProMotion display with Always-On technology, and a revolutionary 48MP main camera. Dynamic Island brings new ways to interact with your iPhone. Ceramic Shield front cover offers superior durability. Capture stunning photos and videos in any lighting condition with advanced computational photography.",
        category: "electronics",
        price: 19499.99,
        originalPrice: 21999.99,
        brand: "Apple",
        seller: "iStore ZA",
        stock: 8,
        inStock: true,
        rating: 4.9,
        reviewCount: 203,
        images: ["/logo-icon.png"],
        delivery: "2-3 business days",
        featured: true,
      },
      {
        title: "HP Pavilion 15 Laptop - Intel Core i7, 16GB RAM, 512GB SSD",
        description: "Powerful and versatile laptop perfect for work and entertainment. Intel Core i7 11th Gen processor delivers exceptional performance for multitasking. 16GB DDR4 RAM ensures smooth operation. 512GB SSD provides ample storage and lightning-fast boot times. 15.6-inch Full HD display with anti-glare technology. Backlit keyboard for comfortable typing in any environment. Long battery life up to 8 hours.",
        category: "electronics",
        price: 12999.99,
        brand: "HP",
        seller: "Computer World",
        stock: 12,
        inStock: true,
        rating: 4.6,
        reviewCount: 87,
        images: ["/logo-icon.png"],
        delivery: "3-5 business days",
        featured: true,
      },
      {
        title: "Sony WH-1000XM5 Wireless Noise Cancelling Headphones",
        description: "Industry-leading noise cancellation with two processors controlling 8 microphones for unprecedented quiet. Magnificent sound quality with 30mm driver units. Up to 30 hours battery life with quick charging (3 min charge = 3 hours playback). Speak-to-Chat technology automatically pauses music when you start talking. Premium comfort with soft-fit leather for all-day listening.",
        category: "electronics",
        price: 6999.99,
        originalPrice: 7999.99,
        brand: "Sony",
        seller: "Audio Excellence",
        stock: 25,
        inStock: true,
        rating: 4.9,
        reviewCount: 156,
        images: ["/logo-icon.png"],
        delivery: "2-3 business days",
        featured: true,
      },
      {
        title: "LG 55\" 4K UHD Smart TV with webOS",
        description: "Immerse yourself in stunning 4K resolution with vibrant colors and deep blacks. webOS smart platform provides easy access to Netflix, YouTube, and more. AI ThinQ technology for voice control and smart home integration. HDR10 support for enhanced contrast and color accuracy. Sleek design complements any living space. Multiple HDMI and USB ports for all your devices.",
        category: "electronics",
        price: 8999.99,
        brand: "LG",
        seller: "Home Electronics SA",
        stock: 7,
        inStock: true,
        rating: 4.7,
        reviewCount: 94,
        images: ["/logo-icon.png"],
        delivery: "5-7 business days",
        featured: false,
      },
      {
        title: "Men's Premium Cotton T-Shirt - Black",
        description: "Classic black t-shirt crafted from 100% premium cotton for ultimate comfort and breathability. Pre-shrunk fabric maintains size after washing. Reinforced seams ensure long-lasting durability. Versatile design perfect for casual wear or layering. Available in multiple sizes from S to XXL. Machine washable for easy care. Locally designed and manufactured in South Africa.",
        category: "clothing",
        price: 299.99,
        brand: "Local Threads",
        seller: "SA Fashion Hub",
        stock: 50,
        inStock: true,
        rating: 4.5,
        reviewCount: 67,
        images: ["/logo-icon.png"],
        delivery: "2-4 business days",
        featured: true,
      },
      {
        title: "Women's Denim Jeans - Skinny Fit",
        description: "Stylish skinny-fit jeans with premium stretch denim for all-day comfort. Mid-rise waist with classic 5-pocket design. Superior craftsmanship with reinforced stitching. Versatile blue wash suitable for casual and semi-formal occasions. Form-fitting design that flatters all body types. Soft, flexible fabric that moves with you. Perfect for pairing with any top.",
        category: "clothing",
        price: 599.99,
        originalPrice: 799.99,
        brand: "Denim Co",
        seller: "Fashion Forward",
        stock: 30,
        inStock: true,
        rating: 4.6,
        reviewCount: 102,
        images: ["/logo-icon.png"],
        delivery: "2-4 business days",
        featured: true,
      },
      {
        title: "Unisex Running Shoes - Breathable Mesh",
        description: "High-performance running shoes engineered for comfort and speed. Breathable mesh upper keeps feet cool and dry. Responsive cushioning system absorbs impact. Durable rubber outsole provides excellent traction on any surface. Lightweight design reduces fatigue during long runs. Stylish appearance suitable for athletic and casual wear. Available in multiple colors.",
        category: "clothing",
        price: 899.99,
        brand: "SportFlex",
        seller: "Active Wear ZA",
        stock: 40,
        inStock: true,
        rating: 4.7,
        reviewCount: 134,
        images: ["/logo-icon.png"],
        delivery: "3-5 business days",
        featured: true,
      },
    ];

    sampleProducts.forEach(product => {
      const id = randomUUID();
      this.products.set(id, { ...product, id });
    });
  }

  async getAllProducts(): Promise<Product[]> {
    return Array.from(this.products.values());
  }

  async getProductsByCategory(category: string): Promise<Product[]> {
    return Array.from(this.products.values()).filter(
      (product) => product.category === category
    );
  }

  async getProductById(id: string): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async getFeaturedProducts(): Promise<Product[]> {
    return Array.from(this.products.values()).filter(
      (product) => product.featured === true
    );
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const id = randomUUID();
    const product: Product = { ...insertProduct, id };
    this.products.set(id, product);
    return product;
  }

  async createContactSubmission(insertContact: InsertContact): Promise<ContactSubmission> {
    const id = randomUUID();
    const contact: ContactSubmission = {
      ...insertContact,
      id,
      submittedAt: new Date(),
    };
    this.contactSubmissions.set(id, contact);
    return contact;
  }
}

export const storage = new MemStorage();
