// This is a Netlify serverless function.
// It runs on the SERVER — users never see your API key.
// Netlify exposes this automatically at: /.netlify/functions/tadabbur

const { GoogleGenerativeAI } = require("@google/generative-ai");

exports.handler = async function (event) {
  // Only allow POST requests
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }

  try {
    // Parse the ayah text sent from the frontend
    const { ayah, surah } = JSON.parse(event.body);

    if (!ayah) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: "No ayah provided" }),
      };
    }

    // Initialize Gemini with the secret key (server-side only)
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-pro-exp-03-25",
    });

    // Prompt engineered to apply the Grammatical Code framework
    const prompt = `
You are an Arabic Quranic linguistics expert applying "The Grammatical Code" framework.
Analyze this ayah with deep tadabbur (reflection).

Ayah: ${ayah}
${surah ? `Reference: ${surah}` : ""}

Respond ONLY in this exact JSON format, no extra text, no markdown fences:
{
  "ayah": "${ayah}",
  "surah": "${surah || "Unknown"}",
  "overall_insight": "2-3 sentences on what makes this ayah profound in Arabic vs translation",
  "words": [
    {
      "arabic": "the Arabic word",
      "transliteration": "romanized pronunciation",
      "translation": "English meaning",
      "root": "3-letter root like ك-ت-ب",
      "root_meaning": "core meaning of the root",
      "pattern": "Arabic pattern name like فَعَلَ",
      "pattern_effect": "what this specific pattern adds to the root meaning",
      "irab": "grammatical role: subject / object / possessive / verb etc",
      "irab_marker": "which vowel marks it and why: Dhamma / Fatha / Kasrah",
      "depth": "2-4 sentences on depth of meaning lost in translation — what does this root/pattern reveal about Allah's message?"
    }
  ],
  "tadabbur_moment": "The single most profound linguistic insight that translation cannot capture"
}

Be precise. Be deep. Focus on what the root system and I'rab reveal that translation loses.
`;

    const result = await model.generateContent(prompt);
    const text = result.response.text();

    // Clean any accidental markdown fences Gemini might add
    const cleaned = text.replace(/```json|```/g, "").trim();
    const parsed = JSON.parse(cleaned);

    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(parsed),
    };

  } catch (err) {
    console.error("Tadabbur function error:", err);
    return {
      statusCode: 500,
      body: JSON.stringify({
        error: "Analysis failed. Check your API key or try again.",
      }),
    };
  }
};
