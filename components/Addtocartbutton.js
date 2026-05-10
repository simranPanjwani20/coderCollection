"use client";

import { useCart } from "../app/context/CartContext";

export default function AddToCartButton({ product }) {
  const { addToCart } = useCart();

  return (
    <button onClick={() => addToCart(product)} style={{backgroundColor: "#2563eb", color: "white", border: "none", cursor: "pointer"}}>
      Add to Cart
    </button>
  );
}