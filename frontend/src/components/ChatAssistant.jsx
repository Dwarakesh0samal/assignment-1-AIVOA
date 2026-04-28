import React, { useState, useRef, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addChatMessage, updateAllFormFields, setProcessing } from '../store/interactionSlice';
import { 
  Send, Bot, User, Sparkles, Loader2, 
  Cpu, Terminal, Search, Activity, Zap
} from 'lucide-react';
import axios from 'axios';
import toast from 'react-hot-toast';

const ChatAssistant = () => {
  const [input, setInput] = useState('');
  const dispatch = useDispatch();
  const { chatMessages, isProcessing } = useSelector((state) => state.interaction);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [chatMessages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || isProcessing) return;

    const userMessage = { role: 'user', content: input };
    dispatch(addChatMessage(userMessage));
    setInput('');
    dispatch(setProcessing(true));

    try {
      const response = await axios.post('/api/chat', { message: input });
      const { reply, structuredData } = response.data;

      dispatch(addChatMessage({ role: 'assistant', content: reply }));

      if (structuredData) {
        dispatch(updateAllFormFields(structuredData));
        toast.success('Neural indexing complete.', {
          icon: '🧠',
          style: { background: '#0f172a', color: '#fff', border: '1px solid #6366f1' }
        });
      }
    } catch (error) {
      dispatch(addChatMessage({ 
        role: 'assistant', 
        content: 'System error: Data uplink interrupted.' 
      }));
    } finally {
      dispatch(setProcessing(false));
    }
  };

  return (
    <div className="chat-section" style={{ height: '100%' }}>
      {/* Chat Header */}
      <header className="chat-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ padding: '8px', background: 'rgba(99, 102, 241, 0.1)', borderRadius: '10px' }}>
            <Zap size={20} color="#6366f1" />
          </div>
          <div>
            <div style={{ fontSize: '1rem', fontWeight: 700 }}>Neural Assistant</div>
            <div style={{ fontSize: '0.7rem', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '1px' }}>Protocol: Gemma-2-9b</div>
          </div>
        </div>
        <div className="ai-status">
          <div className="pulse-dot" />
          ACTIVE
        </div>
      </header>

      {/* Messages */}
      <div className="chat-history custom-scrollbar">
        {chatMessages.map((msg, idx) => (
          <div 
            key={idx} 
            className={`message ${msg.role === 'user' ? 'user' : 'ai'}`}
          >
            {msg.content}
          </div>
        ))}

        {isProcessing && (
          <div className="message ai shimmer" style={{ width: '80%', height: '40px' }} />
        )}
      </div>

      {/* Input Area */}
      <div className="chat-footer">
        <form onSubmit={handleSend} className="chat-input-wrapper">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type meeting summary..."
            className="chat-input"
            disabled={isProcessing}
          />
          <button
            type="submit"
            disabled={!input.trim() || isProcessing}
            className="send-button"
          >
            {isProcessing ? <Loader2 className="animate-spin" size={18} /> : <Send size={18} />}
          </button>
        </form>
        <div style={{ marginTop: '12px', fontSize: '0.65rem', color: '#475569', textAlign: 'center', letterSpacing: '1px', textTransform: 'uppercase' }}>
          AI auto-indexing enabled ∙ SECURE UPLINK
        </div>
      </div>
    </div>
  );
};

export default ChatAssistant;
