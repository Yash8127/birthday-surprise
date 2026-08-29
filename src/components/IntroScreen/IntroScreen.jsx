import { motion } from "framer-motion";
import "./IntroScreen.css";

function IntroScreen({ onContinue }) {
  const stars = Array.from({ length: 55 });
  const petals = ["🌸", "🌷", "✿", "♡", "✦"];

  return (
    <section className="intro-screen">

      {/* Background atmosphere */}
      <div className="intro-orb intro-orb-one" />
      <div className="intro-orb intro-orb-two" />
      <div className="intro-orb intro-orb-three" />

      {/* Stars */}
      <div className="intro-stars">
        {stars.map((_, index) => (
          <span
            key={index}
            className="intro-star"
            style={{
              left: `${(index * 37.7) % 100}%`,
              top: `${(index * 61.3) % 100}%`,
              animationDelay: `${(index % 8) * 0.45}s`,
              animationDuration: `${3 + (index % 5)}s`,
            }}
          />
        ))}
      </div>

      {/* Floating petals */}
      <div className="intro-petals">
        {Array.from({ length: 14 }).map((_, index) => (
          <motion.span
            key={index}
            className="intro-petal"
            style={{
              left: `${(index * 23.5) % 100}%`,
              animationDelay: `${index * 0.8}s`,
            }}
            animate={{
              y: [0, -120, -250],
              x: [0, index % 2 === 0 ? 35 : -35, index % 2 === 0 ? -15 : 20],
              rotate: [0, 90, 180],
              opacity: [0, 0.8, 0],
            }}
            transition={{
              duration: 8 + (index % 4),
              repeat: Infinity,
              ease: "easeInOut",
              delay: index * 0.3,
            }}
          >
            {petals[index % petals.length]}
          </motion.span>
        ))}
      </div>

      {/* Main content */}
      <div className="intro-content">

        {/* Tiny top label */}
        <motion.div
          className="intro-label"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            delay: 0.4,
          }}
        >
          <span>✦</span>
          A LITTLE SURPRISE
          <span>✦</span>
        </motion.div>

        {/* Main glass card */}
        <motion.div
          className="intro-card"
          initial={{
            opacity: 0,
            y: 60,
            scale: 0.94,
          }}
          animate={{
            opacity: 1,
            y: 0,
            scale: 1,
          }}
          transition={{
            duration: 1.1,
            delay: 0.2,
            ease: [0.22, 1, 0.36, 1],
          }}
        >

          {/* Decorative corner */}
          <div className="card-corner card-corner-top" />
          <div className="card-corner card-corner-bottom" />

          {/* Heart */}
          <motion.div
            className="intro-heart-wrapper"
            animate={{
              scale: [1, 1.08, 1],
            }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <div className="heart-aura" />
            <div className="intro-heart">♡</div>
          </motion.div>

          {/* Greeting */}
          <motion.p
            className="intro-greeting"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              delay: 1.1,
              duration: 0.8,
            }}
          >
            Hey you...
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
              delay: 1.3,
              duration: 0.9,
            }}
          >
            I made something
            <br />
            <span>just for you.</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            className="intro-description"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              delay: 1.7,
              duration: 0.8,
            }}
          >
            It's a tiny little corner of the internet,
            <br />
            made with a lot of care. 🌷
          </motion.p>

          {/* Button */}
          <motion.button
            className="intro-button"
            onClick={onContinue}
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 2.1,
              duration: 0.8,
            }}
            whileHover={{
              scale: 1.045,
            }}
            whileTap={{
              scale: 0.96,
            }}
          >
            <span className="button-shine" />

            <span>Open your surprise</span>

            <span className="button-icon">
              →
            </span>
          </motion.button>

          {/* Hint */}
          <motion.div
            className="intro-hint"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              delay: 2.8,
              duration: 1,
            }}
          >
            tap to begin
            <span>✦</span>
          </motion.div>

        </motion.div>

        {/* Bottom text */}
        <motion.p
          className="intro-footer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            delay: 3,
            duration: 1,
          }}
        >
          crafted with code <span>♡</span> & a little bit of magic
        </motion.p>

      </div>
    </section>
  );
}

export default IntroScreen;