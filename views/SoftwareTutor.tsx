import React, { useState, useEffect, useRef } from 'react';
import { 
  Cpu, Terminal, Loader2, Monitor, MoreHorizontal, Maximize,
  Image as ImageIcon, Plus, Send, MousePointer2, BrainCircuit, Crosshair, 
  Cast, Mic, MicOff, Upload, Crop, Minimize2, X, ArrowLeft
} from 'lucide-react';

// 模拟 UI-TARS 的状态流转
type AgentState = 'IDLE' | 'THINKING' | 'PLANNING' | 'OBSERVING' | 'ACTING' | 'VERIFYING' | 'COMPLETED';
type ViewMode = 'SPLIT' | 'SELECTING' | 'MINIMAL';

interface Step {
  id: number;
  thought: string; // 思维链
  action: string;  // 具体操作
  targetId?: number; // 对应的 SoM ID
  status: 'pending' | 'active' | 'completed';
}

const DEMO_STEPS: Step[] = [
  { id: 1, thought: "用户想要画圆，首先我需要在工具栏找到'圆形'绘图工具。", action: "click(element=1)", targetId: 1, status: 'pending' },
  { id: 2, thought: "为了精确控制，我需要点击下拉菜单选择'圆心, 半径'模式。", action: "click(element=2)", targetId: 2, status: 'pending' },
  { id: 3, thought: "现在需要在画布中心确定圆心的位置。", action: "click(point=[200,150])", targetId: 3, status: 'pending' },
  { id: 4, thought: "最后输入半径数值并确认。", action: "type_text('40') + press('Enter')", targetId: 4, status: 'pending' }
];

