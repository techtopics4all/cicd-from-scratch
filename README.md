# CI/CD From Scratch: Notes API

A small Notes API in Node.js 26 and Express, with a complete CI/CD pipeline in GitHub Actions:
lint and test on every push, build a Docker image, publish it to GitHub Container Registry, and deploy it to a staging environment, with a smoke test after every deploy.

This is the code from the Coder World video **CI/CD From Scratch | Automate Your Deployment**. The prompts I used are in [PROMPTS.md](PROMPTS.md).

## The pipeline (`.github/workflows/pipeline.yml`)

| Job | Runs when | What it does |
| --- | --- | --- |
| `test` | every push and pull request | `npm ci`, `npm run lint`, `npm test` on Node 24 and 26 (a matrix) |
| `build` | after `test` passes | builds the Docker image tagged with the commit SHA and smoke tests it; on `main` it also pushes the image to `ghcr.io` |
| `deploy-staging` | pushes to `main`, after `build` | pulls the image by its commit tag, runs it with the `STAGING_API_KEY` secret, and smoke tests it |

The staging environment in this demo is the GitHub runner itself, so the project needs no cloud account. On a real host, the deploy step runs the same commands on your server, or calls your host's deploy command.

## Run it on your machine

You need Node.js 26 and Docker.

```bash
npm install
npm run lint
npm test
API_KEY=dev-key npm start          # then: curl localhost:3000/health
```

With Docker:

```bash
docker build -t notes-api:local --build-arg APP_VERSION=local-1 .
docker run -d --name notes -p 3000:3000 -e API_KEY=my-local-key notes-api:local
./scripts/smoke-test.sh http://localhost:3000 my-local-key
```

## Use it in your own repository

1. Copy the project into your own GitHub repository and push it.
2. In **Settings > Secrets and variables > Actions**, add a repository secret named `STAGING_API_KEY` with any long random value.
3. Push to `main`. Open the **Actions** tab and watch the pipeline run.

The app refuses to start without `API_KEY`, and the smoke test checks every deploy, so a missing secret fails loudly instead of passing silently.

## API

| Method | Path | Notes |
| --- | --- | --- |
| GET | `/health` | `{"status":"ok","version":"<commit SHA>"}` |
| GET | `/notes` | all notes; `?search=word` filters them, ignoring upper and lower case |
| GET | `/notes/:id` | one note, or 404 |
| POST | `/notes` | needs `Authorization: Bearer <API_KEY>`; body `{"text":"..."}` (1 to 200 characters) |

Notes are kept in memory, so they're gone when the app restarts. The pipeline is the lesson.
