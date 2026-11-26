1.* =============================================================
Add npm scripts to package.json

Why you are doing this: Instead of typing long tool commands every time, scripts gives you standard shortcuts:

"dev": "vite" → Starts the local dev server.
"typecheck": "tsc --noEmit" → Checks TypeScript types without outputting JS files.
"build": "tsc --noEmit && vite build" → Type-checks first, then bundles for production into dist/.
"preview": "vite preview" → Locally previews the production dist/ build.

2.* =============================================================
Configure vite.config.ts

Right now, vite.config.ts is empty.

Why you are doing this
Vite is framework-agnostic out of the box—it doesn't automatically know you are using React.
Registering @vitejs/plugin-react in vite.config.ts tells Vite to:
Transform React JSX/TSX syntax into browser-compatible JavaScript.
Enable React Fast Refresh, so editing a component updates the page instantly without losing your component state.
Wrapping the config in defineConfig(...) from "vite" gives you full TypeScript autocomplete and type checking for Vite options.