import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/practice";

let isConnected = false;

export async function connectDB() {
  console.log("=== connectDB() called ===");
  console.log("MONGODB_URI:", MONGODB_URI ? "URI is set" : "URI is NOT set (using localhost)");

  if (isConnected) {
    console.log("Already connected, skipping...");
    return;
  }

  try {
    console.log("Attempting mongoose.connect()...");
    await mongoose.connect(MONGODB_URI);
    isConnected = true;
    console.log("MongoDB connected successfully!");
  } catch (error) {
    console.error("=== MONGODB CONNECTION ERROR ===");
    console.error("Error:", error);
    throw error;
  }
}

export default connectDB;
