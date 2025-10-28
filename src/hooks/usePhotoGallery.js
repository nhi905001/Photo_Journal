import { useState, useEffect } from "react";
import { Camera, CameraResultType, CameraSource } from "@capacitor/camera";
import { Filesystem, Directory } from "@capacitor/filesystem";
import { Preferences } from "@capacitor/preferences";

const PHOTO_STORAGE = "photos";

export function usePhotoGallery() {
  const [photos, setPhotos] = useState([]);

  useEffect(() => {
    loadSaved();
  }, []);

  async function takePhoto(title) {
    const capturedPhoto = await Camera.getPhoto({
      resultType: CameraResultType.Uri,
      source: CameraSource.Camera,
      quality: 90,
    });

    const fileName = new Date().getTime() + ".jpeg";
    const savedFileImage = await savePicture(capturedPhoto, fileName);
    const newPhotos = [{ ...savedFileImage, title }, ...photos];
    setPhotos(newPhotos);
    await Preferences.set({
      key: PHOTO_STORAGE,
      value: JSON.stringify(newPhotos),
    });
  }

  async function savePicture(photo, fileName) {
    const response = await fetch(photo.webPath);
    const blob = await response.blob();
    const base64Data = await convertBlobToBase64(blob);

    await Filesystem.writeFile({
      path: fileName,
      data: base64Data,
      directory: Directory.Data,
    });

    return {
      filepath: fileName,
      webviewPath: photo.webPath,
      title: "",
    };
  }

  async function loadSaved() {
    const { value } = await Preferences.get({ key: PHOTO_STORAGE });
    if (value) setPhotos(JSON.parse(value));
  }

  async function deletePhoto(photo) {
    const newPhotos = photos.filter((p) => p.filepath !== photo.filepath);
    setPhotos(newPhotos);
    await Preferences.set({
      key: PHOTO_STORAGE,
      value: JSON.stringify(newPhotos),
    });
  }

  function editTitle(photo, newTitle) {
    const updated = photos.map((p) =>
      p.filepath === photo.filepath ? { ...p, title: newTitle } : p
    );
    setPhotos(updated);
    Preferences.set({ key: PHOTO_STORAGE, value: JSON.stringify(updated) });
  }

  return { photos, takePhoto, deletePhoto, editTitle };
}

function convertBlobToBase64(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = () => {
      resolve(reader.result);
    };
    reader.readAsDataURL(blob);
  });
}
