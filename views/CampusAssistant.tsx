import React, { useState } from 'react';
import { 
  Search, CheckCircle2, AlertCircle, X, Sparkles, BookOpen, Clock,
  Mail, Newspaper, Send, PenTool, FileText, ChevronRight, Calendar, User,
  CalendarPlus, Loader2, Check, ArrowRightCircle
} from 'lucide-react';
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

const gradeData = [
  { subject: '高数', score: 85, avg: 75 },
  { subject: '大学物理', score: 78, avg: 72 },
  { subject: 'CS101', score: 92, avg: 80 },
  { subject: '近代史', score: 88, avg: 85 },
  { subject: '英语', score: 76, avg: 82 },
];

const NEWS_DATA = [
  { id: 1, title: '2024 秋季学期选课安排通知', date: '2024-05-15', category: '教务', summary: '选课将于6月1日开始。大四学生拥有优先权。请登录门户查看您的具体时间段。' },
  { id: 2, title: '图书馆西馆闭馆装修公告', date: '2024-05-14', category: '设施', summary: '西馆将关闭2个月进行维护。静音自习区已临时移至学生中心。' },
  { id: 3, title: '讲座预告：现代建筑中的AI应用', date: '2024-05-12', category: '活动', summary: 'Sarah Chen 博士将于本周五下午2点在主礼堂发表演讲。' },
  { id: 4, title: '校园班车路线调整通知', date: '2024-05-10', category: '交通', summary: '从下周起，B路线将延长至新工程大楼。' },
];

const EMAIL_TEMPLATES = [
  { id: 'leave', label: '请假申请', subject: '请假申请 - [姓名]', body: '尊敬的 [老师姓名] 教授：\n\n您好！我是 [课程名称] 课的学生 [姓名]。因 [原因]，我需申请在 [日期] 请假。我会确保补上错过的课程内容。\n\n恳请批准。\n\n此致，\n[姓名]' },
  { id: 'extension', label: '作业延期申请', subject: '关于 [作业名称] 的延期申请', body: '尊敬的 [老师姓名] 教授：\n\n您好！我是 [姓名]。因 [原因]，我无法按时完成 [作业名称]。希望能申请延期2天提交，以保证作业质量。\n\n感谢您的理解。\n\n祝好，\n[姓名]' },
  { id: 'meeting', label: '预约答疑时间', subject: '预约答疑 - [主题]', body: '尊敬的 [老师姓名] 教授：\n\n您好！我想在您的办公时间预约一次简短的会议，讨论关于 [主题] 的问题。请问 [时间] 是否方便？\n\n谢谢，\n[姓名]' },
];

