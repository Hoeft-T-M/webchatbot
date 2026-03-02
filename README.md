# Hoeft T&M Program Chatbot

A lightweight chatbot application for prospective students of the Hoeft Technology & Management Program at UIUC. This chatbot uses OpenAI's API to answer questions about the program.

## Features

- Clean, modern UI with no login required
- Real-time chat interface with suggested questions
- Context-aware responses using FAQ knowledge base
- Lightweight and fast
- Responsive design with dark mode support
- Conversation history maintained for context

## Project Structure

```
chatbot/
├── backend/          # Express.js backend API
│   ├── server.js     # Main server file
│   ├── faq-context.js # FAQ knowledge base
│   ├── package.json
│   └── README.md
├── frontend/         # Next.js frontend
│   ├── src/
│   │   ├── app/      # Next.js app directory
│   │   └── components/ # React components
│   ├── package.json
│   └── README.md
└── README.md
```

## Quick Start

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- OpenAI API key ([Get one here](https://platform.openai.com/api-keys))

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```bash
OPENAI_API_KEY=your_openai_api_key_here
PORT=3001
```

4. Start the backend server:
```bash
npm run dev
```

The backend will run on http://localhost:3001

### Frontend Setup

1. Open a new terminal and navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on http://localhost:3000

## Usage

1. Make sure both the backend and frontend servers are running
2. Open http://localhost:3000 in your browser
3. Start asking questions about the Hoeft T&M Program!
4. Click on suggested questions to get started quickly

## Technologies

- **Backend**: 
  - Express.js - Web framework
  - OpenAI API - GPT-4o-mini for AI responses
  - CORS - Cross-origin resource sharing
  - dotenv - Environment variable management

- **Frontend**: 
  - Next.js 15 - React framework
  - TypeScript - Type safety
  - Tailwind CSS - Styling
  - Lucide React - Icons

- **AI**: OpenAI GPT-4o-mini

## API Endpoints

### `POST /api/chat`
Send a message to the chatbot.

**Request body:**
```json
{
  "message": "What is the Hoeft T&M Program?",
  "conversationHistory": [
    {"role": "user", "content": "..."},
    {"role": "assistant", "content": "..."}
  ]
}
```

**Response:**
```json
{
  "response": "The Hoeft T&M Program is..."
}
```

### `GET /api/health`
Health check endpoint.

**Response:**
```json
{
  "status": "ok"
}
```

## Configuration

### Environment Variables

**Backend (.env):**
- `OPENAI_API_KEY` (required) - Your OpenAI API key
- `PORT` (optional) - Server port, defaults to 3001

### Frontend API URL

The frontend is configured to connect to `http://localhost:3001` by default. To change this, update the API URL in `frontend/src/components/ChatInterface.tsx`.

## Notes

- Make sure you have an OpenAI API key before running the application
- The chatbot uses a comprehensive FAQ knowledge base about the Hoeft T&M Program
- No authentication is required - the chatbot is open for all prospective students
- The chatbot maintains conversation history for context-aware responses
- Suggested questions help users get started quickly

## Troubleshooting

### Backend won't start
- Make sure you have created the `.env` file with your OpenAI API key
- Check that port 3001 is not already in use
- Verify all dependencies are installed (`npm install`)

### Frontend can't connect to backend
- Ensure the backend server is running on port 3001
- Check that CORS is enabled in the backend
- Verify the API URL in the frontend matches your backend URL

### OpenAI API errors
- Verify your API key is correct and has sufficient credits
- Check your OpenAI account for any usage limits
- Ensure you have access to the GPT-4o-mini model

