import { useEffect, useState } from "react";
import { apiRequest } from "../api.js";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("overview");

  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [turfs, setTurfs] = useState([]);
  const [bookings, setBookings] = useState([]);

  const [selectedUser, setSelectedUser] = useState(null);
  const [userBookings, setUserBookings] = useState([]);
  const [userListings, setUserListings] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const [userFilters, setUserFilters] = useState({
    role: "",
    search: ""
  });

  const [turfFilters, setTurfFilters] = useState({
    status: "",
    search: ""
  });

  const [bookingFilters, setBookingFilters] = useState({
    status: "",
    search: ""
  });

  async function loadDashboard() {
    try {
      const data = await apiRequest("/api/admin/dashboard");
      setStats(data.stats || null);
    } catch (err) {
      setError(err.message);
    }
  }

  async function loadUsers() {
    try {
      const params = new URLSearchParams();

      if (userFilters.role) params.append("role", userFilters.role);
      if (userFilters.search) params.append("search", userFilters.search);

      const query = params.toString();
      const endpoint = query
        ? `/api/admin/users?${query}`
        : "/api/admin/users";

      const data = await apiRequest(endpoint);
      setUsers(data.users || []);
    } catch (err) {
      setError(err.message);
    }
  }

  async function loadTurfs() {
    try {
      const params = new URLSearchParams();

      if (turfFilters.status) params.append("status", turfFilters.status);
      if (turfFilters.search) params.append("search", turfFilters.search);

      const query = params.toString();
      const endpoint = query
        ? `/api/admin/turfs?${query}`
        : "/api/admin/turfs";

      const data = await apiRequest(endpoint);
      setTurfs(data.turfs || []);
    } catch (err) {
      setError(err.message);
    }
  }

  async function loadBookings() {
    try {
      const params = new URLSearchParams();

      if (bookingFilters.status) {
        params.append("status", bookingFilters.status);
      }

      if (bookingFilters.search) {
        params.append("search", bookingFilters.search);
      }

      const query = params.toString();
      const endpoint = query
        ? `/api/admin/bookings?${query}`
        : "/api/admin/bookings";

      const data = await apiRequest(endpoint);
      setBookings(data.bookings || []);
    } catch (err) {
      setError(err.message);
    }
  }

  async function loadPendingTurfs() {
    try {
      const data = await apiRequest("/api/turfs/admin/pending");
      setTurfs(data.turfs || []);
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    async function loadInitialData() {
      setLoading(true);
      setError("");

      await Promise.all([
        loadDashboard(),
        loadUsers(),
        loadTurfs(),
        loadBookings()
      ]);

      setLoading(false);
    }

    loadInitialData();
  }, []);

  async function viewUser(userId) {
    try {
      const data = await apiRequest(`/api/admin/users/${userId}`);

      setSelectedUser(data.user);
      setUserBookings(data.bookings || []);
      setUserListings(data.listings || []);
    } catch (err) {
      alert(err.message);
    }
  }

  async function changeRole(userId, role) {
    try {
      await apiRequest(`/api/admin/users/${userId}/role`, {
        method: "PATCH",
        body: JSON.stringify({ role }),
        headers: {
          "Content-Type": "application/json"
        }
      });

      setMessage(`User role updated to ${role}`);
      loadUsers();
    } catch (err) {
      alert(err.message);
    }
  }

  async function updateUserStatus(userId, status) {
    try {
      await apiRequest(`/api/admin/users/${userId}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
        headers: {
          "Content-Type": "application/json"
        }
      });

      setMessage(`User status updated to ${status}`);
      loadUsers();
    } catch (err) {
      alert(err.message);
    }
  }

  async function handleApprove(id) {
    try {
      await apiRequest(`/api/turfs/admin/${id}/approve`, {
        method: "PATCH"
      });

      setMessage("Turf approved successfully");
      loadPendingTurfs();
      loadTurfs();
      loadDashboard();
    } catch (err) {
      alert(err.message);
    }
  }

  async function handleReject(id) {
    try {
      await apiRequest(`/api/turfs/admin/${id}/reject`, {
        method: "PATCH"
      });

      setMessage("Turf rejected successfully");
      loadPendingTurfs();
      loadTurfs();
      loadDashboard();
    } catch (err) {
      alert(err.message);
    }
  }

  if (loading) {
    return <p className="loading">Loading admin dashboard...</p>;
  }

  return (
    <div className="admin-page">
      <div className="admin-header">
        <div>
          <h1>Admin Control Center</h1>
          <p>Manage users, owners, listings, bookings and approvals.</p>
        </div>
      </div>

      {message && <p className="message">{message}</p>}
      {error && <p className="error">{error}</p>}

      <div className="admin-tabs">
        <button
          className={activeTab === "overview" ? "active" : ""}
          onClick={() => setActiveTab("overview")}
        >
          Overview
        </button>

        <button
          className={activeTab === "users" ? "active" : ""}
          onClick={() => {
            setActiveTab("users");
            loadUsers();
          }}
        >
          Users
        </button>

        <button
          className={activeTab === "turfs" ? "active" : ""}
          onClick={() => {
            setActiveTab("turfs");
            loadTurfs();
          }}
        >
          Turf Listings
        </button>

        <button
          className={activeTab === "pending" ? "active" : ""}
          onClick={() => {
            setActiveTab("pending");
            loadPendingTurfs();
          }}
        >
          Pending Approvals
        </button>

        <button
          className={activeTab === "bookings" ? "active" : ""}
          onClick={() => {
            setActiveTab("bookings");
            loadBookings();
          }}
        >
          Bookings
        </button>
      </div>

      {activeTab === "overview" && stats && (
        <div className="admin-stats">
          <div className="admin-stat">
            <span>Total Users</span>
            <strong>{stats.total_users}</strong>
          </div>

          <div className="admin-stat">
            <span>Owners</span>
            <strong>{stats.total_owners}</strong>
          </div>

          <div className="admin-stat">
            <span>Players</span>
            <strong>{stats.total_players}</strong>
          </div>

          <div className="admin-stat">
            <span>Total Turfs</span>
            <strong>{stats.total_turfs}</strong>
          </div>

          <div className="admin-stat pending">
            <span>Pending Approvals</span>
            <strong>{stats.pending_turfs}</strong>
          </div>

          <div className="admin-stat">
            <span>Total Bookings</span>
            <strong>{stats.total_bookings}</strong>
          </div>

          <div className="admin-stat">
            <span>Total Revenue</span>
            <strong>KES {stats.total_revenue || 0}</strong>
          </div>
        </div>
      )}

      {activeTab === "users" && (
        <div className="admin-section">
          <div className="section-filters">
            <select
              value={userFilters.role}
              onChange={(event) =>
                setUserFilters({
                  ...userFilters,
                  role: event.target.value
                })
              }
            >
              <option value="">All users</option>
              <option value="player">Players</option>
              <option value="owner">Owners</option>
              <option value="admin">Admins</option>
            </select>

            <input
              placeholder="Search name, email or phone"
              value={userFilters.search}
              onChange={(event) =>
                setUserFilters({
                  ...userFilters,
                  search: event.target.value
                })
              }
            />

            <button onClick={loadUsers}>Search</button>
          </div>

          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {users.map((item) => (
                  <tr key={item.id}>
                    <td>{item.full_name}</td>
                    <td>{item.email}</td>
                    <td>
                      <span className={`role-badge ${item.role}`}>
                        {item.role}
                      </span>
                    </td>
                    <td>
                      <span className={`status-badge ${item.status}`}>
                        {item.status}
                      </span>
                    </td>
                    <td>
                      <div className="table-actions">
                        <button onClick={() => viewUser(item.id)}>
                          View
                        </button>

                        <select
                          value={item.role}
                          onChange={(event) =>
                            changeRole(item.id, event.target.value)
                          }
                        >
                          <option value="player">Player</option>
                          <option value="owner">Owner</option>
                          <option value="admin">Admin</option>
                        </select>

                        {item.status === "active" ? (
                          <button
                            className="reject"
                            onClick={() =>
                              updateUserStatus(item.id, "suspended")
                            }
                          >
                            Suspend
                          </button>
                        ) : (
                          <button
                            className="approve"
                            onClick={() =>
                              updateUserStatus(item.id, "active")
                            }
                          >
                            Activate
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === "turfs" && (
        <div className="admin-section">
          <div className="section-filters">
            <select
              value={turfFilters.status}
              onChange={(event) =>
                setTurfFilters({
                  ...turfFilters,
                  status: event.target.value
                })
              }
            >
              <option value="">All listings</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="active">Active</option>
              <option value="rejected">Rejected</option>
              <option value="inactive">Inactive</option>
            </select>

            <input
              placeholder="Search turf, owner or city"
              value={turfFilters.search}
              onChange={(event) =>
                setTurfFilters({
                  ...turfFilters,
                  search: event.target.value
                })
              }
            />

            <button onClick={loadTurfs}>Search</button>
          </div>

          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Turf</th>
                  <th>Owner</th>
                  <th>City</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {turfs.map((turf) => (
                  <tr key={turf.id}>
                    <td>{turf.name}</td>
                    <td>{turf.business_name || turf.owner_email}</td>
                    <td>{turf.city}</td>
                    <td>
                      <span className={`status-badge ${turf.status}`}>
                        {turf.status}
                      </span>
                    </td>
                    <td>
                      <div className="table-actions">
                        <button
                          className="approve"
                          onClick={() => handleApprove(turf.id)}
                        >
                          Approve
                        </button>

                        <button
                          className="reject"
                          onClick={() => handleReject(turf.id)}
                        >
                          Reject
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === "pending" && (
        <div className="admin-section">
          <h3>Pending Turf Approvals</h3>

          {turfs.length === 0 ? (
            <p>No pending turfs.</p>
          ) : (
            <div className="turf-grid">
              {turfs.map((turf) => (
                <div key={turf.id} className="turf-card">
                  {turf.photos?.length > 0 ? (
                    <img src={turf.photos[0]} alt={turf.name} />
                  ) : (
                    <div className="no-photo">No photo</div>
                  )}

                  <h3>{turf.name}</h3>
                  <p>{turf.address}</p>
                  <p>{turf.city}</p>

                  <div className="admin-actions">
                    <button onClick={() => handleApprove(turf.id)}>
                      Approve
                    </button>

                    <button onClick={() => handleReject(turf.id)}>
                      Reject
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === "bookings" && (
        <div className="admin-section">
          <div className="section-filters">
            <select
              value={bookingFilters.status}
              onChange={(event) =>
                setBookingFilters({
                  ...bookingFilters,
                  status: event.target.value
                })
              }
            >
              <option value="">All bookings</option>
              <option value="pending">Pending</option>
              <option value="confirmed">Confirmed</option>
              <option value="cancelled">Cancelled</option>
              <option value="completed">Completed</option>
            </select>

            <input
              placeholder="Search customer, booking code or turf"
              value={bookingFilters.search}
              onChange={(event) =>
                setBookingFilters({
                  ...bookingFilters,
                  search: event.target.value
                })
              }
            />

            <button onClick={loadBookings}>Search</button>
          </div>

          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Booking</th>
                  <th>Customer</th>
                  <th>Turf</th>
                  <th>Amount</th>
                  <th>Booking Status</th>
                  <th>Payment Status</th>
                </tr>
              </thead>

              <tbody>
                {bookings.map((booking) => (
                  <tr key={booking.id}>
                    <td>{booking.booking_code}</td>
                    <td>{booking.customer_name}</td>
                    <td>{booking.turf_name}</td>
                    <td>KES {booking.total_amount}</td>
                    <td>
                      <span
                        className={`status-badge ${booking.booking_status}`}
                      >
                        {booking.booking_status}
                      </span>
                    </td>
                    <td>
                      <span
                        className={`status-badge ${booking.payment_status}`}
                      >
                        {booking.payment_status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {selectedUser && (
        <div className="admin-modal-overlay">
          <div className="admin-modal">
            <div className="modal-header">
              <h3>{selectedUser.full_name}</h3>
              <button onClick={() => setSelectedUser(null)}>Close</button>
            </div>

            <p>
              <strong>Email:</strong> {selectedUser.email}
            </p>

            <p>
              <strong>Role:</strong> {selectedUser.role}
            </p>

            <p>
              <strong>Status:</strong> {selectedUser.status}
            </p>

            <h4>Bookings</h4>

            {userBookings.length === 0 ? (
              <p>No bookings found.</p>
            ) : (
              userBookings.map((booking) => (
                <div key={booking.id} className="user-record">
                  <strong>{booking.turf_name}</strong>

                  <p>
                    {booking.court_name || "Court not specified"}
                  </p>

                  <p>Booking: {booking.booking_code}</p>

                  <p>
                    KES {booking.total_amount} | {booking.booking_status} |{" "}
                    {booking.payment_status}
                  </p>
                </div>
              ))
            )}

            <h4>Owner Listings</h4>

            {userListings.length === 0 ? (
              <p>No listings found.</p>
            ) : (
              userListings.map((listing) => (
                <div key={listing.id} className="user-record">
                  <strong>{listing.name}</strong>
                  <p>
                    {listing.city} | {listing.status}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}