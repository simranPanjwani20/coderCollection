"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "../auth/Auth.module.css";
import { useRouter } from "next/navigation";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const router = useRouter();
  const { login } = useAuth();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = async () => {
    if (!form.email || !form.password) {
      alert("Fill all fields");
      return;
    }
const res = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    if (data.success) {
      alert("Login successful");
      login(data.token);
      router.push("/"); 
    } else {
      alert(data.message);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h2>Login</h2>

        <input name="email" placeholder="Email" onChange={handleChange} />
        <input name="password" type="password" placeholder="Password" onChange={handleChange} />

        <button onClick={handleLogin}>Login</button>

        <p className={styles.link}>
          <Link href="/forgot-password">Forgot Password?</Link>
        </p>

        <p className={styles.link}>
          Don’t have an account? <Link href="/signup">Signup</Link>
        </p>
      </div>
    </div>
  );
}