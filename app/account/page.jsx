"use client";

import { useEffect, useState } from "react";
import styles from "./Account.module.css";

export default function AccountPage() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    // TEMPORARY
    // later you can fetch from backend using token

    const token = localStorage.getItem("token");

    if (token) {
      try {
        // decode jwt payload
        const payload = JSON.parse(
          atob(token.split(".")[1])
        );

        setUser(payload);
      } catch (err) {
        console.log(err);
      }
    }
  }, []);

  if (!user) {
    return (
      <div className={styles.container}>
        <div className={styles.card}>
          <h2>Please Login</h2>
          <p>You need to login to view your account.</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>

      <div className={styles.card}>

        {/* PROFILE HEADER */}
        <div className={styles.profileTop}>
          <div className={styles.avatar}>
            {user.email?.charAt(0).toUpperCase()}
          </div>

          <div>
            <h2>My Account</h2>
            <p>Manage your account details</p>
          </div>
        </div>

        {/* DETAILS */}
        <div className={styles.infoSection}>

          <div className={styles.infoBox}>
            <label>Email</label>
            <p>{user.email}</p>
          </div>

          <div className={styles.infoBox}>
            <label>User ID</label>
            <p>{user.id || "N/A"}</p>
          </div>

          <div className={styles.infoBox}>
            <label>Account Status</label>
            <p>Active</p>
          </div>

        </div>

        {/* ACTIONS */}
        <div className={styles.actions}>
          <button>Edit Profile</button>
          <button>Change Password</button>
        </div>

      </div>
    </div>
  );
}