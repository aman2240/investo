# Prompt 02 — Next.js JavaScript Scaffold

**When:** after Prompt 01.
**Needs from you:** nothing.

---

```
Create a Next.js project in this folder using JavaScript only:

- Next.js latest stable, App Router, src/ directory, Tailwind CSS
- JavaScript: component files use .jsx, utility/data files use .js
- NO TypeScript: no tsconfig.json, no .ts/.tsx files, no typescript dependency
- Add jsconfig.json with path alias "@/*" -> "src/*"
- ESLint with next/core-web-vitals
- Package manager: npm (keep package-lock.json)
- Do not add any other library (no UI kit, no carousel library, no animation library)

package.json scripts must include: dev, build, start, lint.
Do not delete design/ (it holds my reference frames).

Verify and show output:
1. npm run dev starts on 127.0.0.1 and the default page loads.
2. npm run lint passes.
3. npm run build passes.

Then show me the final folder tree and package.json.
```

## Done when

- `npm run dev`, `npm run lint` and `npm run build` all pass.
- No `.ts` / `.tsx` files exist. `jsconfig.json` alias works (`@/app/...` import resolves).
- `design/` folder is unchanged.

## Next

Run `03-tokens-ui.md`.
