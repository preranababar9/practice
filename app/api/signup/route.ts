import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/config/db";
import User from "@/models/User";

export async function POST(request: NextRequest) {
  console.log("=== API ROUTE HIT ===");

  try {
    // Connect to database
    console.log("1. Attempting to connect to database...");
    await connectDB();
    console.log("2. Database connected successfully!");

    // Get data from request body
    console.log("3. Parsing request body...");
    const { name, email, password, phoneNumber, age } = await request.json();
    console.log("4. Received data:", { name, email, phoneNumber, age });

    // Check if user already exists
    console.log("5. Checking if user exists...");
    const existingUser = await User.findOne({ email });
    console.log("6. Existing user check result:", existingUser);

    if (existingUser) {
      console.log("7. User already exists, returning 400");
      return NextResponse.json(
        { error: "User with this email already exists" },
        { status: 400 }
      );
    }

    // Create new user
    console.log("7. Creating new user...");
    const user = await User.create({
      name,
      email,
      password, // Note: In production, hash this password!
      phoneNumber,
      age,
    });
    console.log("8. User created successfully:", user._id);

    return NextResponse.json(
      { message: "User created successfully", userId: user._id },
      { status: 201 }
    );
  } catch (error) {
    console.error("=== SIGNUP ERROR ===");
    console.error("Error type:", typeof error);
    console.error("Error message:", error);
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}
