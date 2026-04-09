import { useEffect, useState } from "react";
import "./ClosingPage.css";

export default function ClosingPage({ onRestart }) {
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    setShowContent(true);
  }, []);

  return (
    <div className="closing-container">
      <div className={`closing-content ${showContent ? "visible" : ""}`}>
        <div className="letter-animation">
          <div className="letter">
            <p className="closing-message">
              Thinking of you on your special day... 💖
            </p>
            <p className="closing-text">
              You are the most amazing mother in the world.
            </p>
            <p className="closing-text">
              Thank you for all the love, care, and support.
            </p>
            <p className="closing-signature">
              Forever your loving daughter,
              <br />
              <strong>Sneha 💕</strong>
            </p>
          </div>
        </div>

        <button onClick={onRestart} className="restart-button">
          ↻ Start Again
        </button>
      </div>

      <div className="confetti"></div>
    </div>
  );
}
