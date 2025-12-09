import React, { useState, useRef, useEffect } from 'react';
import { Send, User, Bot, Loader2, Sparkles, AlertTriangle, Database, Search, FileText } from 'lucide-react';
import { ChatMessage } from '../types';
import { sendMessageToGemini } from '../services/geminiService';

const SUGGESTIONS = [
  "分析我的大学物理成绩",
  "帮忙解决 MATLAB 报错",
  "当前显存占用多少？",
  "在图书馆搜索 '微积分'"
];

const Chat: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      role: 'model',
      text: "你好！我是 VisionIntel。我在本地使用 Qwen2-VL 模型运行。我可以协助处理学业任务、分析屏幕内容或查询本地知识库。",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [loadingState, setLoadingState] = useState<'idle' | 'vectorizing' | 'retrieving' | 'generating'>('idle');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loadingState]);

  const handleSend = async (textOverride?: string) => {
    const textToSend = textOverride || input;
    if (!textToSend.trim() || loadingState !== 'idle') return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: textToSend,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    
    // START RAG SIMULATION
    simulateRagProcess(userMsg.text);
  };

  const simulateRagProcess = async (userText: string) => {
    // Step 1: Vectorization
    setLoadingState('vectorizing');
    await new Promise(r => setTimeout(r, 800));

    // Step 2: Retrieval
    setLoadingState('retrieving');
    await new Promise(r => setTimeout(r, 1200));

    // Step 3: Generation (Real API Call)
    setLoadingState('generating');
    
    const history = messages.map(m => `${m.role === 'user' ? 'User' : 'Model'}: ${m.text}`);
    const responseText = await sendMessageToGemini(history, userText);

    const botMsg: ChatMessage = {
      id: (Date.now() + 1).toString(),
      role: 'model',
      text: responseText,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, botMsg]);
    setLoadingState('idle');
  };

  return (
    <div className="h-[calc(100vh-140px)] flex flex-col bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
      <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex items-start gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''} animate-in fade-in slide-in-from-bottom-2 duration-300`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.role === 'user' ? 'bg-slate-200 dark:bg-slate-700' : 'bg-indigo-600'}`}>
              {msg.role === 'user' ? <User size={16} className="text-slate-600 dark:text-slate-300" /> : <Bot size={16} className="text-white" />}
            </div>
            <div className={`max-w-[80%] rounded-2xl px-5 py-3 text-sm leading-relaxed shadow-sm ${
              msg.role === 'user' 
                ? 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-tr-none' 
                : 'bg-indigo-50 dark:bg-indigo-900/40 text-indigo-900 dark:text-indigo-200 rounded-tl-none border border-indigo-100 dark:border-indigo-800/50'
            }`}>
              {msg.text}
            </div>
          </div>
        ))}

        {/* RAG Process Indicator */}
        {loadingState !== 'idle' && (
          <div className="flex flex-col gap-2 max-w-[80%] ml-12">
             {/* Progress Steps */}
             <div className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
               <span className={`flex items-center gap-1 transition-colors ${loadingState === 'vectorizing' ? 'text-indigo-600 dark:text-indigo-400 animate-pulse' : 'text-slate-300 dark:text-slate-600'}`}>
                 <Loader2 size={10} className={loadingState === 'vectorizing' ? 'animate-spin' : 'hidden'} />
                 向量化中 (Vectorizing)
               </span>
               <span className="text-slate-200 dark:text-slate-700">→</span>
               <span className={`flex items-center gap-1 transition-colors ${loadingState === 'retrieving' ? 'text-indigo-600 dark:text-indigo-400 animate-pulse' : 'text-slate-300 dark:text-slate-600'}`}>
                 <Database size={10} />
                 本地检索 (Local Retrieval)
               </span>
               <span className="text-slate-200 dark:text-slate-700">→</span>
               <span className={`flex items-center gap-1 transition-colors ${loadingState === 'generating' ? 'text-indigo-600 dark:text-indigo-400 animate-pulse' : 'text-slate-300 dark:text-slate-600'}`}>
                 <Sparkles size={10} />
                 生成回复 (Generating)
               </span>
             </div>

             {/* Detail Card */}
             <div className="bg-white dark:bg-slate-800 border border-indigo-100 dark:border-slate-700 rounded-xl p-3 shadow-sm flex items-center gap-3 animate-in fade-in slide-in-from-bottom-2">
                {loadingState === 'vectorizing' && (
                  <>
                    <div className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                      <Search size={16} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-700 dark:text-slate-200">正在将查询转换为向量...</p>
                      <p className="text-[10px] text-slate-400 dark:text-slate-500">模型: BGE-M3 (Local)</p>
                    </div>
                  </>
                )}
                {loadingState === 'retrieving' && (
                  <>
                    <div className="w-8 h-8 rounded-lg bg-green-50 dark:bg-green-900/30 flex items-center justify-center text-green-600 dark:text-green-400">
                      <Database size={16} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-700 dark:text-slate-200">正在查询 ChromaDB...</p>
                      <p className="text-[10px] text-slate-400 dark:text-slate-500">找到 3 个相关片段 (相似度: 0.89)</p>
                    </div>
                  </>
                )}
                {loadingState === 'generating' && (
                  <>
                    <div className="w-8 h-8 rounded-lg bg-purple-50 dark:bg-purple-900/30 flex items-center justify-center text-purple-600 dark:text-purple-400">
                      <Sparkles size={16} className="animate-spin" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-700 dark:text-slate-200">正在生成最终答案...</p>
                      <p className="text-[10px] text-slate-400 dark:text-slate-500">已注入上下文。正在运行 Qwen2-VL。</p>
                    </div>
                  </>
                )}
             </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 space-y-3">
        {/* Suggestion Chips */}
        {messages.length < 4 && (
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {SUGGESTIONS.map((s, i) => (
              <button 
                key={i} 
                onClick={() => handleSend(s)}
                disabled={loadingState !== 'idle'}
                className="whitespace-nowrap px-3 py-1.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-full text-xs text-slate-600 dark:text-slate-300 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-200 dark:hover:border-indigo-700 transition-colors flex items-center gap-1.5"
              >
                <Sparkles size={12} className="text-indigo-400" />
                {s}
              </button>
            ))}
          </div>
        )}

        <div className="flex items-center gap-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2 focus-within:ring-2 focus-within:ring-indigo-500 focus-within:border-transparent transition-all shadow-sm">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="请输入问题..."
            className="flex-1 bg-transparent border-none focus:outline-none text-sm text-slate-700 dark:text-slate-200 placeholder:text-slate-400"
            disabled={loadingState !== 'idle'}
          />
          <button 
            onClick={() => handleSend()}
            disabled={loadingState !== 'idle' || !input.trim()}
            className="p-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Send size={16} />
          </button>
        </div>
        <p className="text-center text-[10px] text-slate-400 dark:text-slate-500 flex items-center justify-center gap-1.5">
          <AlertTriangle size={10} />
          本地 RAG 模式已激活。知识库最后更新于今天。
        </p>
      </div>
    </div>
  );
};

export default Chat;