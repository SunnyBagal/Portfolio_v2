import { skills, type Sticker } from '../content';
import { h, heading, icon } from '../ui/dom';

/** On narrow screens the board is taller, so the layout is re-flowed into fewer columns. */
function reflow(i: number, total: number, cols: number) {
  const rows = Math.ceil(total / cols);
  const row = Math.floor(i / cols);
  return { x: 1 + (i % cols) * (98 / cols) + (row % 2 ? 2 : 0), y: 1 + (row / rows) * 98 };
}

export function skillsSection() {
  const board = h('div.board', { 'aria-label': 'Skills board, drag stickers to rearrange' });
  let z = 10;
  // Stickers someone has moved stay where they were put when the window changes.
  const moved = new Set<HTMLElement>();

  const place = (el: HTMLElement, s: Sticker, i: number) => {
    const cols = matchMedia('(max-width: 640px)').matches ? 2 : matchMedia('(max-width: 960px)').matches ? 4 : 0;
    const pos = cols ? reflow(i, skills.stickers.length, cols) : s;
    // Pulled back inside the board if it would hang off the edge. Unmeasured until it's on the page.
    const within = (pct: number, size: number, own: number) => (size ? Math.max(0, Math.min((pct / 100) * size, size - own)) / size : pct / 100) * 100;
    el.style.left = `${within(pos.x, board.clientWidth, el.offsetWidth)}%`;
    el.style.top = `${within(pos.y, board.clientHeight, el.offsetHeight)}%`;
    el.style.transform = `rotate(${s.r}deg)`;
  };

  const els = skills.stickers.map((s, i) => {
    const el = h(
      `div.sticker.hue-${s.hue}.shape-${s.shape}.font-${s.font}` as 'div',
      { role: 'listitem', tabindex: 0, style: s.w ? `width:${s.w}px` : undefined },
      s.text,
    );
    place(el, s, i);
    drag(el);
    board.append(el);
    return el;
  });
  board.setAttribute('role', 'list');

  function drag(el: HTMLElement) {
    el.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      el.setPointerCapture(e.pointerId);
      el.classList.add('dragging');
      el.style.zIndex = String(++z);
      const rect = board.getBoundingClientRect();
      const startX = e.clientX;
      const startY = e.clientY;
      const left = el.offsetLeft;
      const top = el.offsetTop;
      const rot = parseFloat(el.style.transform.replace(/[^-\d.]/g, '')) || 0;
      el.style.transform = `rotate(${rot}deg) scale(1.08)`;

      const move = (ev: PointerEvent) => {
        moved.add(el);
        const x = Math.min(Math.max(left + ev.clientX - startX, 0), rect.width - el.offsetWidth);
        const y = Math.min(Math.max(top + ev.clientY - startY, 0), rect.height - el.offsetHeight);
        el.style.left = `${(x / rect.width) * 100}%`;
        el.style.top = `${(y / rect.height) * 100}%`;
      };
      const up = () => {
        el.classList.remove('dragging');
        // A fresh random tilt on every re-stick, like slapping it back down by hand.
        el.style.transform = `rotate(${(Math.random() * 16 - 8).toFixed(1)}deg)`;
        el.removeEventListener('pointermove', move);
        el.removeEventListener('pointerup', up);
        el.removeEventListener('pointercancel', up);
      };
      el.addEventListener('pointermove', move);
      el.addEventListener('pointerup', up);
      el.addEventListener('pointercancel', up);
    });
  }

  const reset = h('button.btn.ghost.small.board-reset', { type: 'button' }, icon('shuffle'), skills.reset);
  const settle = () => els.forEach((el, i) => moved.has(el) || place(el, skills.stickers[i]!, i));
  reset.addEventListener('click', () => {
    moved.clear();
    settle();
  });
  // main.ts also fires this once the fonts are in and the stickers have their real widths.
  addEventListener('resize', settle);

  return h(
    'section.sec.skills',
    { id: 'skills', 'data-name': 'Skills', 'data-np': 'var(--pink)' },
    h(
      'div.wrap',
      {},
      h('div.sec-head', {}, h('div', {}, heading('Key skills', 'Skills'), h('p', {}, skills.intro)), reset),
      board,
    ),
  );
}
