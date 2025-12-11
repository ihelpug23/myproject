import { useEffect, useState } from "react";
import API from "../services/api";
import "./HomeCarousel.css";

export default function HomeCarousel() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    loadFeatured();
  }, []);

  const loadFeatured = async () => {
    const res = await API.get("/caregivers/featured");
    setItems(res.data);
  };

  if (!items.length) return null;

  return (
    <div className="carousel">
      {items.map(c => (
        <div className="carousel-card" key={c._id}>
          <img src={c.profilePhoto || "/images/default.jpg"} />
          <h3>{c.user?.name}</h3>
          <p>{c.experience} yrs • ⭐ {c.rating}</p>
        </div>
      ))}
    </div>
  );
}
