// routes/geminiRoute.js
import express from "express";
import fetch from "node-fetch";

const router = express.Router();
const GEMINI_API_KEY = "AIzaSyA_h5JEWLatH4jACkomrEWqAln6PdhRU2E"; // Replace this with your real API key

// Define the POST route
router.post("/ask", async (req, res) => {
  const { question } = req.body;

  if (!question) {
    return res.status(400).json({ error: "Question is required" });
  }

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [{ text: question }],
            },
          ],
        }),
      }
    );

    const data = await response.json();

    if (data.candidates?.[0]?.content?.parts?.[0]?.text) {
      const answer = data.candidates?.[0]?.content?.parts?.[0]?.text;
      res.json({ answer });
    } else {
      res.status(500).json({ error: "Failed to generate answer" });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to generate answer" });
  }
});

// Export router
export { router as geminiRouter };