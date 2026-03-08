# Portugal or Bust 🏍️

A countdown website for our motorcycle trip to Lisbon, Portugal.

## Features
- Live countdown to arrival in Lisbon
- Animated Europe map with flight routes from Manchester, Amsterdam & Bucharest
- Rider cards with placeholder photos (swap with real ones easily)
- Elapsed trip timer with animated dirt bike wheelie
- GitHub Pages ready

## Setup

### 1. Edit dates and rider info
Open **`config.js`** and change:
```js
arrivalDateTime:  "2025-08-15T18:00:00"  // when you land in Lisbon
tripStartDateTime:"2025-08-16T09:00:00"  // first day on the bikes

riders: [
  { name: "Dave",  photo: ""  },  // add "avatars/dave.jpg" when ready
  { name: "Lars",  photo: ""  },
  { name: "Mihai", photo: ""  },
]
```

### 2. Add real photos
Drop your photos into the `avatars/` folder and update the `photo` field in `config.js`.
Supported: `.jpg`, `.png`, `.webp`

### 3. Run locally
Just open `index.html` in your browser — no build step needed.
Or use a simple server (avoids any CORS quirks):
```bash
npx serve .
# then open http://localhost:3000
```

## Deploy to GitHub Pages

1. Create a new GitHub repo (e.g. `portugal-or-bust`)
2. Push this folder to `main` branch
3. Go to repo **Settings → Pages → Source → Deploy from branch → main → / (root)**
4. Your site will be live at `https://yourusername.github.io/portugal-or-bust/`

That's it — no build tools, no node_modules, pure HTML/CSS/JS.
