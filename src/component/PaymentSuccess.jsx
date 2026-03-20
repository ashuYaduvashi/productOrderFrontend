import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import styles from "./PaymentSuccess.module.css";

const PaymentSuccess = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  const order = state?.order;

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1> Order Placed Successfully</h1>

        <p>
          Thank you for your purchase!
        </p>

        <p>
          Your order <strong>#{order?.id}</strong> has been placed successfully.
        </p>

        <p>
          📧 For more details, please check your email.
        </p>

        <button onClick={() => navigate("/")}>
          Go to Home
        </button>
      </div>
    </div>
  );
};

export default PaymentSuccess;