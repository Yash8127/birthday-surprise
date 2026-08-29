import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import birthdayData from "../../data/birthdayData";
import "./LetterReveal.css";

function LetterReveal({ onComplete }) {
  const [opened, setOpened] = useState(false);
  const [showLetter, setShowLetter] = useState(false);
  const [visibleLines, setVisibleLines] = useState(0);

  const { letter } = birthdayData;

  const openLetter = () => {
    setOpened(true);

    // Let the envelope opening animation finish
    setTimeout(() => {
      setShowLetter(true);
    }, 900);
  };

  useEffect(() => {
    if (!showLetter) return;

    if (visibleLines < letter.lines.length) {
      const timer = setTimeout(() => {
        setVisibleLines((prev) => prev + 1);
      }, 900);

      return () => clearTimeout(timer);
    }
  }, [showLetter, visibleLines, letter.lines.length]);

  const letterFinished =
    showLetter && visibleLines === letter.lines.length;

  return (
    <section className="letter-reveal">

      {/* =========================================
          BACKGROUND
      ========================================= */}

      <div className="letter-glow letter-glow-one" />
      <div className="letter-glow letter-glow-two" />

      <div className="letter-stars">
        {Array.from({ length: 35 }).map((_, index) => (
          <span
            key={index}
            style={{
              left: `${(index * 31) % 100}%`,
              top: `${(index * 47) % 100}%`,
              animationDelay: `${(index % 7) * 0.6}s`,
              animationDuration: `${3 + (index % 4)}s`,
            }}
          />
        ))}
      </div>

      <div className="letter-content">

        <AnimatePresence mode="wait">

          {/* =====================================
              INTRO
          ===================================== */}

          {!opened && (
            <motion.div
              key="letter-intro"
              className="letter-intro"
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
                y: -20,
                filter: "blur(8px)",
              }}
              transition={{
                duration: 1,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <motion.div
                className="moon"
                animate={{
                  y: [0, -7, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                🌙
              </motion.div>

              <motion.p
                className="letter-kicker"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.35 }}
              >
                OKAY...
              </motion.p>

              <motion.h1
                initial={{
                  opacity: 0,
                  y: 15,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  delay: 0.55,
                  duration: 0.8,
                }}
              >
                One last thing.
              </motion.h1>

              <motion.div
                className="envelope-wrapper"
                initial={{
                  opacity: 0,
                  scale: 0.8,
                  y: 25,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  y: 0,
                }}
                transition={{
                  delay: 0.8,
                  duration: 0.9,
                  type: "spring",
                  stiffness: 90,
                }}
              >
                <motion.button
                  className="envelope-button"
                  onClick={openLetter}
                  whileHover={{
                    scale: 1.04,
                    y: -5,
                  }}
                  whileTap={{
                    scale: 0.96,
                  }}
                  aria-label="Open the letter"
                >
                  <div className="envelope">

                    {/* Letter hidden inside */}
                    <div className="envelope-paper">
                      <span>♡</span>
                    </div>

                    {/* Envelope body */}
                    <div className="envelope-body">
                      <div className="envelope-heart">
                        ♡
                      </div>
                    </div>

                    {/* Flap */}
                    <motion.div
                      className="envelope-flap"
                      animate={
                        opened
                          ? {
                              rotateX: 180,
                            }
                          : {
                              rotateX: 0,
                            }
                      }
                      transition={{
                        duration: 0.8,
                        ease: [0.65, 0, 0.35, 1],
                      }}
                    />

                  </div>
                </motion.button>
              </motion.div>

              <motion.p
                className="open-caption"
                initial={{
                  opacity: 0,
                  y: 10,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  delay: 1.3,
                }}
              >
                Open this little letter ♡
              </motion.p>

              <motion.button
                className="open-letter-button"
                onClick={openLetter}
                whileHover={{
                  scale: 1.05,
                }}
                whileTap={{
                  scale: 0.95,
                }}
              >
                <span>Open it</span>
                <span>→</span>
              </motion.button>
            </motion.div>
          )}

          {/* =====================================
              LETTER
          ===================================== */}

          {opened && (
            <motion.div
              key="letter-open"
              className="letter-stage"
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              transition={{
                duration: 0.7,
              }}
            >

              {/* Sparkles */}
              <div className="letter-sparkles">
                <span>✦</span>
                <span>✧</span>
                <span>♡</span>
                <span>✦</span>
              </div>

              {/* Envelope behind the letter */}
              <motion.div
                className="opened-envelope"
                initial={{
                  scale: 1,
                  opacity: 1,
                }}
                animate={{
                  scale: 0.8,
                  opacity: 0,
                  y: 80,
                }}
                transition={{
                  delay: 0.4,
                  duration: 0.8,
                }}
              >
                <div className="opened-envelope-body" />
              </motion.div>

              {/* Rising letter */}
              <AnimatePresence>
                {showLetter && (
                  <motion.div
                    className="letter-paper"
                    initial={{
                      opacity: 0,
                      y: 120,
                      scale: 0.85,
                      rotate: 1,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      scale: 1,
                      rotate: 0,
                    }}
                    transition={{
                      duration: 1.1,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >

                    <div className="paper-inner">

                      <div className="paper-top">
                        <span>♡</span>
                        <span className="paper-label">
                          A LITTLE LETTER
                        </span>
                        <span>♡</span>
                      </div>

                      <motion.h2
                        initial={{
                          opacity: 0,
                          y: 10,
                        }}
                        animate={{
                          opacity: 1,
                          y: 0,
                        }}
                        transition={{
                          delay: 0.5,
                        }}
                      >
                        {letter.greeting}
                      </motion.h2>

                      <div className="letter-lines">

                        {letter.lines.map((line, index) => (
                          <AnimatePresence
                            key={`${line}-${index}`}
                          >
                            {visibleLines > index && (
                              <motion.p
                                initial={{
                                  opacity: 0,
                                  y: 12,
                                  filter: "blur(5px)",
                                }}
                                animate={{
                                  opacity: 1,
                                  y: 0,
                                  filter: "blur(0px)",
                                }}
                                transition={{
                                  duration: 0.7,
                                }}
                              >
                                {line}
                              </motion.p>
                            )}
                          </AnimatePresence>
                        ))}

                      </div>

                      {letterFinished && (
                        <motion.div
                          className="letter-signature"
                          initial={{
                            opacity: 0,
                            y: 15,
                          }}
                          animate={{
                            opacity: 1,
                            y: 0,
                          }}
                          transition={{
                            duration: 0.8,
                          }}
                        >
                          <span>
                            {letter.signature}
                          </span>
                        </motion.div>
                      )}

                    </div>

                  </motion.div>
                )}
              </AnimatePresence>

              {/* Continue */}
              {letterFinished && (
                <motion.button
                  className="letter-continue"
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
                    delay: 0.8,
                  }}
                  whileHover={{
                    scale: 1.05,
                  }}
                  whileTap={{
                    scale: 0.95,
                  }}
                >
                  <span>Keep going</span>
                  <span>→</span>
                </motion.button>
              )}

            </motion.div>
          )}

        </AnimatePresence>

      </div>

      <div className="letter-footer">
        made with a little courage & a lot of care ♡
      </div>

    </section>
  );
}

export default LetterReveal;