const CampusAssistant: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'grades' | 'library' | 'email' | 'news'>('grades');
  const [showPlan, setShowPlan] = useState(false);
  const [syncState, setSyncState] = useState<'idle' | 'syncing' | 'success'>('idle');
  
  // Natural Language Input State
  const [commandInput, setCommandInput] = useState("");
  const [isProcessingCommand, setIsProcessingCommand] = useState(false);
  const [showTaskDecomposition, setShowTaskDecomposition] = useState(false);

  // Email State
  const [emailSubject, setEmailSubject] = useState('');
  const [emailBody, setEmailBody] = useState('');
  const [isGeneratingEmail, setIsGeneratingEmail] = useState(false);

  const handleTemplateClick = (template: typeof EMAIL_TEMPLATES[0]) => {
    setIsGeneratingEmail(true);
    // Simulate typing effect
    setTimeout(() => {
      setEmailSubject(template.subject);
      setEmailBody(template.body);
      setIsGeneratingEmail(false);
    }, 600);
  };

  const handleCalendarSync = () => {
    if (syncState !== 'idle') return;
    setSyncState('syncing');
    
    // Simulate API call to local calendar
    setTimeout(() => {
      setSyncState('success');
      setTimeout(() => setSyncState('idle'), 4000);
    }, 2000);
  };

  const handleCommandSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commandInput.trim()) return;
    setIsProcessingCommand(true);
    setTimeout(() => {
      setIsProcessingCommand(false);
      setShowTaskDecomposition(true);
    }, 1500);
  };

  return (
    <div className="h-full flex flex-col space-y-6 relative">
      
      {/* Natural Language Task Input (Top Bar) */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-6 rounded-2xl shadow-lg text-white">
         <h2 className="text-xl font-bold mb-2">校园事务自动化</h2>
         <p className="text-indigo-100 text-sm mb-4">输入复杂的指令，本地 AI 将自动为您拆解并执行子任务。</p>
         
         <form onSubmit={handleCommandSubmit} className="relative">
            <input 
              type="text" 
              value={commandInput}
              onChange={(e) => setCommandInput(e.target.value)}
              placeholder="例如：'查询我的高数成绩并预约微积分相关的书'"
              className="w-full pl-5 pr-12 py-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl text-white placeholder:text-indigo-200 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all"
            />
            <button 
              type="submit"
              disabled={isProcessingCommand}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-white text-indigo-600 rounded-lg hover:bg-indigo-50 transition-colors"
            >
              {isProcessingCommand ? <Loader2 size={18} className="animate-spin" /> : <ArrowRightCircle size={18} />}
            </button>
         </form>

         {/* Task Decomposition Visualization */}
         {showTaskDecomposition && (
           <div className="mt-4 bg-white/10 rounded-xl p-4 animate-in fade-in slide-in-from-top-2 border border-white/10">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-200">已生成任务规划</span>
                <button onClick={() => setShowTaskDecomposition(false)} className="hover:bg-white/10 p-1 rounded"><X size={14}/></button>
              </div>
              <div className="flex flex-col gap-2">
                 <div className="flex items-center gap-3 text-sm">
                   <div className="w-5 h-5 rounded-full bg-green-400 text-green-900 flex items-center justify-center text-xs font-bold">1</div>
                   <span>访问教务系统 -> 查询 "高数" 成绩</span>
                 </div>
                 <div className="flex items-center gap-3 text-sm">
                   <div className="w-5 h-5 rounded-full bg-green-400 text-green-900 flex items-center justify-center text-xs font-bold">2</div>
                   <span>访问图书馆门户 -> 检索 "微积分"</span>
                 </div>
                 <div className="flex items-center gap-3 text-sm opacity-75">
                   <div className="w-5 h-5 rounded-full bg-white/20 text-white flex items-center justify-center text-xs font-bold">3</div>
                   <span>执行预约操作 (等待确认)</span>
                 </div>
              </div>
              <div className="mt-3 pt-3 border-t border-white/10 flex justify-end">
                 <button onClick={() => { setShowTaskDecomposition(false); setActiveTab('grades'); }} className="px-4 py-1.5 bg-white text-indigo-600 rounded-lg text-xs font-bold hover:bg-indigo-50">
                    执行计划
                 </button>
              </div>
           </div>
         )}
      </div>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex space-x-1 bg-white dark:bg-slate-900 p-1 rounded-xl w-fit shadow-sm border border-slate-200 dark:border-slate-800 overflow-x-auto max-w-full">
          <TabButton active={activeTab === 'grades'} onClick={() => setActiveTab('grades')} label="成绩分析" icon={<CheckCircle2 size={16}/>} />
          <TabButton active={activeTab === 'library'} onClick={() => setActiveTab('library')} label="智慧图书馆" icon={<BookOpen size={16}/>} />
          <TabButton active={activeTab === 'email'} onClick={() => setActiveTab('email')} label="AI 邮件助手" icon={<Mail size={16}/>} />
          <TabButton active={activeTab === 'news'} onClick={() => setActiveTab('news')} label="校园新闻" icon={<Newspaper size={16}/>} />
        </div>

        <button 
          onClick={handleCalendarSync}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all shadow-sm border ${
            syncState === 'success' 
              ? 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 border-green-200 dark:border-green-800' 
              : syncState === 'syncing'
              ? 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-400 border-indigo-200 dark:border-indigo-800'
              : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-indigo-300 hover:text-indigo-600 dark:hover:text-indigo-400'
          }`}
        >
          {syncState === 'idle' && <CalendarPlus size={18} />}
          {syncState === 'syncing' && <Loader2 size={18} className="animate-spin" />}
          {syncState === 'success' && <Check size={18} />}
          <span>
            {syncState === 'idle' && '同步截止日期到日历'}
            {syncState === 'syncing' && '正在同步事件...'}
            {syncState === 'success' && '已添加 4 个事件!'}
          </span>
        </button>
      </div>

      {/* Sync Success Toast */}
      {syncState === 'success' && (
        <div className="absolute top-48 right-0 z-20 w-80 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-green-100 dark:border-green-900 p-4 animate-in slide-in-from-top-4 fade-in duration-300">
          <div className="flex items-start gap-3">
            <div className="p-2 bg-green-100 dark:bg-green-900/50 rounded-full text-green-600 dark:text-green-400">
              <Calendar size={18} />
            </div>
            <div>
              <h4 className="font-bold text-slate-800 dark:text-slate-200 text-sm">事件已添加至系统日历</h4>
              <ul className="mt-2 space-y-2">
                <li className="text-xs text-slate-600 dark:text-slate-400 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-400"></span>
                  归还《代码整洁之道》(图书馆) - 5月18日
                </li>
                <li className="text-xs text-slate-600 dark:text-slate-400 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-400"></span>
                  讲座：AI 架构 - 5月12日
                </li>
                <li className="text-xs text-slate-600 dark:text-slate-400 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-400"></span>
                  秋季选课开始 - 6月1日
                </li>
              </ul>
            </div>
            <button onClick={() => setSyncState('idle')} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
              <X size={14} />
            </button>
          </div>
        </div>
      )}

      {activeTab === 'grades' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 p-6">
            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-2">学业表现分析</h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">数据自动提取自教务系统。</p>
            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={gradeData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" strokeOpacity={0.5} />
                  <XAxis dataKey="subject" axisLine={false} tickLine={false} stroke="#94a3b8" />
                  <YAxis axisLine={false} tickLine={false} domain={[60, 100]} stroke="#94a3b8" />
                  <Tooltip contentStyle={{backgroundColor: 'rgba(255, 255, 255, 0.95)', borderRadius: '8px', border: 'none'}} />
                  <Line type="monotone" dataKey="score" stroke="#4f46e5" strokeWidth={3} dot={{r: 4}} name="你的分数" />
                  <Line type="monotone" dataKey="avg" stroke="#94a3b8" strokeWidth={2} strokeDasharray="5 5" name="班级平均" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="space-y-6">
            <div className="bg-indigo-50 dark:bg-indigo-900/30 rounded-2xl p-6 border border-indigo-100 dark:border-indigo-800">
              <div className="flex items-center gap-2 mb-4">
                <AlertCircle className="text-indigo-600 dark:text-indigo-400" size={20} />
                <h4 className="font-bold text-indigo-900 dark:text-indigo-100">发现薄弱项</h4>
              </div>
              <p className="text-sm text-indigo-800 dark:text-indigo-200 mb-4">
                基于你的大学物理分数 (78)，系统建议重点复习 <strong>热力学</strong> 章节。
              </p>
              <button 
                onClick={() => setShowPlan(true)}
                className="w-full bg-indigo-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2 shadow-md shadow-indigo-200 dark:shadow-none"
              >
                <Sparkles size={16} />
                生成学习计划
              </button>
            </div>
            
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-800">
              <h4 className="font-bold text-slate-800 dark:text-slate-100 mb-4">最近自动化记录</h4>
              <div className="space-y-4">
                <AutomationItem icon={<CheckCircle2 size={16} className="text-green-500" />} text="已获取最新成绩" time="2小时前" />
                <AutomationItem icon={<CheckCircle2 size={16} className="text-green-500" />} text="自动续借《线性代数》" time="1天前" />
                <AutomationItem icon={<CheckCircle2 size={16} className="text-green-500" />} text="课表同步完成" time="2天前" />
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'library' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 flex-1 flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
             <div>
               <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">智能图书推荐</h3>
               <p className="text-slate-500 dark:text-slate-400 text-sm">基于你的学业短板个性化推荐书籍。</p>
             </div>
             <div className="relative hidden md:block">
               <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
               <input type="text" placeholder="搜索馆藏..." className="pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-800 dark:text-slate-200" />
             </div>
          </div>
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 overflow-y-auto">
             <BookCard 
               title="Physics for Scientists" 
               author="Serway & Jewett" 
               status="可借阅" 
               reason="推荐理由：物理学科"
             />
             <BookCard 
               title="代码整洁之道" 
               author="Robert C. Martin" 
               status="已借阅 (3天后到期)" 
               reason="推荐理由：计算机科学导论"
               urgent
             />
             <BookCard 
               title="微积分 Vol. 2" 
               author="Tom Apostol" 
               status="可借阅" 
               reason="推荐理由：高等数学"
             />
             <BookCard 
               title="现代世界史" 
               author="Norman Lowe" 
               status="可借阅" 
               reason="推荐理由：历史"
             />
          </div>
        </div>
      )}

      {activeTab === 'email' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500 h-[calc(100%-3rem)]">
          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 p-6 flex flex-col">
            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-4 flex items-center gap-2">
              <Sparkles size={18} className="text-indigo-600 dark:text-indigo-400"/>
              AI 模板库
            </h3>
            <div className="space-y-3">
              {EMAIL_TEMPLATES.map(template => (
                <button
                  key={template.id}
                  onClick={() => handleTemplateClick(template)}
                  className="w-full text-left p-3 rounded-xl border border-slate-100 dark:border-slate-700 hover:border-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-all group"
                >
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-semibold text-slate-700 dark:text-slate-300 group-hover:text-indigo-700 dark:group-hover:text-indigo-400">{template.label}</span>
                    <ChevronRight size={16} className="text-slate-300 group-hover:text-indigo-500" />
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1">{template.subject}</p>
                </button>
              ))}
            </div>
            <div className="mt-auto pt-6 border-t border-slate-100 dark:border-slate-800">
              <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg flex gap-3">
                <div className="p-1 bg-blue-100 dark:bg-blue-800 rounded text-blue-600 dark:text-blue-200 h-fit"><PenTool size={16}/></div>
                <p className="text-xs text-blue-800 dark:text-blue-300 leading-relaxed">
                  选择一个模板以生成专业草稿。AI 会根据收件人自动调整语气和格式。
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 p-6 flex flex-col relative">
            <div className="mb-4 space-y-3">
              <div>
                 <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">收件人</label>
                 <div className="flex items-center gap-2 mt-1 px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg">
                    <User size={16} className="text-slate-400"/>
                    <input type="text" placeholder="例如：王教授" className="bg-transparent w-full text-sm outline-none text-slate-800 dark:text-slate-200" />
                 </div>
              </div>
              <div>
                 <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">主题</label>
                 <input 
                   type="text" 
                   value={emailSubject}
                   onChange={(e) => setEmailSubject(e.target.value)}
                   className="mt-1 w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm outline-none focus:border-indigo-500 transition-colors text-slate-800 dark:text-slate-200"
                   placeholder="邮件主题..."
                 />
              </div>
            </div>
            
            <div className="flex-1 flex flex-col">
              <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">正文内容</label>
              <textarea 
                className="flex-1 w-full p-4 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm outline-none focus:border-indigo-500 transition-colors resize-none leading-relaxed text-slate-800 dark:text-slate-200"
                placeholder="开始输入或选择左侧模板..."
                value={emailBody}
                onChange={(e) => setEmailBody(e.target.value)}
              />
            </div>

            <div className="mt-4 flex justify-end gap-3">
               <button className="px-4 py-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-sm font-medium transition-colors">丢弃</button>
               <button className="px-6 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors flex items-center gap-2 shadow-sm shadow-indigo-200 dark:shadow-none">
                 <Send size={16} />
                 发送邮件
               </button>
            </div>

            {isGeneratingEmail && (
              <div className="absolute inset-0 bg-white/50 dark:bg-slate-900/50 backdrop-blur-[1px] flex items-center justify-center rounded-2xl z-10">
                <div className="bg-white dark:bg-slate-800 p-3 rounded-full shadow-lg border border-indigo-100 dark:border-indigo-900 flex items-center gap-2 px-6">
                  <Sparkles size={18} className="text-indigo-600 dark:text-indigo-400 animate-spin" />
                  <span className="text-sm font-medium text-indigo-900 dark:text-indigo-200">AI 正在撰写...</span>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'news' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 flex-1 flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-500">
           <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex flex-col md:flex-row md:justify-between md:items-center gap-4">
             <div>
               <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">校园新闻与通知</h3>
               <p className="text-slate-500 dark:text-slate-400 text-sm">聚合来自5个不同校园系统的更新。</p>
             </div>
             <div className="flex gap-2">
                <div className="relative">
                   <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                   <input type="text" placeholder="搜索新闻..." className="pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-800 dark:text-slate-200" />
                </div>
             </div>
           </div>
           
           <div className="p-6 grid gap-4 overflow-y-auto">
              {NEWS_DATA.map((news) => (
                <div key={news.id} className="p-4 rounded-xl border border-slate-100 dark:border-slate-800 hover:border-indigo-200 dark:hover:border-indigo-700 hover:shadow-md transition-all group bg-white dark:bg-slate-900">
                  <div className="flex justify-between items-start mb-2">
                     <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wide
                       ${news.category === '教务' ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300' : 
                         news.category === '活动' ? 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300' : 
                         news.category === '交通' ? 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300' : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'}
                     `}>
                       {news.category}
                     </span>
                     <div className="flex items-center gap-1 text-slate-400 text-xs">
                       <Calendar size={12} />
                       <span>{news.date}</span>
                     </div>
                  </div>
                  <h4 className="text-base font-bold text-slate-800 dark:text-slate-100 mb-2 group-hover:text-indigo-700 dark:group-hover:text-indigo-400 transition-colors">{news.title}</h4>
                  <div className="flex items-start gap-3 bg-slate-50 dark:bg-slate-800 p-3 rounded-lg">
                     <div className="mt-0.5"><Sparkles size={14} className="text-indigo-500" /></div>
                     <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{news.summary}</p>
                  </div>
                </div>
              ))}
           </div>
        </div>
      )}

      {/* Study Plan Modal */}
      {showPlan && (
        <div className="absolute inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/20 backdrop-blur-sm rounded-2xl transition-all">
          <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200 ring-1 ring-black/5 dark:ring-white/10">
            <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-indigo-600 text-white">
              <div className="flex items-center gap-2">
                <Sparkles size={18} />
                <h3 className="font-bold">AI 推荐学习计划</h3>
              </div>
              <button onClick={() => setShowPlan(false)} className="hover:bg-indigo-500 p-1 rounded-full transition-colors">
                <X size={20} />
              </button>
            </div>
            <div className="p-6 space-y-4 text-slate-800 dark:text-slate-200">
              <p className="text-sm text-slate-600 dark:text-slate-400">
                为了将你的 <strong>物理</strong> 成绩从 78 提升至 85+，本周计划如下：
              </p>
              <div className="space-y-3">
                <PlanItem day="周一" task="复习热力学第4章" duration="45分钟" />
                <PlanItem day="周三" task="练习习题集 #3 (热传导)" duration="60分钟" />
                <PlanItem day="周五" task="观看课程回放：熵" duration="30分钟" />
              </div>
              <div className="pt-4 flex gap-3">
                <button onClick={() => { handleCalendarSync(); setShowPlan(false); }} className="flex-1 bg-indigo-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 shadow-sm">
                  添加到日历
                </button>
                <button onClick={() => setShowPlan(false)} className="px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300">
                  关闭
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const PlanItem: React.FC<{ day: string; task: string; duration: string }> = ({ day, task, duration }) => (
  <div className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700 hover:border-indigo-200 dark:hover:border-indigo-700 transition-colors">
    <div className="bg-white dark:bg-slate-700 px-3 py-1 rounded-lg border border-slate-200 dark:border-slate-600 text-xs font-bold text-slate-600 dark:text-slate-300">
      {day}
    </div>
    <div className="flex-1">
      <p className="text-sm font-medium text-slate-800 dark:text-slate-200">{task}</p>
    </div>
    <div className="flex items-center gap-1 text-slate-400">
      <Clock size={12} />
      <span className="text-xs font-mono">{duration}</span>
    </div>
  </div>
);

const TabButton: React.FC<{ active: boolean; onClick: () => void; label: string; icon?: React.ReactNode }> = ({ active, onClick, label, icon }) => (
  <button
    onClick={onClick}
    className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
      active ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400 shadow-sm' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
    }`}
  >
    {icon}
    {label}
  </button>
);

const AutomationItem: React.FC<{ icon: React.ReactNode; text: string; time: string }> = ({ icon, text, time }) => (
  <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700">
    <div className="flex items-center gap-3">
      {icon}
      <span className="text-sm font-medium text-slate-700 dark:text-slate-200">{text}</span>
    </div>
    <span className="text-xs text-slate-400">{time}</span>
  </div>
);

const BookCard: React.FC<{ title: string; author: string; status: string; reason: string; urgent?: boolean }> = ({ title, author, status, reason, urgent }) => (
  <div className={`p-4 rounded-xl border ${urgent ? 'bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800' : 'bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800'} shadow-sm flex flex-col gap-2 hover:shadow-md transition-shadow`}>
    <div className="flex items-start justify-between">
       <div className="p-2 bg-white dark:bg-slate-800 rounded-lg border border-slate-100 dark:border-slate-700 shadow-sm text-indigo-600 dark:text-indigo-400">
         <BookOpen size={20} />
       </div>
       {urgent && <span className="bg-amber-100 dark:bg-amber-900/50 text-amber-700 dark:text-amber-400 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">即将到期</span>}
    </div>
    <div>
      <h4 className="font-bold text-slate-800 dark:text-slate-100 line-clamp-1" title={title}>{title}</h4>
      <p className="text-xs text-slate-500 dark:text-slate-400">{author}</p>
    </div>
    <div className="mt-2 pt-2 border-t border-slate-200/50 dark:border-slate-700/50">
      <p className={`text-xs font-medium ${urgent ? 'text-amber-700 dark:text-amber-400' : 'text-green-600 dark:text-green-400'}`}>{status}</p>
      <p className="text-[10px] text-slate-400 mt-1">{reason}</p>
    </div>
  </div>
);

export default CampusAssistant;