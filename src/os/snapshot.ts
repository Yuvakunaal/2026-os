/* A still picture of a window for the open-apps view: a copy of its page, with canvases, typed text,
   scroll places and frames carried over. Nothing in the copy runs or loads. */
export interface Shot { node: HTMLElement; width: number; height: number; scrolls: [HTMLElement, number, number][] }

const picture = (from: HTMLElement, width: number, height: number) => {
  const c = document.createElement('canvas');
  c.width = Math.max(1, Math.round(width));
  c.height = Math.max(1, Math.round(height));
  c.className = from.className;
  c.style.cssText = 'display:block;flex:none;width:' + width + 'px;height:' + height + 'px;image-rendering:pixelated';
  return c;
};

/** The game's page is ours, so its screen can be copied. Another site's player cannot: it gets a play sign. */
function framePicture(frame: HTMLIFrameElement) {
  const w = frame.clientWidth, h = frame.clientHeight, c = picture(frame, w, h), g = c.getContext('2d')!;
  g.fillStyle = '#0b0f26';
  g.fillRect(0, 0, c.width, c.height);
  let inner: HTMLCanvasElement | null = null;
  try { inner = frame.contentDocument?.querySelector('canvas') ?? null } catch { /* another site */ }
  if (inner?.width) {
    const r = inner.getBoundingClientRect();
    g.imageSmoothingEnabled = false;
    g.drawImage(inner, r.left, r.top, r.width, r.height);
  } else {
    g.fillStyle = '#6fd6b5';
    for (let i = 0; i < 24; i++) g.fillRect(w / 2 - 12 + i, h / 2 - 16 + i * 2 / 3, 2, 32 - i * 4 / 3);
  }
  return c;
}

export function snapshot(win: HTMLElement): Shot {
  const width = win.offsetWidth, height = win.offsetHeight;
  const node = win.cloneNode(true) as HTMLElement;
  const real = [...win.querySelectorAll<HTMLElement>('*')], copy = [...node.querySelectorAll<HTMLElement>('*')];
  const scrolls: Shot['scrolls'] = [];
  real.forEach((a, i) => {
    let b = copy[i]!;
    if (a instanceof HTMLCanvasElement) {
      if (a.width && a.height) (b as HTMLCanvasElement).getContext('2d')!.drawImage(a, 0, 0);
    } else if (a instanceof HTMLIFrameElement || a instanceof HTMLVideoElement) {
      const c = a instanceof HTMLIFrameElement ? framePicture(a) : picture(a, a.clientWidth, a.clientHeight);
      if (a instanceof HTMLVideoElement && a.videoWidth) c.getContext('2d')!.drawImage(a, 0, 0, c.width, c.height);
      b.replaceWith(c);
      b = c;
    } else if (a instanceof HTMLInputElement) {
      const input = b as HTMLInputElement;
      input.removeAttribute('name'); // a copied radio must not uncheck the real one
      input.setAttribute('value', a.value);
      input.toggleAttribute('checked', a.checked);
    }
    if (a.scrollTop || a.scrollLeft) scrolls.push([b, a.scrollTop, a.scrollLeft]);
  });
  [node, ...node.querySelectorAll<HTMLElement>('[id],[autofocus]')].forEach((e) => { e.removeAttribute('id'); e.removeAttribute('autofocus') });
  node.removeAttribute('role');
  node.removeAttribute('tabindex');
  node.removeAttribute('hidden');
  node.classList.add('snap');
  // the copy sits in its card, not where the window was dragged to
  Object.assign(node.style, { left: '', top: '', right: '', bottom: '', transform: '', width: width + 'px', height: height + 'px' });
  return { node, width, height, scrolls };
}
