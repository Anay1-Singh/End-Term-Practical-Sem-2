# Q1 - Like Button

A simple React component that renders a heart-shaped like button. When you click it, the heart toggles between white and red, giving a clear visual cue of whether something has been "liked" or not.

## How It Works

The button holds a single piece of state -- a boolean that tracks whether the user has liked the item. Each click flips that boolean. When the state is `true`, a red heart is shown and the button gets a soft pink glow. When `false`, it reverts to a white heart with a neutral border.

There is no backend or persistence here; it is purely a front-end toggle to demonstrate state management in React.

## Tech Stack

- React (with hooks)
- Vite
- Vanilla CSS

## Running Locally

Make sure you have Node.js installed, then:

```bash
cd Q1
npm install
npm run dev
```

The dev server will start and you can open the local URL shown in your terminal.

## File Overview

| File | Purpose |
|------|---------|
| `src/App.jsx` | Main component with the like/unlike toggle logic |
| `src/App.css` | Styling for the button, hover effects, and the "liked" state |
| `src/index.css` | Minimal global resets |
| `src/main.jsx` | React entry point |
