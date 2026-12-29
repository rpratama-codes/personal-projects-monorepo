const STORIES = [
  {
    id: 'calm-typography',
    title: 'Why Calm Typography Makes Complex Ideas Easier to Trust',
    snippet: 'When you strip away popups, sidebars, and noisy chrome, readers stop skimming and actually stay with an argument until the final paragraph.',
    author: 'Elena Vance',
    bio: 'Product designer and typographer writing about reading interfaces, calm software, and editorial craft.',
    topic: 'Design',
    tags: ['Design', 'Typography', 'Writing'],
    date: 'Dec 18, 2026',
    comments: 14,
    palette: ['#1a8917', '#e8f5e9', '#114b10'],
    body: `
      <p>Most websites treat attention like a scarce mineral to be mined as quickly as possible. Banners slide down from the top, newsletters interrupt paragraph two, and three different widgets compete at the edge of your peripheral vision.</p>
      <p>Yet the publications people return to for years almost always share a quiet restraint: generous whitespace, a comfortable 680-pixel measure, and typography chosen for sustained reading rather than novelty.</p>
      <h2>The 680-pixel sweet spot</h2>
      <p>Typographers have known for centuries that lines longer than 75 characters tire the eye. On the return sweep from the end of one line to the start of the next, readers subtly lose their place. Keeping body text near <code>680px</code> at <code>20px</code> serif size lands squarely in the optimal 62–72 characters per line.</p>
      <blockquote><p>Good editorial design doesn't announce itself. It disappears the moment the second sentence pulls you into the writer's world.</p></blockquote>
      <p>Notice how pairing a crisp geometric sans-serif for headlines and UI labels with a warm editorial serif for body copy creates immediate visual hierarchy without needing loud colors or heavy borders.</p>
      <hr />
      <h2>Designing for both daylight and midnight</h2>
      <p>Using CSS custom properties makes supporting dark mode effortless while preserving Blogger's native Theme Designer variables:</p>
      <pre><code>:root {
  --bg: #ffffff;
  --text: #242424;
  --accent: #1a8917;
}

:root[data-theme="dark"] {
  --bg: #121212;
  --text: #ececec;
  --accent: #2ea043;
}</code></pre>
      <p>When every surface, hairline border, and muted label derives from a small semantic palette, switching themes feels natural rather than inverted.</p>
    `
  },
  {
    id: 'fast-static-thinking',
    title: 'Zero-Dependency JavaScript: Keeping Personal Blogs Instant in 2026',
    snippet: 'You do not need a 400KB framework bundle to ship reading progress bars, dark mode, newsletter popups, and copyable code snippets.',
    author: 'Marcus Chen',
    bio: 'Staff frontend engineer obsessed with web performance, semantic HTML, and durable publishing tools.',
    topic: 'Engineering',
    tags: ['Engineering', 'Performance', 'JavaScript'],
    date: 'Dec 12, 2026',
    comments: 9,
    palette: ['#242424', '#f2f2f2', '#6b6b6b'],
    body: `
      <p>Personal blogs have a remarkable advantage over complex web apps: their content is mostly text and images. That means a well-crafted blog can paint its first meaningful paragraph in under 300 milliseconds on almost any connection.</p>
      <h2>Progressive enhancement still wins</h2>
      <p>Every interactive touch in this theme—the reading progress hairline, code block copy buttons, email newsletter popup, and dark mode persistence—runs in plain vanilla JavaScript with zero build-time npm dependencies.</p>
      <blockquote><p>Fast pages feel respectful. They tell the reader that their time matters more than your analytics stack.</p></blockquote>
      <p>Because Blogger serves HTML directly from Google's edge infrastructure, combining it with clean Layout v3 markup and <code>b:css='false'</code> produces Lighthouse scores that rival modern static site generators.</p>
    `
  },
  {
    id: 'notes-on-clear-writing',
    title: 'Write for One Curious Reader, Not an Imaginary Algorithm',
    snippet: 'The essays that travel farthest usually begin as a clear explanation written to answer a single honest question.',
    author: 'Soraia Patel',
    bio: 'Essayist and editor helping engineers and founders turn rough technical notes into memorable stories.',
    topic: 'Writing',
    tags: ['Writing', 'Essays', 'Creativity'],
    date: 'Dec 4, 2026',
    comments: 21,
    palette: ['#b5651d', '#fdf3e7', '#6c3b0c'],
    body: `
      <p>Whenever a draft starts feeling stiff, it is usually because I am trying to impress an invisible committee instead of speaking plainly to one curious friend sitting across the table.</p>
      <h2>Cut the throat-clearing</h2>
      <p>Delete your first paragraph and see if the second paragraph makes a stronger opening. Nine times out of ten, it does. Readers decide within ten seconds whether you have something concrete to say.</p>
      <hr />
      <p>Finish with a clear takeaway or an open question that invites thoughtful responses in the comments below.</p>
    `
  },
  {
    id: 'sustainable-focus',
    title: 'Building a Quiet Weekly Publishing Ritual That Actually Lasts',
    snippet: 'Consistency rarely comes from heroic bursts of motivation; it comes from lowering the friction between having an idea and hitting publish.',
    author: 'Daniel Park',
    bio: 'Independent writer and software builder exploring tools for thought and sustainable creative habits.',
    topic: 'Productivity',
    tags: ['Productivity', 'Writing', 'Habits'],
    date: 'Nov 27, 2026',
    comments: 6,
    palette: ['#2b59c3', '#edf2ff', '#163172'],
    body: `
      <p>Most blogs go quiet after four posts—not because the author ran out of ideas, but because every post felt like it had to be a definitive manifesto.</p>
      <p>Treat your blog like a public notebook. Short 600-word notes published steadily beat ambitious 4,000-word drafts that sit unpublished forever.</p>
    `
  }
];

