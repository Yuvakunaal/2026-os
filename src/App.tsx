import { useState } from 'react';
import { KEY } from './engine/config';
import { Boot } from './os/Boot';
import { Desktop } from './os/Desktop';
import { useConfig } from './os/useConfig';

const seenBoot = () => { try { return !!sessionStorage.getItem(KEY + 'boot') } catch { return false } };

export default function App() {
  const config = useConfig();
  const [boot] = useState(() => config.cfg.boot && !seenBoot());
  return (
    <>
      <Desktop {...config} />
      {boot && <Boot />}
    </>
  );
}
