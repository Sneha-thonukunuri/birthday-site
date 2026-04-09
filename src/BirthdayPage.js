import { useEffect, useState } from "react";

export default function BirthdayPage({ onNext }) {
  const [showMessage, setShowMessage] = useState(false);

  useEffect(() => {
    // Play background music
    const audio = new Audio("/song.mp3");
    audio.loop = true;
    audio.volume = 0.5;
    audio.play().catch(err => console.log("Audio autoplay blocked:", err));

    const timer = setTimeout(() => setShowMessage(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div style={{
      textAlign: "center",
      minHeight: "100vh",
      padding: "20px",
      fontFamily: "cursive",
      background: "linear-gradient(to bottom, #ffe4ec, #e0f7fa)"
    }}>
      
      <h1>🎂 Happy Birthday Mommyy 💖</h1>

      {!showMessage ? (
        <h2>Loading your surprise...</h2>
      ) : (
        <div style={{
          background: "#fff0f5",
          padding: "20px",
          borderRadius: "20px",
          maxWidth: "400px",
          margin: "20px auto"
        }}>
          
          <img 
            src="/mom.jpeg"
            alt="Mom"
            style={{ width: "200px", borderRadius: "20px", maxWidth: "100%" }}
            onError={(e) => console.log("Image failed to load:", e)}
          />

          <p>
  Dear Mummy 💖 <br /><br />
  You are my biggest strength and my safest place.  
  No matter how much I grow, I will always need you.  
  <br /><br />
  You are not just my mother, but also my best friend —  
  the one I can talk to, laugh with, and share everything with.  
  <br /><br />
  Thank you for your love, sacrifices, and endless support.  
  You are the reason I smile, the reason I am strong.  
  <br /><br />  
</p>

          <h2>Love you mummy💕</h2>

          <button
            onClick={onNext}
            style={{
              marginTop: "20px",
              padding: "12px 30px",
              fontSize: "18px",
              borderRadius: "10px",
              border: "none",
              background: "#ff69b4",
              color: "white",
              cursor: "pointer",
              fontFamily: "cursive"
            }}
          >
            See Our Memories 📸
          </button>
        </div>
      )}
    </div>
  );
}