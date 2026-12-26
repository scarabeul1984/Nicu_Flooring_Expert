import { PHOTOS } from './photos.js?v=premium-1';

document.querySelectorAll('[data-photo]').forEach(img => {
  const src = PHOTOS[img.dataset.photo];
  if (src) img.src = src;
});

const PRODUCTS = [
  { name: 'Engineered Hardwood', photo: 'hero', tags: ['Real wood', 'Stable', 'Premium'],
    text: 'The authentic beauty of real wood meets structural stability — stunning, sustainable floors that resist humidity changes. Ideal for Vancouver homes.' },
  { name: 'Luxury Vinyl Plank', photo: 'vinyl', tags: ['100% waterproof', 'Scratch-resistant'],
    text: 'The classic look of wood with unmatched resilience for kitchens, bathrooms, basements and high-traffic areas.' },
  { name: 'Solid Hardwood', photo: 'samples', tags: ['Timeless', 'Refinishable'],
    text: 'Classic solid oak, maple and walnut, installed and finished on site — a floor that can be refinished for generations.' },
  { name: 'Premium Laminate', photo: 'hero', tags: ['Cost-effective', 'Durable'],
    text: 'High-definition laminate with impressive durability and a stunning selection of visual styles for every budget.' },
  { name: 'Hardwood Refinishing', photo: 'refinish', tags: ['Sanding', 'Staining', 'Restoration'],
    text: 'Bring tired floors back to life: dust-controlled sanding, custom stain colours and durable protective finishes.' },
  { name: 'Underlayment & Stairs', photo: 'samples', tags: ['Comfort', 'Sound reduction'],
    text: 'The essential layer beneath every great floor — moisture protection, sound reduction and comfort — plus matching stair nosings and trims.' },
];

const grid = document.getElementById('productGrid');
grid.innerHTML = PRODUCTS.map(p => `
  <article class="card">
    <div class="thumb"><img src="${PHOTOS[p.photo]}" alt="${p.name}" loading="lazy"></div>
    <div class="card-body">
      <h3>${p.name}</h3>
      <p>${p.text}</p>
      <div class="tags">${p.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
      <a class="more" href="#contact">Ask about ${p.name.toLowerCase()} →</a>
    </div>
  </article>`).join('');

// mobile nav
const burger = document.getElementById('burger');
const nav = document.querySelector('.nav');
burger.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));

// before / after sliders
document.querySelectorAll('[data-ba]').forEach(fig => {
  const before = fig.querySelector('.ba-before');
  const range = fig.querySelector('input[type=range]');
  const sync = () => { before.style.clipPath = `inset(0 ${100 - range.value}% 0 0)`; };
  range.addEventListener('input', sync);
  sync();
});

// calculator
const fmt = n => '$' + Math.round(n).toLocaleString('en-CA') + ' CAD';
function calc() {
  const rate = parseFloat(document.getElementById('calcService').value);
  const l = parseFloat(document.getElementById('calcLength').value) || 0;
  const w = parseFloat(document.getElementById('calcWidth').value) || 0;
  const area = l * w;
  document.getElementById('calcResult').textContent = fmt(area * rate);
  document.getElementById('calcArea').textContent = area ? `${Math.round(area)} sq ft` : '';
}
['calcService', 'calcLength', 'calcWidth'].forEach(id =>
  document.getElementById(id).addEventListener('input', calc));
calc();

// quote form -> prefilled email
document.getElementById('quoteForm').addEventListener('submit', e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const subject = encodeURIComponent('Free flooring quote request — ' + f.get('name'));
  const body = encodeURIComponent(
    `Name: ${f.get('name')}\nContact: ${f.get('contact')}\n\nProject details:\n${f.get('details') || ''}`);
  location.href = `mailto:contact@nicuparchetaru.ca?subject=${subject}&body=${body}`;
  document.getElementById('quoteNote').textContent =
    'Your email app should open with the request ready to send. Prefer to talk? Call +1 (604) 555-0123.';
});

document.getElementById('year').textContent = new Date().getFullYear();
