const map = document.querySelector('#map-image');
const caption = document.querySelector('#map-caption');
const choices = Array.from(document.querySelectorAll('[data-map]'));

const states = {
  before: {
    image: './assets/urban-before.webp',
    alt: 'Illustrated neighbourhood before the new buildings were constructed',
    description: 'Earlier scene'
  },
  after: {
    image: './assets/urban-after.webp',
    alt: 'The same illustrated neighbourhood after new buildings were constructed',
    description: 'Later scene'
  },
  mask: {
    image: './assets/urban-mask.webp',
    alt: 'Illustrated neighbourhood with new building footprints highlighted in mint',
    description: 'New footprints highlighted'
  }
};

if (map && caption) {
  for (const button of choices) {
    button.addEventListener('click', () => {
      const key = button.dataset.map;
      const state = states[key];
      map.src = state.image;
      map.alt = state.alt;
      caption.replaceChildren();
      if (key === 'mask') {
        const swatch = document.createElement('span');
        swatch.className = 'swatch';
        swatch.setAttribute('aria-hidden', 'true');
        caption.append(swatch);
      }
      caption.append(state.description);
      for (const choice of choices) {
        choice.setAttribute('aria-pressed', String(choice === button));
      }
    });
  }
}

const printButton = document.querySelector('#print-cv');
if (printButton) {
  printButton.hidden = false;
  printButton.addEventListener('click', () => window.print());
}
