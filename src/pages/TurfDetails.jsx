import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { apiRequest } from "../api.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function TurfDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [turf, setTurf] = useState(null);
  const [courts, setCourts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [bookingMessage, setBookingMessage] = useState("");
  const [bookingLoading, setBookingLoading] = useState(null);

  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [slots, setSlots] = useState({});
  const [loadingSlots, setLoadingSlots] = useState(false);

  useEffect(() => {
    async function loadTurf() {
      try {
        const data = await apiRequest(`/api/turfs/${id}`);

        const turfData = data.turf || data;
        setTurf(turfData);

        const courtList = data.courts || turfData.courts || [];
        setCourts(Array.isArray(courtList) ? courtList : []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadTurf();
  }, [id]);

  async function loadSlots(courtId) {
    try {
      setLoadingSlots(true);

      const data = await apiRequest(
        `/api/slots?turf_id=${id}&court_id=${courtId}&date=${selectedDate}`
      );

      setSlots((prev) => ({
        ...prev,
        [courtId]: data.slots || []
      }));
    } catch (err) {
      setBookingMessage(err.message);
    } finally {
      setLoadingSlots(false);
    }
  }

  async function bookSlot(courtId, slotId) {
    if (!user) {
      navigate("/login");
      return;
    }

    try {
      setBookingLoading(slotId);

      const bookingData = await apiRequest(`/api/courts/${courtId}/book`, {
        method: "POST",
        body: JSON.stringify({
          time_slot_id: slotId
        })
      });

      const booking = bookingData.booking || bookingData;

      const paymentData = await apiRequest(
        `/api/payments/initialize/${booking.id}`,
        {
          method: "POST"
        }
      );

      window.location.href = paymentData.authorization_url;
    } catch (err) {
      setBookingMessage(err.message);
      setBookingLoading(null);
    }
  }

  if (loading) {
    return <p className="loading">Loading turf...</p>;
  }

  if (error) {
    return <p className="error">{error}</p>;
  }

  if (!turf) {
    return <p>Turf not found.</p>;
  }

  const photos = Array.isArray(turf.photos) ? turf.photos : [];
  const mainPhoto =
    photos[0] || "https://via.placeholder.com/900x400?text=Turf";
  const sportTypes = Array.isArray(turf.sport_types) ? turf.sport_types : [];
  const amenities = Array.isArray(turf.amenities) ? turf.amenities : [];

  return (
    <div
      style={{
        maxWidth: "1100px",
        margin: "0 auto",
        padding: "20px",
        fontFamily: "Arial, sans-serif"
      }}
    >
      <img
        src={mainPhoto}
        alt={turf.name}
        style={{
          width: "100%",
          height: "350px",
          objectFit: "cover",
          borderRadius: "12px"
        }}
      />

      <div
        style={{
          marginTop: "20px",
          padding: "20px",
          background: "#ffffff",
          borderRadius: "12px",
          boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)"
        }}
      >
        <h1
          style={{
            margin: "0 0 10px",
            color: "#1a1a1a"
          }}
        >
          {turf.name}
        </h1>

        <p
          style={{
            margin: "0 0 10px",
            fontSize: "16px",
            color: "#555555"
          }}
        >
          📍 {turf.address}
          {turf.area ? `, ${turf.area}` : ""}
          {turf.city ? `, ${turf.city}` : ""}
        </p>

        {turf.description && (
          <p
            style={{
              fontSize: "16px",
              color: "#444444",
              lineHeight: "1.6"
            }}
          >
            {turf.description}
          </p>
        )}

        {sportTypes.length > 0 && (
          <div
            style={{
              marginTop: "15px"
            }}
          >
            <strong>Sports:</strong>
            <div
              style={{
                display: "flex",
                gap: "8px",
                marginTop: "8px",
                flexWrap: "wrap"
              }}
            >
              {sportTypes.map((sport) => (
                <span
                  key={sport}
                  style={{
                    background: "#e8f5e9",
                    color: "#2e7d32",
                    padding: "6px 12px",
                    borderRadius: "20px",
                    fontSize: "14px"
                  }}
                >
                  {sport}
                </span>
              ))}
            </div>
          </div>
        )}

        {amenities.length > 0 && (
          <div
            style={{
              marginTop: "15px"
            }}
          >
            <strong>Amenities:</strong>
            <div
              style={{
                display: "flex",
                gap: "8px",
                marginTop: "8px",
                flexWrap: "wrap"
              }}
            >
              {amenities.map((amenity) => (
                <span
                  key={amenity}
                  style={{
                    background: "#e3f2fd",
                    color: "#1565c0",
                    padding: "6px 12px",
                    borderRadius: "20px",
                    fontSize: "14px"
                  }}
                >
                  {amenity}
                </span>
              ))}
            </div>
          </div>
        )}

        {turf.rules && (
          <div
            style={{
              marginTop: "20px",
              padding: "15px",
              background: "#fff8e1",
              borderRadius: "8px"
            }}
          >
            <strong>Rules:</strong>
            <p
              style={{
                margin: "8px 0 0",
                color: "#555555"
              }}
            >
              {turf.rules}
            </p>
          </div>
        )}

        <p
          style={{
            marginTop: "15px",
            fontWeight: "bold",
            color: turf.status === "active" ? "#2e7d32" : "#c62828"
          }}
        >
          Status: {turf.status}
        </p>
      </div>

      {bookingMessage && (
        <div
          style={{
            marginTop: "20px",
            padding: "15px",
            background: "#e8f5e9",
            color: "#2e7d32",
            borderRadius: "8px",
            fontWeight: "bold"
          }}
        >
          {bookingMessage}
        </div>
      )}

      <h2
        style={{
          marginTop: "35px",
          marginBottom: "15px"
        }}
      >
        Courts & Bookings
      </h2>

      {courts.length === 0 ? (
        <p>No courts have been added for this turf yet.</p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "20px"
          }}
        >
          {courts.map((court) => {
            const courtSlots = slots[court.id] || [];

            return (
              <div
                key={court.id}
                style={{
                  background: "#ffffff",
                  padding: "20px",
                  borderRadius: "12px",
                  boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)"
                }}
              >
                <h3
                  style={{
                    margin: "0 0 5px"
                  }}
                >
                  {court.court_name || court.name}
                </h3>

                <p
                  style={{
                    margin: "0 0 15px",
                    color: "#666666"
                  }}
                >
                  {court.sport_type}
                  {court.capacity ? ` | Capacity: ${court.capacity}` : ""}
                </p>

                <div
                  style={{
                    display: "flex",
                    gap: "10px",
                    alignItems: "center",
                    marginBottom: "15px"
                  }}
                >
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(event) => setSelectedDate(event.target.value)}
                    style={{
                      padding: "10px",
                      border: "1px solid #dddddd",
                      borderRadius: "8px",
                      fontSize: "15px"
                    }}
                  />

                  <button
                    onClick={() => loadSlots(court.id)}
                    style={{
                      padding: "10px 18px",
                      background: "#1e88e5",
                      color: "#ffffff",
                      border: "none",
                      borderRadius: "8px",
                      fontSize: "15px",
                      cursor: "pointer"
                    }}
                  >
                    {loadingSlots ? "Loading..." : "Load Slots"}
                  </button>
                </div>

                {courtSlots.length === 0 ? (
                  <p
                    style={{
                      color: "#777777"
                    }}
                  >
                    No slots for this date. Click Load Slots.
                  </p>
                ) : (
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "12px"
                    }}
                  >
                    {courtSlots.map((slot) => (
                      <div
                        key={slot.id}
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          gap: "15px",
                          padding: "15px",
                          border: "1px solid #eeeeee",
                          borderRadius: "10px",
                          background: slot.is_booked ? "#f5f5f5" : "#ffffff"
                        }}
                      >
                        <div>
                          <p
                            style={{
                              margin: "0 0 5px",
                              fontWeight: "bold",
                              fontSize: "16px"
                            }}
                          >
                            📅 {slot.slot_date}
                          </p>

                          <p
                            style={{
                              margin: "0 0 5px",
                              fontSize: "15px",
                              color: "#444444"
                            }}
                          >
                            ⏰ {slot.start_time} - {slot.end_time}
                          </p>

                          <p
                            style={{
                              margin: "0 0 5px",
                              fontSize: "16px",
                              fontWeight: "bold",
                              color: "#1e88e5"
                            }}
                          >
                            KES {slot.price}
                          </p>

                          <p
                            style={{
                              margin: 0,
                              fontSize: "14px",
                              fontWeight: "bold",
                              color: slot.is_booked ? "#c62828" : "#2e7d32"
                            }}
                          >
                            {slot.is_booked ? "🔒 Booked" : "✅ Available"}
                          </p>
                        </div>

                        <button
                          disabled={slot.is_booked || bookingLoading === slot.id}
                          onClick={() => bookSlot(court.id, slot.id)}
                          style={{
                            padding: "12px 22px",
                            background: slot.is_booked ? "#cccccc" : "#4CAF50",
                            color: "#ffffff",
                            border: "none",
                            borderRadius: "8px",
                            fontSize: "16px",
                            fontWeight: "bold",
                            cursor:
                              slot.is_booked || bookingLoading === slot.id
                                ? "not-allowed"
                                : "pointer"
                          }}
                        >
                          {slot.is_booked
                            ? "🔒 Booked"
                            : bookingLoading === slot.id
                            ? "Booking..."
                            : "📅 Book Now"}
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}