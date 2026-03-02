'use client';

import { useEffect, useRef, useState } from 'react';
import { Bot, Check, Copy, Send, User2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

const SUGGESTED_QUESTIONS = [
  "What is the Hoeft T&M Program?",
  "What are the admission requirements?",
  "What career paths do graduates pursue?",
  "What makes this program unique?",
  "What are the courses I will take in the program?",
];
const ASSISTANT_AVATAR_PATH = '/assistant-avatar.png';

export default function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content:
        "Hi! I can help with admissions, curriculum, careers, and anything else about the Hoeft T&M Program.",
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(true);
  const [copiedMessageIndex, setCopiedMessageIndex] = useState<number | null>(null);
  const [avatarLoadFailed, setAvatarLoadFailed] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async (content: string) => {
    if (!content.trim() || isLoading) return;
    const userMessage: Message = {
      role: 'user',
      content: content.trim(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setShowSuggestions(false);
    setIsLoading(true);

    try {
      const conversationHistory = messages.map((msg) => ({
        role: msg.role,
        content: msg.content,
      }));

      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';
      const response = await fetch(`${apiUrl}/api/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: userMessage.content,
          conversationHistory,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to get response');
      }

      const data = await response.json();
      const assistantMessage: Message = {
        role: 'assistant',
        content: data.response,
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      console.error('Error:', error);
      const errorMessage: Message = {
        role: 'assistant',
        content: 'Something went wrong. Please try again in a moment.',
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const content = input.trim();
    setInput('');
    await sendMessage(content);
  };

  const handleSuggestionClick = async (question: string) => {
    await sendMessage(question);
  };

  const handleCopyResponse = async (content: string, index: number) => {
    try {
      await navigator.clipboard.writeText(content);
      setCopiedMessageIndex(index);
      window.setTimeout(() => {
        setCopiedMessageIndex((prev) => (prev === index ? null : prev));
      }, 1500);
    } catch (error) {
      console.error('Failed to copy response:', error);
    }
  };

  return (
    <div className="flex h-[72vh] min-h-[560px] max-h-[820px] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-200 px-5 py-4">
        <p className="text-sm font-medium text-slate-900">Ask T&M</p>
        <p className="text-xs text-slate-500">Ask about admissions, classes, internships, and careers.</p>
      </div>
      <div className="flex-1 space-y-5 overflow-y-auto p-5 sm:p-6">
        {messages.map((message, index) => (
          <div
            key={index}
            className={`flex items-end gap-2.5 animate-fadeIn ${
              message.role === 'user' ? 'justify-end' : 'justify-start'
            }`}
          >
            {message.role === 'assistant' && (
              <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-600">
                {!avatarLoadFailed ? (
                  <img
                    src={ASSISTANT_AVATAR_PATH}
                    alt="Assistant avatar"
                    className="h-8 w-8 rounded-full object-cover"
                    onError={() => setAvatarLoadFailed(true)}
                  />
                ) : (
                  <Bot className="h-4 w-4" />
                )}
              </div>
            )}
            {message.role === 'assistant' ? (
              <div className="group max-w-[80%]">
                <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 shadow-sm">
                  <div className="assistant-markdown">
                    <ReactMarkdown
                      remarkPlugins={[remarkGfm]}
                      components={{
                        a: ({ ...props }) => (
                          <a
                            {...props}
                            target="_blank"
                            rel="noopener noreferrer"
                          />
                        ),
                      }}
                    >
                      {message.content}
                    </ReactMarkdown>
                  </div>
                </div>
                <div
                  className={`mt-1.5 px-1 transition-opacity ${
                    copiedMessageIndex === index
                      ? 'opacity-100'
                      : 'opacity-0 group-hover:opacity-100 group-focus-within:opacity-100'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => handleCopyResponse(message.content, index)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 transition hover:text-slate-700"
                    aria-label="Copy assistant response"
                  >
                    {copiedMessageIndex === index ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
              </div>
            ) : (
              <div className="max-w-[80%] rounded-2xl bg-slate-900 px-4 py-3 text-slate-50 shadow-sm">
                <p className="whitespace-pre-wrap text-[15px] leading-relaxed">{message.content}</p>
              </div>
            )}
            {message.role === 'user' && (
              <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-slate-900 text-slate-50">
                <User2 className="h-4 w-4" />
              </div>
            )}
          </div>
        ))}
        {isLoading && (
          <div className="flex animate-fadeIn items-end gap-2.5 justify-start">
            <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-600">
              {!avatarLoadFailed ? (
                <img
                  src={ASSISTANT_AVATAR_PATH}
                  alt="Assistant avatar"
                  className="h-8 w-8 rounded-full object-cover"
                  onError={() => setAvatarLoadFailed(true)}
                />
              ) : (
                <Bot className="h-4 w-4" />
              )}
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 shadow-sm">
              <p className="mb-2 text-xs font-medium text-slate-500">Assistant is typing...</p>
              <div className="flex gap-1.5">
                <span className="h-2 w-2 animate-bounce rounded-full bg-slate-400"></span>
                <span className="h-2 w-2 animate-bounce rounded-full bg-slate-400" style={{ animationDelay: '0.1s' }}></span>
                <span className="h-2 w-2 animate-bounce rounded-full bg-slate-400" style={{ animationDelay: '0.2s' }}></span>
              </div>
            </div>
          </div>
        )}
        {showSuggestions && messages.length === 1 && (
          <div className="space-y-3 animate-fadeIn">
            <div className="mb-1 text-sm font-medium text-slate-600">
              Popular questions
            </div>
            <div className="flex flex-wrap gap-2">
              {SUGGESTED_QUESTIONS.map((question, index) => (
                <button
                  key={index}
                  onClick={() => handleSuggestionClick(question)}
                  className="rounded-full border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
                >
                  {question}
                </button>
              ))}
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={handleSubmit} className="border-t border-slate-200 bg-white p-4 sm:p-5">
        <div className="flex gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask anything about the program..."
            className="flex-1 rounded-xl border border-slate-300 bg-white px-4 py-3 text-[15px] text-slate-900 shadow-sm transition placeholder:text-slate-400 focus:border-slate-500 focus:outline-none"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-medium text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            <Send className="h-4 w-4" />
            Send
          </button>
        </div>
      </form>
    </div>
  );
}

