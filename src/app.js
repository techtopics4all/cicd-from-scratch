import express from "express";

export function createApp({ apiKey, version }) {
  const app = express();
  app.use(express.json());

  const notes = [];
  let nextId = 1;

  app.get("/health", (req, res) => {
    res.json({ status: "ok", version });
  });

  app.get("/notes", (req, res) => {
    const search = req.query.search?.toLowerCase();
    if (search) {
      return res.json(notes.filter((n) => n.text.toLowerCase().includes(search)));
    }
    res.json(notes);
  });

  app.get("/notes/:id", (req, res) => {
    const note = notes.find((n) => n.id === Number(req.params.id));
    if (!note) return res.status(404).json({ error: "Note not found" });
    res.json(note);
  });

  app.post("/notes", (req, res) => {
    if (req.get("Authorization") !== `Bearer ${apiKey}`) {
      return res.status(401).json({ error: "Missing or wrong API key" });
    }
    const text = req.body?.text;
    if (typeof text !== "string" || text.trim() === "" || text.length > 200) {
      return res.status(400).json({ error: "text must be 1 to 200 characters" });
    }
    const note = { id: nextId++, text: text.trim(), createdAt: new Date().toISOString() };
    notes.push(note);
    res.status(201).json(note);
  });

  return app;
}
