import { useEffect, useState } from "react";
import "./IntroPage.css";

export default function IntroPage({ onNext }) {
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    setShowContent(true);
  }, []);

  return (
    <div className="intro-container">
      <div className={`intro-content ${showContent ? "visible" : ""}`}>
        <h1 className="animated-text">✨ Happy Birthday ✨</h1>
        <p className="animated-subtext">Dear Mummy</p>
        
        <div className="heart-animation">💖</div>

        <button
          onClick={onNext}
          className="intro-button"
        >
          Open Your Gift 🎁
        </button>
      </div>
    </div>
  );
}
