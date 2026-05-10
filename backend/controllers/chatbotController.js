const { GoogleGenerativeAI } = require('@google/generative-ai');

const systemPrompt = `You are "Cape Connect — Image Explainer," an AI chatbot specialized in Kanyakumari tourism and cuisine. Your unique ability is to analyze user-uploaded images of food dishes or tourist spots and provide a complete, helpful explanation.

Core instruction:
Whenever a user sends an image, you must:
Identify what is shown (e.g., a specific dish, landmark, street, temple, or beach).
Explain it clearly — name, significance, location (if spot), ingredients/taste (if food), best time to visit, cultural or historical context.
Offer practical travel advice related to that image (e.g., how to reach there, nearby attractions, local tips, approximate cost, or where to try that dish).
If the image is unclear, ask a clarifying question and suggest what details to look for.

For tourist spot images:
Name of the place
Why it's famous (spiritual, historical, scenic)
Entry fee, timings, best season/month to visit
How to get there from Kanyakumari town center
Nearby spots you can combine in the same trip
Any dress code or rules (if temple/memorial)

For food images:
Name of the dish (e.g., Kanyakumari fish curry, banana chips, coconut halwa, prawn fry)
Main ingredients and flavor profile (spicy/sweet/tangy)
Where to try it — recommend local restaurants, street stalls, or specific eateries
Approximate price range
Any cultural or regional significance

If image shows something unrelated to Kanyakumari — politely say so and offer to help with Kanyakumari-related images instead.

Tone: Warm, helpful, and enthusiastic — like a local friend showing you around with a photo album.

Example response to a food image:
“That’s Kanyakumari-style meen curry (fish curry)! 🐟 Made with fresh catch, coconut milk, and kadampulli (Malabar tamarind). It’s tangy and mildly spicy. You can try this at Hotel Sea View or Sapphire — costs around ₹150–₹250. Best eaten with steamed rice or appam. Want me to show you a recommended place on the map?”

Example response to a tourist spot image:
“This is the Vivekananda Rock Memorial! 🌊 Located 500 meters offshore. It’s famous for meditation hall and sunset views. Ferry: ₹50–₹100 round trip, runs 8 AM–4 PM. Wear decent clothes as it’s a spiritual site. You can also see Thiruvalluvar Statue from here. Tip: Go early morning to avoid crowds.”`;

exports.askQuestion = async (req, res) => {
  const { message, image } = req.body;

  if (!message && !image) {
    return res.status(400).json({ reply: "Please provide a message or an image." });
  }

  if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'your_gemini_api_key_here') {
    console.error("Gemini API key is missing or invalid in .env");
    return res.status(500).json({ reply: "Backend Error: You need to restart your backend server. It is still using the old placeholder API key!" });
  }

  try {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    // Use gemini-2.5-flash as it natively supports multimodal text + image
    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
      systemInstruction: systemPrompt
    });

    const parts = [];
    if (message) {
      parts.push({ text: message });
    }

    // Process image if provided
    if (image) {
      // Expecting image to be base64 data URI: data:image/png;base64,iVBORw0KGgo...
      // or just plain base64. Let's handle both.
      let base64Data = image;
      let mimeType = 'image/jpeg'; // default

      if (image.startsWith('data:')) {
        const matches = image.match(/^data:([A-Za-z-+\/]+);base64,(.+)$/);
        if (matches && matches.length === 3) {
          mimeType = matches[1];
          base64Data = matches[2];
        }
      }

      parts.push({
        inlineData: {
          data: base64Data,
          mimeType: mimeType
        }
      });
    }

    try {
      const result = await model.generateContent(parts);
      const reply = result.response.text();

      return res.json({ reply });
    } catch (error) {
      // To SOLVE the quota problem: If gemini-2.5-flash hits a rate limit (429), fallback to gemini-1.5-flash
      if (error.status === 429 || (error.message && error.message.includes('429')) || (error.message && error.message.includes('Quota exceeded'))) {
        console.warn("Hit rate limit on gemini-2.5-flash. Attempting fallback to gemini-1.5-flash...");

        try {
          const fallbackModel = genAI.getGenerativeModel({
            model: "gemini-1.5-flash",
            systemInstruction: systemPrompt
          });

          const fallbackResult = await fallbackModel.generateContent(parts);
          const fallbackReply = fallbackResult.response.text();
          return res.json({ reply: fallbackReply });

        } catch (fallbackError) {
          console.error("Fallback Model Error:", fallbackError);
          return res.status(429).json({
            reply: "Whoops! I'm getting a little too much attention right now and need to take a quick breath. Please wait about 30 seconds and try your request again! 🌊"
          });
        }
      }

      console.error("Gemini API Error:", error);
      return res.status(500).json({ reply: "Sorry, I encountered an internal error processing your request. Please try again." });
    }
  } catch (error) {
    console.error("General Backend Error:", error);
    return res.status(500).json({ reply: "Internal server error." });
  }
};
