import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Turfs from "./pages/Turfs.jsx";
import TurfDetails from "./pages/TurfDetails.jsx";
import MyBookings from "./pages/MyBookings.jsx";
import OwnerDashboard from "./pages/OwnerDashboard.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";
import AddTurf from "./pages/AddTurf.jsx";
import AddTimeSlots from "./pages/AddTimeSlots.jsx";
import AddCourts from "./pages/AddCourts.jsx";
import PaymentCallback from "./pages/PaymentCallback.jsx";

export default function App() {
  return (
    <>
      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/turfs" element={<Turfs />} />
          <Route path="/turfs/:id" element={<TurfDetails />} />
          <Route path="/my-bookings" element={<MyBookings />} />
          <Route path="/owner-dashboard" element={<OwnerDashboard />} />
          <Route path="/admin-dashboard" element={<AdminDashboard />} />
          <Route path="/add-turf" element={<AddTurf />} />
          <Route path="/add-time-slots" element={<AddTimeSlots />} />
          <Route path="/add-courts" element={<AddCourts />} />
          <Route path="/payment/callback" element={<PaymentCallback />} />
        </Routes>
      </main>
    </>
  );
}