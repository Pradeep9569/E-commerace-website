require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");
const Product = require("./models/Product");
const Order = require("./models/Order");

const users = [
  {
    name: "Shop Admin",
    email: "admin@shopnest.com",
    password: "Admin123!",
    role: "admin",
    verified: true
  },
  {
    name: "Demo User",
    email: "user@shopnest.com",
    password: "User123!",
    role: "user",
    verified: true
  },
  {
    name: "Priya Sharma",
    email: "priya@example.com",
    password: "User123!",
    role: "user",
    verified: true
  }
];

const products = [
  {
    name: "Wireless Bluetooth Headphones",
    description: "Over-ear noise-isolating headphones with long battery life.",
    price: 2499,
    category: "Electronics",
    stock: 25,
    imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
    rating: 4.7,
    numReviews: 128
  },
  {
    name: "Smart Watch",
    description: "Fitness tracking smartwatch with heart-rate and sleep monitoring.",
    price: 3999,
    category: "Electronics",
    stock: 18,
    imageUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
    rating: 4.5,
    numReviews: 86
  },
  {
    name: "Classic Backpack",
    description: "Durable everyday backpack with padded laptop compartment.",
    price: 1499,
    category: "Fashion",
    stock: 40,
    imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62",
    rating: 4.3,
    numReviews: 64
  },
  {
    name: "Running Shoes",
    description: "Lightweight running shoes designed for comfort and support.",
    price: 2999,
    category: "Fashion",
    stock: 22,
    imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
    rating: 4.6,
    numReviews: 103
  },
  {
    name: "Ceramic Coffee Mug",
    description: "Handcrafted ceramic mug for coffee, tea, or hot chocolate.",
    price: 599,
    category: "Home",
    stock: 60,
    imageUrl: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d",
    rating: 4.4,
    numReviews: 47
  },
  {
    name: "Desk Lamp",
    description: "Modern adjustable LED desk lamp with warm and cool modes.",
    price: 1299,
    category: "Home",
    stock: 35,
    imageUrl: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c",
    rating: 4.2,
    numReviews: 39
  },
  {
    name: "Gaming Mouse",
    description: "Ergonomic wired gaming mouse with programmable buttons.",
    price: 1899,
    category: "Electronics",
    stock: 30,
    imageUrl: "https://images.unsplash.com/photo-1527814050087-3793815479db",
    rating: 4.8,
    numReviews: 155
  },
  {
    name: "Cotton T-Shirt",
    description: "Soft breathable cotton T-shirt available for everyday wear.",
    price: 799,
    category: "Fashion",
    stock: 50,
    imageUrl: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab",
    rating: 4.1,
    numReviews: 72
  }
];

async function seedDatabase() {
  if (!process.env.MONGO_URI) {
    throw new Error("MONGO_URI is missing. Add it to backend/.env before seeding.");
  }

  await mongoose.connect(process.env.MONGO_URI);
  console.log("MongoDB connected");

  await Promise.all([
    Order.deleteMany({}),
    Product.deleteMany({}),
    User.deleteMany({})
  ]);

  const hashedUsers = await Promise.all(
    users.map(async (user) => ({
      ...user,
      password: await bcrypt.hash(user.password, 10)
    }))
  );

  const createdUsers = await User.insertMany(hashedUsers);
  const createdProducts = await Product.insertMany(products);

  const demoUser = createdUsers.find((user) => user.email === "user@shopnest.com");
  const priya = createdUsers.find((user) => user.email === "priya@example.com");

  const orders = [
    {
      user: demoUser._id,
      items: [
        {
          productId: createdProducts[0]._id,
          qty: 1,
          price: createdProducts[0].price
        },
        {
          productId: createdProducts[4]._id,
          qty: 2,
          price: createdProducts[4].price
        }
      ],
      totalAmount: createdProducts[0].price + createdProducts[4].price * 2,
      address: {
        fullName: "Demo User",
        street: "12 Lake View Road",
        city: "Pune",
        postalCode: "411001",
        country: "India"
      },
      paymentId: "pay_demo_001",
      status: "delivered"
    },
    {
      user: priya._id,
      items: [
        {
          productId: createdProducts[1]._id,
          qty: 1,
          price: createdProducts[1].price
        },
        {
          productId: createdProducts[6]._id,
          qty: 1,
          price: createdProducts[6].price
        }
      ],
      totalAmount: createdProducts[1].price + createdProducts[6].price,
      address: {
        fullName: "Priya Sharma",
        street: "45 Green Park",
        city: "Mumbai",
        postalCode: "400001",
        country: "India"
      },
      paymentId: "pay_demo_002",
      status: "shipped"
    }
  ];

  await Order.insertMany(orders);

  console.log(`Seeded ${createdUsers.length} users`);
  console.log(`Seeded ${createdProducts.length} products`);
  console.log(`Seeded ${orders.length} orders`);
  console.log("Demo login: admin@shopnest.com / Admin123!");
  console.log("Demo login: user@shopnest.com / User123!");
}

seedDatabase()
  .catch((error) => {
    console.error("Seeding failed:", error.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.disconnect();
  });