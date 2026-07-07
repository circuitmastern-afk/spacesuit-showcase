/**
 * Feature definitions for the spacesuit.
 * `anchor` is a relative position within the model's bounding box
 * ([0..1] on each axis) so the highlight marker adapts to any GLB model.
 * `camera` is the spherical camera offset used when focusing the feature.
 */
export const FEATURES = [
  {
    id: 'oxygen',
    title: 'Oxygen System',
    description:
      'Closed-loop life support delivering up to 9 hours of breathable air with CO2 scrubbing and real-time flow telemetry.',
    anchor: [0.5, 0.62, 0.18],
    camera: { azimuth: Math.PI, polar: Math.PI / 2.2, distanceScale: 1.1 },
  },
  {
    id: 'hud',
    title: 'Helmet HUD',
    description:
      'Augmented-reality visor projecting navigation, biometrics, and mission objectives directly into the astronaut\u2019s field of view.',
    anchor: [0.5, 0.92, 0.7],
    camera: { azimuth: 0, polar: Math.PI / 2.6, distanceScale: 0.8 },
  },
  {
    id: 'thermal',
    title: 'Thermal Regulation',
    description:
      'Liquid-cooled garment layer maintaining core temperature across a swing from -150\u00b0C to +120\u00b0C.',
    anchor: [0.5, 0.5, 0.75],
    camera: { azimuth: Math.PI / 3, polar: Math.PI / 2, distanceScale: 1.0 },
  },
  {
    id: 'radiation',
    title: 'Radiation Protection',
    description:
      'Multi-layer shielding with hydrogenated polymers attenuating solar particle events and galactic cosmic rays.',
    anchor: [0.5, 0.68, 0.5],
    camera: { azimuth: -Math.PI / 3, polar: Math.PI / 2.1, distanceScale: 1.05 },
  },
  {
    id: 'mobility',
    title: 'Mobility Joints',
    description:
      'Constant-volume rotary bearings at shoulders, hips, and knees for near-1g freedom of movement at 4.3 psi.',
    anchor: [0.82, 0.55, 0.5],
    camera: { azimuth: Math.PI / 2, polar: Math.PI / 2, distanceScale: 0.9 },
  },
  {
    id: 'ai',
    title: 'AI Assistant',
    description:
      'Onboard neural co-pilot monitoring suit health, predicting consumable usage, and guiding EVA procedures hands-free.',
    anchor: [0.3, 0.75, 0.6],
    camera: { azimuth: -Math.PI / 5, polar: Math.PI / 2.4, distanceScale: 0.85 },
  },
];

/** Technical specification cards. */
export const SPECS = [
  { label: 'Weight', value: '58 kg', detail: 'Earth weight, fully loaded' },
  { label: 'Materials', value: 'Vectran / Ortho-Fabric', detail: '14-layer composite shell' },
  { label: 'Pressure', value: '4.3 psi', detail: 'Pure O2 operating pressure' },
  { label: 'Battery', value: '12 kWh', detail: 'Hot-swappable Li-S packs' },
  { label: 'Oxygen Duration', value: '9 hrs', detail: '+1 hr emergency reserve' },
  { label: 'Temperature Range', value: '-150\u00b0C to +120\u00b0C', detail: 'Full EVA thermal envelope' },
];

/** Design process timeline. */
export const TIMELINE = [
  { phase: 'Phase 01', title: 'Concept & Research', date: '2023 Q1', text: 'Requirements analysis, mobility studies, and material trade-offs against legacy EMU designs.' },
  { phase: 'Phase 02', title: 'Digital Prototyping', date: '2023 Q3', text: 'Full parametric CAD model, FEA pressure simulations, and virtual-reality fit checks.' },
  { phase: 'Phase 03', title: 'Soft-Goods Fabrication', date: '2024 Q1', text: 'Layup of the 14-layer thermal micrometeoroid garment and bladder pressure testing.' },
  { phase: 'Phase 04', title: 'Systems Integration', date: '2024 Q3', text: 'Life-support backpack, HUD electronics, and AI assistant integrated into the flight article.' },
  { phase: 'Phase 05', title: 'EVA Qualification', date: '2025 Q2', text: 'Vacuum chamber runs, neutral-buoyancy trials, and thermal cycling toward flight certification.' },
];
