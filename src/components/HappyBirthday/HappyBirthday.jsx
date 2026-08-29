import { useEffect, useState } from "react";
import "./HappyBirthday.css";

function HappyBirthday({ onReplay }) {
  const [showConfetti, setShowConfetti] = useState(false);
  const [startFinale, setStartFinale] = useState(false);

  useEffect(() => {
    const startTimer = setTimeout(() => {
      setStartFinale(true);
    }, 100);

    const confettiTimer = setTimeout(() => {
      setShowConfetti(true);
    }, 1900);

    return () => {
      clearTimeout(startTimer);
      clearTimeout(confettiTimer);
    };
  }, []);

  return (
    <section
      className={`happy-birthday-screen ${
        startFinale ? "hb-finale-start" : ""
      }`}
    >
      {/* =========================================
          CINEMATIC INTRO LIGHT
      ========================================= */}

      <div className="hb-cinematic-light"></div>

      <div className="hb-center-glow"></div>

      {/* =========================================
          BACKGROUND STARS
      ========================================= */}

      <div className="hb-stars" aria-hidden="true">
        {Array.from({ length: 34 }).map((_, index) => (
          <span
            key={index}
            className="hb-star"
            style={{
              "--i": index,
              "--x": `${Math.random() * 100}%`,
              "--y": `${Math.random() * 100}%`,
            }}
          >
            ✦
          </span>
        ))}
      </div>

      {/* =========================================
          SHOOTING PARTICLES
      ========================================= */}

      <div className="hb-particles" aria-hidden="true">
        {Array.from({ length: 18 }).map((_, index) => (
          <span
            key={index}
            style={{
              "--i": index,
              "--x": `${Math.random() * 100}%`,
              "--y": `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      {/* =========================================
          FLOATING HEARTS
      ========================================= */}

      <div className="hb-hearts" aria-hidden="true">
        <span>♡</span>
        <span>♡</span>
        <span>♥</span>
        <span>♡</span>
        <span>♥</span>
        <span>♡</span>
        <span>♥</span>
      </div>

      {/* =========================================
          CONFETTI
      ========================================= */}

      {showConfetti && (
        <div className="hb-confetti" aria-hidden="true">
          {Array.from({ length: 65 }).map((_, index) => (
            <span
              key={index}
              style={{
                "--x": `${Math.random() * 100}%`,
                "--delay": `${Math.random() * 1.5}s`,
                "--rotation": `${Math.random() * 360}deg`,
                "--fall": `${3 + Math.random() * 2}s`,
              }}
            />
          ))}
        </div>
      )}

      {/* =========================================
          CONTENT
      ========================================= */}

      <div className="hb-content">

        {/* Small heading */}
        <div className="hb-eyebrow">
          <span></span>
          ONE MORE THING
          <span></span>
        </div>

        {/* Main sparkle */}
        <div className="hb-sparkle">
          <span>✦</span>
          <span>✧</span>
          <span>✦</span>
        </div>

        {/* Main title */}
        <h1 className="hb-title">
          <span>Happy</span>
          <span>Birthday</span>
        </h1>

        {/* Name */}
        <div className="hb-name">
          <span className="hb-name-line"></span>

          pooJi

          <span className="hb-heart">♡</span>

          <span className="hb-name-line"></span>
        </div>

        {/* Divider */}
        <div className="hb-divider">
          <span>✦</span>
          <i></i>
          <span>♡</span>
          <i></i>
          <span>✦</span>
        </div>

        {/* Message */}
        <p className="hb-message">
          <span>May this year bring you</span>
          <span>more smiles, more memories,</span>
          <span>and all the little happiness</span>
          <span>you deserve. ✨</span>
        </p>

        {/* Cake */}
        <div className="hb-cake-area">

          <div className="hb-glow"></div>

          <div className="hb-cake">

            {/* Flames */}
            <div className="hb-flame flame-one"></div>
            <div className="hb-flame flame-two"></div>
            <div className="hb-flame flame-three"></div>

            {/* Candles */}
            <div className="hb-candle candle-one"></div>
            <div className="hb-candle candle-two"></div>
            <div className="hb-candle candle-three"></div>

            {/* Cake top */}
            <div className="hb-cake-top">
              <span>♡</span>
              <span>✦</span>
              <span>♡</span>
            </div>

            {/* Cake body */}
            <div className="hb-cake-body">
              <div className="hb-cream"></div>

              <div className="hb-cake-detail detail-one"></div>
              <div className="hb-cake-detail detail-two"></div>
              <div className="hb-cake-detail detail-three"></div>
            </div>

            <div className="hb-cake-shadow"></div>
          </div>
        </div>

        {/* Final emotional line */}
        <p className="hb-final-line">
          Made especially for you,
          <br />
          with a little extra care. ♡
        </p>

        {/* Replay */}
        <button
          type="button"
          className="hb-replay"
          onClick={onReplay}
        >
          <span>Replay the magic</span>

          <span className="hb-replay-icon">
            ↻
          </span>
        </button>

      </div>

      {/* =========================================
          CORNER DECORATION
      ========================================= */}

      <div className="hb-corner hb-corner-left">
        ♡
      </div>

      <div className="hb-corner hb-corner-right">
        ✦
      </div>

    </section>
  );
}

export default HappyBirthday;