const TOPICS = ['For you', 'Design', 'Engineering', 'Writing', 'Productivity'];
let activeTopic = 'For you';
let searchQuery = '';
let activeStory = STORIES[0];
let currentView = 'feed';

const toastEl = document.getElementById('toast');
let toastTimer;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 2200);
}

function makeThumbSvg(palette, seed) {
  return `<svg viewBox="0 0 320 214" xmlns="http://www.w3.org/2000/svg">
    <rect width="320" height="214" fill="${palette[1]}" />
    <circle cx="${70 + seed * 45}" cy="${65 + seed * 15}" r="74" fill="${palette[0]}" opacity="0.22" />
    <rect x="44" y="128" width="160" height="12" rx="6" fill="${palette[2]}" opacity="0.35" />
    <rect x="44" y="150" width="108" height="10" rx="5" fill="${palette[2]}" opacity="0.2" />
    <circle cx="248" cy="148" r="36" fill="${palette[0]}" opacity="0.85" />
  </svg>`;
}

function renderTopics() {
  document.getElementById('topicBar').innerHTML = TOPICS.map(t =>
    `<button type="button" class="topic-tab ${t === activeTopic ? 'is-active' : ''}" data-topic="${t}">${t}</button>`
  ).join('');

  document.getElementById('topicsCloud').innerHTML = TOPICS.slice(1).map(t =>
    `<button type="button" class="topic-pill" data-topic="${t}">${t}</button>`
  ).join('');
}

function renderStaffPicks() {
  document.getElementById('staffPicksList').innerHTML = STORIES.slice(0, 3).map(s => `
    <li class="staff-pick-item">
      <div class="staff-pick-author">
        <span class="avatar-xs avatar-placeholder">${s.author[0]}</span>
        <span>${s.author}</span>
      </div>
      <h3 class="staff-pick-title"><a href="#story-${s.id}" data-open-story="${s.id}">${s.title}</a></h3>
      <span class="staff-pick-date">${s.date}</span>
    </li>
  `).join('');
}

