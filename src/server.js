import { createApp } from "./app.js";

const port = Number(process.env.PORT ?? 3000);
const apiKey = process.env.API_KEY;
const version = process.env.APP_VERSION ?? "dev";

if (!apiKey) {
  console.error("API_KEY is not set. Refusing to start.");
  process.exit(1);
}

const app = createApp({ apiKey, version });
const server = app.listen(port, () => {
  console.log(`Notes API ${version} listening on port ${port}`);
});

process.on("SIGTERM", () => {
  console.log("SIGTERM received, shutting down");
  server.close(() => process.exit(0));
});
