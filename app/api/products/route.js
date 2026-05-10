import { NextResponse } from "next/server";
import Product from "@/models/Product";
import connectDB from "@/middleware/mongoose";

export async function GET(req) {
  await connectDB();
  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category");
  const slug = searchParams.get("productId");
  let products;

  if (category) {
    products = await Product.find({ category });
  } else if (slug) {
    products = await Product.find({ slug });
  } else {
    products = await Product.find();
  }

  return NextResponse.json({ products });
}

export async function POST(req) {
  await connectDB();

  try {
    const body = await req.json();

    const product = new Product(body);
    await product.save();

    return NextResponse.json({
      success: true,
      message: "Product added",
      product,
    });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message });
  }
}

export async function PUT(req) {
  await connectDB();

  try {
    const body = await req.json();

    const updatedProduct = await Product.findOneAndUpdate(
      { slug: body.slug }, // find by slug
       { $set: body },
      { new: true }
    );

    return NextResponse.json({
      success: true,
      message: "Product updated",
      updatedProduct,
    });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message });
  }
}