import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import "./TerminalScreen.css";

const terminalLines = [
  {
    text: "C:\\birthday> ./birthday.exe",
    type: "command",
  },
  {
    text: "Initializing something special...",
    type: "system",
  },
  {
    text: "✓ happiness loaded",
    type: "success",
  },
  {
    text: "✓ memories loaded",
    type: "success",
  },
  {
    text: "✓ smiles loaded",
    type: "success",
  },
  {
    text: "✓ birthday mode activated",
    type: "success",
  },
];

function TerminalScreen({ onComplete }) {
  const [visibleCount, setVisibleCount] = useState(0);
  const [showReady, setShowReady] = useState(false);

  /*
   * Reveal terminal lines one by one.
   */
  useEffect(() => {
    if (visibleCount >= terminalLines.length) {
      const readyTimer = setTimeout(() => {
        setShowReady(true);
      }, 800);

      return () => clearTimeout(readyTimer);
    }

    const timer = setTimeout(() => {
      setVisibleCount((count) => count + 1);
    }, 650);

    return () => clearTimeout(timer);
  }, [visibleCount]);

  const progress = Math.min(
    Math.round(
      (visibleCount / terminalLines.length) * 100
    ),
    100
  );

  return (
    <section className="terminal-screen">

      {/* Background glow */}
      <div className="terminal-glow terminal-glow-one" />
      <div className="terminal-glow terminal-glow-two" />

      {/* Background particles */}
      <div className="terminal-particles">
        {Array.from({ length: 25 }).map((_, index) => (
          <span
            key={index}
            style={{
              left: `${(index * 43) % 100}%`,
              top: `${(index * 67) % 100}%`,
              animationDelay: `${(index % 7) * 0.5}s`,
            }}
          />
        ))}
      </div>

      <motion.div
        className="terminal-content"
        initial={{
          opacity: 0,
          scale: 0.94,
          y: 30,
        }}
        animate={{
          opacity: 1,
          scale: 1,
          y: 0,
        }}
        transition={{
          duration: 0.9,
          ease: [0.22, 1, 0.36, 1],
        }}
      >

        {/* Label */}
        <div className="terminal-label">
          <span className="label-dot" />

          PRIVATE BIRTHDAY SYSTEM

          <span className="label-heart">
            ♡
          </span>
        </div>

        {/* Terminal */}
        <div className="terminal-window">

          {/* Header */}
          <div className="terminal-topbar">

            <div className="terminal-controls">
              <span className="terminal-control close" />
              <span className="terminal-control minimize" />
              <span className="terminal-control maximize" />
            </div>

            <div className="terminal-title">
              <span>♡</span>
              birthday.exe
            </div>

            <div className="terminal-status">
              <span />
              online
            </div>

          </div>

          {/* Body */}
          <div className="terminal-body">

            {/* Command */}
            <div className="terminal-welcome">

              <span className="terminal-prompt">
                C:\birthday&gt;
              </span>

              <span className="terminal-command">
                ./birthday.exe
              </span>

            </div>

            <div className="terminal-divider">
              ─────────────────────────────────────
            </div>

            {/* Lines */}
            <div className="terminal-output">

              {terminalLines
                .slice(0, visibleCount)
                .map((line, index) => (
                  <motion.div
                    key={line.text}
                    className={`terminal-line ${line.type}`}
                    initial={{
                      opacity: 0,
                      x: -15,
                    }}
                    animate={{
                      opacity: 1,
                      x: 0,
                    }}
                    transition={{
                      duration: 0.35,
                    }}
                  >
                    {line.text}

                    {index === visibleCount - 1 &&
                      visibleCount < terminalLines.length && (
                        <span className="typing-cursor" />
                      )}
                  </motion.div>
                ))}

            </div>

            {/* Progress */}
            <div className="terminal-progress-section">

              <div className="progress-header">
                <span>
                  Preparing your surprise
                </span>

                <span>
                  {progress}%
                </span>
              </div>

              <div className="progress-track">

                <motion.div
                  className="progress-fill"
                  animate={{
                    width: `${progress}%`,
                  }}
                  transition={{
                    duration: 0.5,
                    ease: "easeOut",
                  }}
                />

              </div>

            </div>

            {/* Ready */}
            {showReady && (
              <motion.div
                className="system-ready"
                initial={{
                  opacity: 0,
                  y: 15,
                  scale: 0.96,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                }}
                transition={{
                  duration: 0.7,
                }}
              >

                <div className="ready-icon">
                  ♡
                </div>

                <div className="ready-text">

                  <span>
                    SYSTEM READY
                  </span>

                  <small>
                    Something special is waiting...
                  </small>

                </div>

              </motion.div>
            )}

          </div>

          {/* Footer */}
          <div className="terminal-footer">

            <span>
              <span className="footer-green">
                ●
              </span>

              secure connection
            </span>

            <span>
              birthday.exe v1.0
            </span>

          </div>

        </div>

        {/* Continue */}
        {showReady && (
          <motion.button
            className="terminal-continue"
            onClick={onComplete}
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 0.3,
              duration: 0.7,
            }}
            whileHover={{
              scale: 1.05,
            }}
            whileTap={{
              scale: 0.96,
            }}
          >

            <span>
              Continue the surprise
            </span>

            <span className="continue-arrow">
              →
            </span>

          </motion.button>
        )}

        {/* Small note */}
        <motion.p
          className="terminal-footer-note"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          Don't worry... no actual hacking involved. 😌
        </motion.p>

      </motion.div>

    </section>
  );
}

export default TerminalScreen;