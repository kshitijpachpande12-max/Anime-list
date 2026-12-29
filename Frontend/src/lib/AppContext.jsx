import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { useRouteDirection } from './motion';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [contrast, setContrast] = useState(() => {
    try { return localStorage.getItem('anime-contrast') === 'high' ? 'high' : 'standard'; }
    catch { return 'standard'; }
  });

  useEffect(() => {
    document.documentElement.dataset.contrast = contrast;
    try { localStorage.setItem('anime-contrast', contrast); } catch { /* storage unavailable */ }
  }, [contrast]);

  const toggleContrast = useCallback(() => {
    const wipe = document.createElement('div');
    wipe.className = 'ink-wipe';
    document.body.appendChild(wipe);
    setTimeout(() => wipe.remove(), 460);
    setContrast((c) => (c === 'high' ? 'standard' : 'high'));
  }, []);

  return <AppContext.Provider value={{ contrast, toggleContrast }}>{children}</AppContext.Provider>;
}

export function useAppMotion() {
  return useContext(AppContext);
}

export function DirectionPage({ pathname, children }) {
  const dir = useRouteDirection(pathname);
  return <div key={pathname} className={`route-slide ${dir === 'back' ? 'is-back' : ''}`}>{children}</div>;
}
