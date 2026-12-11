import { useLayoutEffect, useRef, useState } from 'react';
import { launchSlots } from './constants/gameConfig.js';
import { canReleaseGame, getArenaLayout, getWorldPoint, isArenaInViewport } from './helpers/arena.js';
import { artwork, shuffleColors } from './helpers/artwork.js';
import { createBiteSound } from './helpers/biteSound.js';
import { createPile } from './helpers/physics.js';

const motionProperties = ['--piece-x', '--piece-y', '--piece-angle'];

export function useFooterLogoGame() {
  const [bites, setBites] = useState(() => launchSlots.map(() => 0));
  const [colors] = useState(shuffleColors);
  const [soundEnabled, setSoundEnabled] = useState(true);

  const game = useRef(null);
  const stage = useRef(null);
  const launch = useRef(null);
  const buttons = useRef([]);
  const pile = useRef(null);
  const released = useRef(false);
  const audio = useRef(null);

  useLayoutEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const arena = stage.current;
    const gameSection = game.current;
    const playArea = arena.parentElement;
    const header = document.querySelector('.site-header');
    const launcher = launch.current;

    let layout;
    let mouse;

    function stopPile() {
      if (!pile.current) {
        return;
      }

      pile.current.destroy();
      pile.current = null;

      for (const node of buttons.current) {
        for (const property of motionProperties) {
          node?.style.removeProperty(property);
        }
      }
    }

    function renderPose(piece, x, y, angle) {
      const style = buttons.current[piece]?.style;

      style?.setProperty('--piece-x', `${x * 100}%`);
      style?.setProperty('--piece-y', `${y * 100}%`);
      style?.setProperty('--piece-angle', `${angle}rad`);
    }

    function checkVisibility() {
      if (motion.matches) {
        stopPile();
        return;
      }
      if (released.current && !pile.current) {
        return;
      }

      const viewport = {
        top: Math.max(0, header?.getBoundingClientRect().bottom ?? 0),
        bottom: document.documentElement.clientHeight,
      };
      const visible = !document.hidden && isArenaInViewport(arena.getBoundingClientRect(), viewport);

      if (!released.current && visible && canReleaseGame(gameSection.getBoundingClientRect(), viewport)) {
        const activePieces = buttons.current.flatMap((node, id) => node ? [id] : []);

        released.current = true;
        pile.current = createPile(activePieces, layout, renderPose);
      }

      pile.current?.setPlaying(visible);
    }

    function measure() {
      const gap = Number.parseFloat(getComputedStyle(launcher).columnGap);

      layout = getArenaLayout(arena.getBoundingClientRect(), launcher.getBoundingClientRect(), gap);
      layout.starts.forEach(({ x, y }, piece) => {
        const style = buttons.current[piece]?.style;

        style?.setProperty('--piece-start-x', `${x / layout.width * 100}%`);
        style?.setProperty('--piece-start-y', `${y / layout.height * 100}%`);
      });

      arena.dataset.ready = 'true';
      pile.current?.resize(layout);
      checkVisibility();
    }

    function clearPointer() {
      mouse = undefined;
    }

    function sweep(event) {
      if (
        event.pointerType !== 'mouse' || event.buttons !== 0 || !pile.current ||
        event.target.closest('[data-footer-protected]')
      ) {
        clearPointer();
        return;
      }

      const to = { x: event.clientX, y: event.clientY };
      const from = mouse ?? { x: to.x - event.movementX, y: to.y - event.movementY };

      mouse = to;
      if (from.x === to.x && from.y === to.y) {
        return;
      }

      const bounds = arena.getBoundingClientRect();

      pile.current.sweep(getWorldPoint(from, bounds, layout.scale), getWorldPoint(to, bounds, layout.scale));
    }

    const resize = new ResizeObserver(measure);

    resize.observe(document.body);
    resize.observe(arena);
    resize.observe(launcher);
    resize.observe(gameSection);
    if (header) {
      resize.observe(header, { box: 'border-box' });
    }

    window.addEventListener('scroll', checkVisibility, { passive: true });
    window.addEventListener('resize', measure);
    document.addEventListener('visibilitychange', checkVisibility);
    motion.addEventListener('change', checkVisibility);
    playArea.addEventListener('pointermove', sweep, { passive: true });
    playArea.addEventListener('pointerleave', clearPointer);

    measure();

    return () => {
      window.removeEventListener('scroll', checkVisibility);
      window.removeEventListener('resize', measure);
      document.removeEventListener('visibilitychange', checkVisibility);
      motion.removeEventListener('change', checkVisibility);
      playArea.removeEventListener('pointermove', sweep);
      playArea.removeEventListener('pointerleave', clearPointer);
      resize.disconnect();

      stopPile();
      audio.current?.dispose();
      audio.current = null;
    };
  }, []);

  function registerPiece(id, node) {
    buttons.current[id] = node;
  }

  function moveFocusAfterRemoval(id) {
    if (document.activeElement !== buttons.current[id]) {
      return;
    }

    const next = buttons.current.slice(id + 1).find(Boolean);
    const previous = buttons.current.slice(0, id).reverse().find(Boolean);

    (next ?? previous ?? game.current).focus({ preventScroll: true });
  }

  function bite(id) {
    if (soundEnabled) {
      audio.current ??= createBiteSound();
      void audio.current.play();
    }

    if (bites[id] === artwork.length - 1) {
      moveFocusAfterRemoval(id);
      pile.current?.remove(id);
    }

    setBites((counts) => counts.map((count, index) => index === id ? count + 1 : count));
  }

  function toggleSound() {
    if (soundEnabled) {
      audio.current?.silence();
    }

    setSoundEnabled(!soundEnabled);
  }

  const pieces = bites.flatMap((count, id) => count < artwork.length ? [{
    id,
    color: colors[id],
    art: artwork[count],
    bitesLeft: artwork.length - count,
  }] : []);

  return { refs: { game, stage, launch }, pieces, registerPiece, bite, soundEnabled, toggleSound };
}
