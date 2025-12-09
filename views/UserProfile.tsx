import React from 'react';
import { User, Mail, GraduationCap, MapPin, Award, Book, ShieldCheck, Link, ExternalLink } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';

const studyTimeData = [
  { day: '周一', hours: 4.5 },
  { day: '周二', hours: 3.2 },
  { day: '周三', hours: 6.1 },
  { day: '周四', hours: 5.4 },
  { day: '周五', hours: 2.8 },
  { day: '周六', hours: 1.5 },
  { day: '周日', hours: 3.0 },
];

const UserProfile: React.FC = () => {
  return (
    <div className="flex flex-col gap-6 h-full">
      {/* Header Profile Card */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-8 shadow-sm border border-slate-100 dark:border-slate-800 flex flex-col md:flex-row items-center md:items-start gap-8">
        <div className="relative group">
          <div className="w-24 h-24 rounded-full bg-slate-200 dark:bg-slate-800 border-4 border-white dark:border-slate-700 shadow-lg overflow-hidden flex items-center justify-center">
             <User size={48} className="text-slate-400" />
          </div>
          <div className="absolute bottom-0 right-0 w-8 h-8 bg-green-500 rounded-full border-4 border-white dark:border-slate-800 flex items-center justify-center shadow-sm" title="在线">
            <ShieldCheck size={14} className="text-white" />
          </div>
        </div>
        
        <div className="flex-1 text-center md:text-left space-y-2">
           <div className="flex flex-col md:flex-row md:items-center gap-2">
             <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Alex Chen</h2>
             <span className="px-3 py-1 bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 text-xs font-bold rounded-full w-fit mx-auto md:mx-0">三年级学生</span>
           </div>
           <div className="flex flex-wrap justify-center md:justify-start gap-4 text-sm text-slate-500 dark:text-slate-400">
             <div className="flex items-center gap-1.5">
               <GraduationCap size={16} />
               <span>计算机科学与技术</span>
             </div>
             <div className="flex items-center gap-1.5">
               <Mail size={16} />
               <span>alex.chen@university.edu</span>
             </div>
             <div className="flex items-center gap-1.5">
               <MapPin size={16} />
               <span>工程大楼 B 座</span>
             </div>
           </div>
        </div>

        <div className="flex gap-4">
           <div className="text-center px-4 py-2 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700">
             <p className="text-2xl font-bold text-slate-800 dark:text-slate-100">3.8</p>
             <p className="text-xs text-slate-500 dark:text-slate-400 uppercase font-semibold">绩点 (GPA)</p>
           </div>
           <div className="text-center px-4 py-2 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700">
             <p className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">850</p>
             <p className="text-xs text-slate-500 dark:text-slate-400 uppercase font-semibold">学习积分</p>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1">
        {/* Linked Accounts */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-800">
          <h3 className="font-bold text-slate-800 dark:text-slate-100 mb-6 flex items-center gap-2">
            <Link size={18} className="text-indigo-600 dark:text-indigo-400" />
            已连接系统
          </h3>
          <div className="space-y-4">
             <AccountItem 
               name="教务系统" 
               status="已连接" 
               lastSync="2分钟前" 
               icon={<GraduationCap size={18} />} 
             />
             <AccountItem 
               name="大学图书馆" 
               status="已连接" 
               lastSync="1小时前" 
               icon={<Book size={18} />} 
             />
             <AccountItem 
               name="校园邮箱" 
               status="已连接" 
               lastSync="刚刚" 
               icon={<Mail size={18} />} 
             />
             <AccountItem 
               name="实验室门禁" 
               status="未连接" 
               lastSync="无" 
               icon={<ExternalLink size={18} />} 
               inactive
             />
          </div>
        </div>

        {/* Study Stats */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-800 flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
              <Award size={18} className="text-indigo-600 dark:text-indigo-400" />
              每周活动统计
            </h3>
            <select className="text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-2 py-1 outline-none text-slate-600 dark:text-slate-300">
              <option>最近7天</option>
              <option>上个月</option>
            </select>
          </div>
          
          <div className="flex-1 w-full min-h-[200px]">
             <ResponsiveContainer width="100%" height="100%">
               <BarChart data={studyTimeData}>
                 <XAxis dataKey="day" axisLine={false} tickLine={false} fontSize={12} stroke="#94a3b8" />
                 <YAxis axisLine={false} tickLine={false} fontSize={12} stroke="#94a3b8" />
                 <Tooltip 
                   cursor={{fill: '#f1f5f9'}}
                   contentStyle={{backgroundColor: 'rgba(255, 255, 255, 0.95)', borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} 
                 />
                 <Bar dataKey="hours" fill="#6366f1" radius={[6, 6, 0, 0]} barSize={32} />
               </BarChart>
             </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

const AccountItem: React.FC<{ name: string; status: string; lastSync: string; icon: React.ReactNode; inactive?: boolean }> = ({ name, status, lastSync, icon, inactive }) => (
  <div className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors border border-transparent hover:border-slate-100 dark:hover:border-slate-700 group">
    <div className="flex items-center gap-3">
      <div className={`p-2 rounded-lg ${inactive ? 'bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500' : 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 group-hover:bg-white dark:group-hover:bg-slate-700 group-hover:shadow-sm'}`}>
        {icon}
      </div>
      <div>
        <h4 className={`text-sm font-semibold ${inactive ? 'text-slate-400 dark:text-slate-500' : 'text-slate-700 dark:text-slate-300'}`}>{name}</h4>
        <div className="flex items-center gap-1.5 mt-0.5">
           <div className={`w-1.5 h-1.5 rounded-full ${inactive ? 'bg-slate-300 dark:bg-slate-600' : 'bg-green-500'}`}></div>
           <span className="text-[10px] text-slate-400 dark:text-slate-500">{status} • {lastSync}</span>
        </div>
      </div>
    </div>
    {!inactive && (
      <button className="text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
        <ExternalLink size={16} />
      </button>
    )}
  </div>
);

export default UserProfile;