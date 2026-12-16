const repoGrid = document.querySelector('#repos');
const filters = document.querySelector('#filters');
const more = document.querySelector('#more');
const pageSize = 6;
const projectState = {phase:'loading', items:[], language:'All', limit:pageSize};
// These two public Codyssey projects have local screenshots, including when the API is unavailable.
const showcases = [
  {
    repo:'codyssey_final', title:'줍줍각', image:'price.jpg', width:1425, height:891, alt:'줍줍각의 상품 검색과 최근 비교한 상품 화면',
    summary:'새 상품과 중고 매물의 가격을 비교하고, 구매 조건을 AI 비서에게 물어볼 수 있습니다.',
    tools:['React','Spring Boot','FastAPI','Gemini']
  },
  {
    repo:'codyssey_a1_3', title:'AI Study Coach', image:'study.png', width:1024, height:1975, alt:'AI Study Coach의 학습 계획과 코칭 화면',
    summary:'학습 목표와 현재 수준을 입력하면 AI가 공부 계획을 짜고 질문에 답합니다.',
    tools:['JavaScript','Python','FastAPI','Gemini']
  }
];
const preview = document.querySelector('#preview');
const previewBody = preview.querySelector('.preview-body');
preview.querySelector('button').addEventListener('click', () => preview.close());
preview.addEventListener('click', event => {
  if (event.target === preview) preview.close();
});
function featureCard({repo,title,image,width,height,alt,summary,tools}) {
  const article = document.createElement('article');
  article.className = 'feature';
  article.innerHTML = `
    <button class="shot" aria-label="${title} 화면 확대" aria-haspopup="dialog">
      <img loading="lazy" width="${width}" height="${height}" src="images/${image}" alt="${alt}"><span>＋ 확대</span>
    </button>
    <div class="feature-copy">
      <h3>${title}</h3><code>${repo}</code>
      <p>${summary}</p>
      <ul>${tools.map(tool => `<li>${tool}</li>`).join('')}</ul>
      <a href="https://github.com/byeongchan/${repo}">GitHub ↗</a>
    </div>`;
  article.querySelector('button').addEventListener('click', () => {
    document.querySelector('#preview-name').textContent = title;
    const img = article.querySelector('img').cloneNode();
    img.loading = 'eager';
    previewBody.replaceChildren(img);
    preview.showModal();
    previewBody.scrollTop = 0;
  });
  return article;
}
document.querySelector('#featured').replaceChildren(...showcases.map(featureCard));
const projectNotes = {
  'codyssey_all_E1_3':['Mini NPU Simulator','2차원 패턴과 필터의 곱셈 누적값으로 패턴을 판별합니다.'],
  'codyssey_all_E1_2':['Python과 Git 실전 퀴즈','터미널에서 객관식 20문제로 Python 문법과 Git 명령어를 복습합니다.'],
  'codyssey_all_E1-1':['Docker 개발 환경','NGINX를 컨테이너로 실행하고 포트 연결과 데이터 보존을 검증했습니다.'],
  'codyssey_m1_1':['Apple 주가 분석','일별 주가를 바탕으로 연도별 수익률과 변동성이 큰 시기를 비교합니다.'],
  'codyssey_a1_2':['AI 여행 리포트','여행 날짜에 맞는 국내 여행지를 추천하고 주변 맛집을 함께 찾습니다.'],
  'codyssey_a1_1':['프롬프트 관리 도구','콘솔에서 프롬프트를 검색하고 자주 쓰는 문장을 즐겨찾기에 모읍니다.'],
  'codyssey_m1_2':['AI Data Insight','날짜별 데이터를 등록하고 AI로 추세와 요약을 확인합니다.'],
  'codyssey_all_1-1':['ByeongChan Portfolio','순수 JavaScript로 만든 픽셀 작업실입니다.']
};
showcases.forEach(({repo,title,summary}) => {projectNotes[repo] = [title,summary];});

function projectText(name, description) {
  const text = description?.trim() || '';
  const separator = text.indexOf('|');
  if (separator >= 0) {
    return [text.slice(0, separator).trim() || name, text.slice(separator + 1).trim()];
  }
  const [title, summary] = projectNotes[name] || [];
  return [title || name, text || summary];
}

