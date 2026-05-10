import { NextResponse } from "next/server";
import User from "@/models/User";
import connectDB from "@/middleware/mongoose";
var CryptoJS = require("crypto-js");
var jwt = require('jsonwebtoken');

export async function POST(req) {
  await connectDB();

  try {
    const body = await req.json();

    const user = await User.findOne(
      { email: body.email }
    );
    if(user) {
        var bytes  = CryptoJS.AES.decrypt(user.password, process.env.NEXT_PUBLIC_SECRET_KEY);
        var decryptedPassword = bytes.toString(CryptoJS.enc.Utf8);
        if(decryptedPassword === body.password && user.email === body.email){
          var token = jwt.sign({email: user.email, userId: user._id, name: user.name}, process.env.NEXT_PUBLIC_SECRET_KEY, { expiresIn: '1h' });
            return NextResponse.json({
            success: true,
            message: "Login successful",
            token,
    });
    }
    else{
        return NextResponse.json({
      success: false,
      message: "Invalid email or password",
    });
    }
}
    else{
        return NextResponse.json({
      success: false,
      message: "User not found. Please signup.",
      user: null,
    });
    } 
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message });
  }
}