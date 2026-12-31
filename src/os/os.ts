import { createContext, useContext } from 'react';
import type { AppName } from '../engine/icons';
import type { ConfigStore } from './useConfig';

/** What an app may do to the computer it runs on. */
export interface OS extends Pick<ConfigStore, 'cfg' | 'update'> {
  openApp(name: AppName): void;
  closeApp(): void;
  /** minutes after midnight, or null for the live clock */
  setTime(minutes: number | null): void;
  showList(): void;
  shutdown(): void;
}
export const OSContext = createContext<OS | null>(null);
export const useOS = () => useContext(OSContext)!;
/** True while an app's window cannot be seen (minimized, or behind the open-apps view): pause what runs. */
export const AwayContext = createContext(false);
export const useAway = () => useContext(AwayContext);
