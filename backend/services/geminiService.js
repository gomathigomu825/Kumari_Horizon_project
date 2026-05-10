const { GoogleGenerativeAI } = require('@google/generative-ai');

exports.getResponse = async (systemPrompt, message) => {
    if (!process.env.GEMINI_API_KEY) {
        throw new Error("Gemini API key not configured");
    }

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const geminiModel = genAI.getGenerativeModel({
        model: "gemini-1.5-flash",
        systemInstruction: systemPrompt
    });

    const result = await geminiModel.generateContent(message);
    const response = await result.response;

    return response.text();
};