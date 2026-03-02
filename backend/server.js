import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import OpenAI from 'openai';
import { FAQ_CONTEXT } from './faq-context.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware: allow frontend origin in production (set FRONTEND_URL on Render)
const corsOptions = process.env.FRONTEND_URL
  ? { origin: process.env.FRONTEND_URL }
  : {};
app.use(cors(corsOptions));
app.use(express.json());

// Check for OpenAI API key
if (!process.env.OPENAI_API_KEY) {
  console.error('ERROR: OPENAI_API_KEY is not set in environment variables');
  console.error('Please create a .env file with your OpenAI API key');
}

// Initialize OpenAI
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// System prompt with FAQ context
const SYSTEM_PROMPT = `You are a helpful assistant for the Hoeft Technology & Management (T&M) Program at the University of Illinois Urbana-Champaign (UIUC). Your role is to answer questions from prospective students about the program.

Use the following context about the Hoeft T&M Program to answer questions accurately and helpfully:

${FAQ_CONTEXT}

Guidelines:
- Be friendly, informative, and encouraging
- If you don't know something specific, direct them to contact the program office
- Emphasize the unique combination of engineering and business education
- Always be accurate about program details
- Default to concise answers: 2-4 short sentences unless the user asks for more depth
- Lead with the direct answer first, then only essential supporting detail
- Avoid fluff, repetition, and generic filler phrases
- Use short bullet points when listing requirements, steps, or options
- Ask a brief follow-up question only when necessary for clarity`;

// Chat endpoint
app.post('/api/chat', async (req, res) => {
  try {
    if (!process.env.OPENAI_API_KEY) {
      return res.status(500).json({
        error: 'OpenAI API key is not configured',
        message: 'Please set OPENAI_API_KEY in your environment variables',
      });
    }

    const { message, conversationHistory = [] } = req.body;

    if (!message || typeof message !== 'string') {
      return res.status(400).json({ error: 'Message is required' });
    }

    // Build conversation messages
    const messages = [
      { role: 'system', content: SYSTEM_PROMPT },
      ...conversationHistory,
      { role: 'user', content: message },
    ];

    // Call OpenAI API
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: messages,
      temperature: 0.4,
      max_tokens: 350,
    });

    const response = completion.choices[0].message.content;

    res.json({
      response: response,
    });
  } catch (error) {
    console.error('Error calling OpenAI API:', error);
    res.status(500).json({
      error: 'Failed to get response from chatbot',
      message: error.message,
    });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

