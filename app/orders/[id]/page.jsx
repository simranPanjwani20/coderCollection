"use client";

import { useEffect, useState } from "react";
import styles from "./Order.module.css";
import {useParams} from "next/navigation";

export default function OrderPage() {
  const { id } =  useParams();
  const [order, setOrder] = useState(null);

  useEffect(() => {
     const fetchOrder = async () => {
    
          try {
            const res = await fetch(
              `/api/order?orderId=${id}`
            );
    
            const data = await res.json();
    
            if (data.orders && data.orders.length > 0) {
  setOrder(data.orders[0]);
}
    
          } catch (err) {
            console.log(err);
          }
        };
         fetchOrder();
  }, [id]);

  if (!order) {
    return (
      <div style={{ padding: "40px" }}>
        <h2>Order not found ❌</h2>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <h2>Order Confirmed 🎉</h2>

      <div className={styles.card}>
        <p><strong>Order ID:</strong> {order.orderId}</p>
        <p><strong>Date:</strong> {order.date}</p>

        <hr />

        <h3>Items</h3>
        {order.products.map((item, i) => (
          <div key={`${item.productId}-${item.size}`} className={styles.item}>
            <p>{i + 1}. {item.productId} {item.size==="default" ? "" : (`(${item.size})`)}</p>
            <span>₹{item.price} × {item.quantity}</span>
          </div>
        ))}

        <hr />

        <h3>Total: ₹{order.amount}</h3>

        <hr />

        <h3>Shipping Details</h3>
        <p>{order.userName}</p>
        <p>{order.address}</p>
        <p>{order.userCity}, {order.userState}</p>
        <p>{order.userPincode}</p>
        <p>{order.userPhone}</p>
      </div>
    </div>
  );
}