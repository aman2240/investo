# Prompt 14 — Code Quality Pass

**When:** after Prompt 13. **Needs from you:** nothing.

---

```
Review the code and tidy it up without changing the design.

CHECK
- No TypeScript files or types. Component files end in .jsx, helpers and data in .js.
- No duplicated copy or repeated card markup: content lives in src/data/*.js.
- No unused imports, components, CSS variables, images, or npm dependencies.
- One component per section; files over ~150 lines are split.
- Props have short JSDoc where not obvious (kept small, not full typing).
- No `console.log`, no commented-out code, no dead helpers.
- Consistent import order: React, Next, components, data.
- Consistent Tailwind class order; long repeated class strings moved to a
  constant or component, not copy-pasted.
- All "use client" files have a one-line comment above the directive saying why.
- No hardcoded image paths in JSX that belong in data files.
- Accessibility attributes kept after refactor.

Also check package.json: remove dependencies installed but not used.

List every change with file paths. Finish with npm run lint and npm run build
output. Do not touch visual output.
```

## Done when

- Every listed change is applied.
- `npm run lint` and `npm run build` pass.
- The page looks the same as before the pass (spot-check hero, search, footer).

## Next

Run `15-readme.md`.
