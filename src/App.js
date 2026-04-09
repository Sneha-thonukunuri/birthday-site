import { useState } from "react";
import IntroPage from "./IntroPage";
import BirthdayPage from "./BirthdayPage";
import GalleryPage from "./GalleryPage";
import ClosingPage from "./ClosingPage";

function App() {
  const [currentPage, setCurrentPage] = useState("intro");

  const handleRestart = () => {
    setCurrentPage("intro");
  };

  return (
    <div>
      {currentPage === "intro" && (
        <IntroPage onNext={() => setCurrentPage("birthday")} />
      )}
      {currentPage === "birthday" && (
        <BirthdayPage onNext={() => setCurrentPage("gallery")} />
      )}
      {currentPage === "gallery" && (
        <GalleryPage onNext={() => setCurrentPage("closing")} />
      )}
      {currentPage === "closing" && (
        <ClosingPage onRestart={handleRestart} />
      )}
    </div>
  );
}

export default App;