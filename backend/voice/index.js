// index.js
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const axios = require("axios");

const app = express();
app.use(cors());
app.use(bodyParser.json());

const GEMINI_API_KEY = "AIzaSyAhKHDuEyGx9KV6vmwcVFVuI94eQzKLlzs";

app.post("/api/ask", async (req, res) => {
  const { text } = req.body;

  if (!text || typeof text !== "string") {
    return res.status(400).json({ response: "Invalid input text." });
  }

  try {
    const geminiRes = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`,
      {
        contents: [{ parts: [{ text }] }]
      },
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    const reply =
      geminiRes.data.candidates?.[0]?.content?.parts?.[0]?.text ||
      "No response from Gemini.";

    res.json({ response: reply });
  } catch (err) {
    console.error("Gemini error:", err.message);
    res.status(500).json({ response: "Error communicating with Gemini API." });
  }
});

app.listen(5000, () => {
  console.log("✅ Voice Assistant backend running at http://localhost:5000");
});