function renderFeed() {
  const filtered = STORIES.filter(s => {
    const matchTopic = activeTopic === 'For you' || s.topic === activeTopic;
    const q = searchQuery.trim().toLowerCase();
    const matchSearch = !q || s.title.toLowerCase().includes(q) || s.snippet.toLowerCase().includes(q) || s.topic.toLowerCase().includes(q);
    return matchTopic && matchSearch;
  });

  const stream = document.getElementById('postStream');
  if (!filtered.length) {
    stream.innerHTML = `<div style="padding:48px 0;color:var(--text-muted);">No stories matched "${searchQuery}".</div>`;
    return;
  }

  stream.innerHTML = filtered.map((s, idx) => `<article class="post-card">
    <div class="post-card-author">
      <span class="avatar-xs avatar-placeholder">${s.author[0]}</span>
      <span class="post-author-name">${s.author}</span>
      <span>in</span>
      <button type="button" class="post-card-in-label" data-topic="${s.topic}">${s.topic}</button>
    </div>
    <div class="post-card-body">
      <div class="post-card-text">
        <h2 class="post-card-title"><a href="#story-${s.id}" data-open-story="${s.id}">${s.title}</a></h2>
        <p class="post-card-snippet">${s.snippet}</p>
      </div>
      <a href="#story-${s.id}" class="post-card-thumb" data-open-story="${s.id}" aria-label="${s.title}">
        ${makeThumbSvg(s.palette, idx)}
      </a>
    </div>
    <div class="post-card-footer">
      <div class="post-card-meta-left">
        <button type="button" class="topic-pill" data-topic="${s.topic}">${s.topic}</button>
        <time>${s.date}</time>
        <span class="meta-sep">·</span>
        <span>${s.comments} responses</span>
      </div>
      <div class="post-card-actions">
        <button type="button" class="share-action-btn" data-share-story="${s.id}" aria-label="Share story">
          <svg fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24">
            <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
            <polyline points="16 6 12 2 8 6" />
            <line x1="12" y1="2" x2="12" y2="15" />
          </svg>
          <span>Share</span>
        </button>
      </div>
    </div>
  </article>`).join('');
}

function openArticle(storyId) {
  const s = STORIES.find(x => x.id === storyId) || STORIES[0];
  activeStory = s;
  currentView = 'article';

  document.getElementById('feedView').classList.add('is-hidden');
  document.getElementById('articleView').classList.remove('is-hidden');
  document.getElementById('readingProgress').classList.remove('is-hidden');
  document.getElementById('navFeedBtn').classList.remove('is-active');
  document.getElementById('navArticleBtn').classList.add('is-active');

  document.getElementById('artTitle').textContent = s.title;
  document.getElementById('artAvatar').textContent = s.author[0];
  document.getElementById('artAuthor').textContent = s.author;
  document.getElementById('artDate').textContent = s.date;
  document.getElementById('artComments').textContent = s.comments;
  document.getElementById('articleBody').innerHTML = s.body;

  const words = document.getElementById('articleBody').innerText.trim().split(/\s+/).length;
  document.getElementById('artReadTime').textContent = `${Math.max(1, Math.ceil(words / 200))} min read`;

  document.querySelectorAll('#articleBody pre').forEach(pre => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'code-copy-btn';
    btn.textContent = 'Copy';
    btn.onclick = () => {
      navigator.clipboard?.writeText(pre.querySelector('code')?.textContent || pre.textContent);
      btn.textContent = 'Copied';
      setTimeout(() => (btn.textContent = 'Copy'), 1500);
    };
    pre.appendChild(btn);
  });

  document.getElementById('artTags').innerHTML = s.tags.map(t =>
    `<button type="button" class="topic-pill" data-topic="${t}">${t}</button>`
  ).join('');

  document.getElementById('bioAvatar').textContent = s.author[0];
  document.getElementById('bioName').textContent = `Written by ${s.author}`;
  document.getElementById('bioDesc').textContent = s.bio;

  window.scrollTo({ top: 0, behavior: 'instant' });
}

