import React, { useState } from "react";
import { usePhotoGallery } from "../hooks/usePhotoGallery";

export default function AddPhoto() {
  const { takePhoto } = usePhotoGallery();
  const [title, setTitle] = useState("");

  const handleTakePhoto = async () => {
    if (!title.trim()) {
      alert("Vui lòng nhập tiêu đề ảnh!");
      return;
    }
    await takePhoto(title);
    setTitle("");
  };

  return (
    <div className="p-4 text-center">
      <input
        className="border rounded-lg px-3 py-1 mr-2"
        type="text"
        placeholder="Nhập tiêu đề ảnh..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button
        onClick={handleTakePhoto}
        className="bg-blue-500 text-white px-4 py-2 rounded-lg"
      >
        Chụp ảnh
      </button>
    </div>
  );
}
