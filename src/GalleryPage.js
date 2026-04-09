import { useState } from "react";

export default function GalleryPage({ onNext }) {
  const [currentPhoto, setCurrentPhoto] = useState(0);

  // Add your photo filenames here
  const photos = [
    { name: "mom1.jpeg", caption: "YOU ❤️" },
    { name: "mom-sneha-1.jpeg", caption: "US 💕" },
    { name: "mom-sneha-3.jpeg", caption: "Memories 💖" },
    { name: "mom-vintage-1.jpeg", caption: " My photo obsession definitely comes from you 😄📸💖" },
    { name: "mom-sneha-fav.jpeg", caption: "Our Favorite 🩷" },
    { name: "mom-vintage-2.jpeg", caption: "Timeless 💕" },
    { name: "mom-sneha-2.jpeg", caption: "💖" },
  ];

  const handleNext = () => {
    if (currentPhoto < photos.length - 1) {
      setCurrentPhoto(currentPhoto + 1);
    } else {
      onNext();
    }
  };

  const handlePrev = () => {
    if (currentPhoto > 0) {
      setCurrentPhoto(currentPhoto - 1);
    }
  };

  return (
    <div style={{
      textAlign: "center",
      minHeight: "100vh",
      padding: "20px",
      background: "linear-gradient(to bottom, #ffe4ec, #e0f7fa)",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      fontFamily: "cursive",
      overflow: "hidden"
    }}>
      <div style={{
        background: "#fff0f5",
        padding: "30px",
        borderRadius: "20px",
        maxWidth: "500px",
        maxHeight: "90vh",
        margin: "0 auto",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        overflow: "auto"
      }}>
        <img 
          src={`/${photos[currentPhoto].name}`}
          alt={photos[currentPhoto].caption}
          style={{ 
            width: "100%", 
            maxWidth: "400px",
            borderRadius: "20px",
            marginBottom: "20px"
          }}
          onError={(e) => {
            console.log(`Image not found: ${photos[currentPhoto].name}`);
            e.target.src = "/mom.jpeg"; // Fallback to mom.jpeg
          }}
        />
        
        <p style={{ fontSize: "20px", marginBottom: "20px" }}>
          {photos[currentPhoto].caption}
        </p>

        <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
          <button 
            onClick={handlePrev}
            disabled={currentPhoto === 0}
            style={{
              padding: "10px 20px",
              fontSize: "16px",
              borderRadius: "10px",
              border: "none",
              background: currentPhoto === 0 ? "#ccc" : "#ff69b4",
              color: "white",
              cursor: currentPhoto === 0 ? "not-allowed" : "pointer"
            }}
          >
            ← Previous
          </button>
          
          <span style={{ fontSize: "18px", fontWeight: "bold" }}>
            {currentPhoto + 1} / {photos.length}
          </span>
          
          <button 
            onClick={handleNext}
            style={{
              padding: "10px 20px",
              fontSize: "16px",
              borderRadius: "10px",
              border: "none",
              background: "#ff69b4",
              color: "white",
              cursor: "pointer"
            }}
          >
            {currentPhoto === photos.length - 1 ? "Next Page →" : "Next →"}
          </button>
        </div>
      </div>
    </div>
  );
}
