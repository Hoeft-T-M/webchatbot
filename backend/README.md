# Hoeft T&M Chatbot Backend

Backend API for the Hoeft Technology & Management Program chatbot.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file with your OpenAI API key:
```
OPENAI_API_KEY=your_openai_api_key_here
PORT=3001
```

3. Run the development server:
```bash
npm run dev
```

The API will be available at http://localhost:3001

## API Endpoints

- `POST /api/chat` - Send a message to the chatbot
- `GET /api/health` - Health check endpoint

## Environment Variables

- `OPENAI_API_KEY` - Your OpenAI API key (required)
- `PORT` - Port number for the server (default: 3001)

