import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import "./FinalSurprise.css";

function FinalSurprise({ onComplete }) {
  const [opened, setOpened] = useState(false);

  const openGift = () => {
    setOpened(true);
  };

  return (
    <section className="final-surprise">

      {/* =====================================================
          BACKGROUND
      ===================================================== */}

      <div className="fs-orb fs-orb-left" />
      <div className="fs-orb fs-orb-right" />

      <div className="fs-stars">
        {Array.from({ length: 36 }).map((_, index) => (
          <span
            key={index}
            style={{
              left: `${(index * 37) % 100}%`,
              top: `${(index * 61) % 100}%`,
              animationDelay: `${(index % 9) * 0.35}s`,
              animationDuration: `${3 + (index % 4)}s`,
            }}
          />
        ))}
      </div>


      {/* =====================================================
          FIXED HEADER
          The anchor stays centered.
          Only the text animates vertically.
      ===================================================== */}

      <div className="fs-header-anchor">

        <motion.div
          className="fs-header"

          initial={{
            opacity: 0,
            y: -15,
          }}

          animate={{
            opacity: 1,
            y: 0,
          }}

          transition={{
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
        >

          <span className="fs-header-line" />

          <span className="fs-header-dot" />

          <span>
            ONE LAST LITTLE SURPRISE
          </span>

          <span className="fs-header-heart">
            ♡
          </span>

          <span className="fs-header-line" />

        </motion.div>

      </div>


      {/* =====================================================
          BEFORE OPENING THE GIFT
      ===================================================== */}

      <AnimatePresence mode="wait">

        {!opened && (

          <motion.div
            className="fs-opening"

            initial={{
              opacity: 0,
              scale: 0.97,
            }}

            animate={{
              opacity: 1,
              scale: 1,
            }}

            exit={{
              opacity: 0,
              scale: 1.03,
            }}

            transition={{
              duration: 0.65,
              ease: [0.22, 1, 0.36, 1],
            }}
          >

            {/* Small introduction */}

            <motion.p
              className="fs-opening-small"

              initial={{
                opacity: 0,
                y: 15,
              }}

              animate={{
                opacity: 1,
                y: 0,
              }}

              transition={{
                delay: 0.15,
                duration: 0.6,
              }}
            >
              Okay... you made it this far.
            </motion.p>


            {/* Main heading */}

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
                delay: 0.25,
                duration: 0.75,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              But I saved
              <br />
              <em>one little thing.</em>
            </motion.h1>


            {/* Description */}

            <motion.p
              className="fs-opening-description"

              initial={{
                opacity: 0,
              }}

              animate={{
                opacity: 1,
              }}

              transition={{
                delay: 0.45,
                duration: 0.6,
              }}
            >
              And somehow, I think you'll like this one.
            </motion.p>


            {/* =================================================
                GIFT
            ================================================= */}

            <motion.button
              type="button"

              className="fs-gift-area"

              onClick={openGift}

              aria-label="Open your surprise"

              whileHover={{
                scale: 1.04,
              }}

              whileTap={{
                scale: 0.96,
              }}
            >

              {/* Gift itself */}

              <motion.div
                className="fs-gift"

                animate={{
                  y: [0, -7, 0],
                  rotate: [0, -1, 1, 0],
                }}

                transition={{
                  duration: 3.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >

                {/* Bow */}

                <div className="fs-bow">
                  <span />
                  <span />
                  <i />
                </div>


                {/* Lid */}

                <div className="fs-gift-lid">
                  <div className="fs-ribbon-horizontal" />
                </div>


                {/* Body */}

                <div className="fs-gift-body">

                  <div className="fs-ribbon-vertical" />

                  <div className="fs-gift-heart">
                    ♡
                  </div>

                </div>

              </motion.div>


              {/* Gift sparkles */}

              <span className="fs-gift-spark fs-spark-1">
                ✦
              </span>

              <span className="fs-gift-spark fs-spark-2">
                ✧
              </span>

              <span className="fs-gift-spark fs-spark-3">
                ♡
              </span>

            </motion.button>


            {/* Open button */}

            <motion.button
              type="button"

              className="fs-open-button"

              onClick={openGift}

              whileHover={{
                y: -2,

                boxShadow:
                  "0 15px 45px rgba(222, 90, 174, 0.28)",
              }}

              whileTap={{
                scale: 0.97,
              }}
            >

              <span>
                Open your surprise
              </span>

              <span>
                →
              </span>

            </motion.button>


            {/* Hint */}

            <motion.p
              className="fs-opening-hint"

              initial={{
                opacity: 0,
              }}

              animate={{
                opacity: 1,
              }}

              transition={{
                delay: 0.8,
              }}
            >
              go on... I promise it's cute ♡
            </motion.p>

          </motion.div>

        )}

      </AnimatePresence>


      {/* =====================================================
          AFTER OPENING
      ===================================================== */}

      <AnimatePresence>

        {opened && (

          <motion.div
            className="fs-reveal"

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


            {/* =================================================
                PARTICLE BURST
            ================================================= */}

            <div className="fs-burst">

              {Array.from({ length: 26 }).map((_, index) => (

                <span
                  key={index}

                  style={{
                    "--angle": `${index * (360 / 26)}deg`,
                    "--delay": `${index * 0.035}s`,
                  }}
                >
                  {index % 4 === 0 ? "♡" : "✦"}
                </span>

              ))}

            </div>


            {/* =================================================
                MAIN CONTENT
            ================================================= */}

            <div className="fs-main">


              {/* =================================================
                  ICE CREAM FIXED SLOT

                  IMPORTANT:
                  The slot controls the grid position.
                  The animated wrapper cannot move the column.
              ================================================= */}

              <div className="fs-icecream-slot">

                <motion.div
                  className="fs-icecream-wrapper"

                  initial={{
                    opacity: 0,
                    scale: 0.88,
                  }}

                  animate={{
                    opacity: 1,
                    scale: 1,
                  }}

                  transition={{
                    delay: 0.25,
                    duration: 1,

                    ease: [
                      0.22,
                      1,
                      0.36,
                      1,
                    ],
                  }}
                >


                  {/* Glow */}

                  <div className="fs-image-glow" />


                  {/* Image */}

                  <div className="fs-image-frame">

                    <img
                      src="/icecream-surprise.png"

                      alt="A delicious ice cream surprise"

                      className="fs-icecream-image"
                    />

                  </div>


                  {/* =================================================
                      FLOATING HEART
                  ================================================= */}

                  <motion.span
                    className="fs-floating fs-floating-heart"

                    animate={{
                      y: [0, -15, 0],
                      rotate: [-5, 5, -5],
                    }}

                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    ♡
                  </motion.span>


                  {/* =================================================
                      FLOATING STAR
                  ================================================= */}

                  <motion.span
                    className="fs-floating fs-floating-star"

                    animate={{
                      y: [0, -10, 0],
                      rotate: [0, 20, 0],
                    }}

                    transition={{
                      duration: 2.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    ✦
                  </motion.span>


                  {/* =================================================
                      FLOATING SPARK
                  ================================================= */}

                  <motion.span
                    className="fs-floating fs-floating-spark"

                    animate={{
                      scale: [
                        0.8,
                        1.2,
                        0.8,
                      ],

                      opacity: [
                        0.35,
                        1,
                        0.35,
                      ],
                    }}

                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    ✧
                  </motion.span>

                </motion.div>

              </div>


              {/* =================================================
                  TEXT SIDE
              ================================================= */}

              <motion.div
                className="fs-content"

                initial={{
                  opacity: 0,
                  x: 45,
                }}

                animate={{
                  opacity: 1,
                  x: 0,
                }}

                transition={{
                  delay: 0.55,
                  duration: 0.9,

                  ease: [
                    0.22,
                    1,
                    0.36,
                    1,
                  ],
                }}
              >


                {/* Label */}

                <div className="fs-content-label">

                  <span>
                    ✦
                  </span>

                  <span>
                    OF COURSE IT HAD TO BE THIS
                  </span>

                  <span>
                    ✦
                  </span>

                </div>


                {/* Heading */}

                <h2>
                  A little extra
                  <br />

                  <em>
                    sweetness.
                  </em>

                  <span className="fs-heading-heart">
                    ♡
                  </span>
                </h2>


                {/* Divider */}

                <div className="fs-divider">

                  <span />

                  <i>
                    ♡
                  </i>

                  <span />

                </div>


                {/* Main message */}

                <p className="fs-message">
                  Because every birthday deserves
                  <br className="fs-desktop-break" />
                  something sweet.
                </p>


                {/* Personal message */}

                <p className="fs-personal">
                  And you definitely deserve
                  <br className="fs-desktop-break" />
                  a little more sweetness. 🍦
                </p>


                {/* =================================================
                    MINI ICONS
                ================================================= */}

                <div className="fs-icons">

                  <div>
                    <span>
                      ♡
                    </span>
                  </div>

                  <div className="fs-icon-main">
                    <span>
                      🍦
                    </span>
                  </div>

                  <div>
                    <span>
                      ✦
                    </span>
                  </div>

                </div>


                {/* =================================================
                    NEXT BUTTON
                ================================================= */}

                <motion.button
                  type="button"

                  className="fs-final-button"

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
                    delay: 1.25,
                    duration: 0.7,
                  }}

                  whileHover={{
                    scale: 1.035,
                    y: -2,
                  }}

                  whileTap={{
                    scale: 0.97,
                  }}
                >

                  <span>
                    One last thing
                  </span>

                  <span>
                    →
                  </span>

                </motion.button>

              </motion.div>

            </div>

          </motion.div>

        )}

      </AnimatePresence>


      {/* =====================================================
          FOOTER
      ===================================================== */}

      <div className="fs-footer">
        made with code, care & a little sweetness ♡
      </div>

    </section>
  );
}

export default FinalSurprise;