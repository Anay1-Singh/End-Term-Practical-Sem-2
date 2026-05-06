# Q2 - Fetch and Display Users

A small React app that pulls user data from a public API and displays each person's name and email in a clean card layout.

## How It Works

When the page loads, the app sends a GET request to the JSONPlaceholder API at `https://jsonplaceholder.typicode.com/users`. While the data is being fetched, a simple loading message is shown. Once the response comes back, the app maps over the array of users and renders a card for each one containing their name and email address.

There is no authentication or write operations involved -- it is a straightforward read-only fetch to demonstrate API consumption in React.

## Tech Stack

- React (with hooks)
- Vite
- Vanilla CSS
- JSONPlaceholder API

## Running Locally

Make sure you have Node.js installed, then:

```bash
cd Q2
npm install
npm run dev
```

The dev server will start and you can open the local URL shown in your terminal.

## File Overview

| File | Purpose |
|------|---------|
| `src/App.jsx` | Main component -- fetches user data on mount and renders the card grid |
| `src/App.css` | Dark-themed styling for the cards, grid layout, and hover animations |
| `src/index.css` | Minimal global resets |
| `src/main.jsx` | React entry point |
