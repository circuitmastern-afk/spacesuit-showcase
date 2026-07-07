import { useState, useCallback } from 'react';
import LoadingScreen from './components/LoadingScreen';
import Hero from './components/Hero';
import Viewer from './components/Viewer';
import Features from './components/Features';
import Specs from './components/Specs';
import Timeline from './components/Timeline';
import Gallery from './components/Gallery';
import Contact from './components/Contact';

/**
 * Page layout. `activeFeature` links the Features section to the
 * 3D viewer: selecting a feature scrolls back to the viewer and
 * focuses the camera on the corresponding suit component.
 */
export default function App() {
  const [activeFeature, setActiveFeature] = useState(null);

  const handleFeatureSelect = useCallback((feature) => {
    setActiveFeature(feature);
    if (feature) {
      document.getElementById('viewer')?.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <>
      <LoadingScreen />
      <main>
        <Hero />
        <Viewer activeFeature={activeFeature} />
        <Features activeFeature={activeFeature} onSelect={handleFeatureSelect} />
        <Specs />
        <Timeline />
        <Gallery />
        <Contact />
      </main>
    </>
  );
}
