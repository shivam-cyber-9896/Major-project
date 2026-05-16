require('dotenv').config();

class AIController {
  constructor() {
    this.apiKey = process.env.GEMINI_API_KEY;
    this.models = [
      "gemini-1.5-flash",
      "gemini-1.5-flash-latest",
      "gemini-pro",
      "gemini-1.0-pro",
    ];
  }

  getApiUrl(model) {
    return `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;
  }

  // ================= CHAT =================
  async chat(req, res) {
    try {
      const { message, conversationHistory = [] } = req.body;

      if (!message) {
        return res.status(400).json({ error: "Message is required" });
      }

      // If no key → fallback
      if (!this.apiKey) {
        console.log("[AI] No GEMINI_API_KEY found, using mock response");
        return res.json({
          response: this.generateMockResponse(message),
          fallback: true,
        });
      }

      console.log("[AI] API Key found:", this.apiKey.substring(0, 15) + "...");

      const historyText = conversationHistory
        .map((msg) => `${msg.role}: ${msg.content}`)
        .join("\n");

      const prompt = `You are a helpful AI assistant in a chat app called StreamChat. Be short, friendly and helpful.\n\n${historyText}\n\nUser: ${message}\nAI:`;

      // Try each model until one works
      for (const model of this.models) {
        try {
          console.log(`[AI] Trying model: ${model}`);
          const url = new URL(this.getApiUrl(model));
          url.searchParams.append('key', this.apiKey);

          console.log(`[AI] URL: ${url.toString().replace(this.apiKey, '***')}`);

          const response = await fetch(url.toString(), {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{ parts: [{ text: prompt }] }],
            }),
          });

          console.log(`[AI] Response status: ${response.status}`);

          if (!response.ok) {
            const errorText = await response.text();
            console.error(`[AI] ${model} error body:`, errorText);
            throw new Error(`HTTP ${response.status}: ${errorText}`);
          }

          const data = await response.json();
          console.log("[AI] Response data:", JSON.stringify(data, null, 2).substring(0, 500));

          // Check for promptFeedback (safety blocks)
          if (data.promptFeedback?.blockReason) {
            console.error(`[AI] Blocked: ${data.promptFeedback.blockReason}`);
            throw new Error(`Blocked: ${data.promptFeedback.blockReason}`);
          }

          const aiText = data?.candidates?.[0]?.content?.parts?.[0]?.text;

          if (!aiText) {
            console.error("[AI] No text in response. Full data:", JSON.stringify(data, null, 2));
            throw new Error("Empty response text");
          }

          console.log(`[AI] Success with ${model}!`);
          return res.json({
            response: aiText,
            fallback: false,
            model: model,
          });

        } catch (modelError) {
          console.error(`[AI] ${model} failed:`, modelError.message);
          // Continue to next model
        }
      }

      // All models failed
      console.error("[AI] All Gemini models failed. Using fallback.");
      return res.json({
        response: this.generateMockResponse(message),
        fallback: true,
        error: "All Gemini models failed. Check server logs.",
      });

    } catch (error) {
      console.error("[AI] Server error:", error);
      return res.status(500).json({
        error: "Server error",
        message: error.message,
      });
    }
  }

  // ================= QUICK REPLY =================
  async quickReply(req, res) {
    try {
      const { message, context } = req.body;

      if (!this.apiKey) {
        return res.json({
          suggestions: [
            "Thanks for letting me know!",
            "That sounds great!",
            "Can you tell me more?",
            "I'll get back to you on that.",
          ],
          fallback: true,
        });
      }

      const prompt = `Given this message: "${message}"${context ? ` and context: "${context}"` : ''}, suggest 4 quick reply options. Return ONLY a JSON array of strings.`;

      for (const model of this.models) {
        try {
          const url = new URL(this.getApiUrl(model));
          url.searchParams.append('key', this.apiKey);

          const response = await fetch(url.toString(), {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{ parts: [{ text: prompt }] }],
            }),
          });

          if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`HTTP ${response.status}: ${errorText}`);
          }

          const data = await response.json();

          if (data.promptFeedback?.blockReason) {
            throw new Error(`Blocked: ${data.promptFeedback.blockReason}`);
          }

          const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || '[]';
          const suggestions = JSON.parse(text.replace(/```json\n?|\n?```/g, '').trim());

          return res.json({ suggestions, fallback: false, model });

        } catch (modelError) {
          console.error(`[AI QuickReply] ${model} failed:`, modelError.message);
        }
      }

      return res.json({
        suggestions: [
          "Thanks for letting me know!",
          "That sounds great!",
          "Can you tell me more?",
          "I'll get back to you on that.",
        ],
        fallback: true,
      });

    } catch (error) {
      console.error("[AI QuickReply] Server error:", error);
      return res.status(500).json({
        error: "Server error",
        message: error.message,
      });
    }
  }

  // ================= MOCK =================
  generateMockResponse(message) {
    const msg = message.toLowerCase();

    if (msg.includes("hello") || msg.includes("hi")) {
      return "Hey! 👋 How can I help you today?";
    }

    if (msg.includes("email")) {
      return "Sure! Tell me the topic and I'll help you write a professional email.";
    }

    if (msg.includes("weather")) {
      return "I can't check live weather right now, but you can use Google Weather ☁️";
    }

    if (msg.includes("joke")) {
      return "Why don't scientists trust atoms? Because they make up everything! 😄";
    }

    if (msg.includes("time")) {
      return `The current time is ${new Date().toLocaleTimeString()}.`;
    }

    if (msg.includes("help") || msg.includes("support")) {
      return "I'm here to help! You can ask me questions, get writing suggestions, or just chat.";
    }

    return `Got it! You said: "${message}". Tell me more 👍`;
  }
}

module.exports = new AIController();