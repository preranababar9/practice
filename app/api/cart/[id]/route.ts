import connectDB from "@/config/db";
import Cart from "@/models/Cart";
import { NextRequest, NextResponse } from "next/server";

type Context = {
  params: Promise<{ id: string }>;
};

// DELETE - Remove item from cart by serviceId
export async function DELETE(request: NextRequest, context: Context) {
  try {
    await connectDB();
    const { id } = await context.params;

    const deletedItem = await Cart.findOneAndDelete({ serviceId: id });

    if (!deletedItem) {
      return NextResponse.json({ error: "Item not found in cart" }, { status: 404 });
    }

    return NextResponse.json({ message: "Removed from cart" }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: "Error removing from cart" }, { status: 500 });
  }
}
