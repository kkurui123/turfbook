import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiRequest } from "../api.js";

export default function AddTurf() {
  const [form, setForm] = useState({
    name: "",
    description: "",
    address: "",
    city: "",
    area: "",
    sport_types: "",
    amenities: "",
    rules: "",
    status: "active"
  });

  const [photos, setPhotos] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  function handleChange(event) {
    setForm({
      ...form,
      [event.target.name]: event.target.value
    });
  }

  function handlePhotos(event) {
    setPhotos(Array.from(event.target.files));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const formData = new FormData();

      formData.append("name", form.name);
      formData.append("description", form.description);
      formData.append("address", form.address);
      formData.append("city", form.city);
      formData.append("area", form.area);
      formData.append("rules", form.rules);
      formData.append("status", form.status);

      formData.append("sport_types", form.sport_types);
      formData.append("amenities", form.amenities);

      photos.forEach((photo) => {
        formData.append("photos", photo);
      });

      const data = await apiRequest("/api/owner/turfs", {
        method: "POST",
        body: formData,
        headers: {}
      });

      alert(data.message || "Turf added successfully");

      navigate("/owner-dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  const inputStyle = {
    width: "100%",
    padding: "14px",
    marginBottom: "18px",
    borderRadius: "11px",
    border: "1px solid #dbe3ef",
    fontSize: "15px",
    boxSizing: "border-box"
  };

  const labelStyle = {
    display: "block",
    marginBottom: "7px",
    fontWeight: "700",
    fontSize: "14px",
    color: "#475569"
  };

  return (
    <div
      style={{
        maxWidth: "700px",
        margin: "0 auto",
        padding: "30px 20px",
        fontFamily: "Arial, sans-serif"
      }}
    >
      <div
        style={{
          background: "#ffffff",
          padding: "35px",
          borderRadius: "20px",
          boxShadow: "0 12px 30px rgba(15, 23, 42, 0.08)"
        }}
      >
        <h2
          style={{
            marginTop: 0,
            marginBottom: "8px",
            fontSize: "30px",
            color: "#0f172a"
          }}
        >
          Add Turf
        </h2>

        <p
          style={{
            margin: "0 0 25px",
            color: "#64748b"
          }}
        >
          Add your turf details and upload photos so customers can find and book it.
        </p>

        {error && (
          <p
            style={{
              background: "#fee2e2",
              color: "#b91c1c",
              padding: "14px",
              borderRadius: "10px",
              fontWeight: "700"
            }}
          >
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit}>
          <label style={labelStyle}>Turf Name</label>

          <input
            name="name"
            placeholder="Enter turf name"
            value={form.name}
            onChange={handleChange}
            required
            style={inputStyle}
          />

          <label style={labelStyle}>Description</label>

          <textarea
            name="description"
            placeholder="Describe your turf"
            value={form.description}
            onChange={handleChange}
            style={{
              ...inputStyle,
              minHeight: "120px",
              resize: "vertical"
            }}
          />

          <label style={labelStyle}>Address</label>

          <input
            name="address"
            placeholder="Enter address"
            value={form.address}
            onChange={handleChange}
            required
            style={inputStyle}
          />

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "15px"
            }}
          >
            <div>
              <label style={labelStyle}>City</label>

              <input
                name="city"
                placeholder="Enter city"
                value={form.city}
                onChange={handleChange}
                required
                style={inputStyle}
              />
            </div>

            <div>
              <label style={labelStyle}>Area</label>

              <input
                name="area"
                placeholder="Enter area"
                value={form.area}
                onChange={handleChange}
                style={inputStyle}
              />
            </div>
          </div>

          <label style={labelStyle}>Sports</label>

          <input
            name="sport_types"
            placeholder="football, basketball, volleyball"
            value={form.sport_types}
            onChange={handleChange}
            style={inputStyle}
          />

          <label style={labelStyle}>Amenities</label>

          <input
            name="amenities"
            placeholder="parking, floodlights, changing rooms"
            value={form.amenities}
            onChange={handleChange}
            style={inputStyle}
          />

          <label style={labelStyle}>Upload Turf Photos</label>

          <input
            type="file"
            name="photos"
            accept="image/*"
            multiple
            onChange={handlePhotos}
            style={{
              width: "100%",
              padding: "12px",
              marginBottom: "8px",
              borderRadius: "11px",
              border: "1px solid #dbe3ef",
              boxSizing: "border-box"
            }}
          />

          <p
            style={{
              margin: "0 0 18px",
              fontSize: "13px",
              color: "#64748b"
            }}
          >
            You can select up to 6 photos from your device.
          </p>

          {photos.length > 0 && (
            <p
              style={{
                margin: "0 0 18px",
                fontWeight: "700",
                color: "#15803d"
              }}
            >
              {photos.length} photo(s) selected
            </p>
          )}

          <label style={labelStyle}>Rules</label>

          <textarea
            name="rules"
            placeholder="Enter turf rules"
            value={form.rules}
            onChange={handleChange}
            style={{
              ...inputStyle,
              minHeight: "120px",
              resize: "vertical"
            }}
          />

          <label style={labelStyle}>Status</label>

          <select
            name="status"
            value={form.status}
            onChange={handleChange}
            style={inputStyle}
          >
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>

          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              padding: "16px",
              background: "linear-gradient(135deg, #16a34a, #15803d)",
              color: "#ffffff",
              border: "none",
              borderRadius: "12px",
              fontSize: "16px",
              fontWeight: "800",
              cursor: "pointer"
            }}
          >
            {loading ? "Adding Turf..." : "Add Turf"}
          </button>
        </form>
      </div>
    </div>
  );
}