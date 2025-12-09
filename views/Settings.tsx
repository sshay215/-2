import React, { useState } from 'react';
import { Database, Cpu, Layers, Monitor, ArrowDown, BrainCircuit, PlayCircle, Settings as SettingsIcon, Sliders, Shield, RefreshCw, Radio, Moon, Sun, Smartphone } from 'lucide-react';
import Architecture from './Architecture'; // Correctly import the component
import { Theme } from '../types';

interface SettingsProps {
  enableFloatBall?: boolean;
  setEnableFloatBall?: (enabled: boolean) => void;
  theme?: Theme;
  setTheme?: (t: Theme) => void;
}

const Settings: React.FC<SettingsProps> = ({ enableFloatBall, setEnableFloatBall, theme, setTheme }) => {
  const [activeTab, setActiveTab] = useState<'general' | 'architecture' | 'model'>('general');

  return (
    <div className="h-full flex flex-col space-y-6">
      <div className="flex space-x-1 bg-white dark:bg-slate-900 p-1 rounded-xl w-fit shadow-sm border border-slate-200 dark:border-slate-800">
        <TabButton 
          active={activeTab === 'general'} 
          onClick={() => setActiveTab('general')} 
          label="通用设置" 
          icon={<SettingsIcon size={16}/>} 
        />
        <TabButton 
          active={activeTab === 'architecture'} 
          onClick={() => setActiveTab('architecture')} 
          label="系统架构" 
          icon={<Cpu size={16}/>} 
        />
        <TabButton 
          active={activeTab === 'model'} 
          onClick={() => setActiveTab('model')} 
          label="模型配置" 
          icon={<Sliders size={16}/>} 
        />
      </div>

      <div className="flex-1 bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 p-8 overflow-y-auto">
        {activeTab === 'architecture' && <Architecture />}
        {activeTab === 'model' && <ModelConfigTab />}
        {activeTab === 'general' && (
          <GeneralSettingsTab 
            enableFloatBall={enableFloatBall} 
            setEnableFloatBall={setEnableFloatBall}
            theme={theme}
            setTheme={setTheme}
          />
        )}
      </div>
    </div>
  );
};

