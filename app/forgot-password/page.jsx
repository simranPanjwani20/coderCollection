"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "../auth/Auth.module.css";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");

  const handleReset = () => {
    if (!email) {
      alert("Enter your email");
      return;
    }

    alert("Reset link sent (dummy)");
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h2>Forgot Password</h2>

        <input
          placeholder="Enter your email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <button onClick={handleReset}>Send Reset Link</button>

        <p className={styles.link}>
          <Link href="/login">Back to Login</Link>
        </p>
      </div>
    </div>
  );
}