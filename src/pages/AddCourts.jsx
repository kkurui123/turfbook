import { useState, useEffect } from "react";

const API_URL =
  import.meta.env.VITE_API_URL || "https://turf-ga2c.onrender.com";

function authHeaders() {
  const token = localStorage.getItem("token");
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
}

export default function AddCourts() {
  const [turfs, setTurfs] = useState([]);
  const [turfId, setTurfId] = useState("");
  const [courtName, setCourtName] = useState("");
  const [sportType, setSportType] = useState("Football");
  const [capacity, setCapacity] = useState("20");
  const [courts, setCourts] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadTurfs() {
      try {
        const response = await fetch(`${API_URL}/api/turfs/my`, {
          headers: authHeaders(),
        });
        const data = await response.json();
        console.log("MY TURFS RESPONSE:", response.status, data);

        if (!response.ok) {
          throw new Error(data.message || "Failed to load your turfs");
        }

        setTurfs(data.turfs || []);
      } catch (err) {
        setMessage(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadTurfs();
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");

    try {
      const response = await fetch(`${API_URL}/api/turfs/courts`, {
        method: "POST",
        headers: authHeaders(),
        body: JSON.stringify({
          turf_id: turfId,
          court_name: courtName,
          sport_type: sportType,
          capacity: capacity ? Number(capacity) : null,
        }),
      });
      const data = await response.json();
      console.log("ADD COURT RESPONSE:", response.status, data);

      if (!response.ok) {
        throw new Error(data.message || "Failed to add court");
      }

      setMessage("Court added successfully");
      if (data.court) setCourts((prev) => [data.court, ...prev]);
      setCourtName("");
    } catch (err) {
      setMessage(err.message);
    }
  }

  return (
    <div className="page">
      <div className="card">
        <h1>Add Court</h1>

        {message && <p>{message}</p>}

        <form onSubmit={handleSubmit}>
          <label>Select Turf</label>
          <select
            value={turfId}
            onChange={(e) => setTurfId(e.target.value)}
            required
          >
            <option value="">
              {loading ? "Loading turfs..." : "Select your turf"}
            </option>
            {turfs.map((turf) => (
              <option key={turf.id} value={turf.id}>
                {turf.name || turf.turf_name || `Turf ${turf.id}`}
              </option>
            ))}
          </select>

          <label>Court Name</label>
          <input
            type="text"
            value={courtName}
            onChange={(e) => setCourtName(e.target.value)}
            required
          />

          <label>Sport Type</label>
          <select
            value={sportType}
            onChange={(e) => setSportType(e.target.value)}
          >
            <option value="Football">Football</option>
            <option value="Basketball">Basketball</option>
            <option value="Tennis">Tennis</option>
            <option value="Volleyball">Volleyball</option>
            <option value="Cricket">Cricket</option>
          </select>

          <label>Capacity</label>
          <input
            type="number"
            min="1"
            value={capacity}
            onChange={(e) => setCapacity(e.target.value)}
          />

          <button type="submit">Add Court</button>
        </form>

        <h2>Courts added in this session</h2>
        {courts.length === 0 ? (
          <p>No courts added yet.</p>
        ) : (
          <ul>
            {courts.map((court) => (
              <li key={court.id}>
                <strong>Court ID: {court.id}</strong> -{" "}
                {court.court_name || court.name} ({court.sport_type})
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}