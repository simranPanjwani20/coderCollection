import styles from "./Product.module.css";
import PincodeChecker from "../../../components/PincodeChecker";
import ProductActions from "../../../components/ProductActions";
import Image from "next/image";

export default async function Product({ params }) {
  const { slug } = await params;
    const res = await fetch(`http://localhost:3000/api/products?productId=${slug}`, {
    cache: "no-store",
  });
  const { products } = await res.json();
console.log(products);
  return (
    <div className={styles.container}>
      
      {/* LEFT: IMAGE */}
<div className={styles.mainImage}>
  <Image
    src={products[0].img}
    alt={products[0].title}
    fill
    style={{ objectFit: "cover" }}
  />
</div>

      {/* RIGHT: DETAILS */}
      <div className={styles.details}>
        
        <h1 className={styles.title}>{products[0].title}</h1>

        <p className={styles.price}>Rs. {products[0].price}</p>

        <p className={styles.desc}>
         {products[0].desc}
        </p>

        <ProductActions product = {products[0]}/>
        <PincodeChecker />

      </div>
    </div>
  );
}