function projectCard({name,description,language,updated_at}) {
  const card = document.createElement('article');
  card.className = 'card';
  card.innerHTML = `<h3><a href="https://github.com/byeongchan/${encodeURIComponent(name)}"></a></h3><p></p><div></div>`;
  const [title, detail] = projectText(name, description);
  card.querySelector('a').textContent = title;
  if (title !== name) {
    const id = document.createElement('code');
    id.textContent = name;
    card.querySelector('h3').after(id);
  }
  const summary = card.querySelector('p');
  if (detail) summary.textContent = detail;
  else summary.remove();
  const meta = card.querySelector('div');
  const tag = document.createElement('span');
  tag.textContent = language || 'GitHub';
  tag.dataset.language = tag.textContent;
  meta.append(tag, updated_at?.slice(0,10) || '');
  return card;
}
function renderProjects() {
  const {phase,items,language} = projectState;
  const status = document.querySelector('#repo-status');
  status.hidden = phase !== 'stale';
  status.textContent = phase === 'stale' ? '목록을 갱신하지 못해 마지막으로 저장한 결과를 표시합니다.' : '';
  more.hidden = true;
  filters.replaceChildren();
  repoGrid.replaceChildren();
  if (phase === 'loading') {
    repoGrid.innerHTML = '<p class="loading">프로젝트를 불러오는 중입니다.</p>';
    return;
  }
  if (phase === 'error') {
    repoGrid.innerHTML = '<div><p>프로젝트를 불러올 수 없습니다.</p><button class="btn">다시 시도</button></div>';
    repoGrid.querySelector('button').addEventListener('click', loadProjects);
    return;
  }
  if (!items.length) {
    repoGrid.textContent = '표시할 프로젝트가 없습니다.';
    return;
  }
  const languages = new Set(items.map(repo => repo.language).filter(Boolean));
  ['All', ...languages].forEach(label => {
    const button = document.createElement('button');
    button.textContent = label;
    button.dataset.language = label;
    button.setAttribute('aria-pressed', String(label === language));
    filters.append(button);
  });
  renderCards();
}
function renderCards() {
  const {items,language,limit} = projectState;
  const visible = items.filter(repo => language === 'All'
    ? !showcases.some(feature => feature.repo === repo.name)
    : repo.language === language);
  if (!visible.length) {
    repoGrid.textContent = '표시할 다른 프로젝트가 없습니다.';
    more.hidden = true;
    return;
  }
  repoGrid.replaceChildren(...visible.slice(0,limit).map(projectCard));
  more.hidden = visible.length <= limit;
}
filters.addEventListener('click', event => {
  const button = event.target.closest('button[data-language]');
  if (!button || !filters.contains(button)) return;
  projectState.language = button.dataset.language;
  projectState.limit = pageSize;
  renderProjects();
  filters.querySelector('[aria-pressed=true]').focus({preventScroll:true});
});
more.addEventListener('click', () => {
  const firstNew = projectState.limit;
  projectState.limit += pageSize;
  renderCards();
  repoGrid.children[firstNew]?.querySelector('a').focus({preventScroll:true});
});
const projectCacheKey = 'byeongchan:codyssey:v1';
const cacheLifetime = 30 * 60 * 1000;

function readProjectCache() {
  try {
    const cache = JSON.parse(localStorage.getItem(projectCacheKey));
    if (!Number.isFinite(cache?.savedAt) || cache.savedAt > Date.now()) return null;
    if (!Array.isArray(cache.items) || !cache.items.every(item =>
      typeof item?.name === 'string' && /codyssey/i.test(item.name) &&
      [item.description, item.language, item.updated_at].every(value =>
        value == null || typeof value === 'string'))) return null;
    return cache;
  } catch {
    return null;
  }
}

function saveProjectCache(items) {
  try {
    localStorage.setItem(projectCacheKey, JSON.stringify({savedAt:Date.now(), items}));
  } catch {
    // Storage may be disabled or full. Keep rendering the live results.
  }
}

async function loadProjects() {
  const cache = readProjectCache();
  if (cache && Date.now() - cache.savedAt < cacheLifetime) {
    projectState.items = cache.items;
    projectState.phase = 'success';
    renderProjects();
    return;
  }
  projectState.phase = 'loading';
  renderProjects();
  try {
    const repos = [];
    let page = 1;
    while (true) {
      const response = await fetch(`https://api.github.com/users/byeongchan/repos?type=owner&sort=updated&per_page=100&page=${page}`,
        {signal:AbortSignal.timeout(12000)});
      if (!response.ok) throw new Error(String(response.status));
      const batch = await response.json();
      repos.push(...batch);
      if (batch.length < 100) break;
      page++;
    }
    projectState.items = repos.filter(({name}) => /codyssey/i.test(name))
      .map(({name,description,language,updated_at}) => ({name,description,language,updated_at}));
    saveProjectCache(projectState.items);
    projectState.phase = 'success';
  } catch {
    projectState.items = cache?.items || [];
    projectState.phase = cache ? 'stale' : 'error';
  }
  renderProjects();
}
const projectObserver = new IntersectionObserver(entries => {
  if (entries.some(entry => entry.isIntersecting)) {
    projectObserver.disconnect();
    loadProjects();
  }
}, {rootMargin:'400px'});
projectObserver.observe(document.querySelector('#projects'));
