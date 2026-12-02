import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiRequest } from "../api.js";

const SPORTS = [
  "Football",
  "Basketball",
  "Tennis",
  "Volleyball",
  "Badminton",
  "Rugby",
  "Hockey",
  "Cricket"
];

const CITIES = [
  "Nairobi",
  "Mombasa",
  "Kisumu",
  "Nakuru",
  "Eldoret",
  "Thika",
  "Machakos",
  "Nyeri"
];

export default function Turfs() {
  const [turfs, setTurfs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [filters, setFilters] = useState({
    search: "",
    city: "",
    sport: "",
    minPrice: "",
    maxPrice: "",
    minRating: "",
    date: ""
  });

  const [sortBy, setSortBy] = useState("newest");

  async function loadTurfs() {
    try {
      setLoading(true);
      setError("");

      const params = new URLSearchParams();

      if (filters.search) params.append("search", filters.search);
      if (filters.city) params.append("city", filters.city);
      if (filters.sport) params.append("sport", filters.sport);

      const query = params.toString();
      const endpoint = query ? `/api/turfs?${query}` : "/api/turfs";

      const data = await apiRequest(endpoint);
      setTurfs(data.turfs || data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTurfs();
  }, []);

  function handleChange(event) {
    setFilters({
      ...filters,
      [event.target.name]: event.target.value
    });
  }

  function applyFilters(event) {
    event.preventDefault();
    loadTurfs();
  }

  function resetFilters() {
    setFilters({
      search: "",
      city: "",
      sport: "",
      minPrice: "",
      maxPrice: "",
      minRating: "",
      date: ""
    });

    setSortBy("newest");
    loadTurfs();
  }

  const visibleTurfs = turfs
    .filter((turf) => {
      const price = Number(
        turf.starting_price || turf.min_price || turf.price || 0
      );

      const rating = Number(turf.rating_avg || 0);

      if (filters.minPrice && price < Number(filters.minPrice)) {
        return false;
      }

      if (filters.maxPrice && price > Number(filters.maxPrice)) {
        return false;
      }

      if (filters.minRating && rating < Number(filters.minRating)) {
        return false;
      }

      return true;
    })
    .sort((a, b) => {
      if (sortBy === "rating") {
        return Number(b.rating_avg || 0) - Number(a.rating_avg || 0);
      }

      if (sortBy === "price-low") {
        return (
          Number(a.starting_price || a.min_price || a.price || 0) -
          Number(b.starting_price || b.min_price || b.price || 0)
        );
      }

      if (sortBy === "price-high") {
        return (
          Number(b.starting_price || b.min_price || b.price || 0) -
          Number(a.starting_price || a.min_price || a.price || 0)
        );
      }

      return new Date(b.created_at || 0) - new Date(a.created_at || 0);
    });

  return (
    <div className="turfs-page">
      <section className="turfs-hero">
        <div className="turfs-hero-inner">
          <div className="turfs-hero-text">
            <span className="hero-tag">TURFBOOK</span>

            <h1>
              Book premium sports turfs
              <br />
              <span>near you</span>
            </h1>

            <p>
              Discover football pitches, basketball courts, tennis courts and
              more. Compare prices, check availability and reserve your next
              game in minutes.
            </p>

            <div className="hero-search">
              <input
                name="search"
                placeholder="Search turf, area or city..."
                value={filters.search}
                onChange={handleChange}
              />

              <button type="button" onClick={applyFilters}>
                Search
              </button>
            </div>
          </div>

          <div className="turfs-hero-card">
            <div className="hero-stat">
              <strong>{turfs.length}</strong>
              <span>Turfs listed</span>
            </div>

            <div className="hero-stat">
              <strong>{SPORTS.length}</strong>
              <span>Sports supported</span>
            </div>

            <div className="hero-stat">
              <strong>24/7</strong>
              <span>Booking access</span>
            </div>
          </div>
        </div>
      </section>

      <div className="turfs-container">
        <aside className="filter-panel">
          <div className="filter-header">
            <h3>Filters</h3>
            <button type="button" onClick={resetFilters}>
              Reset
            </button>
          </div>

          <form onSubmit={applyFilters}>
            <div className="filter-group">
              <label>City</label>
              <select
                name="city"
                value={filters.city}
                onChange={handleChange}
              >
                <option value="">All cities</option>
                {CITIES.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label>Sport</label>
              <select
                name="sport"
                value={filters.sport}
                onChange={handleChange}
              >
                <option value="">All sports</option>
                {SPORTS.map((sport) => (
                  <option key={sport} value={sport}>
                    {sport}
                  </option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label>Booking date</label>
              <input
                name="date"
                type="date"
                value={filters.date}
                onChange={handleChange}
              />
            </div>

            <div className="price-fields">
              <div className="filter-group">
                <label>Min price</label>
                <input
                  name="minPrice"
                  type="number"
                  min="0"
                  placeholder="KES"
                  value={filters.minPrice}
                  onChange={handleChange}
                />
              </div>

              <div className="filter-group">
                <label>Max price</label>
                <input
                  name="maxPrice"
                  type="number"
                  min="0"
                  placeholder="KES"
                  value={filters.maxPrice}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="filter-group">
              <label>Minimum rating</label>
              <select
                name="minRating"
                value={filters.minRating}
                onChange={handleChange}
              >
                <option value="">Any rating</option>
                <option value="4.5">4.5+ excellent</option>
                <option value="4">4.0+ very good</option>
                <option value="3.5">3.5+ good</option>
                <option value="3">3.0+ average</option>
              </select>
            </div>

            <button type="submit" className="apply-filters">
              Apply Filters
            </button>
          </form>
        </aside>

        <main className="turfs-results">
          <div className="results-header">
            <div>
              <h2>Available Turfs</h2>
              <p>
                {visibleTurfs.length} result
                {visibleTurfs.length === 1 ? "" : "s"}
                {filters.city ? ` in ${filters.city}` : ""}
              </p>
            </div>

            <div className="sort-box">
              <label>Sort</label>

              <select
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value)}
              >
                <option value="newest">Newest</option>
                <option value="rating">Highest rated</option>
                <option value="price-low">Price: low to high</option>
                <option value="price-high">Price: high to low</option>
              </select>
            </div>
          </div>

          {loading ? (
            <div className="state-card">
              <div className="spinner" />
              <p>Loading turfs...</p>
            </div>
          ) : error ? (
            <div className="state-card error-state">
              <h3>Unable to load turfs</h3>
              <p>{error}</p>
            </div>
          ) : visibleTurfs.length === 0 ? (
            <div className="state-card">
              <div className="empty-icon">🏟️</div>
              <h3>No turfs found</h3>
              <p>Try changing your filters or search again.</p>

              <button type="button" onClick={resetFilters}>
                Clear filters
              </button>
            </div>
          ) : (
            <div className="turf-results-grid">
              {visibleTurfs.map((turf) => {
                const photo =
                  turf.photos?.[0] ||
                  "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=900&q=80";

                const price =
                  turf.starting_price ||
                  turf.min_price ||
                  turf.price ||
                  null;

                const isOpen =
                  turf.status === "active" || turf.status === "approved";

                return (
                  <Link
                    key={turf.id}
                    to={`/turfs/${turf.id}`}
                    className="turf-result-card"
                  >
                    <div className="turf-photo">
                      <img src={photo} alt={turf.name} />

                      <span
                        className={
                          isOpen ? "status-pill open" : "status-pill"
                        }
                      >
                        {isOpen ? "Open for booking" : turf.status}
                      </span>

                      {Number(turf.rating_avg) > 0 ? (
                        <span className="rating-pill">
                          ⭐ {Number(turf.rating_avg).toFixed(1)}
                        </span>
                      ) : null}
                    </div>

                    <div className="turf-info">
                      <h3>{turf.name}</h3>

                      <p className="turf-address">
                        📍 {turf.address}, {turf.city}
                      </p>

                      <div className="sport-tags">
                        {(turf.sport_types || [])
                          .slice(0, 3)
                          .map((sport) => (
                            <span key={sport}>{sport}</span>
                          ))}
                      </div>

                      <div className="turf-bottom">
                        <div>
                          <span className="price-text">
                            {price ? "Starting from" : "Pricing"}
                          </span>

                          <strong>
                            {price
                              ? `KES ${price}`
                              : "View available slots"}
                          </strong>
                        </div>

                        <span className="details-link">
                          View details →
                        </span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}