import { useEffect, useState } from 'react';
import { slot } from '../../engine/scenes/day';
import { useOS } from '../../os/os';
import { visitGet } from '../../os/visit';
import { APP_NAMES } from '../terminal/commands';
import { processes } from './processes';
import './tasks.css';

const metered = APP_NAMES.length - 1; // every app but Backup

export default function Tasks() {
  const { cfg } = useOS();
  const [now, setNow] = useState(() => new Date());
  const [picked, setPicked] = useState(0);
  const [ended, setEnded] = useState<string[]>([]);
  const [reply, setReply] = useState('');
  useEffect(() => { const t = setInterval(() => setNow(new Date()), 5000); return () => clearInterval(t) }, []);

  const opened = (JSON.parse(visitGet('apps') ?? '[]') as string[]).filter((a) => a !== 'Backup').length;
  const list = processes({ now, opened, apps: metered, slot: slot(now.getHours() * 60 + now.getMinutes())[0], pet: cfg.pet });
  const task = list[picked]!;

  const end = () => {
    setReply(task.line);
    if (task.ends && !ended.includes(task.name)) setEnded([...ended, task.name]);
  };

  return (
    <div className="paper tasksapp">
      <div className="table">
        <table aria-label="Processes">
          <thead><tr><th scope="col">Process</th><th scope="col">CPU</th><th scope="col">Status</th></tr></thead>
          <tbody>
            {list.map((p, i) => {
              const gone = ended.includes(p.name), cpu = gone ? 0 : p.cpu;
              const hot = !gone && ((p.cpu ?? 0) >= 90 || p.status === 'Not responding');
              return (
                <tr key={p.name} className={i === picked ? 'on' : ''} onClick={() => setPicked(i)}>
                  <th scope="row"><button aria-pressed={i === picked} onClick={() => setPicked(i)}>{p.name}</button></th>
                  <td>{cpu === null ? '' : <><span className={'bar' + (hot ? ' hot' : '')} aria-hidden="true"><i style={{ width: cpu + '%' }} /></span><span className="n">{cpu}%</span></>}</td>
                  <td className={hot ? 'hot' : 'soft'}>{gone ? 'Ended' : p.status}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="reply" aria-live="polite">{reply || 'Pick a process, then end it. Or try.'}</p>
      <button className="btn primary end" onClick={end}>End task</button>
    </div>
  );
}
