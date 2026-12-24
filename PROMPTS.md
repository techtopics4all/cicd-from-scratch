# Prompts used in the video

These are the prompts shown in the video, in the order they appear. Use them with your own AI assistant.
Read every answer line by line, run it on your own machine, and let a real pipeline run be the judge.

## 1. The prompt template we'll reuse

```
I'm learning CI/CD with GitHub Actions and Docker.
My app is a Node.js 26 Express API.
Write <one small piece>.
Use current major versions of actions, no secrets in the file,
and the fewest permissions needed.
Explain each line in simple words, and tell me what could go wrong.
```

## 2. Prompt for the API

```
I'm learning CI/CD with GitHub Actions and Docker. My app is a Node.js 26 Express 5 API.
Write src/app.js: a small Notes API kept in memory, with
GET /health that returns the version, GET /notes, GET /notes/:id, and POST /notes.
POST must need an API key in the Authorization header.
Export a createApp function so tests can start it. Explain each line.
```

## 3. Prompt for the tests

```
Write tests for createApp in test/app.test.js with Node's built-in test runner (node:test).
Start the app on a random free port before the tests and stop it after.
Test: /health, creating a note, a missing API key (401),
empty text (400) and a missing note (404). No extra libraries.
```

## 4. Prompt for the Dockerfile

```
Write a Dockerfile for this Node.js 26 Express API.
Use a small official Node image, install only production dependencies
with npm ci, don't run as root, and let me pass the app version
as a build argument. Also write a .dockerignore. Explain each line.
```

## 5. Prompt for the first workflow

```
Write a GitHub Actions workflow .github/workflows/pipeline.yml
that runs on every push and pull request.
One job, test: check out the code, set up Node with npm caching,
run npm ci, npm run lint and npm test, on Node 24 and 26.
Only read permission for the repository contents.
```

## 6. Prompt for a new feature

```
Add a search to GET /notes in src/app.js:
GET /notes?search=milk returns only the notes whose text contains the search word.
Also add a test for it in test/app.test.js.
```

## 7. Prompt for publishing

```
In the build job, after the smoke test, push the image to GitHub Container Registry
(ghcr.io), but only for pushes to the main branch.
Use the built-in GITHUB_TOKEN, not a personal token.
Tag the image with the commit SHA and with latest.
Give the job only the permissions it needs.
```

## 8. Prompt for a failed run

```
My GitHub Actions job failed. Here is the workflow file and the log of the failing step:
<paste both>
Explain the cause in simple words, show the smallest fix,
and tell me how to check the fix on my machine first.
```
