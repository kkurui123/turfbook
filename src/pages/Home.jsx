import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="home">
      <h1>Book Your Turf Easily</h1>
      <p>Find and book sports turfs near you.</p>

      <Link to="/turfs" className="btn">
        Browse Turfs
      </Link>
    </div>
  );
}