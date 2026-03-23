import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import API from "../service/api";
import styles from "./OrderForm.module.css";

const OrderForm = () => {
  const { state: product } = useLocation();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    customerName: "",
    email: "",
    quantity: 1,
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const placeOrder = () => {
    const order = {
      productId: product.id,
      quantity: form.quantity,
      customerName: form.customerName,
      email: form.email,
    };
  console.log(order);
  
    API.post("/orders", order)
      .then(res => {
        navigate("/payment", { state: res.data });
      })
      .catch(err => console.log(err));
  };

  return (
    <div className={styles.container}>
      <h2>Order</h2>
      <p>{product.name}</p>

      <input
        className={styles.input}
        name="customerName"
        placeholder="Name"
        onChange={handleChange}
      />

      <input
        className={styles.input}
        name="email"
        placeholder="Email"
        onChange={handleChange}
      />

      <input
        className={styles.input}
        name="quantity"
        type="number"
        onChange={handleChange}
      />

      <button className={styles.button} onClick={placeOrder}>
        Place Order
      </button>
    </div>
  );
};

export default OrderForm;