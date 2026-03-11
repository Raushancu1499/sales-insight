const Groq = require('groq-sdk');

/**
 * Generates a summary of the sales data using Groq.
 * @param {string} dataPreview A string representation of the parsed CSV/Excel data.
 * @returns {Promise<string>} The generated summary.
 */
const generateSummary = async (dataPreview) => {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    throw new Error('GROQ_API_KEY is not defined in environment variables.');
  }

  const groq = new Groq({ apiKey });

  const prompt = `You are a Senior Data Analyst at Rabbitt AI.
You have been given a preview of the latest quarterly sales data.
Your task is to analyze the data and generate a clear, professional narrative summary suitable for executive leadership.
Highlight key trends, top-performing regions or products, and any notable insights. Do not output markdown, just plain text with appropriate paragraphing.

Here is the data:
${dataPreview}

Please provide the executive summary:`;

  try {
    const chatCompletion = await groq.chat.completions.create({
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
      model: 'llama-3.3-70b-versatile', // Fast and reliable model for summarization
      temperature: 0.5,
      max_tokens: 1024,
      top_p: 1,
    });
    
    return chatCompletion.choices[0]?.message?.content || 'No summary generated.';
  } catch (error) {
    console.error('Error calling Groq API:', error);
    throw new Error('Failed to generate summary from AI engine: ' + error.message);
  }
};

module.exports = {
  generateSummary,
};
