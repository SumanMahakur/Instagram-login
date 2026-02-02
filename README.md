# React Instagram Login Page

A clean, responsive Instagram-style login page built with React, TypeScript, and Tailwind CSS. UI only—no backend or authentication logic.

## Features

- **UI design**: Matches Instagram’s look (fonts, spacing, colors, layout)
- **Centered login card**: White card with border, similar to Instagram’s web login
- **Login form**: Username/email and password inputs with placeholders and focus states
- **Bonus elements**: Instagram logo, “Forgot password?” link, “OR” divider, “Log in with Facebook” button
- **Sign-up message**: “If you don’t have an account, Sign up for Instagram.” with “Sign up” as a link
- **Responsive**: Works on mobile, tablet, and desktop

## Tech Stack

- React 19 (functional components)
- TypeScript
- Vite
- Tailwind CSS v4
- CSS custom properties for Instagram-style colors

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Scripts

- `npm run dev` – Start dev server
- `npm run build` – Production build
- `npm run preview` – Preview production build

## Project Structure

```
src/
├── components/
│   ├── LoginPage.tsx    # Main login page
│   ├── LoginPage.css    # Login page styles
│   └── InstagramLogo.tsx # Instagram logo SVG
├── App.tsx
├── main.tsx
└── index.css            # Global styles + Tailwind
```

## Styling

- **Colors**: Instagram palette via CSS variables in `index.css` (`--ig-bg`, `--ig-link`, etc.)
- **Fonts**: System stack (-apple-system, Segoe UI, Roboto, etc.)
- **Layout**: Flexbox, max-width 350px for the card, responsive padding

No backend or auth is implemented; the form only handles local state for a UI demo.
