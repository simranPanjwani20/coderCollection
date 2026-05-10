"use client";

import React, {useState} from 'react';
import styles from "./ProductActions.module.css";
import AddToCartButton from './Addtocartbutton';
import { useRouter } from "next/navigation";

const ProductActions = ({product}) => {
  const router = useRouter();
    const [qty, setqty] = useState(1);
    const [size, setsize] = useState('');
  return (
    <div className={styles.container}>
                {/* SIZE SELECT */}
       {product.category !== "mugs" && (
  <div className={styles.section}>
    <p>Select Size</p>
    <div className={styles.sizes}>
      {product.size.map((s) => (
        <span
          key={s}
          className={size === s ? styles.active : ""}
          onClick={() => setsize(s)}
        >
          {s}
        </span>
      ))}
    </div>
  </div>
)}

        {/* QUANTITY */}
        <div className={styles.section}>
          <p>Quantity</p>
          <div className={styles.qty}>
            <button onClick={()=>{qty > 1 && setqty(qty-1)}}>-</button>
            <span>{qty || 1}</span>
            <button
  disabled={qty >= product.availableQty}
  onClick={() => setqty(qty + 1)}
>
  +
</button>
          </div>
        </div>
        
        

        {/* BUTTONS */}
        <div className={styles.actions}>
          <div className={styles.add}><AddToCartButton
  product={{
    id: product.slug,
    name: product.title,
    price: product.price,
    qty: qty,
    size: product.category === "mugs" ? "default" : size
  }}
/></div>
          <button
  className={styles.buy}
  onClick={() => {
    if (product.category !== "mugs" && !size ) {
      alert("Please select a size");
      return;
    }

    const buyNowItem = {
      id: product.slug,
      name: product.slug.replace(/-/g, " "),
      price: product.price,
      qty: qty,
      size: product.category === "mugs" ? "default" : size,
    };

    localStorage.setItem("buyNowItem", JSON.stringify(buyNowItem));

    router.push("/checkout?type=buyNow");
  }}
>
  Buy Now
</button>
        </div>
    </div>
  )
}

export default ProductActions