const { OpenAI } = require('openai');

exports.getResponse = async (messages) => {
    if (!process.env.OPENAI_API_KEY) {
        throw new Error("OpenAI API key not configured");
    }

    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

    const completion = await openai.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: messages,
        temperature: 0.7
    });

    return completion.choices[0].message.content;
};