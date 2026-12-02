import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiRequest } from "../api.js";
import { useAuth } from "../context/AuthContext.jsx";

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(180deg, #f5f7fb 0%, #eef2f8 100%)",
    padding: "30px 20px 60px",
    fontFamily: "'Segoe UI', Arial, sans-serif",
    color: "#1f2937"
  },
  container: {
    maxWidth: "1200px",
    margin: "0 auto"
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "20px",
    marginBottom: "30px"
  },
  title: {
    margin: 0,
    fontSize: "34px",
    fontWeight: "800",
    color: "#0f172a"
  },
  subtitle: {
    margin: "8px 0 0",
    color: "#64748b",
    fontSize: "16px"
  },
  actions: {
    display: "flex",
    gap: "12px",
    flexWrap: "wrap"
  },
  primaryButton: {
    background: "linear-gradient(135deg, #16a34a, #15803d)",
    color: "#ffffff",
    border: "none",
    padding: "13px 24px",
    borderRadius: "12px",
    fontWeight: "700",
    fontSize: "15px",
    cursor: "pointer",
    boxShadow: "0 8px 20px rgba(22, 163, 74, 0.25)",
    textDecoration: "none",
    display: "inline-block"
  },
  secondaryButton: {
    background: "#ffffff",
    color: "#0f172a",
    border: "1px solid #dbe3ef",
    padding: "13px 24px",
    borderRadius: "12px",
    fontWeight: "700",
    fontSize: "15px",
    cursor: "pointer"
  },
  stats: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "18px",
    marginBottom: "35px"
  },
  statCard: {
    background: "#ffffff",
    borderRadius: "18px",
    padding: "24px",
    boxShadow: "0 10px 30px rgba(15, 23, 42, 0.07)"
  },
  statValue: {
    fontSize: "34px",
    fontWeight: "800",
    margin: "10px 0 5px",
    color: "#0f172a"
  },
  statLabel: {
    color: "#64748b",
    fontSize: "14px",
    fontWeight: "600"
  },
  sectionTitle: {
    fontSize: "24px",
    fontWeight: "800",
    margin: "0 0 18px",
    color: "#0f172a"
  },
  turfGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(330px, 1fr))",
    gap: "25px"
  },
  turfCard: {
    background: "#ffffff",
    borderRadius: "20px",
    overflow: "hidden",
    boxShadow: "0 12px 30px rgba(15, 23, 42, 0.08)",
    display: "flex",
    flexDirection: "column"
  },
  turfImage: {
    width: "100%",
    height: "190px",
    objectFit: "cover"
  },
  turfBody: {
    padding: "22px",
    flex: 1,
    display: "flex",
    flexDirection: "column"
  },
  turfName: {
    margin: "0 0 8px",
    fontSize: "21px",
    fontWeight: "800",
    color: "#0f172a"
  },
  turfText: {
    margin: "0 0 6px",
    color: "#64748b",
    fontSize: "14px"
  },
  badge: {
    display: "inline-block",
    padding: "7px 14px",
    borderRadius: "999px",
    fontSize: "12px",
    fontWeight: "800",
    textTransform: "uppercase",
    marginBottom: "15px"
  },
  activeBadge: {
    background: "#dcfce7",
    color: "#15803d"
  },
  inactiveBadge: {
    background: "#fee2e2",
    color: "#b91c1c"
  },
  buttonRow: {
    display: "flex",
    gap: "10px",
    flexWrap: "wrap",
    marginTop: "auto"
  },
  smallButton: {
    flex: 1,
    padding: "11px 12px",
    borderRadius: "10px",
    border: "none",
    fontWeight: "700",
    fontSize: "13px",
    cursor: "pointer"
  },
  editButton: {
    background: "#eff6ff",
    color: "#1d4ed8"
  },
  manageButton: {
    background: "#f0fdf4",
    color: "#15803d"
  },
  deactivateButton: {
    background: "#fff7ed",
    color: "#c2410c"
  },
  activateButton: {
    background: "#dcfce7",
    color: "#15803d"
  },
  deleteButton: {
    background: "#fee2e2",
    color: "#b91c1c"
  },
  modalOverlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(15, 23, 42, 0.6)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "20px",
    zIndex: 1000
  },
  modal: {
    background: "#ffffff",
    width: "100%",
    maxWidth: "650px",
    maxHeight: "90vh",
    overflowY: "auto",
    borderRadius: "22px",
    padding: "30px"
  },
  modalTitle: {
    margin: "0 0 22px",
    fontSize: "25px",
    fontWeight: "800",
    color: "#0f172a"
  },
  form: {
    display: "grid",
    gap: "16px"
  },
  label: {
    fontSize: "13px",
    fontWeight: "700",
    color: "#475569",
    marginBottom: "6px",
    display: "block"
  },
  input: {
    width: "100%",
    padding: "13px 15px",
    border: "1px solid #dbe3ef",
    borderRadius: "11px",
    fontSize: "15px",
    outline: "none",
    boxSizing: "border-box"
  },
  textarea: {
    width: "100%",
    minHeight: "110px",
    padding: "13px 15px",
    border: "1px solid #dbe3ef",
    borderRadius: "11px",
    fontSize: "15px",
    outline: "none",
    resize: "vertical",
    boxSizing: "border-box"
  },
  twoColumns: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "14px"
  },
  saveButton: {
    background: "linear-gradient(135deg, #2563eb, #1d4ed8)",
    color: "#ffffff",
    border: "none",
    padding: "14px",
    borderRadius: "12px",
    fontWeight: "700",
    fontSize: "15px",
    cursor: "pointer"
  },
  cancelButton: {
    background: "#f1f5f9",
    color: "#334155",
    border: "none",
    padding: "14px",
    borderRadius: "12px",
    fontWeight: "700",
    fontSize: "15px",
    cursor: "pointer"
  },
  emptyState: {
    background: "#ffffff",
    padding: "50px 25px",
    borderRadius: "20px",
    textAlign: "center",
    boxShadow: "0 10px 30px rgba(15, 23, 42, 0.07)"
  },
  courtCard: {
    background: "#f8fafc",
    border: "1px solid #e2e8f0",
    borderRadius: "14px",
    padding: "18px",
    marginBottom: "14px"
  },
  slotRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "12px",
    flexWrap: "wrap",
    background: "#ffffff",
    border: "1px solid #e2e8f0",
    borderRadius: "12px",
    padding: "14px",
    marginBottom: "10px"
  }
};

