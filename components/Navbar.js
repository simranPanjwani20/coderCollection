"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import styles from "./Navbar.module.css";
import { useCart } from "../app/context/CartContext";
import { useRouter } from "next/navigation";
import { useAuth } from "../app/context/AuthContext";

export default function Navbar() {
  const { cart, increaseQty, decreaseQty, clearCart, subtotal } = useCart();
  const { isLoggedIn, logout } = useAuth();

  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  const [dropdownOpen, setDropdownOpen] = useState(false);

  const router = useRouter();


  return (
    <>
      <nav className={styles.navbar}>
        <div className={styles.container}>

          {/* Logo */}
          <div className={styles.logo}>
            <Link href="/">CoderCollection</Link>
          </div>

          {/* Desktop Links */}
          <ul className={styles.navLinks}>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/products">Products</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>

          {/* Actions */}
          <div className={styles.actions}>

            {/* ✅ IF LOGGED IN */}
            {isLoggedIn ? (
              <div className={styles.profileWrapper}>

                {/* USER ICON */}
                <div
                  className={styles.userIcon}
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                >
                  👤
                </div>

                {/* DROPDOWN */}
                {dropdownOpen && (
                  <div className={styles.dropdown}>
                    <Link href="/account">My Account</Link>
                    <Link href="/orders">Orders</Link>

                    <button onClick={logout}>
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (

              // ✅ IF NOT LOGGED IN
              <Link href="/login" className={styles.login}>
                Login
              </Link>
            )}

            {/* Cart Icon */}
            <div
              className={styles.cartBtn}
              onClick={() => setCartOpen(true)}
            >
              🛒
            </div>

            {/* Hamburger */}
            <div
              className={styles.hamburger}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              ☰
            </div>

          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`${styles.mobileMenu} ${menuOpen ? styles.active : ""}`}>
          <Link href="/">Home</Link>
          <Link href="/products">Products</Link>
          <Link href="/contact">Contact</Link>

          {!isLoggedIn ? (
            <Link href="/login">Login</Link>
          ) : (
            <button
              className={styles.mobileLogout}
              onClick={logout}
            >
              Logout
            </button>
          )}
        </div>
      </nav>

      {/* CART SIDEBAR */}
      <div className={`${styles.cartSidebar} ${cartOpen ? styles.open : ""}`}>

        <div className={styles.cartHeader}>
          <h3>Your Cart</h3>
          <span onClick={() => setCartOpen(false)}>✕</span>
        </div>

        <div className={styles.cartItems}>
          {cart.length === 0 ? (
            <p>Your cart is empty!</p>
          ) : (
            cart.map((item, index) => (
              <div
                key={`${item.id}-${item.size}`}
                className={styles.cartItem}
              >
                <p className={styles.itemName}>
                  {index + 1}. {item.name} {item.size==="default" ? "" : `(${item.size})`}
                </p>

                <div className={styles.qtyControls}>
                  <button onClick={() => decreaseQty(item)}>
                    -
                  </button>

                  <span>{item.qty}</span>

                  <button onClick={() => increaseQty(item)}>
                    +
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className={styles.cartFooter}>
          <p>Subtotal: ₹{subtotal}</p>

          <button
            onClick={clearCart}
            className={styles.clearBtn}
          >
            Clear Cart
          </button>

          <button className={styles.checkoutBtn}>
            <Link href="/checkout?type=cart">
              Checkout
            </Link>
          </button>
        </div>
      </div>

      {/* Overlay */}
      {cartOpen && (
        <div
          className={styles.overlay}
          onClick={() => setCartOpen(false)}
        ></div>
      )}
    </>
  );
}