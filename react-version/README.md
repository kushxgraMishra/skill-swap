# SkillSwap React version

This folder contains the end-sem React version. The original midsem HTML/CSS/JavaScript files remain in the parent folder.

## Run locally

1. Install Node.js if it is not already installed.
2. Open a terminal in this folder.
3. Run `npm install` once.
4. Run `npm run dev` and open the local address printed in the terminal.

Bootstrap 5 is loaded from its CDN in `index.html`, so the page needs an internet connection for Bootstrap styling. React state and browser `localStorage` are used for the interactive features; data stays in the same browser and computer.

## Main files

- `src/main.jsx` starts the React app.
- `src/App.jsx` contains the page and its components.
- `src/data.js` contains sample profiles and shared form options.
- `src/styles.css` contains the custom styles layered over Bootstrap.
