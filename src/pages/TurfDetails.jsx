import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { apiRequest } from "../api.js";
import { useAuth } from "../context/AuthContext.jsx";

const DAYS_AHEAD = 7;

function toLocalDateString(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getUpcomingDates(days) {
  const dates = [];

  for (let i = 0; i < days; i += 1) {
    const date = new Date();
    date.setDate(date.getDate() + i);
    dates.push(toLocalDateString(date));
  }

  return dates;
}

function normalizeDate(value) {
  if (!value) return "";
  const text = String(value);
  return text.length >= 10 ? text.slice(0, 10) : text;
}

function formatTime(value) {
  if (!value) return "";
  return String(value).slice(0, 5);
}

function formatDateLabel(dateString) {
  const date = new Date(`${dateString}T00:00:00`);

  if (Number.isNaN(date.getTime())) return dateString;

  return date.toLocaleDateString(undefined, {
    weekday: "long",
    day: "numeric",
    month: "short",
    year: "numeric"
  });
}

function isPastSlot(slot) {
  const slotDate = normalizeDate(slot.slot_date);
  const now = new Date();
  const today = toLocalDateString(now);

  if (!slotDate) return false;
  if (slotDate < today) return true;

  if (slotDate === today && slot.end_time) {
    const currentTime = now.toTimeString().slice(0, 5);
    return formatTime(slot.end_time) <= currentTime;
  }

  return false;
}

function groupSlotsByDate(slotList) {
  const groups = {};

  slotList.forEach((slot) => {
    const date = normalizeDate(slot.slot_date);

    if (!groups[date]) {
      groups[date] = [];
    }

    groups[date].push(slot);
  });

  return Object.keys(groups)
    .sort()
    .map((date) => ({
      date,
      slots: groups[date].sort((a, b) =>
        String(a.start_time).localeCompare(String(b.start_time))
      )
    }));
}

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

  async function loadCourtSlots(courtId) {
    const dates = getUpcomingDates(DAYS_AHEAD);

    const results = await Promise.all(
      dates.map(async (date) => {
        try {
          const data = await apiRequest(
            `/api/slots?turf_id=${id}&court_id=${courtId}&date=${date}`
          );
          return data.slots || [];
        } catch (err) {
          return [];
        }
      })
    );

    const allSlots = results.flat().filter((slot) => !isPastSlot(slot));

    const uniqueSlots = Array.from(
      new Map(allSlots.map((slot) => [slot.id, slot])).values()
    );

    return uniqueSlots;
  }

  async function loadAllSlots(courtList) {
    if (!courtList || courtList.length === 0) return;

    try {
      setLoadingSlots(true);

      const entries = await Promise.all(
        courtList.map(async (court) => [
          court.id,
          await loadCourtSlots(court.id)
        ])
      );

      setSlots(Object.fromEntries(entries));
    } catch (err) {
      setBookingMessage(err.message);
    } finally {
      setLoadingSlots(false);
    }
  }

  useEffect(() => {
    loadAllSlots(courts);
  }, [courts]);

  async function bookSlot(courtId, slotId) {
    if (!user) {
      navigate("/login");
      return;
    }

    try {
      setBookingLoading(slotId);
      setBookingMessage("");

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
      loadAllSlots(courts);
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
          <div style={{ marginTop: "15px" }}>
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
          <div style={{ marginTop: "15px" }}>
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
            background: "#fdecea",
            color: "#c62828",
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
            const groupedSlots = groupSlotsByDate(courtSlots);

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
                <h3 style={{ margin: "0 0 5px" }}>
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

                {loadingSlots && courtSlots.length === 0 ? (
                  <p style={{ color: "#777777" }}>Loading slots...</p>
                ) : groupedSlots.length === 0 ? (
                  <p style={{ color: "#777777" }}>
                    No upcoming slots listed for this court.
                  </p>
                ) : (
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "18px"
                    }}
                  >
                    {groupedSlots.map((group) => (
                      <div key={group.date}>
                        <h4
                          style={{
                            margin: "0 0 10px",
                            color: "#1a1a1a"
                          }}
                        >
                          📅 {formatDateLabel(group.date)}
                        </h4>

                        <div
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "10px"
                          }}
                        >
                          {group.slots.map((slot) => (
                            <div
                              key={slot.id}
                              style={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                gap: "15px",
                                padding: "14px",
                                border: "1px solid #eeeeee",
                                borderRadius: "10px",
                                background: slot.is_booked
                                  ? "#f5f5f5"
                                  : "#ffffff"
                              }}
                            >
                              <div>
                                <p
                                  style={{
                                    margin: "0 0 5px",
                                    fontSize: "15px",
                                    fontWeight: "bold",
                                    color: "#444444"
                                  }}
                                >
                                  ⏰ {formatTime(slot.start_time)} -{" "}
                                  {formatTime(slot.end_time)}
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
                                    color: slot.is_booked
                                      ? "#c62828"
                                      : "#2e7d32"
                                  }}
                                >
                                  {slot.is_booked
                                    ? "🔒 Booked"
                                    : "✅ Available"}
                                </p>
                              </div>

                              <button
                                disabled={
                                  slot.is_booked || bookingLoading === slot.id
                                }
                                onClick={() => bookSlot(court.id, slot.id)}
                                style={{
                                  padding: "12px 22px",
                                  background: slot.is_booked
                                    ? "#cccccc"
                                    : "#4CAF50",
                                  color: "#ffffff",
                                  border: "none",
                                  borderRadius: "8px",
                                  fontSize: "16px",
                                  fontWeight: "bold",
                                  cursor:
                                    slot.is_booked ||
                                    bookingLoading === slot.id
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