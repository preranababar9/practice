import connectDB from "@/config/db";
import Cart from "@/models/Cart";
import { NextRequest, NextResponse } from "next/server";

// GET all cart items
export async function GET() {
  try {
    await connectDB();
    const cart = await Cart.find();
    return NextResponse.json({ message: "Success", data: cart }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: "Error fetching cart" }, { status: 500 });
  }
}

// POST - Add item to cart
export async function POST(request: NextRequest) {
  try {
    await connectDB();
    const body = await request.json();
    const { serviceId, title } = body;

    if (!serviceId || !title) {
      return NextResponse.json(
        { error: "serviceId and title are required" },
        { status: 400 }
      );
    }

    // Check if already in cart
    const existingItem = await Cart.findOne({ serviceId });
    if (existingItem) {
      return NextResponse.json(
        { error: "Item already in cart" },
        { status: 400 }
      );
    }

    const cartItem = await Cart.create({ serviceId, title });
    return NextResponse.json(
      { message: "Added to cart", data: cartItem },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json({ error: "Error adding to cart" }, { status: 500 });
  }
}
