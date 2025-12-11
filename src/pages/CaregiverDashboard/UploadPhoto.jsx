import { useState } from "react";
import API from "../../services/api";

export default function UploadPhoto({ onUpload }) {
  const [img, setImg] = useState(null);

  const upload = async () => {
    if (!img) return alert("Choose a file first");
    const form = new FormData();
    form.append("profileImage", img);

    try {
      const res = await API.post("/upload/profile", form, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      // res.data.path contains /uploads/filename
      if (onUpload) onUpload(res.data.path);

      // Update caregiver document with new photo (authenticated)
      await API.put("/caregivers/update-photo", { image: res.data.path });

      alert("Uploaded and profile updated");
    } catch (err) {
      console.error("Upload failed", err);
      alert("Upload failed");
    }
  };

  return (
    <div>
      <input type="file" accept="image/*" onChange={(e) => setImg(e.target.files[0])} />
      <button onClick={upload}>Upload</button>
    </div>
  );
}
