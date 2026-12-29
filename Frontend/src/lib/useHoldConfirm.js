import { useCallback, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from './motion';

/**
 * Press-and-hold to confirm destructive actions.
 * Short click / Enter / Space opens the explicit inline confirmation instead,
 * so the gesture always has a button and keyboard alternative.
 */
export function useHoldConfirm({ onHold, onRequestConfirm, duration = 680, disabled = false }) {
  const [holding, setHolding] = useState(false);
  const rafRef = useRef(0);
  const startRef = useRef(0);
  const firedRef = useRef(false);
  const elRef = useRef(null);
  const reduced = useReducedMotion();

  const stop = useCallback(() => {
    cancelAnimationFrame(rafRef.current);
    setHolding(false);
    elRef.current?.style.setProperty('--hold', '0');
  }, []);

  const start = useCallback((e) => {
    if (disabled) return;
    if (e.type === 'pointerdown' && e.button !== 0) return;
    if (e.type === 'keydown' && (e.key !== 'Enter' && e.key !== ' ' || e.repeat)) return;
    firedRef.current = false;
    elRef.current = e.currentTarget;
    setHolding(true);
    startRef.current = performance.now();
    const ms = reduced ? 120 : duration;
    const tick = (now) => {
      const p = Math.min(1, (now - startRef.current) / ms);
      elRef.current?.style.setProperty('--hold', String(p));
      if (p >= 1) {
        firedRef.current = true;
        stop();
        onHold?.();
        return;
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
  }, [disabled, duration, onHold, reduced, stop]);

  const onClick = useCallback(() => {
    if (disabled || firedRef.current) {
      firedRef.current = false;
      return;
    }
    onRequestConfirm?.();
  }, [disabled, onRequestConfirm]);

  useEffect(() => () => cancelAnimationFrame(rafRef.current), []);

  return {
    holding,
    holdProps: {
      onPointerDown: start,
      onPointerUp: stop,
      onPointerLeave: stop,
      onPointerCancel: stop,
      onKeyDown: start,
      onKeyUp: stop,
      onBlur: stop,
      onClick,
      'data-holding': holding ? 'true' : undefined,
    },
  };
}
