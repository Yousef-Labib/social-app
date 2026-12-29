# Social App

React + TypeScript + Vite + Tailwind v4 + HeroUI + Zod + Axios + React Toastify

API: https://route-posts.routemisr.com  (set in `.env.development` / `.env.production`)

## Run

```bash
npm install
npm run dev
```

Open the link that appears in the terminal (usually http://localhost:5173).

## Pages
- /register  – create account
- /login     – log in (saves the token in localStorage)
- /          – home: all posts, create post, like, edit, delete
- /posts/:postId – post details + comments (create, edit, delete)
- /profile   – my data, upload photo, my posts
- /change-password
