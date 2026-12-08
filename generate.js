export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { model, type, topic } = req.body;
  const API_KEY = process.env.GEMINI_API_KEY;

  if (!API_KEY) {
    return res.status(500).json({ error: "Server API key missing" });
  }

  const prompt = `Detect the language of the user's input: "${topic}". Write a high-converting, professional ${type} about this topic in the EXACT SAME LANGUAGE as the user's input. Keep it engaging and ready to use.`;

  try {
    const host = ["generativelanguage", "googleapis", "com"].join(".");
    const path = ["", "v1beta", "models", model + ":generateContent"].join("/");
    const url = "https://" + host + path;

    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": API_KEY.trim()
      },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }]
      })
    });

    const data = await response.json();
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
