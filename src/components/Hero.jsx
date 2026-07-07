import { motion } from 'framer-motion';
import './Hero.css';

/** Hero section with animated headline and a scroll-to-viewer CTA. */
export default function Hero() {
  const scrollToViewer = () => {
    document.getElementById('viewer')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero" id="hero">
      <div className="hero-grid-bg" aria-hidden="true" />
      <motion.p
        className="hero-kicker"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.8 }}
      >
        PROJECT EVA-X // CUSTOM SPACESUIT PROGRAM
      </motion.p>
      <motion.h1
        className="hero-title"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.9 }}
      >
        Next Generation
        <br />
        <span>EVA Spacesuit</span>
      </motion.h1>
      <motion.p
        className="hero-subtitle"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.9 }}
      >
        A custom-engineered extravehicular activity suit combining advanced
        life support, AI-assisted operations, and unmatched mobility for the
        next era of human space exploration.
      </motion.p>
      <motion.button
        className="neon-btn hero-cta"
        onClick={scrollToViewer}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.8 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.97 }}
      >
        Explore the Suit ↓
      </motion.button>
    </section>
  );
}
