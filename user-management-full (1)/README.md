# User Management — Angular + NgRx + json-server

This is a full-featured skeleton of the **User Management** project using Angular, NgRx, Angular Material, and json-server for a simulated backend. It includes unit tests and a GitHub Actions workflow for CI.

## What is included
- Angular app scaffold (source files under `src/`)
- NgRx store for users (actions, reducer, effects, selectors)
- Angular Material integration (basic layout + form controls)
- `db.json` for `json-server` with sample users
- Unit test example (Karma/Jasmine)
- `.github/workflows/ci.yml` workflow to run tests and build on push/PR
- `package.json` scripts for starting app and api

## Quick notes
You don't need Angular on your laptop just to upload this repo to GitHub. However to run the application locally you will need Node.js + npm and Angular CLI.

### To run locally (when Node/npm available):
```bash
npm install
npm run start:all
# app: http://localhost:4200
# api: http://localhost:3000/users
```

## Project structure (important files)
- `db.json` — json-server data
- `src/app` — Angular app files (modules, components, services, store)
- `.github/workflows/ci.yml` — GitHub Actions CI
- `package.json` — scripts & dependencies

---
