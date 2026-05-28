import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "../models/Product.js";

dotenv.config();

await mongoose.connect(process.env.MONGO_URI);

const products = [
  {
    name: "iPhone 15 Pro",
    price: 134999,
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=1160&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    name: "Samsung S24 Ultra",
    price: 129999,
    image:
      "https://images.unsplash.com/photo-1709744722656-9b850470293f?q=80&w=1227&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    name: "MacBook Air M2",
    price: 114999,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8",
  },
  {
    name: "Sony WH-1000XM5 Headphones",
    price: 29999,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
  },
  {
    name: "Nike Air Jordan Sneakers",
    price: 15999,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
  },
  {
    name: "Adidas Running Shoes",
    price: 8999,
    image:
      "https://images.unsplash.com/photo-1629955291552-75c24e7a149e?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    name: "Apple Watch Series 9",
    price: 45999,
    image:
      "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?q=80&w=1172&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    name: "Gaming Mechanical Keyboard",
    price: 5999,
    image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae",
  },
  {
    name: "4K Ultra HD Smart TV",
    price: 64999,
    image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1",
  },
  {
    name: "Bluetooth Speaker JBL",
    price: 3999,
    image:
      "https://images.unsplash.com/photo-1561930661-20c9650e3e25?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    name: "DSLR Camera Canon",
    price: 54999,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32",
  },
  {
    name: "Gaming Mouse RGB",
    price: 2499,
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db",
  },
];

await Product.deleteMany();
await Product.insertMany(products);

console.log("🔥 Seed Done — Products Loaded Successfully");

process.exit();
