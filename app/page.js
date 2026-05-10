import styles from "./page.module.css";
import Link from "next/link";

export default function Home() {
  return (
    <main className={styles.main}>

      {/* HERO SECTION */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1>Upgrade Your Style with CoderCollection</h1>
          <p>
            Discover premium products curated for modern lifestyles.
            Quality meets affordability.
          </p>
          <Link href="/products" className={styles.cta}>
            Shop Now
          </Link>
        </div>
      </section>

      {/* FEATURES */}
      <section className={styles.features}>
        <div className={styles.featureBox}>
          <h3>🚚 Fast Delivery</h3>
          <p>Get your orders delivered quickly and safely.</p>
        </div>

        <div className={styles.featureBox}>
          <h3>💎 Premium Quality</h3>
          <p>Only the best products curated for you.</p>
        </div>

        <div className={styles.featureBox}>
          <h3>🔒 Secure Payments</h3>
          <p>100% safe and secure checkout experience.</p>
        </div>
      </section>

      {/* CATEGORY / PROMO */}
      <section className={styles.categories}>
        <h2>Shop by Category</h2>

        <div className={styles.grid}>
          <div className={styles.card}>
            <h3>Fashion</h3>
            <p>Trendy outfits & accessories</p>
          </div>

          <div className={styles.card}>
            <h3>Electronics</h3>
            <p>Latest gadgets & devices</p>
          </div>

          <div className={styles.card}>
            <h3>Essentials</h3>
            <p>Daily needs made better</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={styles.ctaSection}>
        <h2>Don’t Miss Out</h2>
        <p>Exclusive deals available for a limited time.</p>
        <Link href="/products" className={styles.cta}>
          Explore Now
        </Link>
      </section>

    </main>
  );
}