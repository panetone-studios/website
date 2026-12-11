export const artboard = { width: 911, height: 792 };
export const pieceWidth = 106;
export const launchGrid = { columns: 2, rows: 3 };
export const logoColors = ['cyan', 'cyan', 'magenta', 'magenta', 'yellow'];

// Release the bottom row first so its first bounce has room before the others land.
export const launchSlots = [
  { column: 0, row: 0, releaseStep: 14, spin: -0.075, fallSpeed: 0 },
  { column: 0, row: 1, releaseStep: 9, spin: 0.06, fallSpeed: 0 },
  { column: 0, row: 2, releaseStep: 0, spin: 0.035, fallSpeed: 3 },
  { column: 1, row: 0, releaseStep: 14, spin: 0.075, fallSpeed: 0 },
  { column: 1, row: 1, releaseStep: 9, spin: -0.055, fallSpeed: 0 },
];

export const arena = {
  // Leave room for the transparent artboard edges and the rotated button.
  wallInset: 20,
  wallThickness: 32,
  resizeTolerance: 0.5,
  releaseTolerancePx: 1,
};

export const physics = {
  timing: {
    stepsPerSecond: 60,
    maxCatchUpSteps: 4,
    stepToleranceMs: 0.001,
  },
  body: {
    width: 91,
    height: 73,
    cornerRadius: 12,
    restitution: 0.55,
    friction: 0.08,
    frictionAir: 0.018,
  },
  sweep: {
    minimumTravel: 0.5,
    rayWidth: 2,
    baseKick: 14,
    kickPerUnit: 0.32,
    maxKick: 29,
    sidewaysLift: 4,
    maxHorizontalSpeed: 32,
    maxVerticalSpeed: 24,
    spinLeverArm: 45,
    centerHitSpin: 0.3,
    angularKick: 0.25,
    maxAngularSpeed: 0.28,
  },
};

export const biteSound = {
  durationSeconds: 0.12,
  crunch: {
    previousSampleWeight: 0.72,
    attackSeconds: 0.002,
    decaySeconds: 0.012,
    gain: 0.09,
    echoes: [
      { atSeconds: 0.026, decaySeconds: 0.007, amplitude: 0.6 },
      { atSeconds: 0.049, decaySeconds: 0.01, amplitude: 0.3 },
    ],
  },
  thump: {
    frequencyHz: 170,
    decaySeconds: 0.016,
    gain: 0.035,
  },
};
