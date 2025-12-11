import React, { useState } from "react";
import API from "../../services/api";
import "./FamilyProfile.css";

export default function FamilyProfile() {
  const user = JSON.parse(localStorage.getItem("user"));

  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [location, setLocation] = useState(user.location || "");
  const [success, setSuccess] = useState(false);

  const saveProfile = async (e) => {
    e.preventDefault();
    try {
      await API.put(`/family/${user.id}`, { name, email, location });

      const updated = { ...user, name, email, location };
      localStorage.setItem("user", JSON.stringify(updated));

      setSuccess(true);
    } catch (err) {
      console.error("Update failed:", err);
    }
  };

  return (
    <div className="profile-page">
      <h2>Edit Profile</h2>

      <form className="profile-form" onSubmit={saveProfile}>
        <label>Name</label>
        <input value={name} onChange={(e) => setName(e.target.value)} />

        <label>Email</label>
        <input value={email} onChange={(e) => setEmail(e.target.value)} />

        <label>Location</label>
        <input value={location} onChange={(e) => setLocation(e.target.value)} />

        <button type="submit">Save Changes</button>

        {success && <p className="success">Profile updated!</p>}
      </form>
    </div>
  );
}
