import {
  type Product,
  type InsertProduct,
  type ContactSubmission,
  type InsertContact,
  type User,
  type InsertUser,
  type CartItem,
  type InsertCartItem,
  type Order,
  type InsertOrder,
  type OrderItem,
  type InsertOrderItem,
  products,
  contactSubmissions,
  users,
  cartItems,
  orders,
  orderItems
} from "@shared/schema";
import { randomUUID } from "crypto";
import { drizzle } from "drizzle-orm/neon-serverless";
import { Pool, neonConfig } from "@neondatabase/serverless";
import { eq, and } from "drizzle-orm";
import ws from "ws";

neonConfig.webSocketConstructor = ws;

export interface IStorage {
  // Products
  getAllProducts(): Promise<Product[]>;
  getProductsByCategory(category: string): Promise<Product[]>;
  getProductById(id: string): Promise<Product | undefined>;
  getFeaturedProducts(): Promise<Product[]>;
  createProduct(product: InsertProduct): Promise<Product>;
  
  // Contact
  createContactSubmission(contact: InsertContact): Promise<ContactSubmission>;
  
  // Users
  createUser(user: InsertUser): Promise<User>;
  getUserByEmail(email: string): Promise<User | undefined>;
  getUserById(id: number): Promise<User | undefined>;
  
  // Cart
  addToCart(item: InsertCartItem): Promise<CartItem>;
  getCartItems(userId: number): Promise<(CartItem & { product: Product })[]>;
  updateCartItemQuantity(id: number, quantity: number): Promise<void>;
  removeCartItem(id: number): Promise<void>;
  clearCart(userId: number): Promise<void>;
  
  // Orders
  createOrder(order: InsertOrder, items: InsertOrderItem[]): Promise<Order>;
  getOrderById(id: number): Promise<(Order & { items: OrderItem[] }) | undefined>;
  getUserOrders(userId: number): Promise<Order[]>;
  updateOrderStatus(id: number, status: string): Promise<void>;
  updatePaymentStatus(id: number, paymentStatus: string, paymentId?: string): Promise<void>;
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

// PostgreSQL Storage Implementation
export class DBStorage implements IStorage {
  private db;

  constructor() {
    const pool = new Pool({ connectionString: process.env.DATABASE_URL });
    this.db = drizzle(pool);
  }

  // Products
  async getAllProducts(): Promise<Product[]> {
    return await this.db.select().from(products);
  }

  async getProductsByCategory(category: string): Promise<Product[]> {
    return await this.db.select().from(products).where(eq(products.category, category));
  }

  async getProductById(id: string): Promise<Product | undefined> {
    const result = await this.db.select().from(products).where(eq(products.id, id));
    return result[0];
  }

  async getFeaturedProducts(): Promise<Product[]> {
    return await this.db.select().from(products).where(eq(products.featured, true));
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const result = await this.db.insert(products).values(insertProduct).returning();
    return result[0];
  }

  // Contact
  async createContactSubmission(insertContact: InsertContact): Promise<ContactSubmission> {
    const result = await this.db.insert(contactSubmissions).values(insertContact).returning();
    return result[0];
  }

  // Users
  async createUser(insertUser: InsertUser): Promise<User> {
    const result = await this.db.insert(users).values(insertUser).returning();
    return result[0];
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const result = await this.db.select().from(users).where(eq(users.email, email));
    return result[0];
  }

  async getUserById(id: number): Promise<User | undefined> {
    const result = await this.db.select().from(users).where(eq(users.id, id));
    return result[0];
  }

  // Cart
  async addToCart(item: InsertCartItem): Promise<CartItem> {
    const existing = await this.db.select().from(cartItems)
      .where(and(eq(cartItems.userId, item.userId), eq(cartItems.productId, item.productId)));
    
    if (existing.length > 0) {
      const updated = await this.db.update(cartItems)
        .set({ quantity: existing[0].quantity + item.quantity })
        .where(eq(cartItems.id, existing[0].id))
        .returning();
      return updated[0];
    }
    
    const result = await this.db.insert(cartItems).values(item).returning();
    return result[0];
  }

