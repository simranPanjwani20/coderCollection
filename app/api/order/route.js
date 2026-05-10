import { NextResponse } from "next/server";
import Order from "@/models/Order";
import connectDB from "@/middleware/mongoose";
var jwt = require("jsonwebtoken");

export async function GET(req) {
  await connectDB();
  const { searchParams } = new URL(req.url);
  const userId = searchParams.get("userId");
  const orderId = searchParams.get("orderId");
  let orders;

  if (userId) {
    orders = await Order.find({ userId });
  } else if (orderId) {
    orders = await Order.find({ orderId });
  }
  else {
    orders = await Order.find();
  }

  return NextResponse.json({ orders });
}

export async function POST(req) {
  await connectDB();

  try {
    const token = req.headers.get("token");

    if (!token) {
      return NextResponse.json({
        success: false,
        message: "Login required",
      });
    }
    const decoded = jwt.verify(
      token,
      process.env.NEXT_PUBLIC_SECRET_KEY
    );

    const body = await req.json();

    // ✅ attach logged-in user id
    body.userId = decoded.userId;

    const order = new Order(body);

    await order.save();

    return NextResponse.json({
      success: true,
      message: "Order placed successfully.",
      order,
    });

  } catch (err) {

    return NextResponse.json({
      success: false,
      error: err.message,
    });

  }
}