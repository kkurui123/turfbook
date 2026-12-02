import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { apiRequest } from "../api.js";

export default function PaymentCallback() {
  const [searchParams] = useSearchParams();
  const reference = searchParams.get("reference");

  const [message, setMessage] = useState("Verifying payment...");
  const [loading, setLoading] = useState(true);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    async function verifyPayment() {
      try {
        const data = await apiRequest(`/api/payments/verify/${reference}`);

        setSuccess(true);
        setMessage(data.message || "Payment successful");
      } catch (err) {
        setSuccess(false);
        setMessage(err.message);
      } finally {
        setLoading(false);
      }
    }

    if (reference) {
      verifyPayment();
    } else {
      setMessage("Payment reference is missing");
      setLoading(false);
    }
  }, [reference]);

  return (
    <div
      style={{
        maxWidth: "500px",
        margin: "60px auto",
        padding: "30px",
        textAlign: "center",
        background: "#ffffff",
        borderRadius: "12px",
        boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)"
      }}
    >
      <h2>
        {loading
          ? "Please wait..."
          : success
          ? "✅ Payment Successful"
          : "❌ Payment Failed"}
      </h2>

      <p
        style={{
          fontSize: "16px",
          color: "#444444"
        }}
      >
        {message}
      </p>

      {!loading && (
        <Link
          to="/"
          style={{
            display: "inline-block",
            marginTop: "20px",
            padding: "12px 22px",
            background: "#1e88e5",
            color: "#ffffff",
            textDecoration: "none",
            borderRadius: "8px",
            fontWeight: "bold"
          }}
        >
          Back to Home
        </Link>
      )}
    </div>
  );
}