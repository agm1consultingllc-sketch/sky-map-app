const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, "public")));

app.get("/api/sky-data", (req, res) => {
  res.sendFile(path.join(__dirname, "data", "sky-data.json"));
});

// Discoveries are data-driven: the hourly discovery watch appends to
// data/discoveries.json and the app picks it up with no rebuild.
app.get("/api/discoveries", (req, res) => {
  try {
    const raw = fs.readFileSync(path.join(__dirname, "data", "discoveries.json"), "utf8");
    res.json(JSON.parse(raw));
  } catch (e) {
    res.status(500).json({ error: "discoveries unavailable" });
  }
});

app.get("/health", (req, res) => res.json({ ok: true }));

app.listen(PORT, () => console.log(`Sky Map listening on ${PORT}`));
