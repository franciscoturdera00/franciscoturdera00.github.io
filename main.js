// ===== Initialize JS class =====
document.documentElement.classList.add('js');

// ===== Theme Toggle =====
const themeToggle = document.querySelector('.theme-toggle');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');

function resolveTheme() {
  const saved = localStorage.getItem('theme');
  if (saved) {
    return saved;
  }
  return prefersDark.matches ? 'dark' : 'light';
}

function applyTheme(theme) {
  document.documentElement.classList.remove('theme-light', 'theme-dark');
  document.documentElement.classList.add(theme === 'dark' ? 'theme-dark' : 'theme-light');
}

function initTheme() {
  const theme = resolveTheme();
  applyTheme(theme);
}

themeToggle.addEventListener('click', () => {
  const current = resolveTheme();
  const next = current === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  localStorage.setItem('theme', next);
});

initTheme();

// Listen for system theme changes
prefersDark.addEventListener('change', (e) => {
  if (!localStorage.getItem('theme')) {
    const theme = e.matches ? 'dark' : 'light';
    applyTheme(theme);
  }
});

// ===== Scroll-triggered Reveal =====
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
});

revealElements.forEach((el) => {
  revealObserver.observe(el);
});

// ===== Cycling Tagline =====
const cyclingTagline = document.querySelector('.cycling-tagline');
const taglines = [
  "I build agentic systems.",
  "I design and teach live Claude trainings.",
  "I ship production systems.",
  "I turn complexity into learning."
];

let taglineIndex = 1; // taglines[0] is already shown statically on load
const taglineInterval = 3000; // 3 seconds per tagline

function rotateTagline() {
  cyclingTagline.textContent = taglines[taglineIndex];
  taglineIndex = (taglineIndex + 1) % taglines.length;
}

// Start the rotation only if user does not prefer reduced motion
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  setInterval(rotateTagline, taglineInterval);
}

// ===== GitHub Grid =====
const fallbackRepos = [
  {
    name: 'resume-kit',
    language: 'Python',
    description: 'A Claude skill that keeps a stateful master resume and generates tailored one-page resumes (editable .docx + PDF). Local, no API keys.',
    stars: 0,
    url: 'https://github.com/franciscoturdera00/resume-kit'
  },
  {
    name: 'lilo',
    language: 'Shell',
    description: 'A standardized framework for managing Claude Code projects: scaffolds and manages projects with dedicated agile agentic teams and routes their messages/blockers to your phone or terminal.',
    stars: 2,
    url: 'https://github.com/franciscoturdera00/lilo'
  },
  {
    name: 'amazon-buy-scraper',
    language: 'Python',
    description: 'Monitors Amazon product prices and auto-purchases below per-product threshold. Playwright + persistent logged-in session.',
    stars: 0,
    url: 'https://github.com/franciscoturdera00/amazon-buy-scraper'
  },
  {
    name: 'resume-automation',
    language: 'Python',
    description: 'CLI tool that tailors a master resume to any job posting using Claude and generates a polished ATS-friendly DOCX.',
    stars: 0,
    url: 'https://github.com/franciscoturdera00/resume-automation'
  },
  {
    name: 'Expenses_Tracker',
    language: 'Python',
    description: '',
    stars: 0,
    url: 'https://github.com/franciscoturdera00/Expenses_Tracker'
  },
  {
    name: 'chess_analyzer',
    language: 'Python',
    description: 'Stockfish primary analysis and Claude pattern analysis on your chess.com last n months of games.',
    stars: 0,
    url: 'https://github.com/franciscoturdera00/chess_analyzer'
  },
  {
    name: 'Asteroids',
    language: 'Python',
    description: '',
    stars: 0,
    url: 'https://github.com/franciscoturdera00/Asteroids'
  },
  {
    name: 'WordleQuery',
    language: 'Python',
    description: '',
    stars: 0,
    url: 'https://github.com/franciscoturdera00/WordleQuery'
  },
  {
    name: 'TradingNewsChecker',
    language: 'Python',
    description: '',
    stars: 0,
    url: 'https://github.com/franciscoturdera00/TradingNewsChecker'
  },
  {
    name: 'fundacion40-bingo',
    language: 'JavaScript',
    description: '',
    stars: 0,
    url: 'https://github.com/franciscoturdera00/fundacion40-bingo'
  },
  {
    name: 'advent_of_code_2015',
    language: 'Python',
    description: 'Advent of Code personal submissions.',
    stars: 0,
    url: 'https://github.com/franciscoturdera00/advent_of_code_2015'
  },
  {
    name: 'advent_of_code_2024',
    language: 'Python',
    description: 'Advent of Code personal submissions.',
    stars: 0,
    url: 'https://github.com/franciscoturdera00/advent_of_code_2024'
  },
  {
    name: 'CalculatorApplication',
    language: 'Java',
    description: '',
    stars: 0,
    url: 'https://github.com/franciscoturdera00/CalculatorApplication'
  },
  {
    name: 'BattleShipAI',
    language: 'Python',
    description: '',
    stars: 0,
    url: 'https://github.com/franciscoturdera00/BattleShipAI'
  },
  {
    name: 'WordleAI',
    language: 'Python',
    description: 'An AI to solve Wordle.',
    stars: 1,
    url: 'https://github.com/franciscoturdera00/WordleAI'
  },
  {
    name: 'SpitBallin',
    language: 'Swift',
    description: 'WatchOS game where you spit at evil bubbles to make them pop!',
    stars: 0,
    url: 'https://github.com/franciscoturdera00/SpitBallin'
  }
];

