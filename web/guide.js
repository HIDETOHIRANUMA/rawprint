/**
 * guide.js — tells the visitor what to do next, in the words of the film.
 *
 * Owns: the lines at the bottom left. It reads the Lens's getters every frame and never touches the Lens.
 */

/** Prints to make before the salad comes up. */
const ENOUGH_PRINTS = 3;

const WORDS = {
  mouse: { click: 'Click', hold: 'Hold the button down', drag: 'Drag', tap: 'click' },
  touch: { click: 'Tap', hold: 'Keep your finger', drag: 'Rub', tap: 'tap' },
};

const STEPS = ['setup', 'chicken', 'touch', 'salad', 'wash', 'wipe', 'clear'];

const say = {
  setup: (w, lens) => ['Set up', `${w.click} ${list([['the cutting board', lens.rawZoneSet], ['the faucet', lens.washSpotSet], ['the salad bowl', lens.bowlSet]])}.`],
  chicken: (w) => ['Raw chicken', `${w.click} it. Now your hand is raw.`],
  touch: (w) => ['Keep cooking', `${w.click} the salt, the pepper, the phone, the counter. Nothing you touch forgets it.`],
  salad: (w) => ['Reach for the salad', w === WORDS.touch ? 'Slide your finger over the counter toward the bowl.' : 'Move close to the bowl. No click needed.'],
  wash: (w) => ['Wash your hands', `${w.hold} inside the ring over the sink. Twenty seconds, like the real thing.`],
  wipe: (w) => ['Wipe', `${w.drag} across every print. A ${w.tap} is only a touch, and the print is still raw.`],
  trapped: () => ['Raw again', 'That print was not wiped yet. Wash once more.'],
  clear: (w, lens) => ['Kitchen clear', lens.cardVisible ? `${w.click} the card to put it away.` : `Again? ${w.click} the chicken.`],
};

const list = (things) => things.map(([name, done], i) => `${i === things.length - 1 ? ' and ' : i ? ', ' : ''}<span${done ? ' class="done"' : ''}>${name}</span>`).join('');

export class Guide {
  constructor(root, lens, pointerKind) {
    this.lens = lens;
    this.pointerKind = pointerKind;
    this.title = root.querySelector('h2');
    this.text = root.querySelector('p');
    this.root = root;
    this.steps = root.querySelector('ol');
    this.steps.append(...STEPS.map(() => document.createElement('li')));
    this.warned = false; // the salad's ring has turned amber
    this.wiping = false;
    this.trapped = false; // a clean hand on a print that was not wiped
    this.cleared = false;
    this.shown = '';
  }

  step() {
    const l = this.lens;
    if (!l.cookingStarted) return 'setup';
    if (l.saladRingState === 'amber') this.warned = true;
    if (l.cardVisible) { this.cleared = true; this.warned = this.wiping = false; }
    if (l.handState === 'raw') {
      this.cleared = false;
      if (this.wiping) this.trapped = true;
      this.wiping = false;
      if (this.trapped) return 'trapped';
      if (l.unwipedCount < ENOUGH_PRINTS) return 'touch';
      return this.warned || l.washHeldSeconds > 0 ? 'wash' : 'salad';
    }
    this.trapped = false;
    this.wiping = l.unwipedCount > 0;
    if (this.wiping) return 'wipe';
    return this.cleared || l.spotsWiped > 0 ? 'clear' : 'chicken';
  }

  update() {
    const step = this.step();
    const words = WORDS[this.pointerKind()];
    const [title, text] = say[step](words, this.lens);
    const key = title + text;
    if (key === this.shown) return;
    const fresh = this.title.textContent !== title;
    this.shown = key;
    this.title.textContent = title;
    this.text.innerHTML = text;
    this.root.dataset.step = step;
    const at = STEPS.indexOf(step === 'trapped' ? 'wash' : step);
    [...this.steps.children].forEach((li, i) => { li.className = i < at ? 'past' : i === at ? 'now' : ''; });
    if (fresh) {
      this.root.classList.remove('in');
      void this.root.offsetWidth; // starts the animation again
      this.root.classList.add('in');
    }
  }
}
