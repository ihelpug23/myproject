import { useState } from "react";
import API from "../../services/api";
import { useNavigate } from "react-router-dom";
import "./CaregiverSetup.css";

export default function CaregiverSetup() {
  const [form, setForm] = useState({
    experience: "",
    skills: "",
    location: "",
    bio: "",
    category: ""
  });

  const [photo, setPhoto] = useState(null);
  const [idDocument, setIdDocument] = useState(null);
  const [certificate, setCertificate] = useState(null);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    Object.keys(form).forEach((key) => data.append(key, form[key] || ""));
    if (photo) data.append("photo", photo);
    if (idDocument) data.append("idDocument", idDocument);
    if (certificate) data.append("certificate", certificate);

    try {
      await API.post("/caregivers/setup", data, {
        headers: { "Content-Type": "multipart/form-data" }
      });

      alert("Profile submitted! Pending admin approval.");
      navigate("/caregiver/dashboard");
    } catch (err) {
      console.error(err);
      alert("Upload failed");
    }
  };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  return (
    <div className="setup-container">
      <h2>Complete Caregiver Profile</h2>

      <form onSubmit={handleSubmit} className="setup-form">
        <label>Service Category</label>
        <select name="category" value={form.category} onChange={handleChange} required>
          <option value="">Select category</option>
          <option value="nanny_small">Nanny (5 & below)</option>
          <option value="nanny_large">Nanny (6 & above)</option>
          <option value="babysitter">Babysitter</option>
          <option value="elderly">Elderly Caregiver</option>
          <option value="special_needs">Special Needs Caregiver</option>
        </select>

        <label>Experience (Years)</label>
        <input type="number" name="experience" value={form.experience} onChange={handleChange} required />

        <label>Skills (comma-separated)</label>
        <input type="text" name="skills" value={form.skills} onChange={handleChange} required />

        <label>Location (City)</label>
        <input type="text" name="location" value={form.location} onChange={handleChange} required />

        <label>Bio</label>
        <textarea name="bio" value={form.bio} onChange={handleChange} required />

        <label>Profile Photo</label>
        <input type="file" accept="image/*" onChange={(e) => setPhoto(e.target.files[0])} />

        <label>ID Document (National ID / Passport)</label>
        <input type="file" onChange={(e) => setIdDocument(e.target.files[0])} />

        <label>Certificate</label>
        <input type="file" onChange={(e) => setCertificate(e.target.files[0])} />

        <button type="submit">Submit for Approval</button>
      </form>
    </div>
  );
}
