import { useProgress } from '@react-three/drei';
import { motion, AnimatePresence } from 'framer-motion';
import './LoadingScreen.css';

/**
 * Fullscreen loading overlay with a neon progress bar.
 * Progress is driven by drei's useProgress, which tracks
 * the GLB model and environment texture downloads.
 */
export default function LoadingScreen() {
  const { progress, active } = useProgress();
  const done = !active && progress >= 100;

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="loading-screen"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
        >
          <div className="loading-logo">EVA-X</div>
          <div className="loading-label">INITIALIZING SUIT SYSTEMS</div>
          <div className="loading-bar-track">
            <motion.div
              className="loading-bar-fill"
              animate={{ width: `${progress}%` }}
              transition={{ ease: 'easeOut' }}
            />
          </div>
          <div className="loading-percent">{Math.round(progress)}%</div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
