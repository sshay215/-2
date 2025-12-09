import React, { useState, useEffect } from 'react';
import { View } from '../types';
import { 
  GraduationCap, 
  MonitorPlay, 
  MessageSquare, 
  ShieldCheck, 
  Battery,
  Activity,
  Settings,
  UserCircle,
  Mic,
  MicOff,
  X,
  Maximize2,
  Command,
  Radio,
  Sparkles,
  Minus,
  Bot
} from 'lucide-react';

interface LayoutProps {
  currentView: View;
  onNavigate: (view: View) => void;
  children: React.ReactNode;
  enableFloatBall?: boolean;
  isMinimized?: boolean;
  setIsMinimized?: (v: boolean) => void;
}

const Layout: React.FC<LayoutProps> = ({ 
  currentView, 
  onNavigate, 
  children,
  enableFloatBall = false,
  isMinimized = false,
  setIsMinimized
}) => {
  const [isVoiceMode, setIsVoiceMode] = useState(false);
  const [voiceText, setVoiceText] = useState("正在聆听...");
  const [ballExpanded, setBallExpanded] = useState(false);

  // Simulate voice recognition changes
  useEffect(() => {
    if (isVoiceMode) {
      const texts = ["正在聆听...", "正在聆听...", "正在处理...", "请下达指令"];
      let i = 0;
      const interval = setInterval(() => {
        setVoiceText(texts[i % texts.length]);
        i++;
      }, 2000);
      return () => clearInterval(interval);
    }
  }, [isVoiceMode]);

  // If Minimized is active, show the Floating Ball only
  if (isMinimized) {
    return (
      <div className="flex h-screen w-screen bg-transparent relative overflow-hidden">
        {/* Background placeholder to show we are in 'desktop' mode mentally */}
        <div className="absolute inset-0 bg-slate-900/10 backdrop-blur-[2px] z-0 flex items-center justify-center pointer-events-none">
           <p className="text-slate-500 font-bold opacity-50">桌面环境 (Desktop Environment)</p>
        </div>

        {/* The Floating Ball */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 animate-in zoom-in duration-300">
           {ballExpanded && (
             // Radial Menu
             <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <button onClick={() => { setIsMinimized && setIsMinimized(false); setBallExpanded(false); }} className="absolute -top-16 bg-white dark:bg-slate-800 p-3 rounded-full shadow-lg hover:bg-slate-50 dark:hover:bg-slate-700 pointer-events-auto transition-transform hover:scale-110" title="最大化应用">
                  <Maximize2 size={20} className="text-slate-700 dark:text-slate-200"/>
                </button>
                <button onClick={() => { setIsMinimized && setIsMinimized(false); onNavigate(View.CHAT); setBallExpanded(false); }} className="absolute -right-16 bg-white dark:bg-slate-800 p-3 rounded-full shadow-lg hover:bg-slate-50 dark:hover:bg-slate-700 pointer-events-auto transition-transform hover:scale-110" title="快速对话">
                  <MessageSquare size={20} className="text-indigo-600 dark:text-indigo-400"/>
                </button>
                <button className="absolute -left-16 bg-white dark:bg-slate-800 p-3 rounded-full shadow-lg hover:bg-slate-50 dark:hover:bg-slate-700 pointer-events-auto transition-transform hover:scale-110" title="语音指令">
                  <Mic size={20} className="text-rose-500"/>
                </button>
                <button onClick={() => setBallExpanded(false)} className="absolute -bottom-16 bg-white/80 dark:bg-slate-800/80 p-2 rounded-full shadow-sm hover:bg-slate-50 dark:hover:bg-slate-700 pointer-events-auto backdrop-blur">
                  <X size={16} className="text-slate-400"/>
                </button>
             </div>
           )}

           {/* Core Ball */}
           <button 
             onClick={() => setBallExpanded(!ballExpanded)}
             className={`w-16 h-16 rounded-full bg-slate-900 dark:bg-indigo-600 shadow-2xl border-2 border-indigo-500/50 flex items-center justify-center transition-all duration-300 relative group
               ${ballExpanded ? 'scale-90' : 'hover:scale-110'}
             `}
           >
             <div className="absolute inset-0 bg-indigo-500 rounded-full opacity-20 animate-ping"></div>
             <Bot size={28} className="text-white relative z-10" />
           </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-950 overflow-hidden relative transition-colors duration-300">
      {/* Sidebar */}
      {/* Light Mode: White bg, Dark text. Dark Mode: Dark bg, Light text */}
      <aside className={`w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col shadow-sm z-20 transition-all duration-300 ${isVoiceMode ? 'opacity-20 blur-sm pointer-events-none' : 'opacity-100'}`}>
        <div className="p-6 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-600 rounded-lg shadow-md shadow-indigo-200 dark:shadow-none">
              <MonitorPlay size={24} className="text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-slate-800 dark:text-white">视界智行</h1>
              <p className="text-xs text-slate-400 dark:text-slate-500">VisionIntel v1.0.0</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          <NavButton 
            active={currentView === View.CAMPUS} 
            onClick={() => onNavigate(View.CAMPUS)} 
            icon={<GraduationCap size={20} />} 
            label="校园助手" 
          />
          <NavButton 
            active={currentView === View.TUTOR} 
            onClick={() => onNavigate(View.TUTOR)} 
            icon={<MonitorPlay size={20} />} 
            label="软件导师" 
          />
          <NavButton 
            active={currentView === View.CHAT} 
            onClick={() => onNavigate(View.CHAT)} 
            icon={<MessageSquare size={20} />} 
            label="AI 助手" 
          />
          
          <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-800">
            <h3 className="px-4 text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">账户与配置</h3>
            <NavButton 
              active={currentView === View.USER} 
              onClick={() => onNavigate(View.USER)} 
              icon={<UserCircle size={20} />} 
              label="个人资料" 
            />
            <NavButton 
              active={currentView === View.SETTINGS} 
              onClick={() => onNavigate(View.SETTINGS)} 
              icon={<Settings size={20} />} 
              label="系统设置" 
            />
          </div>
        </nav>

        <div className="p-4 bg-slate-50 dark:bg-slate-800 m-4 rounded-xl border border-slate-100 dark:border-slate-700">
          <h3 className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase mb-3">设备状态</h3>
          <div className="space-y-3">
            <StatusRow icon={<ShieldCheck size={14} className="text-green-500" />} label="隐私模式" value="已开启" />
            <StatusRow icon={<Activity size={14} className="text-blue-500" />} label="显存占用" value="3.2 / 8 GB" />
            <StatusRow icon={<Battery size={14} className="text-yellow-500" />} label="电源" value="电池供电" />
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden relative transition-all duration-300">
        {/* Header */}
        <header className={`h-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-8 shadow-sm z-10 transition-all duration-300 ${isVoiceMode ? 'opacity-20 blur-sm pointer-events-none' : 'opacity-100'}`}>
          <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-200">
            {currentView === View.CAMPUS && '校园与教务事务'}
            {currentView === View.TUTOR && '专业软件智能指导'}
            {currentView === View.CHAT && '智能对话助手'}
            {currentView === View.SETTINGS && '系统配置'}
            {currentView === View.USER && '学生个人档案'}
          </h2>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-2 px-3 py-1 bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-full text-xs font-medium border border-green-200 dark:border-green-900/50">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              本地推理运行中
            </span>
            
            <div className="h-6 w-px bg-slate-200 dark:bg-slate-700 mx-2"></div>

            <button 
              onClick={() => setIsVoiceMode(!isVoiceMode)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-full transition-all ${isVoiceMode ? 'bg-indigo-600 text-white shadow-lg ring-2 ring-indigo-200 dark:ring-indigo-900' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'}`}
              title="切换语音助手模式"
            >
              {isVoiceMode ? <Mic size={16} className="animate-pulse" /> : <MicOff size={16} />}
              <span className="text-sm font-medium">语音助手</span>
            </button>

            {/* Minimize Button - Visible only if Floating Ball is enabled */}
            {enableFloatBall && (
              <button 
                onClick={() => setIsMinimized && setIsMinimized(true)}
                className="p-2 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors ml-2"
                title="最小化为悬浮球"
              >
                <Minus size={20} />
              </button>
            )}
          </div>
        </header>

        {/* Content Body */}
        <div className={`flex-1 overflow-y-auto bg-slate-50 dark:bg-slate-950 p-6 transition-all duration-300 ${isVoiceMode ? 'opacity-20 blur-sm pointer-events-none' : 'opacity-100'}`}>
          <div className="max-w-7xl mx-auto h-full text-slate-800 dark:text-slate-200">
            {children}
          </div>
        </div>

        {/* Floating AI Widget (Active when Voice Mode is ON) */}
        {isVoiceMode && (
          <div className="absolute inset-0 z-50 flex items-center justify-center pointer-events-none">
            {/* Dark Overlay for focus */}
            <div className="absolute inset-0 bg-slate-900/10 dark:bg-slate-900/50 backdrop-blur-[2px] pointer-events-auto" onClick={() => setIsVoiceMode(false)}></div>
            
            {/* The Widget */}
            <div className="pointer-events-auto w-96 bg-slate-900/90 dark:bg-slate-800/95 backdrop-blur-xl text-white rounded-3xl shadow-2xl border border-slate-700/50 p-6 flex flex-col items-center gap-6 animate-in fade-in zoom-in duration-300">
              
              {/* Header Controls */}
              <div className="w-full flex justify-between items-center text-slate-400">
                 <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
                   <Radio size={14} className="text-red-500 animate-pulse" />
                   <span>实时模式</span>
                 </div>
                 <div className="flex gap-2">
                   <button onClick={() => setIsVoiceMode(false)} className="hover:text-white p-1" title="最小化/展开">
                     <Maximize2 size={16} />
                   </button>
                   <button onClick={() => setIsVoiceMode(false)} className="hover:text-white p-1" title="关闭">
                     <X size={16} />
                   </button>
                 </div>
              </div>

              {/* Visualizer Circle */}
              <div className="relative">
                <div className="w-24 h-24 rounded-full bg-indigo-600 flex items-center justify-center shadow-[0_0_40px_-5px_rgba(79,70,229,0.5)] z-10 relative">
                  <Mic size={40} className="text-white" />
                </div>
                {/* Ripples */}
                <div className="absolute inset-0 rounded-full bg-indigo-500 opacity-30 animate-ping"></div>
                <div className="absolute -inset-4 rounded-full bg-indigo-500 opacity-10 animate-pulse"></div>
              </div>

              {/* Status Text */}
              <div className="text-center space-y-1">
                <h3 className="text-xl font-bold">{voiceText}</h3>
                <p className="text-sm text-slate-400">试试说 "查询我的绩点" 或 "打开 AutoCAD"</p>
              </div>

              {/* Quick Action Chips */}
              <div className="w-full grid grid-cols-2 gap-3 mt-2">
                <QuickAction icon={<Sparkles size={16}/>} label="总结今天" onClick={() => {}} />
                <QuickAction icon={<GraduationCap size={16}/>} label="查成绩" onClick={() => onNavigate(View.CAMPUS)} />
                <QuickAction icon={<Command size={16}/>} label="启动辅导" onClick={() => onNavigate(View.TUTOR)} />
                <QuickAction icon={<MessageSquare size={16}/>} label="提问" onClick={() => onNavigate(View.CHAT)} />
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

const QuickAction: React.FC<{ icon: React.ReactNode; label: string; onClick: () => void }> = ({ icon, label, onClick }) => (
  <button 
    onClick={onClick}
    className="flex items-center justify-center gap-2 py-3 px-4 bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/20 rounded-xl transition-all text-sm font-medium"
  >
    {icon}
    <span>{label}</span>
  </button>
);

const NavButton: React.FC<{ active: boolean; onClick: () => void; icon: React.ReactNode; label: string }> = ({ active, onClick, icon, label }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
      active 
        ? 'bg-indigo-50 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 shadow-sm border border-indigo-100 dark:border-indigo-800/50' 
        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-200'
    }`}
  >
    {icon}
    <span className="text-sm font-medium">{label}</span>
  </button>
);

const StatusRow: React.FC<{ icon: React.ReactNode; label: string; value: string }> = ({ icon, label, value }) => (
  <div className="flex items-center justify-between text-xs">
    <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
      {icon}
      <span>{label}</span>
    </div>
    <span className="font-mono text-slate-700 dark:text-slate-300">{value}</span>
  </div>
);

export default Layout;