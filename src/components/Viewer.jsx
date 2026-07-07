import { lazy, Suspense, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import './Viewer.css';

// Lazy-load the 3D scene (and with it the GLB model) so the initial
// page bundle stays small and the model streams in on demand.
const Scene = lazy(() => import('./three/Scene'));

const VIEW_BUTTONS = ['front', 'side', 'back', 'top'];

/**
 * Fullscreen interactive 3D viewer with camera presets,
 * wireframe / animation toggles, and a reset button.
 * `activeFeature` comes from the Features section and drives
 * camera focus + part highlighting.
 */
export default function Viewer({ activeFeature }) {
  // `view` is wrapped in an object so re-clicking the same button re-triggers.
  const [view, setView] = useState(null);
  const [wireframe, setWireframe] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const [animationsEnabled, setAnimationsEnabled] = useState(true);

  // Selecting a view preset pauses auto-rotation so the chosen
  // angle holds; it can be re-enabled with the Auto-Rotate toggle.
  const selectView = (name) => {
    setAutoRotate(false);
    setView({ name });
  };

  return (
    <section className="viewer" id="viewer">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [3, 1.8, 4], fov: 45 }}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
      >
        <Suspense fallback={null}>
          <Scene
            view={view}
            wireframe={wireframe}
            autoRotate={autoRotate && !activeFeature}
            animationsEnabled={animationsEnabled}
            activeFeature={activeFeature}
          />
        </Suspense>
      </Canvas>

      {/* HUD overlay: camera + display controls */}
      <div className="viewer-hud">
        <div className="viewer-hud-group">
          {VIEW_BUTTONS.map((name) => (
            <button
              key={name}
              className="neon-btn viewer-btn"
              onClick={() => selectView(name)}
            >
              {name}
            </button>
          ))}
          <button
            className="neon-btn viewer-btn"
            onClick={() => selectView('reset')}
          >
            ⟲ Reset
          </button>
        </div>
        <div className="viewer-hud-group">
          <button
            className={`neon-btn viewer-btn ${wireframe ? 'active' : ''}`}
            onClick={() => setWireframe((w) => !w)}
          >
            Wireframe
          </button>
          <button
            className={`neon-btn viewer-btn ${autoRotate ? 'active' : ''}`}
            onClick={() => setAutoRotate((r) => !r)}
          >
            Auto-Rotate
          </button>
          <button
            className={`neon-btn viewer-btn ${animationsEnabled ? 'active' : ''}`}
            onClick={() => setAnimationsEnabled((a) => !a)}
          >
            Animations
          </button>
        </div>
      </div>

      <div className="viewer-hint">DRAG TO ROTATE · SCROLL WHEEL TO ZOOM</div>
    </section>
  );
}
