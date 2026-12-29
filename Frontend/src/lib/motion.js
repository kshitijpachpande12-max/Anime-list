import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';

export function useReducedMotion() {
  const [reduced, setReduced] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  );
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return reduced;
}

/** Animated integer counter, starts from the previously displayed value. */
export function useCounter(value, duration = 520) {
  const [display, setDisplay] = useState(value ?? 0);
  const prevRef = useRef(value ?? 0);
  const reduced = useReducedMotion();

  useEffect(() => {
    const target = Number.isFinite(Number(value)) ? Number(value) : 0;
    const from = prevRef.current;
    if (reduced || from === target) {
      prevRef.current = target;
      setDisplay(target);
      return;
    }
    let frame;
    const t0 = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(from + (target - from) * eased);
      if (p < 1) frame = requestAnimationFrame(tick);
      else prevRef.current = target;
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      prevRef.current = target;
    };
  }, [value, duration, reduced]);

  return display;
}

/** Subtle pointer-follow on primary buttons; never affects keyboard focus. */
export function useMagnetic(strength = 4) {
  const reduced = useReducedMotion();
  const onPointerMove = useCallback((e) => {
    if (reduced || e.pointerType !== 'mouse' || !e.currentTarget) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width - 0.5) * 2 * strength;
    const y = ((e.clientY - r.top) / r.height - 0.5) * 2 * strength;
    e.currentTarget.style.setProperty('--mag-x', `${x.toFixed(2)}px`);
    e.currentTarget.style.setProperty('--mag-y', `${y.toFixed(2)}px`);
  }, [reduced, strength]);
  const onPointerLeave = useCallback((e) => {
    e.currentTarget?.style.setProperty('--mag-x', '0px');
    e.currentTarget?.style.setProperty('--mag-y', '0px');
  }, []);
  return { onPointerMove, onPointerLeave };
}

/** Radial ink highlight that follows the pointer over a panel. */
export function useSpotlight() {
  const reduced = useReducedMotion();
  const onPointerMove = useCallback((e) => {
    if (reduced || e.pointerType !== 'mouse' || !e.currentTarget) return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--spot-x', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--spot-y', `${e.clientY - r.top}px`);
    e.currentTarget.style.setProperty('--spot-on', '1');
  }, [reduced]);
  const onPointerLeave = useCallback((e) => {
    e.currentTarget?.style.setProperty('--spot-on', '0');
  }, []);
  return { onPointerMove, onPointerLeave };
}

let fxLayer = null;
function getFxLayer() {
  if (fxLayer && document.body.contains(fxLayer)) return fxLayer;
  fxLayer = document.createElement('div');
  fxLayer.className = 'ink-fx-layer';
  fxLayer.setAttribute('aria-hidden', 'true');
  document.body.appendChild(fxLayer);
  return fxLayer;
}

