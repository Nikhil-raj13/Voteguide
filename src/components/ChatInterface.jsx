import React, { useState, useRef, useEffect } from 'react';
import { Send, User, Bot, HelpCircle, CheckCircle, FileText, Mic, MicOff } from 'lucide-react';
import { mockResponses } from '../data/mockData';

const ChatInterface = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: "Hi! I'm your Election Guide Assistant. I can help you understand the election process, check eligibility, or guide you through registration. What do you want to know today?"
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const messagesEndRef = useRef(null);

  // Initialize Speech Recognition
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const recognitionRef = useRef(null);

  useEffect(() => {
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = 'en-IN';

      recognitionRef.current.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setInputValue(transcript);
        handleSendMessage(transcript);
        setIsListening(false);
      };

      recognitionRef.current.onerror = (event) => {
        console.error('Speech recognition error', event.error);
        setIsListening(false);
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };
    }
  }, []);

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
    } else {
      recognitionRef.current?.start();
      setIsListening(true);
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const quickActions = [
    { label: "Check Eligibility", icon: <CheckCircle size={16} />, keyword: "eligibility" },
    { label: "Register to Vote", icon: <FileText size={16} />, keyword: "registration" },
    { label: "Required Documents", icon: <FileText size={16} />, keyword: "documents" },
    { label: "What is NOTA?", icon: <HelpCircle size={16} />, keyword: "nota" }
  ];

  const handleActionClick = (keyword, label) => {
    handleSendMessage(label, keyword);
  };

  const processResponse = (keyword) => {
    setIsTyping(true);
    
    setTimeout(() => {
      let responseData;
      const lowerKeyword = keyword.toLowerCase();
      
      if (lowerKeyword.includes('eligibility') || lowerKeyword.includes('eligible')) {
        responseData = mockResponses.eligibility;
      } else if (lowerKeyword.includes('register') || lowerKeyword.includes('registration')) {
        responseData = mockResponses.registration;
      } else if (lowerKeyword.includes('document')) {
        responseData = mockResponses.documents;
      } else if (lowerKeyword.includes('nota')) {
        responseData = mockResponses.nota;
      } else {
        responseData = mockResponses.default;
      }

      const botMessage = {
        id: Date.now(),
        sender: 'bot',
        text: responseData.text,
        steps: responseData.steps,
        paragraph: responseData.paragraph
      };

      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 1000);
  };

  const handleSendMessage = (text, keyword = null) => {
    if (!text.trim()) return;

    const userMessage = {
      id: Date.now(),
      sender: 'user',
      text: text
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    processResponse(keyword || text);
  };

  return (
    <div className="glass" style={{
      display: 'flex',
      flexDirection: 'column',
      height: '600px',
      maxHeight: '70vh',
      borderRadius: '1rem',
      overflow: 'hidden'
    }}>
      {/* Chat Header */}
      <div style={{
        padding: '1rem 1.5rem',
        borderBottom: '1px solid var(--border-color)',
        backgroundColor: 'var(--bg-secondary)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            backgroundColor: 'var(--accent-primary)',
            color: 'white',
            padding: '0.5rem',
            borderRadius: '50%'
          }}>
            <Bot size={20} />
          </div>
          <div>
            <h3 style={{ fontSize: '1.1rem', margin: 0 }}>VoteGuide Assistant</h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--success)', margin: 0 }}>Online {SpeechRecognition && "- Voice Enabled"}</p>
          </div>
        </div>
      </div>

      {/* Messages Area */}
      <div style={{
        flex: 1,
        overflowY: 'auto',
        padding: '1.5rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem'
      }}>
        {messages.map((msg) => (
          <div key={msg.id} style={{
            display: 'flex',
            justifyContent: msg.sender === 'user' ? 'flex-end' : 'flex-start',
            gap: '0.75rem'
          }}>
            {msg.sender === 'bot' && (
              <div style={{ marginTop: '0.25rem', color: 'var(--accent-primary)' }}>
                <Bot size={24} />
              </div>
            )}
            
            <div style={{
              maxWidth: '80%',
              backgroundColor: msg.sender === 'user' ? 'var(--accent-primary)' : 'var(--bg-secondary)',
              color: msg.sender === 'user' ? 'white' : 'var(--text-primary)',
              padding: '1rem',
              borderRadius: '1rem',
              borderTopRightRadius: msg.sender === 'user' ? '0' : '1rem',
              borderTopLeftRadius: msg.sender === 'bot' ? '0' : '1rem',
              boxShadow: 'var(--shadow-sm)'
            }}>
              <p style={{ margin: 0 }}>{msg.text}</p>
              
              {msg.paragraph && (
                <p style={{ marginTop: '0.5rem', fontSize: '0.95rem' }}>{msg.paragraph}</p>
              )}

              {msg.steps && (
                <ul style={{
                  marginTop: '0.75rem',
                  paddingLeft: '1.25rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.5rem',
                  fontSize: '0.95rem'
                }}>
                  {msg.steps.map((step, idx) => (
                    <li key={idx}>{step}</li>
                  ))}
                </ul>
              )}
            </div>

            {msg.sender === 'user' && (
              <div style={{ marginTop: '0.25rem', color: 'var(--text-muted)' }}>
                <User size={24} />
              </div>
            )}
          </div>
        ))}
        
        {isTyping && (
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <div style={{ color: 'var(--accent-primary)' }}><Bot size={24} /></div>
            <div style={{
              backgroundColor: 'var(--bg-secondary)',
              padding: '1rem',
              borderRadius: '1rem',
              borderTopLeftRadius: '0',
              display: 'flex',
              gap: '4px'
            }}>
              <span className="dot">.</span><span className="dot">.</span><span className="dot">.</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Actions Area */}
      <div style={{ padding: '0 1.5rem 1rem 1.5rem' }}>
        <div style={{
          display: 'flex',
          gap: '0.5rem',
          flexWrap: 'wrap'
        }}>
          {quickActions.map((action, idx) => (
            <button
              key={idx}
              onClick={() => handleActionClick(action.keyword, action.label)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.25rem',
                padding: '0.5rem 0.75rem',
                backgroundColor: 'var(--bg-input)',
                border: '1px solid var(--border-color)',
                borderRadius: '2rem',
                color: 'var(--text-primary)',
                fontSize: '0.85rem',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--accent-light)';
                e.currentTarget.style.borderColor = 'var(--accent-primary)';
                e.currentTarget.style.color = 'var(--accent-primary)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--bg-input)';
                e.currentTarget.style.borderColor = 'var(--border-color)';
                e.currentTarget.style.color = 'var(--text-primary)';
              }}
            >
              {action.icon}
              {action.label}
            </button>
          ))}
        </div>
      </div>

      {/* Input Area */}
      <div style={{
        padding: '1rem 1.5rem',
        borderTop: '1px solid var(--border-color)',
        backgroundColor: 'var(--bg-primary)'
      }}>
        <form 
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage(inputValue);
          }}
          style={{
            display: 'flex',
            gap: '0.5rem'
          }}
        >
          {SpeechRecognition && (
            <button
              type="button"
              onClick={toggleListening}
              className="btn btn-secondary"
              style={{ 
                padding: '0.75rem', 
                backgroundColor: isListening ? 'rgba(239, 68, 68, 0.1)' : 'var(--bg-secondary)',
                color: isListening ? 'var(--danger)' : 'var(--text-primary)',
                borderColor: isListening ? 'var(--danger)' : 'var(--border-color)',
                animation: isListening ? 'pulse 1.5s infinite' : 'none'
              }}
              title={isListening ? "Stop listening" : "Start Voice Assistant"}
            >
              {isListening ? <MicOff size={20} /> : <Mic size={20} />}
            </button>
          )}
          
          <input
            type="text"
            className="input-field w-full"
            placeholder={isListening ? "Listening..." : "Ask a question..."}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            style={{ marginBottom: 0 }}
            disabled={isListening}
          />
          <button 
            type="submit" 
            className="btn btn-primary"
            disabled={!inputValue.trim()}
            style={{ padding: '0.75rem' }}
          >
            <Send size={20} />
          </button>
        </form>
      </div>

      <style>{`
        .dot {
          animation: blink 1.4s infinite both;
          height: 6px;
          width: 6px;
          background: var(--text-muted);
          border-radius: 50%;
          display: inline-block;
        }
        .dot:nth-child(1) { animation-delay: 0.2s; }
        .dot:nth-child(2) { animation-delay: 0.4s; }
        .dot:nth-child(3) { animation-delay: 0.6s; }
        @keyframes blink {
          0% { opacity: 0.2; transform: scale(0.8); }
          20% { opacity: 1; transform: scale(1.2); }
          100% { opacity: 0.2; transform: scale(0.8); }
        }
        @keyframes pulse {
          0% { box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.4); }
          70% { box-shadow: 0 0 0 10px rgba(239, 68, 68, 0); }
          100% { box-shadow: 0 0 0 0 rgba(239, 68, 68, 0); }
        }
      `}</style>
    </div>
  );
};

export default ChatInterface;
