/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Send, 
  Brain, 
  Cpu,
  ChevronRight,
  Monitor,
  Database,
  Layers,
  Info,
  Shield,
  BarChart3,
  Zap,
  User,
  Fingerprint
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { RIVAN_DATA } from './data';
import rivanPic from './rivanpic.jpg';

export default function App() {
  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const SYSTEM_INSTRUCTION = `You are the Digital Twin of Rivan, a Senior Product Designer. 
    Tone: Extremely direct, professional, and concise. Think "10-second elevator pitch". 
    Goal: Answer briefly, focusing on business impact and efficiency.

    Identity Sync Protocol Details:
    - [全链路专家]: 10年设计+1年研发。深挖 ToB/ToC 复杂链路，擅长在商业逻辑与工程落地间寻找最优解。
    - [业务建模师]: 擅长长链路业务梳理（广告、订单协作等），将混乱需求转化为高效率系统方案。
    - [数据度量]: 搭建 PTECH 度量体系。用客观数据验证设计增益，拒绝感性设计，驱动持续迭代。
    - [AI 工作流专家]: 深度集成 Figma AI、Gemini、Claude 与 Codex。实现从需求定义到高保真代码原型的一站式交付，重构产研协同流，效能提升达 300%。

    Language Protocol:
    - ALWAYS respond in the SAME language as the user.
    - If Chinese, be brief and professional.
    - If English, be brief and professional.`;

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setMessages([{
        role: 'model',
        parts: [{ text: "System Online. I am Rivan's Digital Twin. I can guide you through his 10 years of design work, explain his philosophy on M Design, or discuss our latest AI Agent products. What's on your mind?" }]
      }]);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleSend = async (overrideInput?: string) => {
    const textToSend = overrideInput || input;
    if (!textToSend.trim() || isTyping) return;
    
    const userMsg = { role: 'user', parts: [{ text: textToSend }] };
    setMessages(prev => [...prev, userMsg]);
    if (!overrideInput) setInput('');
    setIsTyping(true);

    try {
      console.log("[Agent] Initiating neural bridge request...");
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [...messages, userMsg],
          systemInstruction: SYSTEM_INSTRUCTION
        }),
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.error || `Server returned status ${response.status}`);
      }

      const resData = await response.json();
      if (!resData || !resData.text) {
        throw new Error("Empty response received from neural bridge.");
      }

      const text = resData.text;
      setMessages(prev => [...prev, { role: 'model', parts: [{ text }] }]);
    } catch (error: any) {
      console.error('Neural Bridge Error:', error);
      const errorMessage = error?.message || "Communication interference detected.";
      setMessages(prev => [...prev, { role: 'model', parts: [{ text: `Communication interference detected: ${errorMessage} Neural bridge unstable. Please retry.` }] }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="h-screen w-full bg-bg-deep text-white font-sans flex flex-col overflow-hidden scan-overlay">
      {/* Header */}
      <header className="h-16 border-b border-white/10 flex items-center justify-between px-8 bg-bg-header shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-accent-indigo rounded-sm flex items-center justify-center font-bold text-xs shadow-lg shadow-indigo-500/20">RT</div>
          <span className="text-sm font-medium tracking-widest uppercase">Rivan Tang // Senior Product Designer</span>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-status-emerald rounded-full animate-pulse"></span>
            <span className="text-[10px] uppercase tracking-wider text-status-emerald font-semibold">Agent Online</span>
          </div>
          <div className="h-4 w-[1px] bg-white/20"></div>
          <nav className="hidden md:flex gap-6 text-[11px] uppercase tracking-widest text-white/50">
            <span className="hover:text-white cursor-pointer transition-colors font-medium">Core Strategy</span>
            <span className="hover:text-white cursor-pointer transition-colors font-medium">Systems</span>
            <span className="hover:text-white cursor-pointer transition-colors font-medium">AI Agent</span>
          </nav>
        </div>
      </header>

      {/* Main Body */}
      <main className="flex-1 flex overflow-hidden">
        
        {/* Left: Profile Sidebar */}
        <section className="w-[300px] border-r border-white/10 p-8 flex flex-col gap-8 bg-bg-sidebar hidden lg:flex shrink-0">
          <div className="space-y-6">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="w-20 h-20 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center p-0.5 shadow-xl shadow-indigo-500/10 overflow-hidden"
            >
               <div className="w-full h-full bg-bg-sidebar rounded-[14px] flex items-center justify-center overflow-hidden">
                 <img 
                   src={rivanPic} 
                   alt="Rivan Tang" 
                   className="w-full h-full object-cover" 
                   referrerPolicy="no-referrer"
                 />
               </div>
            </motion.div>
            <div>
              <h1 className="text-2xl font-light leading-tight">Architecting <br/><span className="italic font-serif text-accent-indigo-light">Human-AI</span> Synergy</h1>
              <p className="mt-4 text-[11px] text-white/30 leading-relaxed uppercase tracking-wider">
                10 Years Experience • ToB Saas • Design Systems • Generative AI Implementation
              </p>
            </div>
          </div>

          <div className="space-y-6 pt-6 border-t border-white/10">
            <div>
              <p className="text-[10px] text-white/20 uppercase tracking-[0.2em] mb-4">Core Expertise</p>
              <ul className="space-y-3 text-xs text-white/70">
                {RIVAN_DATA.skills.map(skill => (
                   <li key={skill} className="flex items-center gap-2">
                     <div className="w-1 h-1 bg-accent-indigo"></div> {skill}
                   </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-auto border-t border-white/10 pt-6">
            <div className="p-4 rounded-xl bg-white/5 border border-white/5">
              <p className="text-[10px] text-accent-indigo-light font-bold uppercase mb-2 flex items-center gap-2">
                <Info className="w-3 h-3" /> System Prompt
              </p>
              <p className="text-[11px] text-white/40 leading-relaxed italic">
                "Design isn't just how it looks; it's how we build collaboration models."
              </p>
            </div>
          </div>
        </section>

        {/* Center: Chat Interface */}
        <section className="flex-1 flex flex-col bg-bg-deep relative">
          <div className="flex-1 overflow-y-auto p-8 space-y-8 custom-scrollbar">
            <AnimatePresence initial={false}>
              {messages.map((msg, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex gap-4 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {msg.role === 'model' && (
                    <div className="w-8 h-8 rounded-full border border-white/10 glass-elegant flex items-center justify-center shrink-0">
                      <Cpu className="w-4 h-4 text-accent-indigo" />
                    </div>
                  )}
                  <div className={`max-w-[80%] space-y-2 ${msg.role === 'user' ? 'order-1' : 'order-2'}`}>
                    <div className={`px-5 py-3 rounded-2xl text-sm leading-relaxed ${
                      msg.role === 'user' 
                      ? 'bg-accent-indigo/20 border border-accent-indigo/30 text-white' 
                      : 'bg-white/5 border border-white/10 text-white/90'
                    }`}>
                      <div className="markdown-body">
                        <ReactMarkdown>{msg.parts[0].text}</ReactMarkdown>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            {isTyping && (
              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center shrink-0">
                  <Cpu className="w-4 h-4 text-accent-indigo animate-spin" />
                </div>
                <div className="bg-white/5 px-5 py-3 rounded-2xl border border-white/10">
                   <div className="flex gap-1">
                      <div className="w-1.5 h-1.5 bg-accent-indigo rounded-full animate-bounce"></div>
                      <div className="w-1.5 h-1.5 bg-accent-indigo rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                      <div className="w-1.5 h-1.5 bg-accent-indigo rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                   </div>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          <div className="p-8 border-t border-white/5">
            <div className="max-w-4xl mx-auto flex flex-col gap-6">
              {/* Identity Protocols Section */}
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-2">
                   <Fingerprint className="w-3 h-3 text-accent-indigo-light" />
                   <p className="text-[10px] text-white/30 uppercase tracking-[0.2em] font-bold">Identity Protocol Sync</p>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                   {RIVAN_DATA.protocols?.map((protocol) => {
                     const Icon = {
                       User: User,
                       Shield: Shield,
                       BarChart3: BarChart3,
                       Zap: Zap
                     }[protocol.icon as keyof typeof Icon] || Info;

                     return (
                       <motion.button
                         key={protocol.id}
                         whileHover={{ y: -2, backgroundColor: 'rgba(255,255,255,0.08)' }}
                         whileTap={{ scale: 0.98 }}
                         onClick={() => handleSend(`请详细介绍一下你的「${protocol.label}」背景。`)}
                         className="flex flex-col items-start gap-2 p-3 bg-white/5 border border-white/10 rounded-xl transition-all hover:border-accent-indigo/40 group text-left"
                       >
                         <Icon className="w-4 h-4 text-accent-indigo-light group-hover:text-white transition-colors" />
                         <span className="text-[10px] font-bold text-white/70 uppercase tracking-wider group-hover:text-white">{protocol.label}</span>
                       </motion.button>
                     );
                   })}
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-2 opacity-50">
                <button onClick={() => handleSend("Tell me about M Design")} className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-full text-[10px] text-white/50 hover:text-white hover:bg-accent-indigo/20 transition-all uppercase tracking-wider">M Design Philosophy</button>
                <button onClick={() => handleSend("Show me Creative Booster")} className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-full text-[10px] text-white/50 hover:text-white hover:bg-accent-indigo/20 transition-all uppercase tracking-wider">Creative Booster Saas</button>
                <button onClick={() => handleSend("How do you use AI coding?")} className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-full text-[10px] text-white/50 hover:text-white hover:bg-accent-indigo/20 transition-all uppercase tracking-wider">AI Integration</button>
              </div>
              <div className="relative flex items-center group">
                <input 
                  type="text" 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask Rivan anything about design, strategy or implementation..." 
                  className="w-full bg-white/5 border border-white/10 rounded-full py-4 px-6 text-sm focus:outline-none focus:border-accent-indigo/50 placeholder:text-white/20 transition-all shadow-inner"
                />
                <button 
                  onClick={() => handleSend()}
                  disabled={isTyping || !input.trim()}
                  className="absolute right-4 bg-white text-bg-deep text-[10px] font-bold uppercase tracking-widest px-5 py-2 rounded-full hover:bg-accent-indigo-light hover:text-white transition-all transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Process
                </button>
              </div>
              <p className="text-center text-[9px] text-white/20 uppercase tracking-[0.3em]">Neural Bridge v2.4 (Knowledge Base Optimized)</p>
            </div>
          </div>
        </section>

        {/* Right: Portfolio Inspection */}
        <section className="w-[320px] border-l border-white/10 p-8 bg-bg-sidebar hidden xl:flex flex-col gap-8 shrink-0">
          <div>
            <div className="flex justify-between items-center mb-6">
              <p className="text-[10px] text-white/20 uppercase tracking-[0.2em]">Recent Trajectory</p>
              <div className="px-2 py-0.5 rounded-full border border-white/5 bg-white/5 text-[8px] text-white/30 uppercase tracking-tighter">Click to sync</div>
            </div>
            <div className="space-y-6">
              {RIVAN_DATA.experience.map((exp, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  whileHover={{ x: -4 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ delay: idx * 0.1 }}
                  onClick={() => handleSend(`请详细解析 Rivan 在 ${exp.company} (${exp.year}) 期间的背景、负责的业务 (${exp.focus}) 以及产出的核心价值。`)}
                  className="group cursor-pointer relative"
                >
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-[9px] font-mono text-accent-indigo-light opacity-60 px-2 py-0.5 border border-accent-indigo/20 rounded-sm group-hover:border-accent-indigo/50 group-hover:bg-accent-indigo/10 transition-all">{exp.year}</span>
                    <div className="flex items-center gap-1.5 opacity-20 group-hover:opacity-100 transition-all">
                      <span className="text-[8px] uppercase tracking-widest text-accent-indigo-light">Retrieve</span>
                      <ChevronRight className="w-3 h-3 text-accent-indigo-light" />
                    </div>
                  </div>
                  <h3 className="text-xs font-semibold tracking-tight text-white/90 group-hover:text-white transition-colors">{exp.company}</h3>
                  <p className="text-[10px] text-white/40 mt-1 lines-clamp-2 leading-relaxed uppercase tracking-wide group-hover:text-white/60 transition-colors">
                    {exp.focus}
                  </p>
                  
                  {/* Decorative dot */}
                  <div className="absolute -left-4 top-1.5 w-1 h-1 rounded-full bg-white/5 group-hover:bg-accent-indigo transition-colors" />
                </motion.div>
              ))}
            </div>
          </div>

          <div className="mt-auto space-y-6">
            <div className="flex justify-between items-center">
              <p className="text-[10px] text-white/20 uppercase tracking-[0.2em]">Featured Entities</p>
              <div className="flex gap-1">
                 <div className="w-1 h-1 rounded-full bg-accent-indigo-light/40 animate-ping"></div>
                 <div className="w-1 h-1 rounded-full bg-accent-indigo-light/20"></div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { id: 'booster', label: 'Booster', icon: Monitor, prompt: "请详细介绍一下 Creative Booster 项目的背景和价值。" },
                { id: 'mdesign', label: 'M-Design', icon: Layers, prompt: "M Design 设计系统的核心架构和 Design Token 是如何运用的？" },
                { id: 'ptech', label: 'PTECH', icon: Database, prompt: "你是如何搭建 PTECH 体验度量模型的？它解决了什么问题？" },
                { id: 'agent', label: 'AI Workflow', icon: Cpu, prompt: "详细聊聊你如何利用 Figma AI、Gemini、Claude 等工具重构设计工作流，并在项目中达成 300% 的效能提升？" }
              ].map((entity, idx) => (
                <motion.div 
                  key={entity.id}
                  whileHover={{ y: -4, backgroundColor: "rgba(255,255,255,0.08)" }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    handleSend(entity.prompt);
                  }}
                  className="bg-white/5 border border-white/10 rounded-lg p-3 group relative overflow-hidden cursor-pointer transition-all border-elegant hover:border-accent-indigo/50"
                >
                  {/* Digital active border */}
                  <div className="absolute top-0 left-0 w-1 h-0 group-hover:h-full bg-accent-indigo-light transition-all duration-300" />
                  
                  <entity.icon className="w-4 h-4 text-accent-indigo-light group-hover:text-white transition-colors mb-3" />
                  <div className="flex flex-col">
                    <span className="text-[9px] uppercase font-bold text-white/60 group-hover:text-white tracking-wider transition-colors">{entity.label}</span>
                    <span className="text-[8px] text-white/20 uppercase mt-1 opacity-0 group-hover:opacity-100 transition-opacity">Launch Query</span>
                  </div>

                  {/* Micro decor icons */}
                  <div className="absolute -right-1 -bottom-1 opacity-10 group-hover:opacity-30 transition-opacity">
                    <entity.icon size={32} />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <style>{`
        .lines-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
}
