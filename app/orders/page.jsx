"use client";

import { useEffect, useState } from "react";
import styles from "./Orders.module.css";
import jwt from "jsonwebtoken";

export default function OrdersPage() {

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const fetchOrders = async () => {

      try {
        const token = localStorage.getItem("token");

        if (!token) {
          setLoading(false);
          return;
        }
        const decoded = jwt.decode(token);

        const userId = decoded.userId;
        const res = await fetch(
          `/api/order?userId=${userId}`
        );

        const data = await res.json();

        if (data.orders) {
          setOrders(data.orders);
        }

      } catch (err) {
        console.log(err);
      }

      setLoading(false);
    };

    fetchOrders();

  }, []);

  if (loading) {
    return (
      <div className={styles.container}>
        <h2>Loading orders...</h2>
      </div>
    );
  }

  return (
    <div className={styles.container}>

      <h1 className={styles.heading}>
        My Orders
      </h1>

      {orders.length === 0 ? (

        <div className={styles.empty}>
          <h3>No Orders Yet</h3>
          <p>Your placed orders will appear here.</p>
        </div>

      ) : (

        <div className={styles.ordersGrid}>

          {orders.map((order) => (

            <div
              key={order._id}
              className={styles.card}
            >

              {/* TOP */}
              <div className={styles.top}>

                <div>
                  <p className={styles.label}>
                    Order ID
                  </p>

                  <h3>{order.orderId}</h3>
                </div>

                <span className={styles.status}>
                  {order.status}
                </span>

              </div>

              {/* DATE */}
              <p className={styles.date}>
                Ordered on: {order.date}
              </p>

              {/* PRODUCTS */}
              <div className={styles.items}>

                {order.products.map((item, index) => (

                  <div
                    key={`${item.productId}-${index}`}
                    className={styles.item}
                  >

                    <div>

                      <p className={styles.itemName}>
                        {index + 1}. {item.productId}
                      </p>

                      {item.size &&
                        item.size !== "default" && (
                          <span className={styles.size}>
                            Size: {item.size}
                          </span>
                        )}

                    </div>

                    <div className={styles.qty}>
                      x{item.quantity}
                    </div>

                  </div>

                ))}

              </div>

              {/* FOOTER */}
              <div className={styles.footer}>
                <h3>
                  Total: ₹{order.amount}
                </h3>
              </div>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}