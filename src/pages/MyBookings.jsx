import { useEffect, useState } from "react";
import { apiRequest } from "../api.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { user } = useAuth();

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }

    async function loadBookings() {
      try {
        const data = await apiRequest("/api/courts/bookings/my");

        setBookings(data.bookings || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadBookings();
  }, [user]);

  if (!user) {
    return <p className="error">Please login to view your bookings.</p>;
  }

  if (loading) {
    return <p className="loading">Loading bookings...</p>;
  }

  if (error) {
    return <p className="error">{error}</p>;
  }

  return (
    <div
      style={{
        maxWidth: "1000px",
        margin: "0 auto",
        padding: "20px",
        fontFamily: "Arial, sans-serif"
      }}
    >
      <h2>My Bookings</h2>

      {bookings.length === 0 ? (
        <p>You have no bookings yet.</p>
      ) : (
        <div
          style={{
            display: "grid",
            gap: "20px",
            marginTop: "20px"
          }}
        >
          {bookings.map((booking) => {
            const isPaid = booking.payment_status === "paid";
            const isConfirmed = booking.booking_status === "confirmed";

            return (
              <div
                key={booking.id}
                style={{
                  background: "#ffffff",
                  padding: "20px",
                  borderRadius: "12px",
                  boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)"
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    gap: "15px",
                    flexWrap: "wrap"
                  }}
                >
                  <div>
                    <h3
                      style={{
                        margin: "0 0 8px"
                      }}
                    >
                      {booking.turf_name}
                    </h3>

                    <p
                      style={{
                        margin: "0 0 5px",
                        color: "#555555"
                      }}
                    >
                      📍 {booking.address}
                      {booking.city ? `, ${booking.city}` : ""}
                    </p>

                    <p
                      style={{
                        margin: "0 0 5px",
                        fontWeight: "bold"
                      }}
                    >
                      🏟️ {booking.court_name} | {booking.sport_type}
                    </p>

                    <p
                      style={{
                        margin: "0 0 5px"
                      }}
                    >
                      📅 {booking.booking_date}
                    </p>

                    <p
                      style={{
                        margin: "0 0 5px"
                      }}
                    >
                      ⏰ {booking.start_time} - {booking.end_time}
                    </p>

                    <p
                      style={{
                        margin: "0 0 5px",
                        fontWeight: "bold",
                        color: "#1e88e5"
                      }}
                    >
                      💰 KES {booking.total_amount}
                    </p>

                    <p
                      style={{
                        margin: "0 0 5px",
                        fontSize: "14px",
                        color: "#666666"
                      }}
                    >
                      Booking code: {booking.booking_code}
                    </p>
                  </div>

                  <div
                    style={{
                      textAlign: "right"
                    }}
                  >
                    <p
                      style={{
                        margin: "0 0 8px",
                        padding: "8px 14px",
                        borderRadius: "20px",
                        display: "inline-block",
                        fontSize: "14px",
                        fontWeight: "bold",
                        background: isPaid ? "#e8f5e9" : "#fff3e0",
                        color: isPaid ? "#2e7d32" : "#ef6c00"
                      }}
                    >
                      {isPaid ? "✅ Paid" : "⏳ Payment Pending"}
                    </p>

                    <p
                      style={{
                        margin: 0,
                        padding: "8px 14px",
                        borderRadius: "20px",
                        display: "inline-block",
                        fontSize: "14px",
                        fontWeight: "bold",
                        background: isConfirmed ? "#e3f2fd" : "#ffebee",
                        color: isConfirmed ? "#1565c0" : "#c62828"
                      }}
                    >
                      {isConfirmed ? "Confirmed" : "Pending"}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}