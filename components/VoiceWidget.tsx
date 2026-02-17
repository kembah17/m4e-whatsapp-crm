'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, MicOff, X, MessageCircle } from 'lucide-react';

interface VoiceWidgetProps {
  provider: 'vapi' | 'retell' | 'bland';
  agentId: string;
  apiKey?: string;
  greeting?: string;
  position?: 'bottom-right' | 'bottom-left';
}

export default function VoiceWidget({
  provider,
  agentId,
  apiKey,
  greeting = 'Hi! How can I help you today?',
  position = 'bottom-right',
}: VoiceWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isActive, setIsActive] = useState(false);
  const [status, setStatus] = useState<'idle' | 'connecting' | 'active' | 'error'>('idle');
  const [messages, setMessages] = useState<Array<{ role: string; text: string }>>([]);
  const clientRef = useRef<any>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const initProvider = async () => {
    if (provider === 'vapi' && !clientRef.current) {
      try {
        const script = document.createElement('script');
        script.src = 'https://cdn.jsdelivr.net/npm/@vapi-ai/web/dist/vapi.min.js';
        script.async = true;
        script.onload = () => {
          clientRef.current = new (window as any).Vapi(apiKey);
          clientRef.current.on('call-start', () => setStatus('active'));
          clientRef.current.on('call-end', () => {
            setStatus('idle');
            setIsActive(false);
          });
          clientRef.current.on('message', (msg: any) => {
            if (msg.type === 'transcript' && msg.transcriptType === 'final') {
              setMessages((prev) => [...prev, { role: msg.role, text: msg.transcript }]);
            }
          });
          clientRef.current.on('error', () => setStatus('error'));
        };
        document.head.appendChild(script);
      } catch (err) {
        console.error('Voice init error:', err);
        setStatus('error');
      }
    }
  };

  const startCall = async () => {
    await initProvider();
    setStatus('connecting');
    setIsActive(true);
    setMessages([{ role: 'assistant', text: greeting }]);
    try {
      if (provider === 'vapi' && clientRef.current) {
        await clientRef.current.start(agentId);
      }
    } catch (err) {
      console.error('Call start error:', err);
      setStatus('error');
    }
  };

  const endCall = () => {
    if (provider === 'vapi' && clientRef.current) {
      clientRef.current.stop();
    }
    setStatus('idle');
    setIsActive(false);
  };

  const posClass = position === 'bottom-right' ? 'right-6' : 'left-6';

  return (
    <div className={`fixed bottom-6 ${posClass} z-50`}>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="mb-4 w-80 rounded-2xl shadow-2xl overflow-hidden"
            style={{
              backgroundColor: 'var(--background)',
              border: '1px solid var(--border)',
            }}
          >
            {/* Header */}
            <div
              className="p-4 flex items-center justify-between text-white"
              style={{ backgroundColor: 'var(--primary)' }}
            >
              <div className="flex items-center gap-2">
                <Mic size={18} />
                <span className="font-semibold">Voice Assistant</span>
              </div>
              <button onClick={() => setIsOpen(false)} className="hover:opacity-80">
                <X size={18} />
              </button>
            </div>

            {/* Messages */}
            <div className="h-64 overflow-y-auto p-4 space-y-3">
              {messages.length === 0 && (
                <p className="text-center py-8" style={{ color: 'var(--text-muted)' }}>
                  Click the button below to start a voice conversation.
                </p>
              )}
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className="max-w-[80%] px-4 py-2 rounded-2xl text-sm"
                    style={{
                      backgroundColor:
                        msg.role === 'user' ? 'var(--primary)' : 'var(--surface)',
                      color: msg.role === 'user' ? 'white' : 'var(--text)',
                    }}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Controls */}
            <div className="p-4" style={{ borderTop: '1px solid var(--border)' }}>
              {!isActive ? (
                <button
                  onClick={startCall}
                  className="btn-primary w-full flex items-center justify-center gap-2"
                >
                  <Mic size={18} />
                  Start Conversation
                </button>
              ) : (
                <button
                  onClick={endCall}
                  className="w-full flex items-center justify-center gap-2 px-6 py-3
                             rounded-lg font-semibold text-white transition-all"
                  style={{ backgroundColor: '#EF4444' }}
                >
                  <MicOff size={18} />
                  {status === 'connecting' ? 'Connecting...' : 'End Conversation'}
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FAB */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full shadow-lg flex items-center justify-center text-white"
        style={{ backgroundColor: 'var(--primary)' }}
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
      </motion.button>
    </div>
  );
}
