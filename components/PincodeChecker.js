"use client";

import { useState } from "react";
import styles from "./PincodeChecker.module.css";

export default function PincodeChecker() {
  const [pincode, setPincode] = useState("");
  const [result, setResult] = useState(null);

  const checkPincode = async () => {
    if (!pincode) return;

    try {
      const res = await fetch("/api/pincode");
      const data = await res.json();

      if (data.includes(Number(pincode))) {
        setResult("available");
      } else {
        setResult("not-available");
      }
    } catch (err) {
      setResult("error");
    }
  };

  return (
    <div className={styles.wrapper}>
      <p>Check Delivery</p>

      <div className={styles.row}>
        <input
          type="number"
          placeholder="Enter pincode"
          value={pincode}
          onChange={(e) => setPincode(e.target.value)}
        />
        <button onClick={checkPincode}>Check</button>
      </div>

      {result === "available" && (
        <p className={styles.success}>Delivery Available ✅</p>
      )}
      {result === "not-available" && (
        <p className={styles.error}>Not Deliverable ❌</p>
      )}
      {result === "error" && (
        <p className={styles.error}>Something went wrong</p>
      )}
    </div>
  );
}