function getLanguageColor(language) {
  const colors = {
    'Python': '#3776ab',
    'JavaScript': '#f1e05a',
    'Java': '#b07219',
    'Swift': '#fa7343',
    'Shell': '#89e051',
    'HTML': '#e34c26',
    'TypeScript': '#3178c6',
    'Go': '#00add8',
    'Rust': '#ce422b'
  };
  return colors[language] || '#858585';
}

function renderRepoCard(repo) {
  const card = document.createElement('div');
  card.className = 'repo-card';

  let starsHtml = '';
  if (repo.stars > 0) {
    starsHtml = `<span title="${repo.stars} stars">★ ${repo.stars}</span>`;
  }

  let descHtml = '';
  if (repo.description) {
    descHtml = `<p>${repo.description}</p>`;
  }

  card.innerHTML = `
    <h3><a href="${repo.url}" target="_blank" rel="noopener noreferrer">${repo.name}</a></h3>
    ${descHtml}
    <div class="repo-meta">
      <span class="repo-language">
        <span class="repo-language-dot" style="background-color: ${getLanguageColor(repo.language)}"></span>
        ${repo.language}
      </span>
      ${starsHtml}
    </div>
  `;

  return card;
}

function renderGitHubGrid(repos) {
  const container = document.getElementById('github-repos');
  container.innerHTML = '';

  // Cap at ~12 items
  const displayed = repos.slice(0, 12);

  displayed.forEach((repo) => {
    container.appendChild(renderRepoCard(repo));
  });
}

// Repos to always hide from the GitHub grid, live fetch or fallback alike.
const EXCLUDED_REPOS = ['consultancy-site', 'kennel-calculator'];

async function fetchGitHubRepos() {
  try {
    const response = await fetch(
      'https://api.github.com/users/franciscoturdera00/repos?per_page=100',
      {
        headers: {
          'Accept': 'application/vnd.github.v3+json'
        }
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const repos = await response.json();

    // Filter out forks and explicitly excluded repos, sort by pushed_at descending
    const filtered = repos
      .filter((r) => !r.fork && !EXCLUDED_REPOS.includes(r.name))
      .sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at))
      .map((r) => ({
        name: r.name,
        language: r.language || 'Other',
        description: r.description || '',
        stars: r.stargazers_count || 0,
        url: r.html_url
      }));

    renderGitHubGrid(filtered);
  } catch (error) {
    console.warn('Failed to fetch GitHub repos, using fallback:', error);
    renderGitHubGrid(fallbackRepos);
  }
}

// Fetch on load
fetchGitHubRepos();

// ===== Accessibility: Smooth scroll fallback =====
if (!window.CSS || !window.CSS.supports('scroll-behavior', 'smooth')) {
  document.documentElement.style.scrollBehavior = 'auto';
}
