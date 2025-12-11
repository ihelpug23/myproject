import React, { useState } from "react";
import API from "../../services/api";
import "./UploadCertificate.css";
import { UploadCloud } from "lucide-react";
import { useParams } from "react-router-dom";

export default function UploadCertificate() {
  const { id } = useParams();
  const [file, setFile] = useState(null);

  const upload = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("certificate", file);

    await API.post(`/training/upload/${id}`, formData);

    alert("Certificate uploaded. Await admin approval.");
  };

  return (
    <div className="upload-box">
      <h2>Upload Certificate</h2>

      <form onSubmit={upload} className="upload-form">
        <input
          type="file"
          accept="application/pdf,image/*"
          onChange={(e) => setFile(e.target.files[0])}
        />

        <button className="btn-upload">
          <UploadCloud size={18} /> Submit Certificate
        </button>
      </form>
    </div>
  );
}
