import { person, stories, type Single } from '../content';
import { coverArt } from '../ui/art';
import { sound } from '../ui/audio';
import { songFrom } from '../ui/music';
import { h, heading, icon, rich, svg } from '../ui/dom';

/** What the now-playing pill listens for: a story opening, or closing (no title). */
export interface StoryChange {
  readonly title?: string;
  readonly dialog: HTMLDialogElement;
}

const hashOf = (s: Single) => `#story-${s.slug}`;

/** The liner notes: one modal dialog, refilled for whichever story is opened. */
function linerNotes(cards: Map<string, HTMLElement>) {
  const body = h('div.notes-body');
  const close = h('button.notes-close', { type: 'button', 'aria-label': 'Close' }, icon('close'));
  const dialog = h('dialog.notes', { 'aria-labelledby': 'notes-title' }, h('article.paper', {}, close, body));
  // On the body, not in the section: a section buried under the stack is hidden, dialog and all.
  document.body.append(dialog);
  let open: Single | undefined;
  const announce = (title?: string) => document.dispatchEvent(new CustomEvent<StoryChange>('story', { detail: { title, dialog } }));

  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (e) => e.target === dialog && dialog.close());
  dialog.addEventListener('close', () => {
    const story = open;
    open = undefined;
    document.documentElement.classList.remove('reading');
    sound.release('story');
    announce();
    if (!story) return;
    history.replaceState(null, '', '#stories');
    cards.get(story.slug)?.focus({ preventScroll: true });
  });

  return (s: Single) => {
    open = s;
    body.replaceChildren(
      h('p.meta', {}, `${s.side} / ${s.meta}`),
      h('h2.display', { id: 'notes-title' }, s.title),
      rich('p.dek', s.blurb),
      h('ul', {}, ...s.notes.map((n) => h('li', {}, n))),
      h('p.notes-links', {}, ...s.links.map((l) => h('a.btn.small.paper', { href: l.href, target: '_blank', rel: 'noopener' }, l.text, icon('arrow')))),
    );
    document.documentElement.classList.add('reading');
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
    history.replaceState(null, '', hashOf(s));
    sound.want('story', songFrom(`single:${s.slug}`, s.tune), 2);
    announce(s.title);
  };
}

export function storiesSection() {
  const grid = h('div.singles');
  const cards = new Map<string, HTMLElement>();
  const show = linerNotes(cards);

  for (const s of stories.singles) {
    // The link's hit area covers the whole card.
    const read = h('a.read-notes', { href: hashOf(s), 'aria-label': `${stories.read}: ${s.title}`, 'aria-haspopup': 'dialog' }, stories.read);
    const card = h(
      'div.single.reveal',
      {},
      h('div.sleeve', {}, h('div.disc'), h('div.cover', {}, svg(coverArt(s.art, s.cover)), h('span.side-tag', {}, s.side), h('span.rpm45', {}, '45'))),
      h('p.meta', {}, s.meta),
      h('h3', {}, s.title),
      rich('p', s.blurb),
      h('div.tags', {}, ...s.tags.map((t) => h('span', {}, t))),
      read,
    );
    cards.set(s.slug, read);
    // Hovering or focusing a single drops the needle on it.
    const source = `single:${s.slug}`;
    const song = songFrom(source, s.tune);
    const on = () => sound.want(source, song);
    const off = () => sound.release(source);
    card.addEventListener('pointerenter', (e) => e.pointerType === 'mouse' && on());
    card.addEventListener('pointerleave', (e) => e.pointerType === 'mouse' && off());
    read.addEventListener('focus', on);
    read.addEventListener('blur', off);
    read.addEventListener('click', () => sound.wake());
    grid.append(card);
  }

  // chrome.ts sends every #story- link here once it has scrolled to the section.
  document.addEventListener('open-story', (e) => {
    const slug = (e as CustomEvent<string>).detail;
    const s = stories.singles.find((x) => x.slug === slug);
    if (s) show(s);
  });

  const { sideB } = stories;
  return h(
    'section.sec.stories',
    { id: 'stories', 'data-name': 'Stories', 'data-np': 'var(--paper)' },
    h(
      'div.wrap',
      {},
      h('div.sec-head', {}, heading('Stories', 'Side A'), h('p.intro', {}, stories.intro)),
      grid,
      h(
        'div.side-b',
        {},
        h('h3.display', {}, sideB.heading),
        h('ul', {}, ...sideB.rows.map((r) => h('li', {}, h('div.tags', {}, h('span', {}, r.label)), h('b', {}, r.title), h('p', {}, r.blurb)))),
      ),
      h(
        'div.stories-cta',
        {},
        h('a.btn.paper', { href: person.github, target: '_blank', rel: 'noopener' }, icon('github'), stories.more),
      ),
    ),
  );
}
