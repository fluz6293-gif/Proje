
import React, { useState, useRef, useEffect } from 'react';
import { Message, Language } from '../types';
import { generateAIResponse, translateText, generateSpeech } from '../services/geminiService';
import { getT } from '../services/translations';

interface ChatViewProps {
  language: Language;
}

const ChatView: React.FC<ChatViewProps> = ({ language }) => {
  const t = getT(language).chat;
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'ai',
      text: "Bonjour ! Bienvenue à l'Hôtel de Paris. Comment puis-je vous aider ?",
      timestamp: '10:42',
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSpeakingId, setIsSpeakingId] = useState<string | null>(null);
  const [scenario, setScenario] = useState(t.hotel);
  const scrollRef = useRef<HTMLDivElement>(null);
  const audioContextRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: 'smooth'
    });
  }, [messages, isLoading]);

  const decodeAudio = async (base64: string) => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
    }
    const ctx = audioContextRef.current;
    const binaryString = atob(base64);
    const len = binaryString.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) bytes[i] = binaryString.charCodeAt(i);
    
    const dataInt16 = new Int16Array(bytes.buffer);
    const frameCount = dataInt16.length;
    const buffer = ctx.createBuffer(1, frameCount, 24000);
    const channelData = buffer.getChannelData(0);
    for (let i = 0; i < frameCount; i++) channelData[i] = dataInt16[i] / 32768.0;
    return buffer;
  };

  const playSpeech = async (id: string, text: string) => {
    try {
      setIsSpeakingId(id);
      const base64 = await generateSpeech(text);
      if (base64) {
        const buffer = await decodeAudio(base64);
        const source = audioContextRef.current!.createBufferSource();
        source.buffer = buffer;
        source.connect(audioContextRef.current!.destination);
        source.onended = () => setIsSpeakingId(null);
        source.start();
      }
    } catch (error) {
      console.error("Erro ao reproduzir áudio:", error);
      setIsSpeakingId(null);
    }
  };

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: input,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await generateAIResponse(input, messages, scenario);
      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: response.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        correctionHint: response.correction,
      };
      setMessages(prev => [...prev, aiMsg]);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleTranslate = async (id: string, text: string) => {
    const translation = await translateText(text);
    setMessages(prev => prev.map(m => m.id === id ? { ...m, translation } : m));
  };

  return (
    <div className="flex flex-col h-full bg-background-light dark:bg-background-dark">
      <header className="sticky top-0 z-50 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800 px-4 py-3">
        <div className="flex items-center justify-between gap-3 mb-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">{t.title}</h2>
          <div className="flex items-center gap-1 bg-white dark:bg-slate-800 border rounded-xl px-2.5 py-1.5 shadow-sm">
            <span className="material-symbols-outlined text-gold text-lg fill-1">bolt</span>
            <span className="text-gold font-bold text-xs">320</span>
          </div>
        </div>
        <button className="w-full flex items-center justify-between bg-white dark:bg-slate-800 p-3 rounded-2xl border-2 border-primary/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary"><span className="material-symbols-outlined">concierge</span></div>
            <div className="text-left">
              <p className="text-[10px] font-bold text-primary uppercase">{t.scenario}</p>
              <p className="font-bold text-sm">{scenario}</p>
            </div>
          </div>
          <span className="material-symbols-outlined text-slate-400">swap_horiz</span>
        </button>
      </header>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 flex flex-col gap-6 pb-44 no-scrollbar">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex flex-col gap-2 ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
            <div className={`flex gap-3 max-w-[85%] ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}>
              <div className={`p-4 rounded-2xl shadow-sm ${msg.sender === 'user' ? 'bg-primary text-white rounded-tr-none' : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 border rounded-tl-none'}`}>
                <p className="leading-relaxed text-sm font-medium">{msg.text}</p>
                {msg.translation && <p className="mt-2 pt-2 border-t text-xs italic opacity-75">{msg.translation}</p>}
                <div className="flex gap-2 mt-3">
                  {msg.sender === 'ai' && (
                    <>
                      <button onClick={() => playSpeech(msg.id, msg.text)} className={`p-1.5 rounded-lg border text-[10px] font-bold flex items-center gap-1 ${isSpeakingId === msg.id ? 'bg-primary text-white' : 'bg-slate-50 dark:bg-slate-700'}`}>
                        <span className="material-symbols-outlined text-sm">{isSpeakingId === msg.id ? 'graphic_eq' : 'volume_up'}</span>
                        {t.listen}
                      </button>
                      {!msg.translation && (
                        <button onClick={() => handleTranslate(msg.id, msg.text)} className="p-1.5 rounded-lg bg-slate-50 dark:bg-slate-700 text-[10px] font-bold flex items-center gap-1">
                          <span className="material-symbols-outlined text-sm">translate</span>
                          {t.translate}
                        </button>
                      )}
                    </>
                  )}
                </div>
              </div>
            </div>
            {msg.correctionHint && (
              <div className="w-[85%] ml-11 bg-amber-50 dark:bg-amber-900/20 border-l-4 border-amber-400 p-3 rounded-r-xl">
                <div className="flex items-center gap-2 mb-1">
                  <span className="material-symbols-outlined text-amber-500 text-lg">lightbulb</span>
                  <p className="text-[10px] font-black text-amber-600 uppercase">{t.hint}</p>
                </div>
                <p className="text-xs">"<span className="text-red-500">{msg.correctionHint.original}</span>" → "<span className="text-secondary font-bold">{msg.correctionHint.correct}</span>"</p>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="fixed bottom-[85px] left-0 right-0 z-40 px-4 max-w-md mx-auto">
        <div className="bg-white/95 dark:bg-slate-900/95 border rounded-3xl p-1.5 pl-4 shadow-xl flex items-center gap-2">
          <input className="flex-1 bg-transparent border-none p-2 text-sm" placeholder={t.respond} type="text" value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleSend()} />
          <button onClick={handleSend} disabled={isLoading || !input.trim()} className="w-11 h-11 bg-primary text-white rounded-2xl flex items-center justify-center shadow-lg"><span className="material-symbols-outlined">{isLoading ? 'hourglass_empty' : 'send'}</span></button>
        </div>
      </div>
    </div>
  );
};

export default ChatView;
