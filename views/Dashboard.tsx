import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { Cpu, Zap, Clock, Shield, Terminal, Activity } from 'lucide-react';

const data = [
  { name: '周一', efficiency: 40, withoutAI: 60 },
  { name: '周二', efficiency: 55, withoutAI: 58 },
  { name: '周三', efficiency: 75, withoutAI: 62 },
  { name: '周四', efficiency: 85, withoutAI: 55 },
  { name: '周五', efficiency: 90, withoutAI: 50 },
];

const memoryData = [
  { time: '10:00', usage: 2.1 },
  { time: '10:05', usage: 2.4 },
  { time: '10:10', usage: 4.8 }, // Peak during CAD load
  { time: '10:15', usage: 3.2 },
  { time: '10:20', usage: 3.1 },
];

const LOG_MESSAGES = [
  { time: '10:02:15', msg: '系统: 后台成绩同步已完成。', type: 'info' },
  { time: '10:14:22', msg: '监控: 检测到 GPU 高负载 (CAD)。正在启用“性能模式”。', type: 'warn' },
  { time: '10:15:00', msg: '代理: 借阅书籍《线性代数》将于2天后到期。建议续借。', type: 'info' },
  { time: '10:30:45', msg: '安全: 检测到剪贴板包含敏感数据。已阻止云端同步。', type: 'success' },
];

const Dashboard: React.FC = () => {
  const [logs, setLogs] = useState(LOG_MESSAGES);

  // Simulate live logs
  useEffect(() => {
    const interval = setInterval(() => {
      const newLog = {
        time: new Date().toLocaleTimeString('en-US', { hour12: false }),
        msg: '系统: 正在优化本地向量数据库 (ChromaDB)...',
        type: 'info'
      };
      setLogs(prev => [newLog, ...prev.slice(0, 4)]);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard 
          title="平均节省时间" 
          value="2.5 小时" 
          subtitle="每周 / 每个学生" 
          icon={<Clock className="text-indigo-600 dark:text-indigo-400" />} 
          trend="+15%"
        />
        <StatCard 
          title="本地推理延迟" 
          value="120ms" 
          subtitle="响应速度" 
          icon={<Zap className="text-yellow-500" />} 
          trend="-12ms"
        />
        <StatCard 
          title="隐私评分" 
          value="100%" 
          subtitle="数据留存本地" 
          icon={<Shield className="text-green-500" />} 
          trend="安全"
        />
        <StatCard 
          title="模型体积" 
          value="4 GB" 
          subtitle="Int4 量化版" 
          icon={<Cpu className="text-blue-500" />} 
          trend="已优化"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 flex flex-col">
          <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-4">学习效率提升影响</h3>
          <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">使用 VisionIntel 辅助与未使用情况下的任务完成速度对比。</p>
          <div className="h-64 w-full flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorEff" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" strokeOpacity={0.5} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} stroke="#94a3b8" />
                <YAxis axisLine={false} tickLine={false} stroke="#94a3b8" />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                    borderRadius: '8px', 
                    border: 'none', 
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                  }} 
                />
                <Area type="monotone" dataKey="efficiency" stroke="#4f46e5" fillOpacity={1} fill="url(#colorEff)" name="使用 AI 辅助" />
                <Area type="monotone" dataKey="withoutAI" stroke="#94a3b8" fillOpacity={0.1} fill="#94a3b8" name="传统方式" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">
            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-4">显存 (VRAM) 占用 (GB)</h3>
            <div className="h-40 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={memoryData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" strokeOpacity={0.5} />
                  <XAxis dataKey="time" axisLine={false} tickLine={false} fontSize={10} stroke="#94a3b8" />
                  <YAxis hide domain={[0, 8]} />
                  <Tooltip 
                    cursor={{fill: 'transparent'}}
                    contentStyle={{borderRadius: '8px', border: 'none'}} 
                  />
                  <Bar dataKey="usage" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={20} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-2 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
               <span>RTX 3060 Mobile</span>
               <span className="font-mono text-blue-600 dark:text-blue-400">峰值: 4.8GB</span>
            </div>
          </div>

          <div className="bg-slate-900 dark:bg-black/50 p-4 rounded-xl border border-slate-700 text-slate-300 font-mono text-xs">
            <div className="flex items-center gap-2 text-slate-400 mb-3 border-b border-slate-700 pb-2">
              <Terminal size={14} />
              <span className="font-semibold">系统活动日志</span>
            </div>
            <div className="space-y-3">
              {logs.map((log, i) => (
                <div key={i} className="flex gap-2">
                  <span className="text-slate-500 shrink-0">[{log.time}]</span>
                  <span className={
                    log.type === 'warn' ? 'text-yellow-400' : 
                    log.type === 'success' ? 'text-green-400' : 'text-slate-300'
                  }>
                    {log.msg}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard: React.FC<{ title: string; value: string; subtitle: string; icon: React.ReactNode; trend: string }> = ({ title, value, subtitle, icon, trend }) => (
  <div className="bg-white dark:bg-slate-900 p-6 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800 flex items-start justify-between hover:shadow-md transition-shadow">
    <div>
      <p className="text-slate-500 dark:text-slate-400 text-xs font-medium uppercase tracking-wider mb-1">{title}</p>
      <h4 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-1">{value}</h4>
      <p className="text-slate-400 dark:text-slate-500 text-xs">{subtitle}</p>
    </div>
    <div className="flex flex-col items-end gap-2">
      <div className="p-2 bg-slate-50 dark:bg-slate-800 rounded-lg">
        {icon}
      </div>
      <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${trend.includes('+') || trend === '安全' || trend === '已优化' ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400' : 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400'}`}>
        {trend}
      </span>
    </div>
  </div>
);

export default Dashboard;