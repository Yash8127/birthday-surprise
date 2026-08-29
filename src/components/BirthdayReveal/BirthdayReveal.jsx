import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import birthdayData from "../../data/birthdayData";
import "./BirthdayReveal.css";

/* =========================================================
   MAIN COMPONENT
========================================================= */

function BirthdayReveal({ onComplete }) {
  const [stage, setStage] = useState(0);
  const [selectedScoop, setSelectedScoop] = useState(null);
  const [showBirthday, setShowBirthday] = useState(false);

  /* ---------------------------------------------------------
     AUTOMATIC STAGES
  --------------------------------------------------------- */

  useEffect(() => {
    if (stage === 0) {
      const timer = setTimeout(() => {
        setStage(1);
      }, 3500);

      return () => clearTimeout(timer);
    }

    if (stage === 1) {
      const timer = setTimeout(() => {
        setStage(2);
      }, 6500);

      return () => clearTimeout(timer);
    }
  }, [stage]);

  /* ---------------------------------------------------------
     SCOOP SELECTION
  --------------------------------------------------------- */

  const chooseScoop = (type) => {
    if (selectedScoop) return;

    setSelectedScoop(type);

    /*
      Give the selected card a moment to animate.
      Then smoothly move to the final birthday slide.
    */
    setTimeout(() => {
      setShowBirthday(true);
    }, 1100);
  };

  return (
    <section className="icecream-reveal">

      {/* =====================================================
          BACKGROUND
      ===================================================== */}

      <div className="icecream-glow icecream-glow-one" />
      <div className="icecream-glow icecream-glow-two" />

      {/* Stars */}
      <div className="icecream-stars">
        {Array.from({ length: 42 }).map((_, index) => (
          <span
            key={index}
            style={{
              left: `${(index * 29) % 100}%`,
              top: `${(index * 53) % 100}%`,
              animationDelay: `${(index % 8) * 0.5}s`,
              animationDuration: `${3 + (index % 4)}s`,
            }}
          />
        ))}
      </div>

      {/* Floating decorations */}
      <div className="floating-sweets">
        <span className="sweet sweet-one">🍓</span>
        <span className="sweet sweet-two">✦</span>
        <span className="sweet sweet-three">♡</span>
        <span className="sweet sweet-four">🍬</span>
        <span className="sweet sweet-five">✧</span>
        <span className="sweet sweet-six">❄</span>
      </div>

      {/* =====================================================
          CONTENT
      ===================================================== */}

      <div className="icecream-content">

        <AnimatePresence mode="wait">

          {/* =================================================
              STAGE 0
          ================================================= */}

          {stage === 0 && (
            <motion.div
              key="ice-intro"
              className="icecream-stage"
              initial={{
                opacity: 0,
                y: 25,
                filter: "blur(8px)",
              }}
              animate={{
                opacity: 1,
                y: 0,
                filter: "blur(0px)",
              }}
              exit={{
                opacity: 0,
                y: -25,
                filter: "blur(8px)",
              }}
              transition={{
                duration: 1,
                ease: [0.22, 1, 0.36, 1],
              }}
            >

              <motion.div
                className="little-icecream"
                animate={{
                  y: [0, -10, 0],
                  rotate: [-4, 4, -4],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <IceCreamIcon size="small" />
              </motion.div>

              <p className="ice-script">
                Okay...
              </p>

              <p className="ice-subtitle">
                but first...
              </p>

            </motion.div>
          )}

          {/* =================================================
              STAGE 1 — ICE CREAM REVEAL
          ================================================= */}

          {stage === 1 && (
            <motion.div
              key="ice-secret"
              className="icecream-stage"
              initial={{
                opacity: 0,
                y: 25,
                filter: "blur(8px)",
              }}
              animate={{
                opacity: 1,
                y: 0,
                filter: "blur(0px)",
              }}
              exit={{
                opacity: 0,
                y: -25,
                filter: "blur(8px)",
              }}
              transition={{
                duration: 1,
                ease: [0.22, 1, 0.36, 1],
              }}
            >

              <p className="ice-script ice-secret-text">
                I know something you
                <br />
                can never say no to...
              </p>

              {/* REAL CSS ICE CREAM */}
              <motion.div
                className="secret-icecream"
                initial={{
                  opacity: 0,
                  scale: 0.65,
                  y: 15,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  y: 0,
                }}
                transition={{
                  delay: 0.8,
                  duration: 1,
                  type: "spring",
                  stiffness: 120,
                  damping: 12,
                }}
              >
                <IceCreamIcon size="large" />
              </motion.div>

              <motion.p
                className="ice-reveal-word"
                initial={{
                  opacity: 0,
                  y: 10,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  delay: 1.5,
                  duration: 0.8,
                }}
              >
                ICE CREAM.
                <span className="tiny-ice-inline">
                  <IceCreamIcon size="tiny" />
                </span>
              </motion.p>

              <motion.p
                className="ice-joke"
                initial={{
                  opacity: 0,
                }}
                animate={{
                  opacity: 1,
                }}
                transition={{
                  delay: 2.1,
                  duration: 0.8,
                }}
              >
                Even when it's cold outside? 👀
              </motion.p>

              <motion.p
                className="ice-answer"
                initial={{
                  opacity: 0,
                  scale: 0.9,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                }}
                transition={{
                  delay: 2.9,
                  duration: 0.8,
                }}
              >
                Obviously. 😂
              </motion.p>

            </motion.div>
          )}

          {/* =================================================
              STAGE 2 — CHOOSE SCOOP
          ================================================= */}

          {stage === 2 && !showBirthday && (
            <motion.div
              key="choose"
              className="icecream-stage choose-stage"
              initial={{
                opacity: 0,
                y: 25,
                filter: "blur(8px)",
              }}
              animate={{
                opacity: 1,
                y: 0,
                filter: "blur(0px)",
              }}
              exit={{
                opacity: 0,
                y: -25,
                filter: "blur(8px)",
              }}
              transition={{
                duration: 1,
                ease: [0.22, 1, 0.36, 1],
              }}
            >

              <p className="choose-label">
                ONE IMPORTANT QUESTION...
              </p>

              <h2>
                Which one are you
                <br />
                stealing? 👀
              </h2>

              <div className="scoop-selection">

                {/* STRAWBERRY */}

                <Scoop
                  type="strawberry"
                  title="Strawberry"
                  subtitle="sweet & cute"
                  selected={selectedScoop === "strawberry"}
                  disabled={Boolean(selectedScoop)}
                  onClick={() => chooseScoop("strawberry")}
                />

                {/* VANILLA */}

                <Scoop
                  type="vanilla"
                  title="Vanilla"
                  subtitle="classic choice"
                  selected={selectedScoop === "vanilla"}
                  disabled={Boolean(selectedScoop)}
                  onClick={() => chooseScoop("vanilla")}
                  customIcon={<IceCreamIcon size="card" />}
                />

                {/* CHOCOLATE */}

                <Scoop
                  type="chocolate"
                  title="Chocolate"
                  subtitle="dangerously good"
                  selected={selectedScoop === "chocolate"}
                  disabled={Boolean(selectedScoop)}
                  onClick={() => chooseScoop("chocolate")}
                />

              </div>

              <AnimatePresence>
                {selectedScoop && (
                  <motion.div
                    className="scoop-reaction"
                    initial={{
                      opacity: 0,
                      y: 15,
                      scale: 0.9,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      scale: 1,
                    }}
                    transition={{
                      duration: 0.45,
                    }}
                  >
                    <span>
                      {selectedScoop === "strawberry" && "🍓"}

                      {selectedScoop === "vanilla" && (
                        <IceCreamIcon size="tiny" />
                      )}

                      {selectedScoop === "chocolate" && "🍫"}
                    </span>

                    <p>
                      Excellent choice. 😌
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

            </motion.div>
          )}

          {/* =================================================
              FINAL BIRTHDAY
          ================================================= */}

          {showBirthday && (
            <motion.div
              key="ice-birthday"
              className="icecream-stage final-ice-stage"
              initial={{
                opacity: 0,
                scale: 0.94,
                filter: "blur(10px)",
              }}
              animate={{
                opacity: 1,
                scale: 1,
                filter: "blur(0px)",
              }}
              transition={{
                duration: 1.2,
                ease: [0.16, 1, 0.3, 1],
              }}
            >

              {/* =================================================
                  FINAL SUNDAE
              ================================================= */}

              <motion.div
                className="final-sundae"
                animate={{
                  y: [0, -8, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >

                <div className="sundae-sparkle sparkle-a">
                  ✦
                </div>

                <div className="sundae-sparkle sparkle-b">
                  ✧
                </div>

                <div className="sundae-sparkle sparkle-c">
                  ✦
                </div>

                <div className="sundae-scoops">

                  <div className="final-scoop strawberry-scoop">
                    🍓
                  </div>

                  <div className="final-scoop vanilla-scoop">
                    <IceCreamIcon size="sundae" />
                  </div>

                  <div className="final-scoop chocolate-scoop">
                    🍫
                  </div>

                </div>

                <div className="sundae-glass">
                  <div className="sundae-drip" />
                </div>

                <div className="sundae-plate" />

              </motion.div>

              {/* =================================================
                  BIRTHDAY TEXT
              ================================================= */}

              <motion.p
                className="birthday-small-title"
                initial={{
                  opacity: 0,
                  y: 10,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  delay: 0.45,
                  duration: 0.7,
                }}
              >
                TODAY, WE CELEBRATE
              </motion.p>

              <motion.h1
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  delay: 0.65,
                  duration: 0.9,
                }}
              >
                Happy Birthday
              </motion.h1>

              <motion.div
                className="birthday-name-ice"
                initial={{
                  opacity: 0,
                  scale: 0.8,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                }}
                transition={{
                  delay: 0.85,
                  duration: 1,
                  type: "spring",
                  stiffness: 100,
                }}
              >
                {birthdayData.name}
              </motion.div>

              {/* DIVIDER */}

              <div className="ice-divider">

                <span>🍓</span>

                <i />

                <span className="divider-ice">
                  <IceCreamIcon size="tiny" />
                </span>

                <i />

                <span>🍫</span>

              </div>

              {/* MESSAGE */}

              <motion.p
                className="ice-birthday-message"
                initial={{
                  opacity: 0,
                  y: 10,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  delay: 1.1,
                  duration: 0.8,
                }}
              >
                May life always give you reasons
                <br />
                to smile...
                <br />
                <span>
                  and unlimited ice cream.
                  <span className="message-ice">
                    <IceCreamIcon size="tiny" />
                  </span>
                  💗
                </span>
              </motion.p>

              {/* CONTINUE */}

              <motion.button
                className="ice-continue"
                onClick={onComplete}
                initial={{
                  opacity: 0,
                  y: 15,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  delay: 1.5,
                  duration: 0.7,
                }}
                whileHover={{
                  scale: 1.05,
                }}
                whileTap={{
                  scale: 0.95,
                }}
              >
                <span>
                  There's more
                </span>

                <span>
                  →
                </span>
              </motion.button>

            </motion.div>
          )}

        </AnimatePresence>

      </div>

      {/* FOOTER */}

      <div className="icecream-footer">
        made with code, care & a little sweetness ♡
      </div>

    </section>
  );
}


/* =========================================================
   CUSTOM ICE CREAM
   No emoji font dependency.
========================================================= */

function IceCreamIcon({ size = "medium" }) {
  return (
    <span
      className={`css-icecream css-icecream-${size}`}
      aria-hidden="true"
    >
      <span className="ice-glow" />

      <span className="ice-scoop">

        <span className="ice-scoop-top" />

        <span className="ice-scoop-middle" />

        <span className="ice-scoop-bottom" />

      </span>

      <span className="ice-cone">

        <span className="cone-line cone-line-1" />
        <span className="cone-line cone-line-2" />
        <span className="cone-line cone-line-3" />

      </span>

    </span>
  );
}


/* =========================================================
   SCOOP CARD
========================================================= */

function Scoop({
  type,
  title,
  subtitle,
  selected,
  disabled,
  onClick,
  customIcon,
}) {
  return (
    <motion.button
      className={`scoop-card scoop-${type} ${
        selected ? "scoop-selected" : ""
      }`}
      onClick={onClick}
      disabled={disabled}
      whileHover={
        !disabled
          ? {
              y: -10,
              scale: 1.04,
            }
          : {}
      }
      whileTap={
        !disabled
          ? {
              scale: 0.95,
            }
          : {}
      }
    >

      {/* ICON */}
      <motion.div
        className="scoop-emoji"
        animate={
          selected
            ? {
                scale: [1, 1.25, 1],
                rotate: [-5, 5, -5],
              }
            : {
                y: [0, -5, 0],
              }
        }
        transition={{
          duration: selected ? 0.7 : 2.5,
          repeat: selected ? 0 : Infinity,
          ease: "easeInOut",
        }}
      >

        {customIcon ? (
          <div className="vanilla-icon-wrapper">
            {customIcon}
          </div>
        ) : type === "strawberry" ? (
          "🍓"
        ) : (
          "🍫"
        )}

      </motion.div>

      {/* TITLE */}
      <strong>
        {title}
      </strong>

      {/* SUBTITLE */}
      <small className="scoop-subtitle">
        {subtitle}
      </small>

    </motion.button>
  );
}

export default BirthdayReveal;