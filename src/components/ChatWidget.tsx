import { useState } from 'react';

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Hello! I'm an AI assistant for Maxim. How can I help you today?", isBot: true }
  ]);
  const [input, setInput] = useState('');

  const suggestions = [
    "Tell me about Maxim's AI skills",
    "What is his experience at Flutter?",
    "Can you share his contact details?"
  ];

  const handleSend = (text: string) => {
    if (!text.trim()) return;
    
    // Add user message
    setMessages(prev => [...prev, { text, isBot: false }]);
    setInput('');
    
    // Simulate bot response
    setTimeout(() => {
      let reply = "Thanks for your question! Maxim is highly skilled and actively developing this area. Feel free to reach out to him directly at mstoliarov@gmail.com for a detailed discussion.";
      
      const lowerText = text.toLowerCase();
      if (lowerText.includes('ai') || lowerText.includes('skills')) {
        reply = "Maxim is a power-user of Claude, Gemini, and OpenAI CLI. He has a deep interest in practical applications of LLMs and AI safety, complementing his technical support expertise.";
      } else if (lowerText.includes('flutter') || lowerText.includes('stars group')) {
        reply = "At Flutter International, Maxim handles complex technical escalations and assists in developing operational tools like CRM and CDMS. He also trains global support teams.";
      } else if (lowerText.includes('contact') || lowerText.includes('email') || lowerText.includes('phone')) {
        reply = "You can reach Maxim at mstoliarov@gmail.com or call him at +353 86 874 0778.";
      }
      
      setMessages(prev => [...prev, { text: reply, isBot: true }]);
    }, 800);
  };

  return (
    <div className="chat-widget">
      {isOpen && (
        <div className="chat-window">
          <div className="chat-header">
            <span>AI Assistant</span>
            <button className="chat-close" onClick={() => setIsOpen(false)}>
              <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
          </div>
          
          <div className="chat-messages">
            {messages.map((m, i) => (
              <div key={i} className={`chat-message ${m.isBot ? 'bot' : 'user'}`}>
                {m.text}
              </div>
            ))}
            {messages.length === 1 && (
              <div className="chat-suggestions">
                {suggestions.map((s, i) => (
                  <button key={i} className="chat-suggestion-btn" onClick={() => handleSend(s)}>
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>
          
          <div className="chat-input">
            <input 
              type="text" 
              placeholder="Ask a question..." 
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSend(input)}
            />
            <button onClick={() => handleSend(input)}>Send</button>
          </div>
        </div>
      )}
      
      {!isOpen && (
        <button className="chat-button" onClick={() => setIsOpen(true)}>
          <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"></path></svg>
        </button>
      )}
    </div>
  );
}