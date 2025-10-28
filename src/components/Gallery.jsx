import React from "react";
import { usePhotoGallery } from "../hooks/usePhotoGallery";

export default function Gallery() {
  const { photos, deletePhoto } = usePhotoGallery();

  return (
    <div className="p-4 grid grid-cols-2 gap-3">
      {photos.map((photo, index) => (
        <div key={index} className="relative bg-gray-100 rounded-xl shadow">
          <img
            src={photo.webviewPath}
            alt={photo.title}
            className="rounded-t-xl"
          />
          <div className="p-2 text-center font-medium">{photo.title}</div>
          <button
            onClick={() => deletePhoto(photo)}
            className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded-lg"
          >
            X
          </button>
        </div>
      ))}
    </div>
  );
}
