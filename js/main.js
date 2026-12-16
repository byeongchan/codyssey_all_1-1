const select = selector => document.querySelector(selector);
const systemTheme = matchMedia('(prefers-color-scheme: dark)');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const theme = select('#theme');
const player = select('#player');
const avatar = player.querySelector('img');
const states = ['Building something...', 'Coding...', 'Debugging...', 'Learning AI...', 'Leveling Up!', 'Taking a break...'];
const faces = ['', '', 'wow', 'happy', 'happy', 'sleep'];
let index = 0;
let saved;
try { saved = localStorage.getItem('theme'); } catch {}

function renderFace() {
  const face = index === 0 && document.documentElement.dataset.theme === 'dark' ? 'sleep' : faces[index];
  avatar.src = 'images/player.svg' + (face ? '#' + face : '');
}
function renderTheme() {
  const mode = saved || (systemTheme.matches ? 'dark' : 'light');
  document.documentElement.dataset.theme = mode;
  theme.setAttribute('aria-label', mode === 'dark' ? '라이트 모드 전환' : '다크 모드 전환');
  renderFace();
}
renderTheme();
systemTheme.addEventListener('change', renderTheme);
theme.addEventListener('click', () => {
  saved = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('theme', saved); } catch {}
  renderTheme();
});

const lines = [...document.querySelectorAll('#lines div')];
const original = lines.map(line => line.innerHTML);
let typing;
if (!reduced.matches) {
  lines.forEach(line => line.classList.add("waiting"));
  let i = 0;
  const contents = lines.map(line => line.textContent);
  let count = 0;
  typing = setInterval(() => {
    const line = lines[i];
    line.classList.remove("waiting");
    line.textContent = contents[i].slice(0, ++count);
    if (count === contents[i].length) {
      line.innerHTML = original[i];
      count = 0;
      if (++i === lines.length) clearInterval(typing);
    }
  }, 28);
}
player.addEventListener('click', () => {
  clearInterval(typing);
  lines.forEach((line,i) => {
    if (line.innerHTML !== original[i]) line.innerHTML = original[i];
    line.classList.remove("waiting");
  });
  index = (index + 1) % states.length;
  select('#status').textContent = states[index];
  renderFace();
  if (!reduced.matches) player.animate([{translate:'0 0'},{translate:'0 -12px'},{translate:'0 0'}],240);
});

const menu = select('#menu');
const links = select('#links');
function setMenu(open) {
  links.classList.toggle('active', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
  menu.textContent = open ? '×' : '☰';
}
menu.addEventListener('click', () => setMenu(!links.classList.contains('active')));
select('nav').querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && links.classList.contains('active')) {
    setMenu(false);
    menu.focus();
  }
});
matchMedia('(min-width:768px)').addEventListener('change', () => setMenu(false));
function onScroll() {
  select('header').classList.toggle('scrolled', scrollY >= 60);
  select('#top').hidden = scrollY < 300;
}
addEventListener('scroll', onScroll, {passive:true});
onScroll();
const observer = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.intersectionRatio >= .2) {
    entry.target.parentElement.classList.add('seen');
    observer.unobserve(entry.target);
  }
}), {threshold:.2});
document.querySelectorAll('h2').forEach(h => observer.observe(h));


const sectionLinks = [...links.querySelectorAll('a')];
const sections = sectionLinks.map(link => select(link.hash));
function highlightSection() {
  const active = sections.findLastIndex(section => section.getBoundingClientRect().top <= innerHeight * .35);
  sectionLinks.forEach((link, i) => {
    if (i === active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
addEventListener('scroll', highlightSection, {passive:true});
highlightSection();