export default function OwnerDashboard() {
  const [turfs, setTurfs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingTurf, setEditingTurf] = useState(null);
  const [managingTurf, setManagingTurf] = useState(null);
  const [courts, setCourts] = useState([]);
  const [slots, setSlots] = useState([]);
  const [editingCourt, setEditingCourt] = useState(null);
  const [editingSlot, setEditingSlot] = useState(null);
  const { user } = useAuth();

  useEffect(() => {
    if (!user) {
      setError("Please login first.");
      setLoading(false);
      return;
    }

    if (user.role !== "owner" && user.role !== "admin") {
      setError("Only turf owners can access this page.");
      setLoading(false);
      return;
    }

    loadTurfs();
  }, [user]);

  async function loadTurfs() {
    try {
      const data = await apiRequest("/api/owner/turfs");
      setTurfs(data.turfs || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function loadCourts(turfId) {
    try {
      const data = await apiRequest(`/api/owner/turfs/${turfId}/courts`);
      setCourts(data.courts || []);
    } catch (err) {
      alert(err.message);
    }
  }

  async function loadSlots(courtId) {
    try {
      const data = await apiRequest(`/api/owner/courts/${courtId}/slots`);
      setSlots(data.slots || []);
    } catch (err) {
      alert(err.message);
    }
  }

  async function updateTurf() {
    try {
      const formData = new FormData();

      formData.append("name", editingTurf.name || "");
      formData.append("description", editingTurf.description || "");
      formData.append("address", editingTurf.address || "");
      formData.append("city", editingTurf.city || "");
      formData.append("area", editingTurf.area || "");
      formData.append("rules", editingTurf.rules || "");
      formData.append("status", editingTurf.status || "active");

      formData.append(
        "sport_types",
        Array.isArray(editingTurf.sport_types)
          ? editingTurf.sport_types.join(", ")
          : editingTurf.sport_types || ""
      );

      formData.append(
        "amenities",
        Array.isArray(editingTurf.amenities)
          ? editingTurf.amenities.join(", ")
          : editingTurf.amenities || ""
      );

      await apiRequest(`/api/owner/turfs/${editingTurf.id}`, {
        method: "PUT",
        body: formData,
        headers: {}
      });

      alert("Turf updated successfully");
      setEditingTurf(null);
      loadTurfs();
    } catch (err) {
      alert(err.message);
    }
  }

  async function toggleTurf(turf, activate) {
    const action = activate ? "activate" : "deactivate";

    if (
      !activate &&
      !window.confirm("Deactivate this turf, its courts and time slots?")
    ) {
      return;
    }

    try {
      await apiRequest(`/api/owner/turfs/${turf.id}/${action}`, {
        method: "PATCH"
      });

      alert(activate ? "Turf activated" : "Turf deactivated");
      loadTurfs();
    } catch (err) {
      alert(err.message);
    }
  }

  async function deleteTurf(turf) {
    if (
      !window.confirm(
        "Delete this turf permanently? Its courts and time slots will also be deleted."
      )
    ) {
      return;
    }

    try {
      await apiRequest(`/api/owner/turfs/${turf.id}`, {
        method: "DELETE"
      });

      alert("Turf deleted permanently");
      loadTurfs();
    } catch (err) {
      alert(err.message);
    }
  }

  async function updateCourt() {
    try {
      await apiRequest(`/api/owner/courts/${editingCourt.id}`, {
        method: "PUT",
        body: JSON.stringify({
          court_name: editingCourt.court_name,
          sport_type: editingCourt.sport_type,
          capacity: editingCourt.capacity
        })
      });

      alert("Court updated successfully");
      setEditingCourt(null);
      loadCourts(managingTurf.id);
    } catch (err) {
      alert(err.message);
    }
  }

  async function toggleCourt(court, activate) {
    const action = activate ? "activate" : "deactivate";

    if (
      !activate &&
      !window.confirm("Deactivate this court and its time slots?")
    ) {
      return;
    }

    try {
      await apiRequest(`/api/owner/courts/${court.id}/${action}`, {
        method: "PATCH"
      });

      alert(activate ? "Court activated" : "Court deactivated");
      loadCourts(managingTurf.id);
    } catch (err) {
      alert(err.message);
    }
  }

  async function deleteCourt(court) {
    if (
      !window.confirm(
        "Delete this court permanently? Its time slots will also be deleted."
      )
    ) {
      return;
    }

    try {
      await apiRequest(`/api/owner/courts/${court.id}`, {
        method: "DELETE"
      });

      alert("Court deleted permanently");
      loadCourts(managingTurf.id);
    } catch (err) {
      alert(err.message);
    }
  }

  async function updateSlot() {
    try {
      await apiRequest(`/api/owner/slots/${editingSlot.id}`, {
        method: "PUT",
        body: JSON.stringify({
          slot_date: editingSlot.slot_date,
          start_time: editingSlot.start_time,
          end_time: editingSlot.end_time,
          price: editingSlot.price
        })
      });

      alert("Time slot updated successfully");
      setEditingSlot(null);
      loadSlots(editingSlot.court_id);
    } catch (err) {
      alert(err.message);
    }
  }

  async function toggleSlot(slot, activate) {
    const action = activate ? "activate" : "deactivate";

    if (!activate && !window.confirm("Deactivate this time slot?")) {
      return;
    }

    try {
      await apiRequest(`/api/owner/slots/${slot.id}/${action}`, {
        method: "PATCH"
      });

      alert(activate ? "Time slot activated" : "Time slot deactivated");
      loadSlots(slot.court_id);
    } catch (err) {
      alert(err.message);
    }
  }

  async function deleteSlot(slot) {
    if (!window.confirm("Delete this time slot permanently?")) {
      return;
    }

    try {
      await apiRequest(`/api/owner/slots/${slot.id}`, {
        method: "DELETE"
      });

      alert("Time slot deleted permanently");
      loadSlots(slot.court_id);
    } catch (err) {
      alert(err.message);
    }
  }

  if (loading) {
    return (
      <div style={styles.page}>
        <div style={styles.container}>
          <p className="loading">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={styles.page}>
        <div style={styles.container}>
          <div style={styles.emptyState}>
            <h2>Owner Dashboard</h2>
            <p style={{ color: "#b91c1c", fontWeight: "700" }}>{error}</p>
          </div>
        </div>
      </div>
    );
  }

  const activeTurfs = turfs.filter((t) => t.status === "active").length;
  const inactiveTurfs = turfs.length - activeTurfs;

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <div style={styles.header}>
          <div>
            <h1 style={styles.title}>Owner Dashboard</h1>
            <p style={styles.subtitle}>
              Welcome back, {user.full_name}. Manage your turfs, courts and time slots.
            </p>
          </div>

          <div style={styles.actions}>
            <Link to="/add-turf" style={styles.primaryButton}>
              + Add Turf
            </Link>

            <button
              style={styles.secondaryButton}
              onClick={loadTurfs}
            >
              Refresh
            </button>
          </div>
        </div>

        <div style={styles.stats}>
          <div style={styles.statCard}>
            <div style={styles.statLabel}>TOTAL TURFS</div>
            <div style={styles.statValue}>{turfs.length}</div>
          </div>

          <div style={styles.statCard}>
            <div style={styles.statLabel}>ACTIVE TURFS</div>
            <div style={{ ...styles.statValue, color: "#15803d" }}>
              {activeTurfs}
            </div>
          </div>

          <div style={styles.statCard}>
            <div style={styles.statLabel}>INACTIVE TURFS</div>
            <div style={{ ...styles.statValue, color: "#b91c1c" }}>
              {inactiveTurfs}
            </div>
          </div>
        </div>

        <h2 style={styles.sectionTitle}>My Turfs</h2>

        {turfs.length === 0 ? (
          <div style={styles.emptyState}>
            <h3>No turfs yet</h3>
            <p>Add your first turf to start receiving bookings.</p>
          </div>
        ) : (
          <div style={styles.turfGrid}>
            {turfs.map((turf) => {
              const photo =
                turf.photos?.[0] ||
                turf.image_url ||
                "https://via.placeholder.com/600x350?text=Turf";

              const isActive = turf.status === "active";

              return (
                <div key={turf.id} style={styles.turfCard}>
                  <img
                    src={photo}
                    alt={turf.name}
                    style={styles.turfImage}
                  />

                  <div style={styles.turfBody}>
                    <span
                      style={{
                        ...styles.badge,
                        ...(isActive
                          ? styles.activeBadge
                          : styles.inactiveBadge)
                      }}
                    >
                      {turf.status}
                    </span>

                    <h3 style={styles.turfName}>{turf.name}</h3>

                    <p style={styles.turfText}>
                      📍 {turf.address}, {turf.city}
                    </p>

                    <p style={styles.turfText}>
                      🏅 {turf.sport_types?.join(", ") || "No sports added"}
                    </p>

                    <p style={styles.turfText}>
                      ⭐ {turf.rating_avg || 0} ({turf.review_count || 0} reviews)
                    </p>

                    <div style={styles.buttonRow}>
                      <button
                        style={{ ...styles.smallButton, ...styles.editButton }}
                        onClick={() => setEditingTurf({ ...turf })}
                      >
                        ✏️ Edit
                      </button>

                      <button
                        style={{
                          ...styles.smallButton,
                          ...styles.manageButton
                        }}
                        onClick={() => {
                          setManagingTurf(turf);
                          loadCourts(turf.id);
                        }}
                      >
                        🏟️ Manage
                      </button>

                      {isActive ? (
                        <button
                          style={{
                            ...styles.smallButton,
                            ...styles.deactivateButton
                          }}
                          onClick={() => toggleTurf(turf, false)}
                        >
                          ⏸️ Deactivate
                        </button>
                      ) : (
                        <button
                          style={{
                            ...styles.smallButton,
                            ...styles.activateButton
                          }}
                          onClick={() => toggleTurf(turf, true)}
                        >
                          ▶️ Activate
                        </button>
                      )}

                      <button
                        style={{
                          ...styles.smallButton,
                          ...styles.deleteButton
                        }}
                        onClick={() => deleteTurf(turf)}
                      >
                        🗑️ Delete
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {editingTurf && (
        <div style={styles.modalOverlay}>
          <div style={styles.modal}>
            <h3 style={styles.modalTitle}>Edit Turf</h3>

            <div style={styles.form}>
              <div>
                <label style={styles.label}>Turf Name</label>
                <input
                  style={styles.input}
                  value={editingTurf.name || ""}
                  onChange={(e) =>
                    setEditingTurf({
                      ...editingTurf,
                      name: e.target.value
                    })
                  }
                />
              </div>

              <div>
                <label style={styles.label}>Description</label>
                <textarea
                  style={styles.textarea}
                  value={editingTurf.description || ""}
                  onChange={(e) =>
                    setEditingTurf({
                      ...editingTurf,
                      description: e.target.value
                    })
                  }
                />
              </div>

              <div style={styles.twoColumns}>
                <div>
                  <label style={styles.label}>Address</label>
                  <input
                    style={styles.input}
                    value={editingTurf.address || ""}
                    onChange={(e) =>
                      setEditingTurf({
                        ...editingTurf,
                        address: e.target.value
                      })
                    }
                  />
                </div>

                <div>
                  <label style={styles.label}>City</label>
                  <input
                    style={styles.input}
                    value={editingTurf.city || ""}
                    onChange={(e) =>
                      setEditingTurf({
                        ...editingTurf,
                        city: e.target.value
                      })
                    }
                  />
                </div>
              </div>

              <div>
                <label style={styles.label}>Status</label>
                <select
                  style={styles.input}
                  value={editingTurf.status || "active"}
                  onChange={(e) =>
                    setEditingTurf({
                      ...editingTurf,
                      status: e.target.value
                    })
                  }
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>

              <div style={styles.twoColumns}>
                <button style={styles.saveButton} onClick={updateTurf}>
                  Save Changes
                </button>

                <button
                  style={styles.cancelButton}
                  onClick={() => setEditingTurf(null)}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {managingTurf && (
        <div style={styles.modalOverlay}>
          <div style={styles.modal}>
            <h3 style={styles.modalTitle}>
              Manage: {managingTurf.name}
            </h3>

            <h4 style={{ marginTop: 0 }}>Courts</h4>

            {courts.length === 0 ? (
              <p>No courts added yet.</p>
            ) : (
              courts.map((court) => (
                <div key={court.id} style={styles.courtCard}>
                  <strong>{court.court_name}</strong>
                  <p style={{ margin: "5px 0" }}>
                    {court.sport_type} | Capacity: {court.capacity}
                  </p>

                  <div style={styles.buttonRow}>
                    <button
                      style={{
                        ...styles.smallButton,
                        ...styles.editButton
                      }}
                      onClick={() => setEditingCourt({ ...court })}
                    >
                      ✏️ Edit
                    </button>

                    <button
                      style={{
                        ...styles.smallButton,
                        ...styles.manageButton
                      }}
                      onClick={() => loadSlots(court.id)}
                    >
                      ⏰ Slots
                    </button>

                    {court.is_active ? (
                      <button
                        style={{
                          ...styles.smallButton,
                          ...styles.deactivateButton
                        }}
                        onClick={() => toggleCourt(court, false)}
                      >
                        ⏸️ Deactivate
                      </button>
                    ) : (
                      <button
                        style={{
                          ...styles.smallButton,
                          ...styles.activateButton
                        }}
                        onClick={() => toggleCourt(court, true)}
                      >
                        ▶️ Activate
                      </button>
                    )}

                    <button
                      style={{
                        ...styles.smallButton,
                        ...styles.deleteButton
                      }}
                      onClick={() => deleteCourt(court)}
                    >
                      🗑️ Delete
                    </button>
                  </div>
                </div>
              ))
            )}

            <button
              style={{ ...styles.cancelButton, width: "100%", marginTop: "20px" }}
              onClick={() => {
                setManagingTurf(null);
                setCourts([]);
                setSlots([]);
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}

      {editingCourt && (
        <div style={styles.modalOverlay}>
          <div style={styles.modal}>
            <h3 style={styles.modalTitle}>Edit Court</h3>

            <div style={styles.form}>
              <div>
                <label style={styles.label}>Court Name</label>
                <input
                  style={styles.input}
                  value={editingCourt.court_name || ""}
                  onChange={(e) =>
                    setEditingCourt({
                      ...editingCourt,
                      court_name: e.target.value
                    })
                  }
                />
              </div>

              <div style={styles.twoColumns}>
                <div>
                  <label style={styles.label}>Sport Type</label>
                  <input
                    style={styles.input}
                    value={editingCourt.sport_type || ""}
                    onChange={(e) =>
                      setEditingCourt({
                        ...editingCourt,
                        sport_type: e.target.value
                      })
                    }
                  />
                </div>

                <div>
                  <label style={styles.label}>Capacity</label>
                  <input
                    type="number"
                    style={styles.input}
                    value={editingCourt.capacity || ""}
                    onChange={(e) =>
                      setEditingCourt({
                        ...editingCourt,
                        capacity: e.target.value
                      })
                    }
                  />
                </div>
              </div>

              <div style={styles.twoColumns}>
                <button style={styles.saveButton} onClick={updateCourt}>
                  Save Changes
                </button>

                <button
                  style={styles.cancelButton}
                  onClick={() => setEditingCourt(null)}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {slots.length > 0 && (
        <div style={styles.modalOverlay}>
          <div style={styles.modal}>
            <h3 style={styles.modalTitle}>Time Slots</h3>

            {slots.map((slot) => (
              <div key={slot.id} style={styles.slotRow}>
                <div>
                  <strong>{slot.slot_date}</strong>
                  <p style={{ margin: "4px 0" }}>
                    {slot.start_time} - {slot.end_time}
                  </p>
                  <p style={{ margin: 0, fontWeight: "700", color: "#1d4ed8" }}>
                    KES {slot.price}
                  </p>
                </div>

                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                  <button
                    style={{
                      ...styles.smallButton,
                      ...styles.editButton
                    }}
                    onClick={() => setEditingSlot({ ...slot })}
                  >
                    ✏️
                  </button>

                  {slot.status === "available" ? (
                    <button
                      style={{
                        ...styles.smallButton,
                        ...styles.deactivateButton
                      }}
                      onClick={() => toggleSlot(slot, false)}
                    >
                      ⏸️
                    </button>
                  ) : (
                    <button
                      style={{
                        ...styles.smallButton,
                        ...styles.activateButton
                      }}
                      onClick={() => toggleSlot(slot, true)}
                    >
                      ▶️
                    </button>
                  )}

                  <button
                    style={{
                      ...styles.smallButton,
                      ...styles.deleteButton
                    }}
                    onClick={() => deleteSlot(slot)}
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))}

            <button
              style={{ ...styles.cancelButton, width: "100%", marginTop: "20px" }}
              onClick={() => setSlots([])}
            >
              Close
            </button>
          </div>
        </div>
      )}

      {editingSlot && (
        <div style={styles.modalOverlay}>
          <div style={styles.modal}>
            <h3 style={styles.modalTitle}>Edit Time Slot</h3>

            <div style={styles.form}>
              <div>
                <label style={styles.label}>Date</label>
                <input
                  type="date"
                  style={styles.input}
                  value={editingSlot.slot_date || ""}
                  onChange={(e) =>
                    setEditingSlot({
                      ...editingSlot,
                      slot_date: e.target.value
                    })
                  }
                />
              </div>

              <div style={styles.twoColumns}>
                <div>
                  <label style={styles.label}>Start Time</label>
                  <input
                    type="time"
                    style={styles.input}
                    value={editingSlot.start_time || ""}
                    onChange={(e) =>
                      setEditingSlot({
                        ...editingSlot,
                        start_time: e.target.value
                      })
                    }
                  />
                </div>

                <div>
                  <label style={styles.label}>End Time</label>
                  <input
                    type="time"
                    style={styles.input}
                    value={editingSlot.end_time || ""}
                    onChange={(e) =>
                      setEditingSlot({
                        ...editingSlot,
                        end_time: e.target.value
                      })
                    }
                  />
                </div>
              </div>

              <div>
                <label style={styles.label}>Price</label>
                <input
                  type="number"
                  style={styles.input}
                  value={editingSlot.price || ""}
                  onChange={(e) =>
                    setEditingSlot({
                      ...editingSlot,
                      price: e.target.value
                    })
                  }
                />
              </div>

              <div style={styles.twoColumns}>
                <button style={styles.saveButton} onClick={updateSlot}>
                  Save Changes
                </button>

                <button
                  style={styles.cancelButton}
                  onClick={() => setEditingSlot(null)}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}