# Personal Site

Static single-page site showcasing engineering work and projects. No framework, no build step. Deployed to GitHub Pages.

## Stack

HTML, CSS, and vanilla JavaScript. The repo grid fetches live data from the GitHub API client-side, falling back to baked-in data if the fetch fails or is blocked.

## Testing locally

Open `index.html` directly in a browser, or serve the directory with Python:

```bash
python3 -m http.server
# visit http://localhost:8000
```

Test coverage:
- Desktop at 1440px and mobile at 390px viewport widths
- Light and dark themes (toggle persists to localStorage)
- Motion preference: verify animations disable under `prefers-reduced-motion`
- GitHub grid: block the GitHub API fetch (DevTools > Network > offline) and confirm fallback data renders

## Deploy

Target: GitHub Pages user-pages repo `franciscoturdera00.github.io`, served from the repository root on the main branch.

As of this writing, the target repo does not yet exist. Deployment is pending explicit approval before the repo is created and the initial push is sent.
