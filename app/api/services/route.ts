import connectDB from "@/config/db";
import Service from "@/models/Service";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    await connectDB();
    const { title, desc, image, price } = await request.json();

    const services = await Service.create({
      title,
      desc,
      image,
      price,
    });
    return NextResponse.json(
      { message: "service added successfully", services },
      { status: 200 },
    );
  } catch (error) {
    return NextResponse.json(
      { error: "Error pushing services" },
      { status: 500 },
    );
  }
}

export async function GET(request: NextRequest) {
    try {
    await connectDB();
        const services = await Service.find();
        return NextResponse.json(
            {message: "successfully got all services", services},
            {status:200}
        )
    } catch (error) {
        return NextResponse.json(
      { error: "Error getting services" },
      { status: 500 },
    ); 
    }
}
