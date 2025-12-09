import React, { useState, useEffect } from 'react';
import { Database, Cpu, Layers, Monitor, ArrowDown, BrainCircuit, PlayCircle, CheckCircle2 } from 'lucide-react';

const Architecture: React.FC = () => {
  const [activeLayer, setActiveLayer] = useState<number | null>(null);
  const [isSimulating, setIsSimulating] = useState(false);

  const runSimulation = () => {
    if (isSimulating) return;
    setIsSimulating(true);
    setActiveLayer(0);

    // Sequence timing
    setTimeout(() => setActiveLayer(3), 1000); // Down to Inference/Perception
    setTimeout(() => setActiveLayer(2), 2500); // Up to Cognition
    setTimeout(() => setActiveLayer(1), 4000); // Up to Execution
    setTimeout(() => {
      setActiveLayer(null);
      setIsSimulating(false);
    }, 5500);
  };

  return (
    <div className="h-full flex flex-col relative">
       <div className="text-center mb-6">
         <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">系统架构 (System Architecture)</h2>
         <p className="text-slate-500 dark:text-slate-400 text-sm max-w-2xl mx-auto mt-2">
           本视图可视化展示了 VisionIntel 的 <strong>本地隐私优先流水线</strong>。
           所有处理均在设备端使用量化模型 (Int4) 完成，确保数据不出域。
         </p>
       </div>

       <div className="absolute top-0 right-0">
         <button 
           onClick={runSimulation}
           disabled={isSimulating}
           className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-all ${
             isSimulating 
               ? 'bg-slate-100 dark:bg-slate-800 text-slate-400 cursor-not-allowed' 
               : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-md hover:shadow-lg'
           }`}
         >
           {isSimulating ? <LoaderDots /> : <PlayCircle size={18} />}
           {isSimulating ? '处理请求中...' : '模拟数据流'}
         </button>
       </div>

       <div className="flex-1 flex flex-col items-center justify-center space-y-3 max-w-4xl mx-auto w-full">
          {/* Layer 1: Interface */}
          <ArchLayer 
            color="bg-blue-50 border-blue-200 dark:bg-blue-900/20 dark:border-blue-800" 
            activeColor="bg-blue-100 border-blue-400 ring-4 ring-blue-50 dark:bg-blue-900/40 dark:ring-blue-900/30 dark:border-blue-600"
            title="1. 用户交互层 (Interaction Layer)" 
            isActive={activeLayer === 0}
            status="用户输入 / 视觉覆盖层"
          >
             <div className="flex justify-center gap-8">
                <TechBox icon={<Monitor />} label="PyQt 覆盖层" />
                <TechBox icon={<BrainCircuit />} label="视觉引导" />
             </div>
          </ArchLayer>

          <FlowArrow active={activeLayer === 3} direction="down" />

          {/* Layer 4: Infrastructure (Placed logically where data goes first for perception) */}
          <ArchLayer 
            color="bg-slate-50 border-slate-200 dark:bg-slate-800/50 dark:border-slate-700" 
            activeColor="bg-slate-100 border-slate-400 ring-4 ring-slate-50 dark:bg-slate-800 dark:ring-slate-700 dark:border-slate-500"
            title="2. 本地推理与感知引擎 (Inference Engine)"
            isActive={activeLayer === 3}
            status="屏幕捕获 -> OCR -> TensorRT 加速"
          >
             <div className="flex justify-center gap-8">
                <TechBox icon={<Cpu />} label="TensorRT-LLM" />
                <TechBox icon={<Database />} label="ChromaDB" />
                <TechBox icon={<Layers />} label="YOLO + OCR" sub="感知" highlight={activeLayer === 3} />
             </div>
          </ArchLayer>

          <FlowArrow active={activeLayer === 2} direction="up" />

          {/* Layer 3: Cognition */}
          <ArchLayer 
            color="bg-indigo-50 border-indigo-200 dark:bg-indigo-900/20 dark:border-indigo-800" 
            activeColor="bg-indigo-100 border-indigo-400 ring-4 ring-indigo-50 dark:bg-indigo-900/40 dark:ring-indigo-900/30 dark:border-indigo-600"
            title="3. 认知决策层 (Cognitive Layer)"
            isActive={activeLayer === 2}
            status="多模态推理 & RAG 检索"
          >
             <div className="flex justify-center gap-8">
                <TechBox icon={<BrainCircuit />} label="Qwen2-VL-7B" sub="Int4 量化" highlight={activeLayer === 2} />
                <TechBox icon={<Database />} label="RAG 管理器" sub="知识检索" />
             </div>
          </ArchLayer>

          <FlowArrow active={activeLayer === 1} direction="up" />

           {/* Layer 2: Execution */}
           <ArchLayer 
            color="bg-orange-50 border-orange-200 dark:bg-orange-900/20 dark:border-orange-800" 
            activeColor="bg-orange-100 border-orange-400 ring-4 ring-orange-50 dark:bg-orange-900/40 dark:ring-orange-900/30 dark:border-orange-600"
            title="4. 执行与反馈 (Execution Layer)"
            isActive={activeLayer === 1}
            status="动作执行 (PyAutoGUI)"
          >
             <div className="flex justify-center gap-8">
                <TechBox icon={<Layers />} label="PyAutoGUI" highlight={activeLayer === 1} />
                <TechBox icon={<Monitor />} label="透明 HUD" />
             </div>
          </ArchLayer>

       </div>
    </div>
  );
};

const ArchLayer: React.FC<{ 
  color: string; 
  activeColor: string;
  title: string; 
  children: React.ReactNode;
  isActive: boolean;
  status?: string;
}> = ({ color, activeColor, title, children, isActive, status }) => (
  <div className={`w-full rounded-2xl border-2 p-3 transition-all duration-500 ${isActive ? activeColor : color} ${isActive ? 'scale-105 shadow-xl z-10' : 'scale-100 z-0'}`}>
     <div className="flex justify-between items-center mb-2 px-2">
       <h4 className={`text-xs font-bold uppercase tracking-wider transition-colors ${isActive ? 'text-slate-800 dark:text-white' : 'text-slate-500 dark:text-slate-400'}`}>{title}</h4>
       {isActive && (
         <div className="flex items-center gap-1.5 text-xs font-semibold text-green-600 dark:text-green-400 animate-in fade-in slide-in-from-left-2">
           <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
           {status}
         </div>
       )}
     </div>
     {children}
  </div>
);

const TechBox: React.FC<{ icon: React.ReactNode; label: string; sub?: string; highlight?: boolean }> = ({ icon, label, sub, highlight }) => (
  <div className={`flex flex-col items-center bg-white dark:bg-slate-900 px-6 py-3 rounded-xl shadow-sm border min-w-[140px] transition-all duration-500 ${highlight ? 'border-indigo-500 ring-2 ring-indigo-100 dark:ring-indigo-900 scale-110 bg-indigo-50 dark:bg-indigo-900/30' : 'border-slate-100 dark:border-slate-800'}`}>
     <div className={`mb-2 transition-colors ${highlight ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-600 dark:text-slate-400'}`}>{icon}</div>
     <span className="font-bold text-slate-800 dark:text-slate-200 text-sm text-center">{label}</span>
     {sub && <span className="text-[10px] text-slate-400 dark:text-slate-500">{sub}</span>}
  </div>
);

const FlowArrow: React.FC<{ active: boolean; direction: 'up' | 'down' }> = ({ active, direction }) => (
  <div className={`transition-all duration-500 ${active ? 'text-indigo-500 dark:text-indigo-400 scale-125' : 'text-slate-300 dark:text-slate-600'}`}>
    <ArrowDown size={24} className={direction === 'up' ? 'rotate-180' : ''} />
  </div>
);

const LoaderDots = () => (
  <div className="flex space-x-1">
    <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
    <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
    <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"></div>
  </div>
);

export default Architecture;