// index.js
import express from "express";
import cors from "cors";
import { geminiRouter } from "./routes/geminiRoute.js"; // Correct import

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/gemini", geminiRouter);

app.listen(5000, () => {
  console.log("Server is running on port 5000");
});