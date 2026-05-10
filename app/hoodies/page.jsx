import styles from "./Hoodies.module.css";
import Link from "next/link";
import Image from "next/image";

// function to convert name → slug
const slugify = (text) =>
  text.toLowerCase().replace(/\s+/g, "-");

export default async function Hoodies() {
     const res = await fetch("http://localhost:3000/api/products?category=hoodies", {
    cache: "no-store",
  });
  const { products } = await res.json();
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Hoodies Collection</h1>

      <div className={styles.layout}>
        
        {/* Sidebar */}
        <aside className={styles.sidebar}>
          <h3>Filters</h3>

          <div className={styles.filterSection}>
            <p>Category</p>
            <label><input type="checkbox" /> Oversized</label>
            <label><input type="checkbox" /> Printed</label>
            <label><input type="checkbox" /> Plain</label>
          </div>

          <div className={styles.filterSection}>
            <p>Price</p>
            <label><input type="checkbox" /> Under ₹800</label>
            <label><input type="checkbox" /> ₹800 - ₹1200</label>
            <label><input type="checkbox" /> Above ₹1200</label>
          </div>
        </aside>

        {/* Products */}
        <div className={styles.products}>
          {products.map((item) => {
            const slug = slugify(item.slug);

            return (
              <Link
                key={slug}
                href={`/products/${slug}`}
                className={styles.card}
              >
                <div className={styles.image}>
                  <Image
                      src={item.img}
                      alt={item.title}
                      fill
                      style={{ objectFit: "cover" }}
                    />
                </div>

                <h3>{item.title}</h3>
                <p className={styles.price}>Rs. {item.price}</p>

                <button
                  className={styles.btn}
                >
                  Add to Cart
                </button>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}