require("dotenv").config();
const express = require("express");
const path = require("path");
const OpenAI = require("openai");

const app = express();
app.use(express.json({ limit: "15mb" }));
app.use(express.static(path.join(__dirname, "public")));

const openai = process.env.OPENAI_API_KEY
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  : null;

app.get("/api/health", (_req, res) => res.json({ ok: true, app: "Chandan AI Studio" }));

// Image generation: requires OPENAI_API_KEY. The API key stays on the server.
app.post("/api/image/generate", async (req, res) => {
  try {
    if (!openai) return res.status(503).json({ error: "OPENAI_API_KEY सेट नहीं है। .env फाइल देखें।" });
    const { prompt } = req.body || {};
    if (!prompt || typeof prompt !== "string") return res.status(400).json({ error: "कृपया image prompt लिखें।" });
    const result = await openai.images.generate({
      model: "gpt-image-1",
      prompt,
      size: "1024x1024"
    });
    const b64 = result.data?.[0]?.b64_json;
    if (!b64) return res.status(502).json({ error: "इमेज सेवा से परिणाम नहीं मिला।" });
    res.json({ image: `data:image/png;base64,${b64}` });
  } catch (e) {
    res.status(500).json({ error: e.message || "इमेज बनाते समय समस्या आई।" });
  }
});

// These workflows need a specialist provider (video generation, speech, face swap).
// Connect a provider in these handlers before enabling production use.
app.post("/api/:feature", (req, res) => {
  const allowed = ["video", "cartoon", "voice", "lip-sync", "photo-replace", "video-replace", "background"];
  if (!allowed.includes(req.params.feature)) return res.status(404).json({ error: "यह सुविधा उपलब्ध नहीं है।" });
  res.status(501).json({
    error: `${req.params.feature} सुविधा का AI provider अभी कनेक्ट नहीं है।`,
    nextStep: "README में दिए निर्देशों के अनुसार किसी वैध AI provider का API जोड़ें।"
  });
});

app.get("*", (_req, res) => res.sendFile(path.join(__dirname, "public", "index.html")));
const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Chandan AI Studio चल रहा है: http://localhost:${port}`));
