const dotenv = require("dotenv");
const mongoose = require("mongoose");
const connectDB = require("../config/db");
const User = require("../models/User");
const Book = require("../models/Book");

dotenv.config();

const books = [
  {
    title: "Atomic Habits",
    author: "James Clear",
    category: "Self Growth",
    description: "Build better habits and reshape your daily life with small consistent actions.",
    price: 399,
    stock: 15,
    featured: true,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "The Alchemist",
    author: "Paulo Coelho",
    category: "Fiction",
    description: "A timeless novel about following dreams and listening to your heart.",
    price: 299,
    stock: 20,
    featured: true,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Clean Code",
    author: "Robert C. Martin",
    category: "Technology",
    description: "A practical guide to writing readable, maintainable, and professional code.",
    price: 599,
    stock: 10,
    featured: true,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1517430816045-df4b7de11d1d?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Rich Dad Poor Dad",
    author: "Robert T. Kiyosaki",
    category: "Finance",
    description: "Classic personal finance lessons about money, investing, and mindset.",
    price: 349,
    stock: 14,
    featured: false,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=900&q=80"
  }
];

const seedData = async () => {
  try {
    await connectDB();

    await User.deleteMany();
    await Book.deleteMany();

    const admin = await User.create({
      name: "Admin User",
      email: "admin@bookstore.com",
      password: "admin123",
      role: "admin"
    });

    await User.create({
      name: "Demo User",
      email: "user@bookstore.com",
      password: "user123"
    });

    await Book.insertMany(books);

    console.log("Seed data inserted successfully");
    console.log(`Admin login: ${admin.email} / admin123`);
    await mongoose.connection.close();
  } catch (error) {
    console.error(`Seed failed: ${error.message}`);
    process.exit(1);
  }
};

seedData();
