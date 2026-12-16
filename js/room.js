const bubble = select('.bubble');
const tips = ['Hello!', 'Coding!', 'Bug found!', 'AI time!', 'Level up!', 'Zzz...'];
let bubbleTimer;
function speak(message, duration = 2600) {
  clearTimeout(bubbleTimer);
  bubble.textContent = message;
  bubble.hidden = false;
  bubbleTimer = setTimeout(() => bubble.hidden = true, duration);
}
speak(matchMedia('(pointer:coarse)').matches || innerWidth < 768 ? 'Tap me!' : 'Click me!', 8500);

player.addEventListener('click', () => {
  speak(tips[index]);
});
const arcade = select('.arcade');
arcade.addEventListener('click', () => {
  player.click();
  speak('1UP! +100 XP');
  arcade.classList.add('lit');
  if (!reduced.matches) {
    for (let i=0; i<7; i++) {
      const gem = document.createElement('img');
      gem.alt = '';
      gem.src = 'images/crystal.svg';
      arcade.append(gem);
      const flight = gem.animate([
        {transform:'translate(0,0)', opacity:1},
        {transform:`translate(${-25-i*19}px,${-68-(i%3)*25}px)`,opacity:1,offset:.65},
        {transform:`translate(${-40-i*22}px,12px)`,opacity:0}
      ], 800+i*50);
      flight.onfinish = () => gem.remove();
    }
  }
  setTimeout(() => arcade.classList.remove('lit'),1200);
});

const iconNames = {
  Python:'python', Java:'java', C:'c', HTML5:'html-5', CSS3:'css', JavaScript:'javascript',
  React:'react', 'Spring Boot':'spring', Docker:'docker', Cloudflare:'cloudflare',
  Git:'git', GitHub:'github', 'VS Code':'visual-studio-code'
};
document.querySelectorAll('.stack li').forEach(item => {
  const icon = iconNames[item.textContent];
  if (!icon) return;
  const img = document.createElement('img');
  img.width = img.height = 22;
  img.loading = 'lazy';
  img.src = 'images/icons/' + icon + '.svg';
  img.alt = '';
  item.prepend(img);
});
