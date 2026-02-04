import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENROUTER_API_KEY,
  baseURL: "https://openrouter.ai/api/v1"
});

export async function summarizeEvent(title, description) {
  try {
    const prompt = `
You are generating content for a professional events website.

Write ONE clean, plain English sentence (max 20 words).
Do NOT use markdown, quotes, emojis, or extra commentary.

Event title: ${title}
Event description: ${description}
`;

    const res = await client.chat.completions.create({
      model: "mistralai/mistral-7b-instruct",
      messages: [{ role: "user", content: prompt }],
      max_tokens: 60
    });

    return res.choices[0].message.content
      .replace(/["*]/g, "")   
      .trim();
  } catch (err) {
    console.error("AI summary failed:", err.message);
    return description?.slice(0, 120) || title;
  }
}
