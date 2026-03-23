import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import API from "../service/api";
import styles from "./PaymentPage.module.css";

const PaymentPage = () => {
  const { state: order } = useLocation();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handlePayment = async () => {
    setLoading(true);
    setError("");

    try {
     
      // await API.post("/api/payment/create-order", {
      //   orderId: order.id,
      //   amount: order.totalPrice,
      //   customerName: order.customerName,
      //   email: order.email,
      // });

      
      await API.post("/api/payment/update-order", null, {
        params: {
          paymentId: "pay_" + Date.now(),
          orderId: order.id,
          status: "SUCCESS",
        },
      });

      navigate("/payment-success", { state: { order } });

    } catch (err) {
      setError(
        err?.response?.data?.message ||
        "Payment failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <h2>Payment</h2>

      <p>Amount: ₹ {order.totalPrice}</p>

      {error && <p className={styles.error}>{error}</p>}

      <button
        className={styles.button}
        onClick={handlePayment}
        disabled={loading}
      >
        {loading ? "Processing Payment..." : "Pay Now"}
      </button>
    </div>
  );
};

export default PaymentPage;