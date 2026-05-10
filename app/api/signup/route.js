import { NextResponse } from "next/server";
import User from "@/models/User";
import connectDB from "@/middleware/mongoose";
var CryptoJS = require("crypto-js");

export async function POST(req) {
  await connectDB();

  try {
    const body = await req.json();
   const {name, email} = body;
    const user = new User({
      name,
      email,
      password: CryptoJS.AES.encrypt(body.password, process.env.NEXT_PUBLIC_SECRET_KEY).toString()
    });
    await user.save();

    return NextResponse.json({
      success: true,
      message: "User created successfully",
      user,
    });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message });
  }
}