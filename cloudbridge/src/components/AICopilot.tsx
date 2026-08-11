import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage, ViewType } from '../types';
import { 
  Sparkles, 
  Send, 
  User, 
  Bot, 
  PhoneCall, 
  Clock, 
  Calendar, 
  CheckCircle2, 
  X, 
  ShieldCheck, 
  MessageSquare,
  ChevronRight
} from 'lucide-react';

interface AICopilotProps {
  onNavigate: (view: ViewType) => void;
}

export const AICopilot: React.FC<AICopilotProps> = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm1',
      sender: 'assistant',
      text: 'Hello Marcus! I am your CloudBridge AI Co-Pilot. I am specialized in simple, secure cloud adoption for American small businesses like Valley Fresh Market. How can I help you today?',
      timestamp: '11:50 AM',
      isEscalationOffer: false
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [expertBookingOpen, setExpertBookingOpen] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const promptChips = [
    'How do I isolate Clover & Toast POS credit card Wi-Fi?',
    'What happens if my back-office desktop power supply burns out?',
    'How much can Valley Fresh Market save on monthly IT fees?',
    'Can I securely view store inventory from my phone while away?'
  ];

  const handleSendMessage = async (textToSend?: string) => {
    const text = textToSend || inputMessage;
    if (!text.trim()) return;

    const userMsg: ChatMessage = {
      id: `usr_${Date.now()}`,
      sender: 'user',
      text: text.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInputMessage('');
    setIsTyping(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          context: {
            companyName: 'Valley Fresh Market',
            industry: 'Food Retail & Independent Grocery',
            locations: 2,
            employees: 24,
            currentMaturityScore: 62
          }
        })
      });

      const data = await response.json();

      const aiMsg: ChatMessage = {
        id: `ai_${Date.now()}`,
        sender: 'assistant',
        text: data.reply || 'CloudBridge AI is analyzing your store systems...',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isEscalationOffer: true
      };

      setMessages(prev => [...prev, aiMsg]);
    } catch (err) {
      console.error('Chat error:', err);
      const fallbackMsg: ChatMessage = {
        id: `ai_err_${Date.now()}`,
        sender: 'assistant',
        text: 'I am right here to help! For Valley Fresh Market, we recommend enforcing our PCI-DSS light shield on POS terminals and moving local files to CloudBridge Vault.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, fallbackMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleBookSession = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingSuccess(true);
    setTimeout(() => {
      setExpertBookingOpen(false);
      setBookingSuccess(false);
    }, 2500);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 sm:py-8 space-y-6">
      
      {/* Header (Professional Polish Dark Navy Header Card) */}
      <div className="bg-[#0F172A] border border-slate-800 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-md text-white">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-xl bg-teal-500 text-slate-950 font-bold flex items-center justify-center shadow-sm">
            <Sparkles className="w-6 h-6 stroke-[2.5]" />
          </div>
          <div>
            <h1 className="text-xl font-black text-white">AI Co-Pilot & Human Expert Center</h1>
            <p className="text-xs text-slate-300 font-medium">Non-technical cloud advisor trained on American small business adoption</p>
          </div>
        </div>

        <button
          onClick={() => setExpertBookingOpen(true)}
          className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-teal-300 font-bold text-xs border border-slate-700 flex items-center space-x-2 transition-all shadow-xs"
        >
          <PhoneCall className="w-4 h-4 text-teal-400" />
          <span>Escalate to Human MSP Engineer</span>
        </button>
      </div>

      {/* Prompt Chips */}
      <div className="flex flex-wrap gap-2">
        {promptChips.map((chip, idx) => (
          <button
            key={idx}
            onClick={() => handleSendMessage(chip)}
            className="px-3.5 py-1.5 rounded-full bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 text-xs font-semibold shadow-2xs transition-all"
          >
            {chip}
          </button>
        ))}
      </div>

      {/* Chat Messages Console */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 h-[480px] overflow-y-auto space-y-4 shadow-sm">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-start space-x-3 ${
              msg.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''
            }`}
          >
            <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold shrink-0 ${
              msg.sender === 'user' 
                ? 'bg-teal-500 text-slate-950' 
                : 'bg-slate-100 text-teal-700 border border-slate-200'
            }`}>
              {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
            </div>

            <div className={`max-w-[80%] rounded-2xl p-4 text-xs sm:text-sm leading-relaxed space-y-2 ${
              msg.sender === 'user'
                ? 'bg-teal-600 text-white font-medium shadow-2xs'
                : 'bg-slate-50 border border-slate-200 text-slate-800'
            }`}>
              <div className="whitespace-pre-wrap">{msg.text}</div>
              <span className={`text-[10px] block text-right ${msg.sender === 'user' ? 'text-teal-100' : 'text-slate-400'}`}>
                {msg.timestamp}
              </span>

              {msg.isEscalationOffer && (
                <div className="pt-2 border-t border-slate-200 mt-2 flex items-center justify-between">
                  <span className="text-[11px] text-teal-700 font-bold">Need 1-on-1 human verification?</span>
                  <button
                    onClick={() => setExpertBookingOpen(true)}
                    className="px-3 py-1 rounded-lg bg-teal-50 text-teal-700 border border-teal-200 text-[11px] font-extrabold hover:bg-teal-100 transition-all"
                  >
                    Book 30-Min MSP Call
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex items-center space-x-2 text-xs text-teal-700 font-bold animate-pulse p-2">
            <Sparkles className="w-4 h-4" />
            <span>AI Co-Pilot is generating response...</span>
          </div>
        )}

        <div ref={chatEndRef} />
      </div>

      {/* Input Box */}
      <div className="flex items-center space-x-2 bg-white border border-slate-200 rounded-2xl p-2 shadow-sm">
        <input
          type="text"
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
          placeholder="Ask any non-technical cloud question about Valley Fresh Market..."
          className="flex-1 bg-transparent px-4 py-2 text-xs sm:text-sm text-slate-900 placeholder-slate-400 outline-none font-medium"
        />
        <button
          onClick={() => handleSendMessage()}
          className="p-3 rounded-xl bg-teal-500 hover:bg-teal-600 text-white transition-all font-bold shadow-xs"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>

      {/* Human MSP Expert Booking Modal */}
      {expertBookingOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 max-w-md w-full space-y-4 relative shadow-xl">
            <button onClick={() => setExpertBookingOpen(false)} className="absolute top-4 right-4 text-slate-400 hover:text-slate-700">
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center space-x-3">
              <div className="p-2.5 rounded-xl bg-teal-50 text-teal-600 border border-teal-200">
                <PhoneCall className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">Book 1-on-1 Partner MSP Session</h3>
                <p className="text-xs text-slate-500 font-medium">Apex Managed Cloud Services • Dedicated Engineer</p>
              </div>
            </div>

            {bookingSuccess ? (
              <div className="p-4 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold text-center flex items-center justify-center space-x-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                <span>Session booked! An MSP Cloud Specialist will contact Marcus Vance.</span>
              </div>
            ) : (
              <form onSubmit={handleBookSession} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Session Duration</label>
                  <select className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs font-medium">
                    <option>30 Minute Free Adoption Review</option>
                    <option>60 Minute Guided Migration Success Package</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Preferred Date & Time</label>
                  <input type="datetime-local" defaultValue="2026-08-11T14:00" className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs font-medium" />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Primary Topic</label>
                  <input type="text" defaultValue="Clover POS Wi-Fi & Office NAS Cloud Vault Review" className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs font-medium" />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-teal-500 hover:bg-teal-600 text-white font-extrabold text-xs uppercase tracking-wider shadow-xs"
                >
                  Confirm Expert Reservation
                </button>
              </form>
            )}

          </div>
        </div>
      )}

    </div>
  );
};
