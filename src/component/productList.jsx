import React, { useEffect, useState } from "react";
import API from "../service/api";
import { useNavigate } from "react-router-dom";
import styles from "./ProductList.module.css";

const productList = () => {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    API.get("/products")
      .then(res => setProducts(res.data))
      .catch(err => console.log(err));
  }, []);

  const selectProduct = (product) => {
    navigate("/order", { state: product });
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Products</h2>

      {products.map(p => (
        <div key={p.id} className={styles.card}>
          <h3>{p.name}</h3>
          <p>₹ {p.price}</p>
          <button className={styles.button} onClick={() => selectProduct(p)}>
            Buy Now
          </button>
        </div>
      ))}
    </div>
  );
};

export default productList;