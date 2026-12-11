import Matter from 'matter-js';
import { arena, launchSlots, physics } from '../constants/gameConfig.js';

const { Bodies, Body, Composite, Engine, Query, Sleeping } = Matter;
const { wallInset, wallThickness, resizeTolerance } = arena;
const { timing, body: bodyConfig, sweep: sweepConfig } = physics;
const step = 1000 / timing.stepsPerSecond;

function clamp(value, limit) {
  return Math.max(-limit, Math.min(limit, value));
}

function getWallRects({ width, height }) {
  const wallOffset = wallInset - wallThickness / 2;
  const wallExtension = wallThickness * 2;

  return [
    [wallOffset, height / 2, wallThickness, height + wallExtension],
    [width - wallOffset, height / 2, wallThickness, height + wallExtension],
    [width / 2, height - wallOffset, width + wallExtension, wallThickness],
    [width / 2, wallOffset, width + wallExtension, wallThickness],
  ];
}

function getResizedPosition({ position, bounds }, current, next) {
  const halfWidth = (bounds.max.x - bounds.min.x) / 2;
  const halfHeight = (bounds.max.y - bounds.min.y) / 2;
  const x = position.x / current.width * next.width;
  const y = position.y / current.height * next.height;

  return {
    x: Math.max(wallInset + halfWidth, Math.min(next.width - wallInset - halfWidth, x)),
    y: Math.max(wallInset + halfHeight, Math.min(next.height - wallInset - halfHeight, y)),
  };
}

function getSweep(from, to) {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const distance = Math.hypot(dx, dy);

  if (distance < sweepConfig.minimumTravel) {
    return null;
  }

  return {
    direction: { x: dx / distance, y: dy / distance },
    kick: Math.min(sweepConfig.maxKick, sweepConfig.baseKick + distance * sweepConfig.kickPerUnit),
  };
}

function getNudge({ position, velocity, angularVelocity }, from, { direction, kick }) {
  const offset = (from.x - position.x) * direction.y - (from.y - position.y) * direction.x;
  const spin = clamp(offset / sweepConfig.spinLeverArm, 1) || Math.sign(direction.x || direction.y) * sweepConfig.centerHitSpin;
  const lift = Math.abs(direction.x) * sweepConfig.sidewaysLift;

  return {
    velocity: {
      x: clamp(velocity.x + direction.x * kick, sweepConfig.maxHorizontalSpeed),
      y: clamp(velocity.y + direction.y * kick - lift, sweepConfig.maxVerticalSpeed),
    },
    angularVelocity: clamp(angularVelocity + spin * sweepConfig.angularKick, sweepConfig.maxAngularSpeed),
  };
}

function createWalls(size) {
  return getWallRects(size).map(([x, y, width, height]) => (
    Bodies.rectangle(x, y, width, height, { isStatic: true })
  ));
}

function createPieceBody(id, { x, y }) {
  const { width, height, cornerRadius, restitution, friction, frictionAir } = bodyConfig;
  const body = Bodies.rectangle(x, y, width, height, {
    chamfer: { radius: cornerRadius },
    restitution,
    friction,
    frictionAir,
  });

  if (launchSlots[id].releaseStep > 0) {
    Body.setStatic(body, true);
  }

  return body;
}

function releasePieces(bodies, elapsedSteps) {
  for (const [id, body] of bodies) {
    const { releaseStep, spin, fallSpeed } = launchSlots[id];

    if (elapsedSteps === releaseStep) {
      Body.setStatic(body, false);
      Body.setAngularVelocity(body, spin);
      Body.setVelocity(body, { x: 0, y: fallSpeed });
    }
  }
}

function createPile(pieces, layout, render) {
  const engine = Engine.create({ enableSleeping: true });
  const bodies = new Map(pieces.map((id) => [id, createPieceBody(id, layout.starts[id])]));

  let size = { width: layout.width, height: layout.height };
  let walls = createWalls(size);
  let elapsedSteps = 0;
  let frame = 0;
  let playing = false;
  let lastTime;
  let accumulated = 0;

  Composite.add(engine.world, [...walls, ...bodies.values()]);

  function schedule() {
    if (playing && !frame && [...bodies.values()].some((body) => !body.isSleeping)) {
      frame = requestAnimationFrame(tick);
    } else if (!frame) {
      lastTime = undefined;
      accumulated = 0;
    }
  }

  function paint() {
    for (const [id, body] of bodies) {
      render(id, body.position.x / size.width, body.position.y / size.height, body.angle);
    }
  }

  function tick(time) {
    frame = 0;
    accumulated += lastTime === undefined ? step : Math.min(time - lastTime, step * timing.maxCatchUpSteps);
    lastTime = time;

    while (accumulated >= step - timing.stepToleranceMs) {
      releasePieces(bodies, elapsedSteps);
      Engine.update(engine, step);
      elapsedSteps++;
      accumulated -= step;
    }

    paint();
    schedule();
  }

  function setPlaying(value) {
    playing = value;

    if (!playing && frame) {
      cancelAnimationFrame(frame);
      frame = 0;
    }

    schedule();
  }

  function resize(next) {
    if (
      Math.abs(next.width - size.width) < resizeTolerance &&
      Math.abs(next.height - size.height) < resizeTolerance
    ) {
      return;
    }

    for (const wall of walls) {
      Composite.remove(engine.world, wall);
    }

    for (const [id, body] of bodies) {
      const position = body.isStatic ? next.starts[id] : getResizedPosition(body, size, next);

      Body.setPosition(body, position);
      if (!body.isStatic) {
        Sleeping.set(body, false);
      }
    }

    size = { width: next.width, height: next.height };
    walls = createWalls(size);

    Composite.add(engine.world, walls);
    paint();
    schedule();
  }

  function sweep(from, to) {
    if (!playing) {
      return;
    }

    const motion = getSweep(from, to);

    if (!motion) {
      return;
    }

    const active = [...bodies.values()].filter((body) => !body.isStatic);
    const alreadyUnderPointer = new Set(Query.point(active, from));
    const hits = Query.ray(active, from, to, sweepConfig.rayWidth).map(({ body }) => body);

    for (const body of hits) {
      if (alreadyUnderPointer.has(body)) {
        continue;
      }

      const nudge = getNudge(body, from, motion);

      Sleeping.set(body, false);
      Body.setVelocity(body, nudge.velocity);
      Body.setAngularVelocity(body, nudge.angularVelocity);
    }

    schedule();
  }

  function remove(id) {
    if (!bodies.has(id)) {
      return;
    }

    Composite.remove(engine.world, bodies.get(id));
    bodies.delete(id);

    for (const body of bodies.values()) {
      Sleeping.set(body, false);
    }

    schedule();
  }

  function destroy() {
    setPlaying(false);
    Composite.clear(engine.world);
    Engine.clear(engine);
  }

  return { setPlaying, resize, sweep, remove, destroy };
}

export { createPile };
