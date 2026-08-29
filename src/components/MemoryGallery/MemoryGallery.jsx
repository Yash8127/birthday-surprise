import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import "./MemoryGallery.css";

const memories = [
  {
    id: 1,
    image: "/memories/memory1.jpg",
    title: "A little moment ♡",
    caption: "Some moments are small, but somehow stay with us.",
  },
  {
    id: 2,
    image: "/memories/memory2.jpg",
    title: "This one ✨",
    caption: "A memory worth keeping a little closer.",
  },
  {
    id: 3,
    image: "/memories/memory3.jpg",
    title: "Good times 💗",
    caption: "Because the best memories are the ones that make you smile.",
  },
  {
    id: 4,
    image: "/memories/memory4.jpg",
    title: "Another favorite ♡",
    caption: "Just one of those moments I wouldn't want to forget.",
  },
  {
    id: 5,
    image: "/memories/memory5.jpg",
    title: "Keep this one ✨",
    caption: "A tiny snapshot of a beautiful memory.",
  },
  {
    id: 6,
    image: "/memories/memory6.jpg",
    title: "And this... 💕",
    caption: "Maybe someday we'll look back and smile at all of this.",
  },
];

const SLIDE_DURATION = 4800;

function MemoryGallery({ onComplete }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);

  const touchStartX = useRef(null);

  const currentMemory = memories[currentIndex];

  /* =========================================
     NEXT
  ========================================= */

  const nextMemory = () => {
    if (currentIndex === memories.length - 1) {
      return;
    }

    setDirection(1);
    setCurrentIndex((previous) => previous + 1);
  };

  /* =========================================
     PREVIOUS
  ========================================= */

  const previousMemory = () => {
    if (currentIndex === 0) {
      return;
    }

    setDirection(-1);
    setCurrentIndex((previous) => previous - 1);
  };

  /* =========================================
     GO TO SLIDE
  ========================================= */

  const goToMemory = (index) => {
    if (index === currentIndex) return;

    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };

  /* =========================================
     AUTOMATIC SLIDESHOW
  ========================================= */

  useEffect(() => {
    if (isPaused) return;

    if (currentIndex === memories.length - 1) {
      return;
    }

    const timer = setTimeout(() => {
      setDirection(1);
      setCurrentIndex((previous) => previous + 1);
    }, SLIDE_DURATION);

    return () => clearTimeout(timer);
  }, [currentIndex, isPaused]);

  /* =========================================
     TOUCH / SWIPE
  ========================================= */

  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return;

    const endX = event.changedTouches[0].clientX;

    const difference =
      touchStartX.current - endX;

    touchStartX.current = null;

    if (Math.abs(difference) < 50) {
      return;
    }

    if (difference > 0) {
      nextMemory();
    } else {
      previousMemory();
    }
  };

  /* =========================================
     ANIMATION
  ========================================= */

  const imageVariants = {
    enter: (slideDirection) => ({
      opacity: 0,
      scale: 1.08,
      x: slideDirection > 0 ? 35 : -35,
    }),

    center: {
      opacity: 1,
      scale: 1,
      x: 0,
    },

    exit: (slideDirection) => ({
      opacity: 0,
      scale: 0.98,
      x: slideDirection > 0 ? -35 : 35,
    }),
  };

  return (
    <section className="memory-gallery">

      {/* =====================================
          AMBIENT BACKGROUND
      ===================================== */}

      <div className="memory-ambient memory-ambient-one" />
      <div className="memory-ambient memory-ambient-two" />

      <div className="memory-particles">
        {Array.from({ length: 35 }).map((_, index) => (
          <span
            key={index}
            style={{
              left: `${(index * 37) % 100}%`,
              top: `${(index * 59) % 100}%`,
              animationDelay: `${(index % 7) * 0.5}s`,
              animationDuration: `${3 + (index % 4)}s`,
            }}
          />
        ))}
      </div>

      {/* =====================================
          TOP BAR
      ===================================== */}

      <div className="memory-topbar">

        <div className="memory-brand">
          <span className="memory-brand-dot" />
          A LITTLE MEMORY FILM
        </div>

        <div className="memory-counter">
          <span>
            {String(currentIndex + 1).padStart(2, "0")}
          </span>

          <i>/</i>

          <span>
            {String(memories.length).padStart(2, "0")}
          </span>
        </div>

      </div>

      {/* =====================================
          MAIN STAGE
      ===================================== */}

      <div
        className="memory-film"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >

        <AnimatePresence
          initial={false}
          custom={direction}
          mode="wait"
        >
          <motion.div
            key={currentMemory.id}
            className="memory-scene"
            custom={direction}
            variants={imageVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              duration: 1.1,
              ease: [0.22, 1, 0.36, 1],
            }}
          >

            <img
              src={currentMemory.image}
              alt={currentMemory.title}
              className="memory-image"
            />

            <div className="memory-image-dark" />

            <div className="memory-image-vignette" />

          </motion.div>
        </AnimatePresence>


        {/* =================================
            CENTER DECORATION
        ================================= */}

        <div className="memory-center-mark">
          <span>✦</span>
        </div>


        {/* =================================
            TEXT
        ================================= */}

        <div className="memory-copy">

          <AnimatePresence mode="wait">

            <motion.div
              key={`copy-${currentMemory.id}`}
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                y: -15,
              }}
              transition={{
                delay: 0.35,
                duration: 0.7,
              }}
            >

              <span className="memory-copy-small">
                A MOMENT WORTH KEEPING
              </span>

              <h1>
                {currentMemory.title}
              </h1>

              <p>
                {currentMemory.caption}
              </p>

            </motion.div>

          </AnimatePresence>

        </div>

      </div>


      {/* =====================================
          BOTTOM CONTROLS
      ===================================== */}

      <div className="memory-bottom">

        {/* Progress */}

        <div className="memory-progress">

          <div
            className={
              isPaused
                ? "memory-progress-fill paused"
                : "memory-progress-fill"
            }
            key={`${currentIndex}-${isPaused}`}
          />

        </div>


        {/* Navigation */}

        <div className="memory-controls">

          <button
            className="memory-control-arrow"
            onClick={previousMemory}
            disabled={currentIndex === 0}
            aria-label="Previous memory"
          >
            ←
          </button>


          <div className="memory-numbers">

            {memories.map((memory, index) => (
              <button
                key={memory.id}
                className={
                  index === currentIndex
                    ? "memory-number active"
                    : "memory-number"
                }
                onClick={() => goToMemory(index)}
              >
                {String(index + 1).padStart(2, "0")}
              </button>
            ))}

          </div>


          {currentIndex < memories.length - 1 ? (

            <button
              className="memory-control-arrow"
              onClick={nextMemory}
              aria-label="Next memory"
            >
              →
            </button>

          ) : (

            <button
              className="memory-next-button"
              onClick={onComplete}
            >
              <span>There's more</span>
              <span>→</span>
            </button>

          )}

        </div>


        {/* Hint */}

        <div className="memory-bottom-hint">

          {currentIndex === memories.length - 1
            ? "the last little memory ♡"
            : isPaused
              ? "paused"
              : "memories are playing automatically"}

        </div>

      </div>


      {/* =====================================
          FOOTER
      ===================================== */}

      <div className="memory-footer">
        made with a little extra care ♡
      </div>

    </section>
  );
}

export default MemoryGallery;