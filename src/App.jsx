import React from "react";
import Gallery from "./components/Gallery";
import AddPhoto from "./components/AddPhoto";

function App() {
  return (
    <div className="max-w-md mx-auto mt-5">
      <h1 className="text-2xl font-bold text-center mb-4">📸 Nhật ký ảnh</h1>
      <AddPhoto />
      <Gallery />
    </div>
  );
}

export default App;
