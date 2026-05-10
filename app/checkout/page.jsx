"use client";

import { useCart } from "../context/CartContext";
import { useState, useEffect } from "react";
import styles from "./Checkout.module.css";
import { useRouter } from "next/navigation";
import { useSearchParams } from "next/navigation";

export default function Checkout() {
  const { cart, subtotal, clearCart } = useCart();
  const [buyNowItem, setBuyNowItem] = useState(null);
  const router = useRouter();
  const searchParams = useSearchParams();
  const type = searchParams.get("type");

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });

useEffect(() => {

  if (type === "cart") {
    localStorage.removeItem("buyNowItem");
    setBuyNowItem(null);
    return;
  }

  // ✅ BUY NOW CHECKOUT
  if (type === "buyNow") {
    const item = localStorage.getItem("buyNowItem");

    if (item) {
      setBuyNowItem(JSON.parse(item));
    }
  }

}, [type]);

const items = buyNowItem ? [buyNowItem] : cart;
const total = buyNowItem
  ? buyNowItem.price * buyNowItem.qty
  : subtotal;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

const handlePay = async() => {
  if (items.length === 0) {
    alert("Cart is empty!");
    return;
  }

  // 🔒 Basic validation (important)
  if (!form.name || !form.address || !form.phone || !form.pincode) {
    alert("Please fill all required fields");
    return;
  }

  // ✅ Generate unique order ID
  const orderId = "ORD" + Date.now();

  const orderData = {
    userId:"",
    userName: form.name,
    userEmail: form.email,
    userPhone: form.phone,
    userAddress: form.address,
    userCity: form.city,
    userState: form.state,
    userPincode: form.pincode,
    orderId: orderId,
    products: items.map((item) => ({
  productId: item.id,
  quantity: item.qty,
  price: item.price,
  size: item.size || "default",
})),
    amount: total,
    address: `${form.address}`,
    customer: form,
    status:"Confirmed",
    date: new Date().toLocaleString(),
  };

  const token = localStorage.getItem("token");

  //api call
  const res = await fetch("/api/order", {
    method: "POST",
     headers: {
    "Content-Type": "application/json",
    token: token,
  },
    body: JSON.stringify(orderData),
  })

const data = await res.json();

if (data.error === "jwt expired") {

  // ✅ remove token
  localStorage.removeItem("token");

  // ✅ optional: remove user data
  localStorage.removeItem("buyNowItem");

  // ✅ alert
  alert("Session expired. Please login again.");

  // ✅ redirect
  router.push("/login");

  return;
}

    if (data.success) {
      alert("Order placed successfully!");
      if (type === "cart") {
  clearCart();
}
  localStorage.removeItem("buyNowItem");
    router.push(`/orders/${orderId}`);
    } else {
      alert("Failed to place order. Please try again later." );
    }
};

  return (
    <div className={styles.container}>
      
      {/* LEFT: FORM */}
      <div className={styles.formSection}>
        <h2>Checkout</h2>

        <input name="name" placeholder="Full Name" onChange={handleChange} />
        <input name="email" placeholder="Email" onChange={handleChange} />
        <input name="phone" placeholder="Phone Number" onChange={handleChange} />
        <input name="address" placeholder="Address" onChange={handleChange} />
        <input name="city" placeholder="City" onChange={handleChange} />
        <input name="state" placeholder="State" onChange={handleChange} />
        <input name="pincode" placeholder="Pincode" onChange={handleChange} />
      </div>

      {/* RIGHT: CART SUMMARY */}
      <div className={styles.summary}>
        <h3>Order Summary</h3>

        {items.length === 0 ? (
          <p>Your cart is empty</p>
        ) : (
          items.map((item, index) => (
            <div key={`${item.id}-${item.size}`} className={styles.item}>
              <p>{index + 1}. {item.name} {item.size==="default" ? "" : `(${item.size})`}</p>
              <span>₹{item.price} × {item.qty}</span>
            </div>
          ))
        )}

        <hr />

        <h3>Total: ₹{total}</h3>

        <button onClick={handlePay} className={styles.payBtn}>
          Pay ₹{total}
        </button>
      </div>

    </div>
  );
}