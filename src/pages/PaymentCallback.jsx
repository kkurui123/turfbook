import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { apiRequest } from "../api.js";


export default function PaymentCallback() {
  const [searchParams] = useSearchParams();
  const reference = searchParams.get("reference") || searchParams.get("trxref");


  const [message, setMessage] = useState("Verifying payment...");
  const [loading, setLoading] = useState(true);
  const [success, setSuccess] = useState(false);


  useEffect(() => {
    async function verifyPayment() {
      try {
        const data = await apiRequest(
          `/api/payments/verify/${encodeURIComponent(reference)}`
        );


        setSuccess(true);
        setMessage(data.message || "Payment successful");
      } catch (err) {
        setSuccess(false);


        // Release the slot since payment was not confirmed
        try {
          await apiRequest(
            `/api/payments/cancel-reference/${encodeURIComponent(reference)}`,
            { method: "POST" }
          );
        } catch (cancelErr) {
          console.error("Cancel booking failed:", cancelErr);
        }


        setMessage(
          `${err.message}. If money was deducted from your account, your booking will be confirmed shortly. Please check My Bookings.`
        );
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
          : "⚠️ Payment Not Confirmed"}
      </h2>


      <p
        style={{
          fontSize: "16px",
          color: "#444444",
          lineHeight: "1.5"
        }}
      >
        {message}
      </p>


      {!loading && (
        <div
          style={{
            display: "flex",
            gap: "10px",
            justifyContent: "center",
            flexWrap: "wrap",
            marginTop: "20px"
          }}
        >
          <Link
            to="/my-bookings"
            style={{
              padding: "12px 22px",
              background: "#0b7a3b",
              color: "#ffffff",
              textDecoration: "none",
              borderRadius: "8px",
              fontWeight: "bold"
            }}
          >
            My Bookings
          </Link>


          <Link
            to="/"
            style={{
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
        </div>
      )}
    </div>
  );
}