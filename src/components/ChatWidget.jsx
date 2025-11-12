import { useEffect, useMemo, useRef, useState } from 'react';
import { GoogleGenerativeAI } from '@google/generative-ai';

function scrapeCompanyContext() {
  const getText = (sel) => {
    const el = document.querySelector(sel);
    return el ? el.innerText.trim().replace(/\s+/g, ' ') : '';
  };
  const companyName = getText('.brand a') || 'Our Company';
  const about = getText('#about');
  const services = getText('#services');
  const footer = getText('footer, .footer');

  return {
    companyName,
    about,
    services,
    footer,
    compiled: `You are an assistant for ${companyName}.\nAbout: ${about}\nServices: ${services}\nAdditional: ${footer}`.trim(),
  };
}

function buildSystemPrompt(ctx) {
  return [
    'You are a helpful website assistant embedded as a small chat widget.',
    'Only answer about the company and its services based on the provided context.',
    'If you are unsure or the information is not in context, say you do not have that information and suggest contacting us via the Contact section.',
    'Keep answers concise, professional, and friendly. Use bullet points when listing services.',
    'Always be accurate and avoid fabricating details.',
    '',
    'Company Context:',
    ctx.compiled,
  ].join('\n');
}

function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    { role: 'assistant', text: 'Hi! I\'m your AI assistant. Ask me about our services or company.' },
  ]);
  const [error, setError] = useState('');
  const listRef = useRef(null);

  const context = useMemo(() => scrapeCompanyContext(), [open]);
  const systemPrompt = useMemo(() => buildSystemPrompt(context), [context]);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, open]);

  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

  async function wait(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  async function generateWithRetry(model, prompt, { retries = 2, baseDelay = 800 } = {}) {
    let attempt = 0;
    // Simple exponential backoff for 429s
    // attempts: 0,1,2 => delays: 0.8s, 1.6s
    // Do not exceed ~3 attempts to keep UX responsive
    // Falls through to throw if non-429 or max retries reached
    while (true) {
      try {
        const result = await model.generateContent(prompt);
        return result;
      } catch (err) {
        const msg = err?.message || '';
        const is429 = err?.status === 429 || /\b429\b|Resource exhausted|rate limit/i.test(msg);
        if (is429 && attempt < retries) {
          const delay = baseDelay * Math.pow(2, attempt);
          await wait(delay);
          attempt += 1;
          continue;
        }
        throw err;
      }
    }
  }

  async function sendMessage() {
    setError('');
    const userText = input.trim();
    if (!userText) return;

    const newMessages = [...messages, { role: 'user', text: userText }];
    setMessages(newMessages);
    setInput('');

    try {
      if (!apiKey) {
        throw new Error('Missing VITE_GEMINI_API_KEY. Add it to your .env file and restart dev server.');
      }

      const genAI = new GoogleGenerativeAI(apiKey);
      const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

      // Construct prompt with lightweight history
      const historyConcat = newMessages
        .map((m) => `${m.role === 'user' ? 'User' : 'Assistant'}: ${m.text}`)
        .join('\n');

      const prompt = `${systemPrompt}\n\nConversation so far:\n${historyConcat}\n\nAssistant:`;

      const result = await generateWithRetry(model, prompt);
      const response = result?.response?.text?.() || 'Sorry, I could not generate a response.';

      setMessages((prev) => [...prev, { role: 'assistant', text: response }]);
    } catch (err) {
      const msg = err?.message || 'Unexpected error while contacting Gemini API';
      const rateLimited = err?.status === 429 || /\b429\b|Resource exhausted|rate limit/i.test(msg);
      setError(msg);
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', text: rateLimited ? 'We are temporarily rate limited. Please try again in a few seconds.' : 'I ran into a setup issue. Please check console or contact support.' },
      ]);
      // eslint-disable-next-line no-console
      console.error('ChatWidget error:', err);
    }
  }

  const onKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <>
      <button
        className={`chat-fab ${open ? 'hidden' : ''}`}
        aria-label="Open chat"
        onClick={() => setOpen(true)}
      >
        <span className="material-icons-round">chat</span>
      </button>

      {open && (
        <div className="chat-panel" role="dialog" aria-modal="false" aria-label="AI Chat">
          <div className="chat-header">
            <div className="chat-title">AI Assistant</div>
            <button className="chat-close" aria-label="Close chat" onClick={() => setOpen(false)}>
              <span className="material-icons-round">close</span>
            </button>
          </div>
          <div className="chat-body" ref={listRef}>
            {messages.map((m, i) => (
              <div key={i} className={`chat-msg ${m.role}`}>
                <div className="bubble">{m.text}</div>
              </div>
            ))}
            {error && <div className="chat-error">{error}</div>}
          </div>
          <div className="chat-input">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={onKey}
              placeholder="Ask about our services..."
              rows={1}
            />
            <button className="btn btn-primary small" onClick={sendMessage}>Send</button>
          </div>
        </div>
      )}
    </>
  );
}

export default ChatWidget;
