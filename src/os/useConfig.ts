import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { loadConfig, saveConfig, type Config } from '../engine/config';
import { accent, applyConfig } from '../engine/desktop';

/** Settings live in this browser only (localStorage). */
export function useConfig() {
  const [cfg, setState] = useState(() => { const c = loadConfig(); applyConfig(c); return c });
  const ref = useRef(cfg);
  const update = useCallback((patch: Partial<Config>, persist = true) => {
    const next = { ...ref.current, ...patch };
    ref.current = next;
    applyConfig(next);
    if (persist) saveConfig(next);
    setState(next);
  }, []);
  const save = useCallback(() => saveConfig(ref.current), []);

  useLayoutEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = cfg.theme;
    root.style.setProperty('--acc', accent(cfg));
  }, [cfg]);

  return { cfg, cfgRef: ref, update, save };
}
export type ConfigStore = ReturnType<typeof useConfig>;
