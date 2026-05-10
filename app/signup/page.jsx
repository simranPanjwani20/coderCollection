"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "../auth/Auth.module.css";
import { useRouter } from "next/navigation";

export default function Signup() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSignup = async () => {
    if (!form.name || !form.email || !form.password) {
      alert("Fill all fields");
      return;
    }

    const res = await fetch("/api/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();
    if (data.success) {
      alert("Signup successful");
      router.push("/login");
    } else {
      alert("Signup failed");
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h2>Signup</h2>

        <input name="name" placeholder="Full Name" onChange={handleChange} />
        <input name="email" placeholder="Email" onChange={handleChange} />
        <input name="password" type="password" placeholder="Password" onChange={handleChange} />

        <button onClick={handleSignup}>Create Account</button>

        <p className={styles.link}>
          Already have an account? <Link href="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}