/** Transform/opacity ink-and-vermilion particle burst from an element. */
export function burstParticles(element, count = 18) {
  if (!element || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const r = element.getBoundingClientRect();
  const cx = r.left + r.width / 2;
  const cy = r.top + r.height / 2;
  const layer = getFxLayer();
  for (let i = 0; i < count; i += 1) {
    const p = document.createElement('span');
    p.className = i % 3 === 0 ? 'ink-particle ink-particle-accent' : 'ink-particle';
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
    const dist = 26 + Math.random() * 46;
    const dx = Math.cos(angle) * dist;
    const dy = Math.sin(angle) * dist - 12;
    const scale = 0.6 + Math.random() * 0.9;
    layer.appendChild(p);
    p.style.left = `${cx}px`;
    p.style.top = `${cy}px`;
    const anim = p.animate(
      [
        { transform: 'translate3d(-50%, -50%, 0) scale(0.4)', opacity: 1 },
        { transform: `translate3d(calc(-50% + ${dx * 0.65}px), calc(-50% + ${dy * 0.65 - 10}px), 0) scale(${scale})`, opacity: 1, offset: 0.55 },
        { transform: `translate3d(calc(-50% + ${dx}px), calc(-50% + ${dy + 26}px), 0) scale(0.1)`, opacity: 0 },
      ],
      { duration: 480 + Math.random() * 220, easing: 'cubic-bezier(0.18, 0.85, 0.3, 1)' },
    );
    anim.onfinish = () => p.remove();
    anim.oncancel = () => p.remove();
  }
}

/** FLIP reposition for ordered lists; native animations are interruptible. */
export function useFlipList(containerRef, keys) {
  const positions = useRef(new Map());
  const reduced = useReducedMotion();
  const key = Array.isArray(keys) ? keys.join('|') : String(keys ?? '');

  useLayoutEffect(() => {
    const root = containerRef.current;
    if (!root) return;
    const nodes = root.querySelectorAll('[data-flip-key]');
    const next = new Map();
    nodes.forEach((node) => {
      const id = node.getAttribute('data-flip-key');
      const r = node.getBoundingClientRect();
      next.set(id, { x: r.left, y: r.top });
      const old = positions.current.get(id);
      if (old && !reduced) {
        const dx = old.x - r.left;
        const dy = old.y - r.top;
        if (Math.abs(dx) > 1 || Math.abs(dy) > 1) {
          node.getAnimations().forEach((a) => a.cancel());
          node.animate(
            [{ transform: `translate3d(${dx}px, ${dy}px, 0)` }, { transform: 'translate3d(0, 0, 0)' }],
            { duration: 320, easing: 'cubic-bezier(0.2, 0.9, 0.2, 1)' },
          );
        }
      }
    });
    positions.current = next;
  }, [containerRef, key, reduced]);
}

/** Elastic rubber-band overscroll for the horizontal shelf; pointer & wheel driven. */
export function useElasticOverscroll(reduced) {
  const xRef = useRef(0);
  const vRef = useRef(0);
  const rafRef = useRef(0);
  const dragRef = useRef(null);
  const settleTimer = useRef(0);
  const elRef = useRef(null);
  const clickSuppressRef = useRef(false);

  const apply = useCallback((x) => {
    xRef.current = x;
    if (elRef.current) elRef.current.style.setProperty('--elastic-x', `${x.toFixed(2)}px`);
  }, []);

  const springBack = useCallback(() => {
    if (reduced) {
      vRef.current = 0;
      apply(0);
      return;
    }
    cancelAnimationFrame(rafRef.current);
    let x = xRef.current;
    let v = vRef.current;
    const step = () => {
      // Velocity-aware spring; a new pointer grab cancels this loop.
      v = v * 0.76 - x * 0.14;
      x += v;
      apply(x);
      if (Math.abs(x) > 0.3 || Math.abs(v) > 0.3) rafRef.current = requestAnimationFrame(step);
      else { vRef.current = 0; apply(0); }
    };
    rafRef.current = requestAnimationFrame(step);
  }, [apply, reduced]);

  const resistance = (raw) => Math.sign(raw) * Math.min(64, Math.sqrt(Math.abs(raw)) * 5);

  // Must be attached natively with { passive: false } so preventDefault works.
  const onWheel = useCallback((e) => {
    const el = e.currentTarget;
    if (!el) return;
    elRef.current = el;
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    const atStart = el.scrollLeft <= 0;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 1;
    if ((atStart && delta < 0) || (atEnd && delta > 0)) {
      e.preventDefault();
      cancelAnimationFrame(rafRef.current);
      clearTimeout(settleTimer.current);
      apply(resistance(xRef.current + delta * 0.45));
      settleTimer.current = setTimeout(springBack, 110);
    }
  }, [apply, springBack]);

  const onPointerDown = useCallback((e) => {
    if (e.pointerType === 'touch' || e.button !== 0) return;
    const el = e.currentTarget;
    elRef.current = el;
    cancelAnimationFrame(rafRef.current);
    clearTimeout(settleTimer.current);
    clickSuppressRef.current = false;
    dragRef.current = {
      x: e.clientX, scroll: el.scrollLeft, lastX: e.clientX,
      t: performance.now(), captured: false,
    };
  }, []);

  const onPointerMove = useCallback((e) => {
    const drag = dragRef.current;
    if (!drag) return;
    const el = e.currentTarget;
    const dx = e.clientX - drag.x;
    if (!drag.captured) {
      if (Math.abs(dx) < 6) return;
      drag.captured = true;
      clickSuppressRef.current = true;
      el.classList.add('is-dragging');
      el.setPointerCapture?.(e.pointerId);
    }
    const now = performance.now();
    vRef.current = (e.clientX - drag.lastX) / Math.max(1, now - drag.t) * 14;
    drag.lastX = e.clientX;
    drag.t = now;
    const target = drag.scroll - dx;
    const max = el.scrollWidth - el.clientWidth;
    if (target < 0) apply(resistance(target));
    else if (target > max) apply(resistance(target - max));
    else { apply(0); el.scrollLeft = target; }
  }, [apply]);

  const onPointerUp = useCallback((e) => {
    const drag = dragRef.current;
    if (!drag) return;
    dragRef.current = null;
    e.currentTarget.classList.remove('is-dragging');
    if (drag.captured) e.currentTarget.releasePointerCapture?.(e.pointerId);
    springBack();
  }, [springBack]);

  const onClickCapture = useCallback((e) => {
    if (clickSuppressRef.current) {
      e.preventDefault();
      e.stopPropagation();
      clickSuppressRef.current = false;
    }
  }, []);

  const attachedRef = useRef(null);
  const attach = useCallback((node) => {
    if (attachedRef.current && attachedRef.current !== node) {
      attachedRef.current.removeEventListener('wheel', onWheel);
    }
    attachedRef.current = node;
    elRef.current = node;
    if (node) node.addEventListener('wheel', onWheel, { passive: false });
  }, [onWheel]);

  useEffect(() => () => {
    cancelAnimationFrame(rafRef.current);
    clearTimeout(settleTimer.current);
    attachedRef.current?.removeEventListener('wheel', onWheel);
  }, [onWheel]);

  return {
    attach, onPointerDown, onPointerMove, onPointerUp,
    onPointerCancel: onPointerUp, onClickCapture,
  };
}

/**
 * Direction-aware slides: derives forward/back from route depth and nav order.
 * Returns a stable CSS class for the current pathname.
 */
export function useRouteDirection(pathname) {
  const prev = useRef(null);
  const dir = useRef('forward');
  const order = ['/', '/watchlist', '/search'];
  if (prev.current !== null && prev.current !== pathname) {
    const wasDetail = prev.current.startsWith('/anime/');
    const isDetail = pathname.startsWith('/anime/');
    if (isDetail && !wasDetail) dir.current = 'forward';
    else if (!isDetail && wasDetail) dir.current = 'back';
    else {
      const a = order.indexOf(prev.current);
      const b = order.indexOf(pathname);
      dir.current = a < b ? 'forward' : 'back';
    }
  }
  useEffect(() => { prev.current = pathname; }, [pathname]);
  return dir.current;
}
