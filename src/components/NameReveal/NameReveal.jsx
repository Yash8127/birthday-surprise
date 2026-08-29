import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import birthdayData from "../../data/birthdayData";
import "./NameReveal.css";

function NameReveal({ onComplete }) {
  const [stage, setStage] = useState(0);

  useEffect(() => {
  const timers = [
    // Wait...
    setTimeout(() => setStage(1), 2800),

    // This little surprise...
    setTimeout(() => setStage(2), 6800),

    // Her name
    setTimeout(() => setStage(3), 11800),

    // Today is your day
    setTimeout(() => setStage(4), 20500),
  ];

  return () => {
    timers.forEach(clearTimeout);
  };
}, []);
  const particles = Array.from({ length: 32 });

  return (
    <section className="name-reveal">

      {/* Background atmosphere */}
      <div className="name-bg-glow name-bg-glow-one" />
      <div className="name-bg-glow name-bg-glow-two" />
      <div className="name-bg-glow name-bg-glow-three" />

      {/* Stars */}
      <div className="name-stars">
        {Array.from({ length: 45 }).map((_, index) => (
          <span
            key={index}
            style={{
              left: `${(index * 31.7) % 100}%`,
              top: `${(index * 47.3) % 100}%`,
              animationDelay: `${(index % 8) * 0.35}s`,
              animationDuration: `${3 + (index % 5)}s`,
            }}
          />
        ))}
      </div>

      {/* Magical particles */}
      <div className="name-particles">
        {particles.map((_, index) => (
          <motion.span
            key={index}
            style={{
              left: `${(index * 29.7) % 100}%`,
              top: `${(index * 53.1) % 100}%`,
            }}
            animate={{
              y: [0, -35, 0],
              x: [
                0,
                index % 2 === 0 ? 18 : -18,
                0,
              ],
              opacity: [0.15, 0.8, 0.15],
              scale: [0.6, 1, 0.6],
            }}
            transition={{
              duration: 4 + (index % 4),
              repeat: Infinity,
              delay: index * 0.08,
              ease: "easeInOut",
            }}
          >
            {index % 3 === 0 ? "✦" : "·"}
          </motion.span>
        ))}
      </div>

      {/* Floating decorations */}
      <div className="name-decoration name-decoration-one">
        <motion.span
          animate={{
            y: [0, -18, 0],
            rotate: [-8, 8, -8],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          🌸
        </motion.span>
      </div>

      <div className="name-decoration name-decoration-two">
        <motion.span
          animate={{
            y: [0, 15, 0],
            rotate: [8, -8, 8],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          🌷
        </motion.span>
      </div>

      <div className="name-decoration name-decoration-three">
        <motion.span
          animate={{
            y: [0, -12, 0],
            rotate: [-5, 7, -5],
          }}
          transition={{
            duration: 4.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          🦋
        </motion.span>
      </div>

      <div className="name-decoration name-decoration-four">
        <motion.span
          animate={{
            y: [0, 16, 0],
            rotate: [5, -6, 5],
          }}
          transition={{
            duration: 5.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          🌸
        </motion.span>
      </div>

      {/* Main content */}
    <div className="name-content">

      <AnimatePresence mode="wait">

            {/* ==============================
                STAGE 1
            ============================== */}

            {stage === 0 && (
                <motion.div
                key="waiting"
                className="name-stage"
                initial={{
                    opacity: 0,
                    y: 20,
                    filter: "blur(8px)",
                }}
                animate={{
                    opacity: 1,
                    y: 0,
                    filter: "blur(0px)",
                }}
                exit={{
                    opacity: 0,
                    y: -20,
                    filter: "blur(8px)",
                }}
                transition={{
                    duration: 1,
                    ease: [0.22, 1, 0.36, 1],
                }}
                >
                <motion.div
                    className="tiny-spark"
                    animate={{
                    scale: [1, 1.25, 1],
                    rotate: [0, 90, 180],
                    }}
                    transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    }}
                >
                    ✦
                </motion.div>

                <p className="name-small-text">
                    Wait...
                </p>
                </motion.div>
            )}

            {/* ==============================
                STAGE 2
            ============================== */}

            {stage === 1 && (
                <motion.div
                key="this-is"
                className="name-stage"
                initial={{
                    opacity: 0,
                    y: 20,
                    filter: "blur(8px)",
                }}
                animate={{
                    opacity: 1,
                    y: 0,
                    filter: "blur(0px)",
                }}
                exit={{
                    opacity: 0,
                    y: -20,
                    filter: "blur(8px)",
                }}
                transition={{
                    duration: 1,
                    ease: [0.22, 1, 0.36, 1],
                }}
                >
                <p className="name-small-text">
                    This little surprise...
                </p>

                <div className="name-divider">
                    <span>✦</span>
                    <i />
                    <span>✦</span>
                </div>

                <p className="name-question">
                    is for someone special.
                </p>
                </motion.div>
            )}

            {/* ==============================
                STAGE 3 — NAME
            ============================== */}

            {stage === 2 && (
                <motion.div
                key="name"
                className="name-stage name-stage-main"
                initial={{
                    opacity: 0,
                    y: 25,
                    scale: 0.97,
                    filter: "blur(10px)",
                }}
                animate={{
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    filter: "blur(0px)",
                }}
                exit={{
                    opacity: 0,
                    scale: 0.97,
                    y: -20,
                    filter: "blur(10px)",
                }}
                transition={{
                    duration: 1.1,
                    ease: [0.22, 1, 0.36, 1],
                }}
                >

                <p className="name-introducing">
                    And that someone is...
                </p>

                <div className="name-frame">

                    <motion.div
                    className="name-ring name-ring-one"
                    animate={{
                        rotate: 360,
                    }}
                    transition={{
                        duration: 18,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                    />

                    <motion.div
                    className="name-ring name-ring-two"
                    animate={{
                        rotate: -360,
                    }}
                    transition={{
                        duration: 25,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                    />

                    <div className="name-main-glow" />

                    <motion.h1
                    initial={{
                        opacity: 0,
                        scale: 0.8,
                        filter: "blur(12px)",
                    }}
                    animate={{
                        opacity: 1,
                        scale: 1,
                        filter: "blur(0px)",
                    }}
                    transition={{
                        delay: 0.5,
                        duration: 1.8,
                        ease: [0.16, 1, 0.3, 1],
                    }}
                    >
                    {birthdayData.name}
                    </motion.h1>

                    <motion.span
                    className="name-sparkle sparkle-one"
                    animate={{
                        opacity: [0.2, 1, 0.2],
                        scale: [0.7, 1.3, 0.7],
                    }}
                    transition={{
                        duration: 2,
                        repeat: Infinity,
                    }}
                    >
                    ✦
                    </motion.span>

                    <motion.span
                    className="name-sparkle sparkle-two"
                    animate={{
                        opacity: [1, 0.2, 1],
                        scale: [1.2, 0.7, 1.2],
                    }}
                    transition={{
                        duration: 2.4,
                        repeat: Infinity,
                    }}
                    >
                    ✧
                    </motion.span>

                    <motion.span
                    className="name-sparkle sparkle-three"
                    animate={{
                        opacity: [0.2, 1, 0.2],
                        scale: [0.6, 1.2, 0.6],
                    }}
                    transition={{
                        duration: 1.8,
                        repeat: Infinity,
                    }}
                    >
                    ✦
                    </motion.span>

                    <motion.span
                    className="name-sparkle sparkle-four"
                    animate={{
                        opacity: [1, 0.2, 1],
                        scale: [1.2, 0.6, 1.2],
                    }}
                    transition={{
                        duration: 2.2,
                        repeat: Infinity,
                    }}
                    >
                    ✧
                    </motion.span>

                </div>
                </motion.div>
            )}

            {/* ==============================
                STAGE 4 — TODAY
            ============================== */}

            {stage === 3 && (
                <motion.div
                key="today"
                className="name-stage"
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

                <div className="today-heart">
                    <motion.span
                    animate={{
                        scale: [1, 1.12, 1],
                    }}
                    transition={{
                        duration: 2,
                        repeat: Infinity,
                    }}
                    >
                    ♡
                    </motion.span>
                </div>

                <p className="today-label">
                    TODAY IS YOUR DAY
                </p>

                <div className="today-divider">
                    <span>🌸</span>
                    <i />
                    <span>🌸</span>
                </div>

                <p className="today-message">
                    And I hope this little corner
                    <br />
                    makes you smile. 💗
                </p>

                </motion.div>
            )}

            {/* ==============================
                STAGE 5 — FINAL
            ============================== */}

            {stage === 4 && (
                <motion.div
                key="final"
                className="name-stage name-final"
                initial={{
                    opacity: 0,
                    y: 25,
                    scale: 0.97,
                    filter: "blur(8px)",
                }}
                animate={{
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    filter: "blur(0px)",
                }}
                exit={{
                    opacity: 0,
                    y: -20,
                    filter: "blur(8px)",
                }}
                transition={{
                    duration: 1,
                    ease: [0.22, 1, 0.36, 1],
                }}
                >

                <motion.div
                    className="name-final-icon"
                    animate={{
                    y: [0, -8, 0],
                    rotate: [-3, 3, -3],
                    }}
                    transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                    }}
                >
                    🎀
                </motion.div>

                <p>
                    There's something waiting
                    <br />
                    just ahead...
                </p>

                <motion.button
                    className="name-continue"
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
                    delay: 0.45,
                    duration: 0.7,
                    ease: [0.22, 1, 0.36, 1],
                    }}
                    whileHover={{
                    scale: 1.05,
                    }}
                    whileTap={{
                    scale: 0.95,
                    }}
                >
                    <span>
                    Show me
                    </span>

                    <span>
                    →
                    </span>
                </motion.button>

                </motion.div>
            )}

        </AnimatePresence>

    </div>

      {/* Bottom message */}
      <motion.div
        className="name-footer"
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: 1,
        }}
        transition={{
          delay: 1,
          duration: 1,
        }}
      >
        ✦ made with a little extra care ✦
      </motion.div>

    </section>
  );
}

export default NameReveal;