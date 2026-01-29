# Agent Instructions

Project root: `C:\\Users\\hp\\Downloads\\pipeline\\infinite-pipeline\\infinite-pipeline`

## Structure
- Frontend: React + Vite (root).
- Backend: Java/Maven in `backend/`.

## Common tasks
- Install frontend deps: `npm install` (or `npm ci` if lockfile must be honored).
- Frontend dev server: `npm run dev`.
- Frontend build: `npm run build`.
- Frontend preview: `npm run preview`.
- Backend build/test: `mvn -f backend/pom.xml test` or `mvn -f backend/pom.xml package`.

## Conventions
- Keep changes minimal and localized.
- Prefer updating existing patterns/styles over introducing new ones.
- Avoid adding new dependencies unless requested.
- Document any new env vars in `README.md`.

## Notes
- If a build fails with `vite: command not found`, ensure `npm install` has been run and Vercel uses the default install step.
