
import express from "express";
import OpenAI from "openai";

const app = express();

app.use(express.json());

const ai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

app.get("/", (req, res) => {
  res.sendFile(process.cwd() + "/index.html");
});

app.post("/api/chat", async (req, res) => {
  try {
    const message = req.body.message;

    const response = await ai.responses.create({
      model: "gpt-6.2-astra",
      instructions: "You are Mouli AI. Reply in Tamil or English according to the user's language. Be friendly and helpful.",
      input: message
    });

    res.json({
      reply: response.output_text
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      reply: "மன்னிக்கவும்! மீண்டும் முயற்சி செய்யுங்கள்."
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Mouli AI is running!");
});
