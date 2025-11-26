const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/summarize", (req, res) => {
  const text = req.body.text;

  if (!text) return res.json({ summary: "No text provided" });

  const words = text.split(" ");
  const summary = words.slice(0, 20).join(" ") + " ...";

  res.json({ summary });
});

app.listen(5000, () => console.log("Server running on port 5000"));
