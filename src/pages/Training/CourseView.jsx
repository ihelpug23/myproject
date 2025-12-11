import React, { useState, useEffect } from "react";
import API from "../../services/api";
import "./CourseView.css";
import { CheckCircle, Loader2 } from "lucide-react";
import { useParams } from "react-router-dom";

export default function CourseView() {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    (async () => {
      const res = await API.get(`/training/course/${id}`);
      setCourse(res.data);
    })();
  }, [id]);

  const markComplete = async () => {
    await API.post(`/training/complete/${id}`);
    setCompleted(true);
  };

  if (!course)
    return (
      <div className="loading-center">
        <Loader2 className="spin" />
      </div>
    );

  return (
    <div className="course-view-page">
      <h2>{course.title}</h2>
      <p className="desc">{course.description}</p>

      <div className="lesson-box">
        <h3>Course Content</h3>
        <ul>
          {course.lessons.map((l, i) => (
            <li key={i}>{l}</li>
          ))}
        </ul>
      </div>

      {!completed ? (
        <button className="btn-complete" onClick={markComplete}>
          Mark as Completed
        </button>
      ) : (
        <div className="done-box">
          <CheckCircle size={30} color="green" />
          <p>Course Completed</p>
        </div>
      )}
    </div>
  );
}