const TabButton: React.FC<{ active: boolean; onClick: () => void; label: string; icon: React.ReactNode }> = ({ active, onClick, label, icon }) => (
  <button
    onClick={onClick}
    className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
      active ? 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 shadow-sm border border-slate-200 dark:border-slate-700' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
    }`}
  >
    {icon}
    {label}
  </button>
);

// --- Sub-Components for Tabs ---

const ModelConfigTab: React.FC = () => {
  return (
    <div className="max-w-2xl">
      <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-6">AI 模型配置</h3>
      
      <div className="space-y-6">
        <div className="p-4 border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800/50">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h4 className="font-semibold text-slate-800 dark:text-slate-200">量化级别 (Quantization Level)</h4>
              <p className="text-sm text-slate-500 dark:text-slate-400">在性能和精度之间取得平衡。</p>
            </div>
            <span className="px-3 py-1 bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 text-xs font-bold rounded-full">INT4 (推荐)</span>
          </div>
          <input type="range" className="w-full accent-indigo-600 dark:bg-slate-700" min="0" max="2" step="1" defaultValue="1" />
          <div className="flex justify-between text-xs text-slate-400 dark:text-slate-500 mt-2">
             <span>INT8 (慢, 高精度)</span>
             <span>INT4 (平衡)</span>
             <span>FP16 (快, 低精度)</span>
          </div>
        </div>

        <div className="p-4 border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800/50">
          <div className="flex justify-between items-center mb-2">
             <h4 className="font-semibold text-slate-800 dark:text-slate-200">视觉上下文窗口</h4>
             <span className="text-sm font-mono text-slate-600 dark:text-slate-400">1024x1024</span>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">屏幕捕获分析的分辨率。</p>
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 rounded-lg text-sm hover:border-indigo-500 dark:hover:border-indigo-400 hover:text-indigo-600 dark:hover:text-indigo-400 text-slate-700 dark:text-slate-300">720p</button>
            <button className="px-4 py-2 bg-indigo-600 text-white border border-indigo-600 rounded-lg text-sm">1080p</button>
            <button className="px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 rounded-lg text-sm hover:border-indigo-500 dark:hover:border-indigo-400 hover:text-indigo-600 dark:hover:text-indigo-400 text-slate-700 dark:text-slate-300">4K (高显存)</button>
          </div>
        </div>

        <div className="flex items-center justify-between p-4 border border-slate-200 dark:border-slate-700 rounded-xl">
           <div className="flex items-center gap-3">
             <Shield className="text-green-500" size={24} />
             <div>
               <h4 className="font-semibold text-slate-800 dark:text-slate-200">严格隐私模式</h4>
               <p className="text-xs text-slate-500 dark:text-slate-400">阻止所有来自 AI 模型的出站网络请求。</p>
             </div>
           </div>
           <div className="w-12 h-6 bg-green-500 rounded-full relative cursor-pointer">
              <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm"></div>
           </div>
        </div>
      </div>
    </div>
  );
};

const GeneralSettingsTab: React.FC<SettingsProps> = ({ enableFloatBall, setEnableFloatBall, theme, setTheme }) => {
  return (
    <div className="max-w-2xl space-y-6">
      <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-6">通用应用设置</h3>
      
      {/* Smart Floating Ball Toggle */}
      <div className="flex items-start justify-between py-5 border-b border-slate-100 dark:border-slate-800">
        <div className="flex gap-3">
           <div className="p-2 bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-lg h-fit">
             <Radio size={20} />
           </div>
           <div>
             <h4 className="font-medium text-slate-800 dark:text-slate-200">智能桌面悬浮球</h4>
             <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-sm">
               应用最小化时启用可折叠的悬浮小组件。允许语音唤醒和快捷操作。
             </p>
           </div>
        </div>
        <button 
          onClick={() => setEnableFloatBall && setEnableFloatBall(!enableFloatBall)}
          className={`w-12 h-6 rounded-full relative transition-colors ${enableFloatBall ? 'bg-indigo-600' : 'bg-slate-200 dark:bg-slate-700'}`}
        >
           <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm transition-all ${enableFloatBall ? 'left-7' : 'left-1'}`}></div>
        </button>
      </div>

      <div className="flex items-center justify-between py-4 border-b border-slate-100 dark:border-slate-800">
        <div>
          <h4 className="font-medium text-slate-800 dark:text-slate-200">界面主题</h4>
          <p className="text-sm text-slate-500 dark:text-slate-400">自定义应用程序外观。</p>
        </div>
        <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-lg">
          <button 
            onClick={() => setTheme && setTheme('light')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${theme === 'light' ? 'bg-white dark:bg-slate-700 shadow text-slate-800 dark:text-white' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700'}`}
          >
            <Sun size={14} /> 浅色
          </button>
          <button 
            onClick={() => setTheme && setTheme('dark')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${theme === 'dark' ? 'bg-white dark:bg-slate-700 shadow text-slate-800 dark:text-white' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700'}`}
          >
            <Moon size={14} /> 深色
          </button>
          <button 
            onClick={() => setTheme && setTheme('system')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${theme === 'system' ? 'bg-white dark:bg-slate-700 shadow text-slate-800 dark:text-white' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700'}`}
          >
            <Smartphone size={14} /> 跟随系统
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between py-4 border-b border-slate-100 dark:border-slate-800">
        <div>
          <h4 className="font-medium text-slate-800 dark:text-slate-200">启动行为</h4>
          <p className="text-sm text-slate-500 dark:text-slate-400">登录时自动启动 VisionIntel。</p>
        </div>
        <div className="w-10 h-5 bg-slate-200 dark:bg-slate-700 rounded-full relative cursor-pointer">
           <div className="absolute left-1 top-1 w-3 h-3 bg-white rounded-full shadow-sm"></div>
        </div>
      </div>

      <div className="flex items-center justify-between py-4">
        <div>
           <h4 className="font-medium text-slate-800 dark:text-slate-200">知识库更新</h4>
           <p className="text-sm text-slate-500 dark:text-slate-400">上次更新：今天，上午 10:00</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 rounded-lg text-sm font-medium transition-colors">
          <RefreshCw size={16} />
          检查更新
        </button>
      </div>
    </div>
  );
};

export default Settings;