  async getCartItems(userId: number): Promise<(CartItem & { product: Product })[]> {
    const result = await this.db
      .select({
        id: cartItems.id,
        userId: cartItems.userId,
        productId: cartItems.productId,
        quantity: cartItems.quantity,
        addedAt: cartItems.addedAt,
        product: products
      })
      .from(cartItems)
      .innerJoin(products, eq(cartItems.productId, products.id))
      .where(eq(cartItems.userId, userId));
    
    return result as (CartItem & { product: Product })[];
  }

  async updateCartItemQuantity(id: number, quantity: number): Promise<void> {
    await this.db.update(cartItems).set({ quantity }).where(eq(cartItems.id, id));
  }

  async removeCartItem(id: number): Promise<void> {
    await this.db.delete(cartItems).where(eq(cartItems.id, id));
  }

  async clearCart(userId: number): Promise<void> {
    await this.db.delete(cartItems).where(eq(cartItems.userId, userId));
  }

  // Orders
  async createOrder(insertOrder: InsertOrder, items: InsertOrderItem[]): Promise<Order> {
    const orderResult = await this.db.insert(orders).values(insertOrder).returning();
    const order = orderResult[0];
    
    for (const item of items) {
      await this.db.insert(orderItems).values({ ...item, orderId: order.id });
    }
    
    return order;
  }

  async getOrderById(id: number): Promise<(Order & { items: OrderItem[] }) | undefined> {
    const orderResult = await this.db.select().from(orders).where(eq(orders.id, id));
    if (orderResult.length === 0) return undefined;
    
    const itemsResult = await this.db.select().from(orderItems).where(eq(orderItems.orderId, id));
    
    return {
      ...orderResult[0],
      items: itemsResult
    };
  }

  async getUserOrders(userId: number): Promise<Order[]> {
    return await this.db.select().from(orders).where(eq(orders.userId, userId));
  }

  async updateOrderStatus(id: number, status: string): Promise<void> {
    await this.db.update(orders).set({ status, updatedAt: new Date() }).where(eq(orders.id, id));
  }

  async updatePaymentStatus(id: number, paymentStatus: string, paymentId?: string): Promise<void> {
    const updates: any = { paymentStatus, updatedAt: new Date() };
    if (paymentId) updates.paymentId = paymentId;
    await this.db.update(orders).set(updates).where(eq(orders.id, id));
  }

  // Seed database with sample products
  async seedProducts() {
    const existingProducts = await this.getAllProducts();
    if (existingProducts.length > 0) return; // Already seeded

    const sampleProducts: InsertProduct[] = [
      {
        title: "Samsung Galaxy S23 Ultra 256GB",
        description: "Experience the pinnacle of mobile innovation with the Samsung Galaxy S23 Ultra. Featuring a stunning 6.8-inch Dynamic AMOLED display, powerful Snapdragon processor, and revolutionary 200MP camera system.",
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
        description: "The Apple iPhone 14 Pro delivers cutting-edge performance with the A16 Bionic chip, ProMotion display with Always-On technology, and a revolutionary 48MP main camera.",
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
        description: "Powerful and versatile laptop perfect for work and entertainment. Intel Core i7 11th Gen processor delivers exceptional performance for multitasking.",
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
        title: "Men's Premium Cotton T-Shirt - Black",
        description: "Classic black t-shirt crafted from 100% premium cotton for ultimate comfort and breathability. Pre-shrunk fabric maintains size after washing.",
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
        description: "Stylish skinny-fit jeans with premium stretch denim for all-day comfort. Mid-rise waist with classic 5-pocket design.",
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
        description: "High-performance running shoes engineered for comfort and speed. Breathable mesh upper keeps feet cool and dry.",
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

    for (const product of sampleProducts) {
      await this.createProduct(product);
    }
  }
}

export const storage = new DBStorage();
