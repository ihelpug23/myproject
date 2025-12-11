// src/pages/AdminConsole/AdminUsers.jsx
import AdminSidebar from "../../components/AdminSidebar";
import "./AdminDashboard.css";
import "./AdminUsers.css";
import API from "../../services/api";
import { useEffect, useState } from "react";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [filtered, setFiltered] = useState([]);

  const [loading, setLoading] = useState(true);

  // Filters & Search
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [sortOrder, setSortOrder] = useState("az");

  // Pagination
  const [page, setPage] = useState(1);
  const itemsPerPage = 6;

  useEffect(() => {
    loadUsers();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [users, search, roleFilter, sortOrder]);

  const loadUsers = async () => {
    try {
      const res = await API.get("/admin/users");
      setUsers(res.data || []);
    } catch (err) {
      console.error("Failed to load users", err);
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let data = [...users];

    // Filter by role
    if (roleFilter !== "all") {
      data = data.filter((u) => u.role === roleFilter);
    }

    // Search
    if (search.trim()) {
      const s = search.toLowerCase();
      data = data.filter(
        (u) =>
          u.name?.toLowerCase().includes(s) ||
          u.email?.toLowerCase().includes(s) ||
          u.phone?.toLowerCase().includes(s)
      );
    }

    // Sorting
    data.sort((a, b) => {
      if (sortOrder === "az") return a.name.localeCompare(b.name);
      return b.name.localeCompare(a.name);
    });

    setFiltered(data);
    setPage(1);
  };

  // Pagination
  const paginated = filtered.slice((page - 1) * itemsPerPage, page * itemsPerPage);
  const totalPages = Math.ceil(filtered.length / itemsPerPage);

  return (
    <div className="admin-layout">
      <AdminSidebar />

      <main className="admin-content users-page">
        <h1>Users</h1>

        {/* FILTER BAR */}
        <div className="filters-bar">
          <input
            type="text"
            placeholder="Search by name, email or phone..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select value={roleFilter} onChange={(e) => setRoleFilter(e.target.value)}>
            <option value="all">All Roles</option>
            <option value="family">Family</option>
            <option value="caregiver">Caregiver</option>
            <option value="admin">Admin</option>
          </select>

          <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
            <option value="az">Sort A–Z</option>
            <option value="za">Sort Z–A</option>
          </select>
        </div>

        {/* USERS TABLE */}
        {loading ? (
          <p className="loading-text">Loading users…</p>
        ) : paginated.length === 0 ? (
          <p className="empty-text">No users found.</p>
        ) : (
          <table className="pending-table users-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Role</th>
              </tr>
            </thead>

            <tbody>
              {paginated.map((u) => (
                <tr key={u._id}>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td>{u.phone || "—"}</td>
                  <td>
                    <span className={`role-badge ${u.role}`}>{u.role}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {/* PAGINATION */}
        {totalPages > 1 && (
          <div className="pagination">
            <button disabled={page === 1} onClick={() => setPage(page - 1)}>
              Prev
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
