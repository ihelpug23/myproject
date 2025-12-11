import { useEffect, useState } from "react";
import API from "../../services/api";
import { useNavigate } from "react-router-dom";

export default function CaregiverSettings(){
  const [form, setForm] = useState({
    experience: "",
    skills: "",
    location: "",
    bio: "",
    category: "",
    basePrice: ""
  });

  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(()=>{
    const load = async () => {
      try {
        const res = await API.get("/caregivers/me");
        const c = res.data;
        setForm({
          experience: c.experience || "",
          skills: (c.skills || []).join(", "),
          location: c.location?.city || "",
          bio: c.bio || "",
          category: c.category || "",
          basePrice: c.basePrice || ""
        });
      } catch (err) { console.error(err); }
      setLoading(false);
    };
    load();
  },[]);

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      await API.put("/caregivers/update", {
        experience: form.experience,
        skills: form.skills,
        location: form.location,
        bio: form.bio,
        category: form.category,
        basePrice: form.basePrice
      });
      alert("Profile updated");
      navigate("/caregiver/dashboard");
    } catch (err) {
      console.error(err); alert("Update failed");
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="settings-page">
      <h2>Edit Profile</h2>
      <form onSubmit={handleSave}>
        <label>Category</label>
        <select value={form.category} onChange={(e)=>setForm({...form, category:e.target.value})}>
          <option value="">Select</option>
          <option value="nanny_small">Nanny (5 & below)</option>
          <option value="nanny_large">Nanny (6 & above)</option>
          <option value="babysitter">Babysitter</option>
          <option value="elderly">Elderly</option>
          <option value="special_needs">Special Needs</option>
        </select>

        <label>Experience (yrs)</label>
        <input type="number" value={form.experience} onChange={(e)=>setForm({...form, experience:e.target.value})} />

        <label>Skills (comma separated)</label>
        <input value={form.skills} onChange={(e)=>setForm({...form, skills:e.target.value})} />

        <label>Location (city)</label>
        <input value={form.location} onChange={(e)=>setForm({...form, location:e.target.value})} />

        <label>Bio</label>
        <textarea value={form.bio} onChange={(e)=>setForm({...form, bio:e.target.value})} />

        <label>Base Price (UGX)</label>
        <input type="number" value={form.basePrice} onChange={(e)=>setForm({...form, basePrice:e.target.value})} />

        <button type="submit">Save</button>
      </form>
    </div>
  );
}
