// src/pages/AdminConsole/AdminBookings.jsx
import AdminSidebar from "../../components/AdminSidebar";
import "./AdminDashboard.css";
import "./AdminBookings.css";
import API from "../../services/api";
import { useEffect, useState } from "react";

export default function AdminBookings() {
  const [bookings, setBookings] = useState([]);
  const [filtered, setFiltered] = useState([]);

  const [loading, setLoading] = useState(true);

  // FILTERS & SEARCH
  const [statusFilter, setStatusFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState("newest");

  // PAGINATION
  const [page, setPage] = useState(1);
  const itemsPerPage = 5;

  useEffect(() => {
    loadBookings();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [bookings, search, statusFilter, sortOrder, page]);

  const loadBookings = async () => {
    try {
      const res = await API.get("/admin/bookings");
      setBookings(res.data || []);
    } catch (err) {
      console.error("Failed to load bookings", err);
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let data = [...bookings];

    // STATUS FILTER
    if (statusFilter !== "all") {
      data = data.filter((b) => b.status === statusFilter);
    }

    // SEARCH
    if (search.trim()) {
      const s = search.toLowerCase();
      data = data.filter(
        (b) =>
          b.family?.name?.toLowerCase().includes(s) ||
          b.caregiver?.user?.name?.toLowerCase().includes(s)
      );
    }

    // SORTING
    data.sort((a, b) => {
      return sortOrder === "newest"
        ? new Date(b.start) - new Date(a.start)
        : new Date(a.start) - new Date(b.start);
    });

    setFiltered(data);
  };

  const paginatedData = filtered.slice((page - 1) * itemsPerPage, page * itemsPerPage);
  const totalPages = Math.ceil(filtered.length / itemsPerPage);

  return (
    <div className="admin-layout">
      <AdminSidebar />
      <main className="admin-content bookings-page">

        <h1>Bookings</h1>

        {/* === FILTERS BAR === */}
        <div className="filters-bar">
          <input
            type="text"
            placeholder="Search by family or caregiver..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>

          <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
          </select>
        </div>

        {/* === TABLE === */}
        {loading ? (
          <p className="loading-text">Loading...</p>
        ) : paginatedData.length === 0 ? (
          <p className="empty-text">No bookings match your filters.</p>
        ) : (
          <table className="pending-table booking-table">
            <thead>
              <tr>
                <th>Family</th>
                <th>Caregiver</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {paginatedData.map((b) => (
                <tr key={b._id}>
                  <td>{b.family?.name}</td>
                  <td>{b.caregiver?.user?.name}</td>
                  <td>{new Date(b.start).toLocaleString()}</td>
                  <td>
                    <span className={`status-badge ${b.status}`}>
                      {b.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {/* === PAGINATION BUTTONS === */}
        {totalPages > 1 && (
          <div className="pagination">
            <button disabled={page === 1} onClick={() => setPage(page - 1)}>
              Previous
            </button>

            <span>{page} / {totalPages}</span>

            <button disabled={page === totalPages} onClick={() => setPage(page + 1)}>
              Next
            </button>
          </div>
        )}

      </main>
    </div>
  );
}
