import styles from "./Footer.module.css";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        
        {/* Brand */}
        <div className={styles.brand}>
          <h2>CoderCollection</h2>
          <p>Your one-stop shop for premium products with a modern touch.</p>
        </div>

        {/* Links */}
        <div className={styles.links}>
          <h3>Shop</h3>
          <ul>
            <li><Link href="/product">All Products</Link></li>
            <li><Link href="/cart">Cart</Link></li>
            <li><Link href="/checkout">Checkout</Link></li>
          </ul>
        </div>

        <div className={styles.links}>
          <h3>Company</h3>
          <ul>
            <li><Link href="/about">About Us</Link></li>
            <li><Link href="/contact">Contact</Link></li>
            <li><Link href="/privacy">Privacy Policy</Link></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div className={styles.newsletter}>
          <h3>Subscribe</h3>
          <p>Get updates on new arrivals & offers</p>
          <div className={styles.inputBox}>
            <input type="email" placeholder="Enter your email" />
            <button>Join</button>
          </div>
        </div>

      </div>

      {/* Bottom */}
      <div className={styles.bottom}>
        <p>© {new Date().getFullYear()} CoderCollection. All rights reserved.</p>
      </div>
    </footer>
  );
}