import { biteSound } from '../constants/gameConfig.js';

function crunchEnvelope(time, { attackSeconds, decaySeconds, echoes }) {
  let decay = Math.exp(-time / decaySeconds);

  for (const echo of echoes) {
    decay += echo.amplitude * Math.exp(-Math.abs(time - echo.atSeconds) / echo.decaySeconds);
  }

  return Math.min(1, time / attackSeconds) * decay;
}

function makeCrunch(context) {
  const { crunch, thump, durationSeconds } = biteSound;
  const buffer = context.createBuffer(
    1,
    Math.round(context.sampleRate * durationSeconds),
    context.sampleRate,
  );
  const samples = buffer.getChannelData(0);
  let previousNoise = 0;

  for (let index = 0; index < samples.length; index++) {
    const time = index / context.sampleRate;
    const noise = Math.random() * 2 - 1;
    const crackle = noise - crunch.previousSampleWeight * previousNoise;
    const envelope = crunchEnvelope(time, crunch);
    const thumpSample = Math.sin(time * 2 * Math.PI * thump.frequencyHz) * Math.exp(-time / thump.decaySeconds);

    samples[index] = crackle * envelope * crunch.gain + thumpSample * thump.gain;
    previousNoise = noise;
  }

  return buffer;
}

export function createBiteSound() {
  let context;
  let crunch;
  let generation = 0;
  const active = new Set();

  function silence() {
    generation++;

    for (const source of active) {
      source.stop();
    }
    active.clear();
  }

  async function play() {
    const AudioContext = window.AudioContext ?? window.webkitAudioContext;
    const bite = generation;

    if (!AudioContext) {
      return;
    }

    try {
      context ??= new AudioContext();
      if (context.state !== 'running') {
        await context.resume();
      }

      if (bite !== generation || context.state !== 'running') {
        return;
      }

      crunch ??= makeCrunch(context);
      const source = context.createBufferSource();

      source.buffer = crunch;
      source.connect(context.destination);
      source.addEventListener('ended', () => {
        active.delete(source);
        source.disconnect();
      }, { once: true });

      source.start();
      active.add(source);
    } catch {
      // Audio permission or support must never prevent a bite.
    }
  }

  function dispose() {
    silence();
    context?.close().catch(() => {});
  }

  return { play, silence, dispose };
}
