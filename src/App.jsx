import { useRef, useState } from "react";

import IntroScreen from "./components/IntroScreen/IntroScreen";
import TerminalScreen from "./components/TerminalScreen/TerminalScreen";
import NameReveal from "./components/NameReveal/NameReveal";
import BirthdayReveal from "./components/BirthdayReveal/BirthdayReveal";
import LetterReveal from "./components/LetterReveal/LetterReveal";
import MemoryGallery from "./components/MemoryGallery/MemoryGallery";
import FinalSurprise from "./components/FinalSurprise/FinalSurprise";
import HappyBirthday from "./components/HappyBirthday/HappyBirthday";

import "./App.css";

function App() {
  const [currentScene, setCurrentScene] = useState("intro");

  // =========================================================
  // BACKGROUND MUSIC
  // =========================================================

  const audioRef = useRef(null);

  const [musicPlaying, setMusicPlaying] = useState(false);

  const startMusic = () => {
    if (!audioRef.current) {
      audioRef.current = new Audio("/audio/birthday-song.mp3");

      audioRef.current.loop = true;

      // Soft background volume
      audioRef.current.volume = 0.28;
    }

    audioRef.current
      .play()
      .then(() => {
        setMusicPlaying(true);
      })
      .catch((error) => {
        console.log("Music could not start:", error);
      });
  };

  const toggleMusic = () => {
    if (!audioRef.current) {
      startMusic();
      return;
    }

    if (audioRef.current.paused) {
      audioRef.current
        .play()
        .then(() => {
          setMusicPlaying(true);
        })
        .catch((error) => {
          console.log("Music could not play:", error);
        });
    } else {
      audioRef.current.pause();
      setMusicPlaying(false);
    }
  };

  // =========================================================
  // SCENE NAVIGATION
  // =========================================================

  const goToTerminal = () => {
    // Start music from the first user interaction.
    startMusic();

    setCurrentScene("terminal");
  };

  const replayExperience = () => {
    // Stop and reset music when replaying.
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }

    setMusicPlaying(false);

    setCurrentScene("intro");
  };

  return (
    <main className="birthday-app">

      {/* =====================================================
          GLOBAL MUSIC
      ===================================================== */}

      <button
        type="button"
        className={`music-toggle ${
          musicPlaying ? "music-playing" : ""
        }`}
        onClick={toggleMusic}
        aria-label={
          musicPlaying
            ? "Pause background music"
            : "Play background music"
        }
      >
        <span className="music-icon">
          {musicPlaying ? "♫" : "♪"}
        </span>

        <span className="music-label">
          {musicPlaying ? "Music" : "Sound"}
        </span>
      </button>


      {/* =====================================================
          PHASE 1 — INTRO
      ===================================================== */}

      {currentScene === "intro" && (
        <IntroScreen
          onContinue={goToTerminal}
        />
      )}


      {/* =====================================================
          PHASE 2 — SECRET SYSTEM
      ===================================================== */}

      {currentScene === "terminal" && (
        <TerminalScreen
          onComplete={() => setCurrentScene("nameReveal")}
        />
      )}


      {/* =====================================================
          PHASE 3 — NAME REVEAL
      ===================================================== */}

      {currentScene === "nameReveal" && (
        <NameReveal
          onComplete={() => setCurrentScene("birthday")}
        />
      )}


      {/* =====================================================
          PHASE 4 — BIRTHDAY / MAKE A WISH
      ===================================================== */}

      {currentScene === "birthday" && (
        <BirthdayReveal
          onComplete={() => setCurrentScene("letter")}
        />
      )}


      {/* =====================================================
          PHASE 5 — PERSONAL LETTER
      ===================================================== */}

      {currentScene === "letter" && (
        <LetterReveal
          onComplete={() => setCurrentScene("memories")}
        />
      )}


      {/* =====================================================
          PHASE 6 — MEMORY GALLERY
      ===================================================== */}

      {currentScene === "memories" && (
        <MemoryGallery
          onComplete={() => setCurrentScene("final")}
        />
      )}


      {/* =====================================================
          PHASE 7 — FINAL SURPRISE
      ===================================================== */}

      {currentScene === "final" && (
        <FinalSurprise
          onComplete={() => setCurrentScene("celebration")}
        />
      )}


      {/* =====================================================
          PHASE 8 — HAPPY BIRTHDAY
      ===================================================== */}

      {currentScene === "celebration" && (
        <HappyBirthday
          onReplay={replayExperience}
        />
      )}

    </main>
  );
}

export default App;