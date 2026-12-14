# About Me

An Instagram-style take on [winstontrinh.com](https://winstontrinh.com), built to compare side by side with the classic site (`../winston-trinh.github.io`). Same content and the same portrait that follows your cursor, in a profile/highlights/posts layout. See [PLAN.md](PLAN.md) for the design.

```sh
npm install
npm run dev        # http://localhost:5173/aboutme-portfolio/
npm test
npm run build      # type-check and build to dist/
```

- All content comes from `src/data/resume.ts` (copied from classic); `src/data/profile.ts` turns it into the bio, highlights and posts.
- The account is public: posts and highlights show on load. **Follow** is a one-tap toggle remembered in `localStorage` (key `aboutme:following`).
- Search (top bar) and the draggable skills are ported from the classic site with their tests; `src/lib/searchIndex.ts` and `src/lib/suggest.ts` are unchanged copies, and `src/lib/searchRoutes.ts` points results at About Me's posts and highlights.
- Light and dark follow the system setting.
- Deploys to GitHub Pages on push to `main` (`.github/workflows/deploy.yml`), served under `/aboutme-portfolio/`.