function openFeed() {
  currentView = 'feed';
  document.getElementById('articleView').classList.add('is-hidden');
  document.getElementById('readingProgress').classList.add('is-hidden');
  document.getElementById('feedView').classList.remove('is-hidden');
  document.getElementById('navArticleBtn').classList.remove('is-active');
  document.getElementById('navFeedBtn').classList.add('is-active');
  renderFeed();
  window.scrollTo({ top: 0, behavior: 'instant' });
}

document.addEventListener('click', e => {
  const topicEl = e.target.closest('[data-topic]');
  if (topicEl) {
    activeTopic = topicEl.getAttribute('data-topic');
    if (!TOPICS.includes(activeTopic)) activeTopic = 'For you';
    renderTopics();
    openFeed();
    return;
  }

  const openEl = e.target.closest('[data-open-story]');
  if (openEl) {
    e.preventDefault();
    openArticle(openEl.getAttribute('data-open-story'));
    return;
  }

  if (e.target.closest('[data-share-story]')) {
    showToast('Story link copied');
  }
});

const newsletterModal = document.getElementById('newsletterModal');
const newsletterEmail = document.getElementById('newsletterEmail');
function openNewsletter() {
  newsletterModal.classList.add('is-open');
  newsletterModal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
  setTimeout(() => newsletterEmail.focus(), 120);
}
function closeNewsletter() {
  newsletterModal.classList.remove('is-open');
  newsletterModal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
}

document.getElementById('artShareBtn').onclick = () => showToast('Story link copied');
document.getElementById('brandLink').onclick = e => { e.preventDefault(); openFeed(); };
document.getElementById('backToFeedBtn').onclick = openFeed;
document.getElementById('navFeedBtn').onclick = openFeed;
document.getElementById('navArticleBtn').onclick = () => openArticle(activeStory.id);
document.getElementById('subscribeBtn').onclick = openNewsletter;
document.getElementById('followInlineBtn').onclick = openNewsletter;
document.getElementById('bioFollowBtn').onclick = openNewsletter;
document.getElementById('newsletterCloseBtn').onclick = closeNewsletter;
newsletterModal.addEventListener('click', e => { if (e.target === newsletterModal) closeNewsletter(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && newsletterModal.classList.contains('is-open')) closeNewsletter(); });
document.getElementById('newsletterForm').addEventListener('submit', e => {
  e.preventDefault();
  const email = newsletterEmail.value.trim();
  e.target.reset();
  closeNewsletter();
  showToast(`Subscribed ${email}!`);
});

document.getElementById('searchInput').addEventListener('input', e => {
  searchQuery = e.target.value;
  if (currentView !== 'feed') openFeed();
  else renderFeed();
});

document.getElementById('themeToggle').onclick = () => {
  const root = document.documentElement;
  const isDark = root.getAttribute('data-theme') === 'dark';
  if (isDark) {
    root.removeAttribute('data-theme');
    try { localStorage.setItem('medium_theme_mode', 'light'); } catch {}
  } else {
    root.setAttribute('data-theme', 'dark');
    try { localStorage.setItem('medium_theme_mode', 'dark'); } catch {}
  }
};

window.addEventListener('scroll', () => {
  if (currentView !== 'article') return;
  const body = document.getElementById('articleBody');
  const rect = body.getBoundingClientRect();
  const total = body.offsetHeight - window.innerHeight * 0.5;
  const pct = total > 0 ? Math.min(100, Math.max(0, (-rect.top / total) * 100)) : 0;
  document.getElementById('readingProgress').style.width = pct.toFixed(1) + '%';
}, { passive: true });

renderTopics();
renderStaffPicks();
renderFeed();
