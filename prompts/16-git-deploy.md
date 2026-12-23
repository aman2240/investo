# Prompt 16 — Git, GitHub and Deploy Preview

**When:** after Prompt 15. **Needs from you:** confirmation before pushing, and a GitHub login / Vercel account in your browser. Do not push or deploy without my OK.

---

```
Prepare the repository for delivery.

GIT
1. Check .gitignore covers: node_modules, .next, .env*, .DS_Store, npm-debug.log,
   design/screenshots temp files, .vercel.
2. Keep design/hero/*.webp and design/notes/ in the repo only if small and
   useful as documentation; otherwise ignore them and keep only README screenshots.
3. Show me git status and the commit plan before committing. Commit in logical
   steps with one-line messages, for example:
   - chore: scaffold Next.js app with Tailwind
   - feat: add design tokens, fonts and UI primitives
   - feat: add header, footer and mobile menu
   - feat: add hero slider with all Figma backgrounds
   - feat: add search widget and event popup
   - feat: add homepage sections
   - fix: responsive and accessibility QA fixes
   - docs: add README and SSR notes
4. Do not commit any secret or env file.

GITHUB
5. After my OK, create a public repo <investoxpert-homepage> and push main.
6. Confirm the repo has no node_modules/.next and the default branch is main.

DEPLOY
7. After my OK, import the repo on Vercel, framework preset Next.js, no env vars.
8. Check: build log has no errors; deployed URL loads at 1440, 834 and 390;
   title and favicon are correct; hero slider and popup work in production.
9. Send me: repo URL, preview URL, build status, and the final list of what
   passed and what is still open.
```

## Done when

- Public repo exists with a clean history and no build output folders.
- Vercel preview URL opens and works on desktop and mobile widths.
- You have the repo URL, live URL, and the open-items list.

## Final

Update `plan.md` checklist and mark the homepage assignment done.