const SoftwareTutor: React.FC = () => {
  const [agentState, setAgentState] = useState<AgentState>('IDLE');
  const [steps, setSteps] = useState<Step[]>([]);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [logs, setLogs] = useState<{time: string, text: string, type: 'user'|'agent'|'thought'}[]>([]);
  const [userCommand, setUserCommand] = useState("帮我画一个半径40的圆");
  
  // 视觉感知状态
  const [showSoM, setShowSoM] = useState(false); // 是否显示 Set-of-Mark 标记
  const [activeElementId, setActiveElementId] = useState<number | null>(null);
  const [cursorPos, setCursorPos] = useState({ x: 50, y: 50 }); // 百分比坐标

  // 新功能状态
  const [viewMode, setViewMode] = useState<ViewMode>('SPLIT');
  const [isListening, setIsListening] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const logsEndRef = useRef<HTMLDivElement>(null);

  const addLog = (text: string, type: 'user'|'agent'|'thought') => {
    setLogs(prev => [...prev, {
      time: new Date().toLocaleTimeString(),
      text,
      type
    }]);
  };

  useEffect(() => {
    logsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs, steps]);

  const startTask = () => {
    if (!userCommand.trim()) return;
    setAgentState('THINKING');
    setSteps([]);
    setCurrentStepIndex(0);
    setLogs([]); // Clear for "New Chat" feel.
    addLog(userCommand, 'user');
  };

  const resetTask = () => {
    setAgentState('IDLE');
    setSteps([]);
    setCurrentStepIndex(0);
    setLogs([]);
    setShowSoM(false);
    setActiveElementId(null);
    setCursorPos({ x: 50, y: 50 });
  };

  const handleVoiceInput = () => {
    setIsListening(!isListening);
    if (!isListening) {
      // 模拟语音识别
      setTimeout(() => {
        setUserCommand(prev => prev + (prev ? " " : "") + "请帮我分析一下当前的 CAD 图层设置");
        setIsListening(false);
      }, 2000);
    }
  };

  const handleImportScreenshot = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      addLog(`已导入截图: ${e.target.files[0].name}`, 'user');
    }
  };

  // 核心状态机循环
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;

    const runAgentLoop = () => {
      switch (agentState) {
        case 'THINKING':
          timer = setTimeout(() => {
            addLog("正在解析屏幕内容并规划任务路径...", 'thought');
            setSteps(DEMO_STEPS);
            setAgentState('PLANNING');
          }, 1000);
          break;

        case 'PLANNING':
          timer = setTimeout(() => {
            setAgentState('OBSERVING');
          }, 800);
          break;

        case 'OBSERVING':
          if (currentStepIndex >= steps.length) {
            setAgentState('COMPLETED');
            addLog("任务已完成。", 'agent');
            return;
          }
          const currentStep = steps[currentStepIndex];
          
          addLog(`思考: ${currentStep.thought}`, 'thought');
          
          timer = setTimeout(() => {
            setShowSoM(true);
            if (currentStep.targetId) {
                setActiveElementId(currentStep.targetId);
            }
            setSteps(prev => prev.map((s, i) => i === currentStepIndex ? { ...s, status: 'active' } : s));
            setTimeout(() => setAgentState('ACTING'), 1000);
          }, 1000);
          break;

        case 'ACTING':
          const step = steps[currentStepIndex];
          addLog(`执行: ${step.action}`, 'agent');
          
          // 移动光标逻辑
          const targetPos = 
            currentStepIndex === 0 ? { x: 10, y: 15 } :
            currentStepIndex === 1 ? { x: 15, y: 25 } :
            currentStepIndex === 2 ? { x: 50, y: 50 } :
            { x: 50, y: 65 };
            
          setCursorPos(targetPos);

          timer = setTimeout(() => {
            setAgentState('VERIFYING');
          }, 1500);
          break;

        case 'VERIFYING':
          timer = setTimeout(() => {
            setSteps(prev => prev.map((s, i) => i === currentStepIndex ? { ...s, status: 'completed' } : s));
            setShowSoM(false);
            setActiveElementId(null);
            setCurrentStepIndex(prev => prev + 1);
            setAgentState('OBSERVING');
          }, 1000);
          break;
      }
    };

    runAgentLoop();
    return () => clearTimeout(timer);
  }, [agentState, currentStepIndex]);

  // --- Components ---

  const ChatPanel = ({ isMinimal = false }) => (
    <div className={`flex flex-col bg-white dark:bg-slate-900 shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden h-full ${isMinimal ? 'rounded-none border-0' : 'rounded-2xl'}`}>
      {/* Header */}
      <div className={`h-14 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between px-4 bg-white dark:bg-slate-900 shrink-0 ${isMinimal ? 'drag-handle cursor-move' : ''}`}>
          <div className="flex items-center gap-2 font-semibold text-slate-800 dark:text-slate-100">
            <Cpu size={18} className="text-indigo-600 dark:text-indigo-400"/>
            <span>{isMinimal ? 'VisionIntel 伴侣' : '本地计算机操作员'}</span>
          </div>
          <div className="flex items-center gap-2">
            {isMinimal && (
              <button 
                onClick={() => setViewMode('SPLIT')}
                className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md text-slate-500"
                title="还原窗口"
              >
                <Maximize size={16} />
              </button>
            )}
            <button 
              onClick={resetTask}
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-medium text-slate-600 dark:text-slate-300 transition-colors"
            >
              <Plus size={14} />
              <span className="hidden sm:inline">新对话</span>
            </button>
          </div>
      </div>

      {/* Content Area (Scrollable) */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6">
          {logs.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 space-y-4 opacity-60">
              <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center">
                <Monitor size={32} />
              </div>
              <p className="text-sm">准备就绪，请下达指令...</p>
            </div>
          )}

          {logs.map((log, index) => (
            <div key={index} className="flex gap-3 animate-in fade-in slide-in-from-bottom-2">
              <div className={`mt-1 w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                log.type === 'user' ? 'bg-slate-200 dark:bg-slate-700' : 
                log.type === 'thought' ? 'bg-indigo-100 dark:bg-indigo-900/50' : 'bg-green-100 dark:bg-green-900/50'
              }`}>
                {log.type === 'user' ? <div className="w-2 h-2 bg-slate-500 dark:bg-slate-300 rounded-full" /> : 
                  log.type === 'thought' ? <BrainCircuit size={14} className="text-indigo-600 dark:text-indigo-300"/> :
                  <Terminal size={14} className="text-green-600 dark:text-green-400"/>}
              </div>
              <div className="space-y-1 max-w-full">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-700 dark:text-slate-200">
                      {log.type === 'user' ? '用户' : log.type === 'thought' ? '思维链 (CoT)' : '执行操作'}
                    </span>
                    <span className="text-[10px] text-slate-400 dark:text-slate-500">{log.time}</span>
                  </div>
                  <div className={`text-sm leading-relaxed p-3 rounded-lg ${
                    log.type === 'user' ? 'bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200' :
                    log.type === 'thought' ? 'bg-indigo-50/50 dark:bg-indigo-900/20 text-indigo-900 dark:text-indigo-200 border border-indigo-100 dark:border-indigo-800/50' :
                    'bg-green-50/50 dark:bg-green-900/20 text-green-900 dark:text-green-200 font-mono text-xs border border-green-100 dark:border-green-800/50'
                  }`}>
                    {log.text}
                  </div>
              </div>
            </div>
          ))}
          <div ref={logsEndRef} />
      </div>

      {/* Bottom Input Area */}
      <div className="p-4 border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 shrink-0">
        <div className="relative">
          <textarea
            value={userCommand}
            onChange={(e) => setUserCommand(e.target.value)}
            disabled={agentState !== 'IDLE' && agentState !== 'COMPLETED'}
            className="w-full h-24 p-4 pr-24 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 resize-none transition-all placeholder:text-slate-400 dark:placeholder:text-slate-500 text-slate-800 dark:text-slate-200"
            placeholder={isListening ? "正在聆听..." : "请输入指令，例如：帮我查看最新的 GitHub Issue..."}
          />
          <div className="absolute right-3 bottom-3 flex items-center gap-2">
            <button
              onClick={handleVoiceInput}
              className={`p-2 rounded-lg transition-all ${
                isListening 
                  ? 'bg-red-500 text-white animate-pulse' 
                  : 'bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-600'
              }`}
              title="语音输入"
            >
              {isListening ? <MicOff size={16} /> : <Mic size={16} />}
            </button>
            <button 
              onClick={startTask}
              disabled={!userCommand.trim() || (agentState !== 'IDLE' && agentState !== 'COMPLETED')}
              className="p-2 bg-slate-900 dark:bg-slate-700 text-white rounded-lg hover:bg-slate-800 dark:hover:bg-slate-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              {agentState === 'IDLE' || agentState === 'COMPLETED' ? <Send size={16} /> : <Loader2 size={16} className="animate-spin" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const SelectionOverlay = () => (
    <div className="fixed inset-0 z-[100] cursor-crosshair animate-in fade-in duration-200">
      {/* Dimmed Background */}
      <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-[1px]"></div>
      
      {/* UI Controls */}
      <div className="absolute top-8 left-1/2 -translate-x-1/2 bg-white dark:bg-slate-900 px-6 py-3 rounded-full shadow-2xl border border-slate-200 dark:border-slate-700 flex items-center gap-4 text-sm font-medium z-10">
        <span className="flex items-center gap-2 text-slate-700 dark:text-slate-200">
          <Crop size={18} className="text-indigo-500"/>
          请框选屏幕区域进行共享
        </span>
        <div className="h-4 w-px bg-slate-300 dark:bg-slate-700"></div>
        <button 
          onClick={() => setViewMode('SPLIT')}
          className="hover:text-red-500 text-slate-500 transition-colors"
        >
          取消
        </button>
      </div>

      {/* Simulation of a selected box */}
      <div 
        className="absolute top-1/4 left-1/4 w-1/2 h-1/2 border-2 border-indigo-500 bg-indigo-500/10 shadow-[0_0_0_9999px_rgba(0,0,0,0.5)] flex items-center justify-center group"
        onClick={() => setViewMode('MINIMAL')}
      >
        <div className="opacity-0 group-hover:opacity-100 transition-opacity bg-indigo-600 text-white px-4 py-2 rounded-lg font-bold shadow-lg transform scale-95 group-hover:scale-100 transition-transform cursor-pointer">
          点击确认区域
        </div>
        
        {/* Resize Handles */}
        <div className="absolute -top-1 -left-1 w-3 h-3 bg-indigo-500 border border-white"></div>
        <div className="absolute -top-1 -right-1 w-3 h-3 bg-indigo-500 border border-white"></div>
        <div className="absolute -bottom-1 -left-1 w-3 h-3 bg-indigo-500 border border-white"></div>
        <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-indigo-500 border border-white"></div>
      </div>
    </div>
  );

  if (viewMode === 'SELECTING') {
    return <SelectionOverlay />;
  }

  if (viewMode === 'MINIMAL') {
    return (
      <div className="fixed inset-0 z-50 bg-transparent pointer-events-none">
        {/* We use a portal-like strategy by fixing it to the screen right side */}
        <div className="absolute top-0 right-0 w-[400px] h-full bg-white dark:bg-slate-900 shadow-2xl border-l border-slate-200 dark:border-slate-800 pointer-events-auto animate-in slide-in-from-right duration-300 flex flex-col">
           <ChatPanel isMinimal={true} />
        </div>
        {/* Placeholder for the rest of the screen to indicate "Passthrough" */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-slate-900/80 text-white px-4 py-2 rounded-lg backdrop-blur text-sm pointer-events-auto">
           视界智行 - 极简模式 (正在监控选定区域)
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex gap-6 p-2 bg-[#f8fafc] dark:bg-slate-950 transition-colors duration-300">
      
      {/* 左侧：UI-TARS 交互区 (Chat & Thoughts) */}
      <div className="w-[45%] h-full">
         <ChatPanel />
      </div>

      {/* 右侧：屏幕监控区 (ScreenShot / Monitor) */}
      <div className="w-[55%] flex flex-col bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
         {/* Header */}
         <div className="h-14 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between px-4 bg-white dark:bg-slate-900">
           <h3 className="font-semibold text-slate-700 dark:text-slate-200">视觉输入源</h3>
           
           <div className="flex gap-2">
             <input 
               type="file" 
               ref={fileInputRef} 
               className="hidden" 
               accept="image/*"
               onChange={handleFileChange}
             />
             
             <button 
               onClick={handleImportScreenshot}
               className="flex items-center gap-2 px-3 py-1.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
             >
               <Upload size={14} />
               <span>导入截图</span>
             </button>

             <button 
               onClick={() => setViewMode('SELECTING')}
               className="flex items-center gap-2 px-3 py-1.5 bg-indigo-50 dark:bg-indigo-900/30 border border-indigo-100 dark:border-indigo-800 rounded-lg text-xs font-medium text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 transition-colors"
             >
               <Cast size={14} />
               <span>共享屏幕区域</span>
             </button>
           </div>
         </div>

         {/* Content - 模仿图中的 "No images to display" 状态或显示屏幕 */}
         <div className="flex-1 bg-slate-50 dark:bg-slate-950 relative overflow-hidden group">
            {agentState === 'IDLE' ? (
              // IDLE State: Placeholder
              <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-400 dark:text-slate-600">
                 <div className="w-24 h-24 bg-slate-200/50 dark:bg-slate-800/50 rounded-full flex items-center justify-center mb-4">
                    <ImageIcon size={40} className="opacity-50" />
                 </div>
                 <p className="font-medium text-slate-500 dark:text-slate-400">暂无屏幕画面</p>
                 <p className="text-xs mt-1 opacity-70">点击上方按钮导入图片或共享屏幕</p>
              </div>
            ) : (
              // ACTIVE State: Simulated Screen
              <div className="absolute inset-4 bg-black rounded-lg shadow-2xl overflow-hidden border border-slate-800 relative ring-4 ring-slate-200 dark:ring-slate-700">
                  {/* Status Bar inside screen */}
                  <div className="absolute top-4 left-4 z-20 flex gap-2">
                    <div className="px-2 py-1 bg-red-500/90 text-white text-[10px] font-bold rounded flex items-center gap-1.5 shadow-lg backdrop-blur-sm">
                      <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"/>
                      LIVE
                    </div>
                  </div>

                  {/* Simulated AutoCAD Interface Content */}
                  <div className="absolute inset-0 bg-[#222]">
                    <div className="absolute top-0 w-full h-8 bg-[#333] border-b border-[#444] flex items-center px-4">
                       <span className="text-[10px] text-gray-400">Autodesk AutoCAD 2024 - [Drawing1.dwg]</span>
                    </div>
                    {/* Toolbar */}
                    <div className="absolute top-8 w-full h-20 bg-[#2b2b2b] border-b border-[#444] flex items-center px-4 gap-4">
                       <div className={`flex flex-col items-center justify-center w-10 h-10 rounded ${activeElementId === 1 ? 'bg-indigo-500/40 ring-1 ring-indigo-400' : 'bg-[#3b3b3b]'}`}>
                          <div className="w-5 h-5 rounded-full border border-cyan-400"/>
                          {showSoM && <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[8px] px-1 rounded">#1</span>}
                       </div>
                       <div className={`h-8 px-3 flex items-center bg-[#222] border border-[#444] rounded text-[10px] text-white ${activeElementId === 2 ? 'ring-1 ring-indigo-400' : ''}`}>
                          Center, Radius
                          {showSoM && <span className="absolute -top-2 bg-red-600 text-white text-[8px] px-1 rounded ml-10">#2</span>}
                       </div>
                    </div>
                    {/* Canvas */}
                    <div className="absolute top-28 inset-0 bg-[#1c1c1c]">
                        <div className="absolute inset-0 opacity-10" style={{backgroundImage: 'linear-gradient(#555 1px, transparent 1px), linear-gradient(90deg, #555 1px, transparent 1px)', backgroundSize: '40px 40px'}}></div>
                        <svg className="w-full h-full">
                           <path d="M50 200 L350 200" stroke="#444" strokeWidth="2" />
                           {/* Canvas Center Mark */}
                           {showSoM && (
                             <g transform="translate(200, 150)">
                               <rect x="-20" y="-20" width="40" height="40" fill="transparent" stroke="lime" strokeWidth="1" strokeDasharray="2 2"/>
                               <rect x="-10" y="-8" width="20" height="16" fill="black" rx="2"/>
                               <text x="0" y="2" textAnchor="middle" fill="lime" fontSize="8" fontFamily="monospace">#3</text>
                             </g>
                           )}
                           {/* Circle Drawing Animation */}
                           <circle 
                             cx="200" cy="150" r="40" 
                             stroke="#00ffff" strokeWidth="2" fill="rgba(0, 255, 255, 0.1)"
                             className={`transition-all duration-500 ${currentStepIndex > 2 ? 'opacity-100 r-40' : 'opacity-0 r-0'}`} 
                           />
                        </svg>
                    </div>
                  </div>

                  {/* Mouse Cursor Overlay */}
                  <div 
                     className="absolute z-50 transition-all duration-700 ease-in-out pointer-events-none"
                     style={{ left: `${cursorPos.x}%`, top: `${cursorPos.y}%` }}
                   >
                     <MousePointer2 size={24} className="text-white drop-shadow-md" fill="black" />
                     {agentState === 'ACTING' && (
                        <div className="ml-4 -mt-2 px-2 py-0.5 bg-yellow-400 text-black text-[10px] font-bold rounded whitespace-nowrap shadow-sm">
                           点击
                        </div>
                     )}
                   </div>
                  
                  {/* SoM Overlay Info */}
                  {showSoM && (
                    <div className="absolute bottom-4 left-4 px-3 py-1.5 bg-black/70 backdrop-blur rounded text-xs text-white border border-white/10 flex items-center gap-2">
                       <Crosshair size={14} className="text-green-400"/>
                       <span>检测到 12 个可交互元素 (YOLO-World)</span>
                    </div>
                  )}
              </div>
            )}
         </div>
      </div>

    </div>
  );
};

export default SoftwareTutor;