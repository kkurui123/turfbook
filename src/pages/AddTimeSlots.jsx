import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiRequest } from "../api.js";

export default function AddTimeSlots() {
  const [turfs, setTurfs] = useState([]);
  const [courts, setCourts] = useState([]);
  const [form, setForm] = useState({
    turf_id: "",
    court_id: "",
    slot_date: "",
    start_time: "",
    end_time: "",
    price: ""
  });

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function loadMyTurfs() {
    try {
      const data = await apiRequest("/api/turfs/my");
      setTurfs(data.turfs || []);
    } catch (err) {
      setError(err.message);
    }
  }

 async function loadCourts(turfId) {
  setCourts([]);
  if (!turfId) return;

  try {
    const data = await apiRequest("/api/turfs/courts/my");
    setCourts(
      (data.courts || []).filter(
        (court) => String(court.turf_id) === String(turfId)
      )
    );
  } catch (err) {
    setError(err.message);
  }
}

  useEffect(() => {
    loadMyTurfs();
  }, []);

  function handleChange(event) {
    setForm({
      ...form,
      [event.target.name]: event.target.value
    });
  }

  function handleTurfChange(event) {
    const turfId = event.target.value;
    setError("");
    setForm({ ...form, turf_id: turfId, court_id: "" });
    loadCourts(turfId);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    try {
      await apiRequest("/api/slots", {
        method: "POST",
        body: JSON.stringify(form),
        headers: {
          "Content-Type": "application/json"
        }
      });

      setMessage("Time slot added successfully");

      setForm({
        ...form,
        start_time: "",
        end_time: "",
        price: ""
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="form-page">
      <h2>Add Time Slot</h2>

      {error && <p className="error">{error}</p>}
      {message && <p className="message">{message}</p>}

      <form onSubmit={handleSubmit}>
        <label>Select Turf</label>
        <select
          name="turf_id"
          value={form.turf_id}
          onChange={handleTurfChange}
          required
        >
          <option value="">Select turf</option>
          {turfs.map((turf) => (
            <option key={turf.id} value={turf.id}>
              {turf.name}
            </option>
          ))}
        </select>

        <label>Select Court</label>
        <select
          name="court_id"
          value={form.court_id}
          onChange={handleChange}
          required
          disabled={!form.turf_id}
        >
          <option value="">
            {!form.turf_id
              ? "Select a turf first"
              : courts.length === 0
              ? "No courts for this turf"
              : "Select court"}
          </option>
          {courts.map((court) => (
            <option key={court.id} value={court.id}>
              {court.court_name || court.name} ({court.sport_type})
            </option>
          ))}
        </select>

        <label>Date</label>
        <input
          name="slot_date"
          type="date"
          value={form.slot_date}
          onChange={handleChange}
          required
        />

        <label>Start Time</label>
        <input
          name="start_time"
          type="time"
          value={form.start_time}
          onChange={handleChange}
          required
        />

        <label>End Time</label>
        <input
          name="end_time"
          type="time"
          value={form.end_time}
          onChange={handleChange}
          required
        />

        <label>Price per Slot</label>
        <input
          name="price"
          type="number"
          step="0.01"
          placeholder="Example: 1500"
          value={form.price}
          onChange={handleChange}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Adding Slot..." : "Add Time Slot"}
        </button>
      </form>
    </div>
  );
}