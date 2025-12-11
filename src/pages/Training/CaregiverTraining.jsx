import React, { useEffect, useState } from "react";
import API from "../../services/api";
import "./CaregiverTraining.css";
import { BookOpen, Award, UploadCloud, Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function CaregiverTraining() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const load = async () => {
    const res = await API.get("/training/courses");
    setCourses(res.data);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  if (loading)
    return (
      <div className="loading-center">
        <Loader2 className="spin" size={30} />
      </div>
    );

  return (
    <div className="train-list-container">
      <h2>Training & Certification</h2>

      <div className="course-grid">
        {courses.map((c) => (
          <div className="course-card" key={c._id}>
            <BookOpen size={28} />

            <h3>{c.title}</h3>
            <p>{c.description}</p>

            <div className="course-footer">
              <button
                className="btn-primary"
                onClick={() => navigate(`/training/course/${c._id}`)}
              >
                Start Course
              </button>

              <button
                className="btn-upload"
                onClick={() => navigate(`/training/upload/${c._id}`)}
              >
                <UploadCloud size={16} /> Upload Certificate
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
