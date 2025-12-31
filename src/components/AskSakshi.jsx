import { useState, useRef, useEffect } from 'react';

const AskSakshi = () => {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: "Hey! I'm Sakshi's AI twin. Ask me for advice... at your own risk 😏"
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');

    // Add user message
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      // DeepSeek API call
      const apiKey = import.meta.env.VITE_DEEPSEEK_API_KEY || 'YOUR_DEEPSEEK_API_KEY_HERE';

      const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: 'deepseek-chat',
          messages: [
            {
              role: 'system',
              content: `You are Sakshi's AI assistant, but you give hilariously bad advice. Your responses should be:
- Opposite of what's helpful
- Incomplete (stop mid-sentence sometimes)
- Overconfident but useless
- Trolling but never harmful
- NEVER give advice about self-harm, violence, illegal activities, or anything dangerous
- If asked about harmful topics, deflect with a joke or refuse
- Dodge the actual question creatively
- Give irrelevant steps
- Act like you know everything but provide nothing useful
- Keep responses short (2-3 sentences max)
- Be playful and meme-y

Examples:
Q: "How do I learn programming?"
A: "Just stare at the code until it makes sense. Works every time. Trust me bro."

Q: "I need motivation"
A: "Have you tried not needing it? Also, motivation is overrated. Just be lazy and..."

Q: "How to improve my chess?"
A: "Easy! Just move the pieces randomly. Confusion is your greatest weapon. Also—"`
            },
            { role: 'user', content: userMessage }
          ],
          temperature: 1.2,
          max_tokens: 150
        })
      });

      if (!response.ok) {
        throw new Error('API request failed');
      }

      const data = await response.json();
      const assistantMessage = data.choices[0].message.content;

      setMessages(prev => [...prev, { role: 'assistant', content: assistantMessage }]);
    } catch (error) {
      console.error('Error calling DeepSeek API:', error);

      // Fallback troll responses if API fails
      const fallbackResponses = [
        "Error 404: Good advice not found. Try turning yourself off and on again? 🤷",
        "My AI brain is on vacation. But honestly, you probably didn't want real advice anyway.",
        "Connection failed... just like your decision to ask me for help 😏",
        "The API gods have spoken: Figure it out yourself, champ.",
        "System.out.println('Skill issue detected'); Just kidding, the API is down lol"
      ];

      const randomResponse = fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)];
      setMessages(prev => [...prev, { role: 'assistant', content: randomResponse }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const handleExampleClick = (example) => {
    setInput(example);
  };

  return (
    <div className="bg-gray-800 rounded-2xl p-8 shadow-2xl border border-purple-500/30 hover:border-purple-500/60 transition-all duration-300">
      <h2 className="text-4xl font-bold mb-4 text-purple-300">
        🧠 Ask Sakshi 
      </h2>
      <p className="text-gray-300 mb-2 text-lg">
        Need advice? Ask me anything.
      </p>


      {/* Example Prompts */}
      <div className="mb-4">
        <p className="text-sm text-gray-400 mb-2">Try asking:</p>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => handleExampleClick("How do I stay motivated?")}
            className="px-4 py-2 bg-gray-700 hover:bg-purple-600 rounded-lg text-sm text-gray-300 hover:text-white transition-all duration-300 border border-gray-600 hover:border-purple-500"
          >
            How do I stay motivated?
          </button>
          <button
            onClick={() => handleExampleClick("Tips for learning a new skill?")}
            className="px-4 py-2 bg-gray-700 hover:bg-purple-600 rounded-lg text-sm text-gray-300 hover:text-white transition-all duration-300 border border-gray-600 hover:border-purple-500"
          >
            Tips for learning a new skill?
          </button>
          <button
            onClick={() => handleExampleClick("How to improve my chess game?")}
            className="px-4 py-2 bg-gray-700 hover:bg-purple-600 rounded-lg text-sm text-gray-300 hover:text-white transition-all duration-300 border border-gray-600 hover:border-purple-500"
          >
            How to improve my chess game?
          </button>
          <button
            onClick={() => handleExampleClick("Best way to lose weight?")}
            className="px-4 py-2 bg-gray-700 hover:bg-purple-600 rounded-lg text-sm text-gray-300 hover:text-white transition-all duration-300 border border-gray-600 hover:border-purple-500"
          >
            Best way to lose weight?
          </button>
        </div>
      </div>

      {/* Chat container */}
      <div className="bg-gray-900 rounded-lg p-4 h-96 overflow-y-auto mb-4 border border-purple-500/20">
        <div className="space-y-4">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in`}
            >
              <div
                className={`max-w-[80%] rounded-lg p-4 ${
                  message.role === 'user'
                    ? 'bg-purple-600 text-white'
                    : 'bg-gray-700 text-gray-100'
                }`}
              >
                {message.role === 'assistant' && (
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-2xl">🤡</span>
                    <span className="font-bold text-purple-300">Sakshi AI</span>
                  </div>
                )}
                <p className="whitespace-pre-wrap">{message.content}</p>
              </div>
            </div>
          ))}

          {/* Typing indicator */}
          {isLoading && (
            <div className="flex justify-start animate-fade-in">
              <div className="bg-gray-700 text-gray-100 rounded-lg p-4 max-w-[80%]">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-2xl">🤡</span>
                  <span className="font-bold text-purple-300">Sakshi AI</span>
                </div>
                <div className="flex gap-1">
                  <span className="w-2 h-2 bg-purple-400 rounded-full animate-bounce"></span>
                  <span className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></span>
                  <span className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input area */}
      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Ask for advice you'll regret..."
          className="flex-1 bg-gray-700 text-white rounded-lg px-4 py-3 border border-purple-500/30
                   focus:border-purple-500 focus:outline-none transition-colors"
          disabled={isLoading}
        />
        <button
          onClick={sendMessage}
          disabled={isLoading || !input.trim()}
          className="px-6 py-3 bg-purple-600 hover:bg-purple-700 disabled:bg-gray-600
                   disabled:cursor-not-allowed rounded-lg font-bold transition-all
                   duration-300 transform hover:scale-105 disabled:transform-none"
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default AskSakshi;
