import React, { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis } from 'recharts';
import { Forklift, ForkliftStatus, Task } from '../types';
import { Battery, Zap, AlertTriangle, MapPin, Sparkles } from 'lucide-react';
import { getFleetOptimizationAdvice } from '../services/geminiService';

interface DashboardProps {
  forklifts: Forklift[];
  tasks: Task[];
}

const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444']; // Green, Blue, Orange, Red

const Dashboard: React.FC<DashboardProps> = ({ forklifts, tasks }) => {
  const [advice, setAdvice] = useState<string | null>(null);
  const [loadingAdvice, setLoadingAdvice] = useState(false);

  // Stats calculation
  const statusCounts = [
    { name: '作业中', value: forklifts.filter(f => f.status === ForkliftStatus.ACTIVE).length },
    { name: '空闲', value: forklifts.filter(f => f.status === ForkliftStatus.IDLE).length },
    { name: '充电中', value: forklifts.filter(f => f.status === ForkliftStatus.CHARGING).length },
    { name: '维修中', value: forklifts.filter(f => f.status === ForkliftStatus.MAINTENANCE).length },
  ];

  const lowBatteryCount = forklifts.filter(f => f.batteryLevel < 20).length;
  const pendingTasksCount = tasks.filter(t => t.status === '待分配').length;

  const handleGetAdvice = async () => {
    setLoadingAdvice(true);
    const result = await getFleetOptimizationAdvice(forklifts, tasks);
    setAdvice(result);
    setLoadingAdvice(false);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Quick Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between">
          <div className="text-gray-500 text-xs font-semibold uppercase">在线车辆</div>
          <div className="text-2xl font-bold text-gray-800">{forklifts.length} <span className="text-sm font-normal text-gray-400">台</span></div>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between">
          <div className="text-gray-500 text-xs font-semibold uppercase">待办任务</div>
          <div className="text-2xl font-bold text-industrial-600">{pendingTasksCount} <span className="text-sm font-normal text-gray-400">个</span></div>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between">
          <div className="text-gray-500 text-xs font-semibold uppercase">低电量警报</div>
          <div className={`text-2xl font-bold ${lowBatteryCount > 0 ? 'text-red-500' : 'text-green-500'}`}>
            {lowBatteryCount} <span className="text-sm font-normal text-gray-400">台</span>
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between">
          <div className="text-gray-500 text-xs font-semibold uppercase">平均作业时长</div>
          <div className="text-2xl font-bold text-blue-600">6.5 <span className="text-sm font-normal text-gray-400">小时</span></div>
        </div>
      </div>

      {/* AI Advisor Section */}
      <div className="bg-gradient-to-r from-industrial-900 to-gray-800 rounded-xl p-5 text-white shadow-lg relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex justify-between items-start mb-3">
            <h3 className="font-bold text-lg flex items-center gap-2">
              <Sparkles className="text-yellow-400" size={20} />
              智能调度助手
            </h3>
            <button 
              onClick={handleGetAdvice}
              disabled={loadingAdvice}
              className="px-3 py-1 bg-white/10 hover:bg-white/20 rounded-full text-xs backdrop-blur-sm transition-all"
            >
              {loadingAdvice ? '分析中...' : '生成优化建议'}
            </button>
          </div>
          
          {advice ? (
             <div className="text-sm text-gray-200 leading-relaxed bg-black/20 p-3 rounded-lg border border-white/10">
               {advice}
             </div>
          ) : (
            <p className="text-sm text-gray-400">点击生成建议，AI将根据当前车队状态和待办任务提供优化调度方案。</p>
          )}
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Fleet Status Pie Chart */}
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
          <h3 className="font-bold text-gray-700 mb-4">车队状态分布</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusCounts}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {statusCounts.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-4 text-xs mt-2">
            {statusCounts.map((item, index) => (
              <div key={item.name} className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[index] }}></div>
                <span className="text-gray-600">{item.name} ({item.value})</span>
              </div>
            ))}
          </div>
        </div>

        {/* Battery Health Overview (Simulated Bar Chart) */}
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
          <h3 className="font-bold text-gray-700 mb-4">车辆电量概览</h3>
           <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={forklifts.map(f => ({ name: f.id, 电量: f.batteryLevel }))}>
                <XAxis dataKey="name" fontSize={10} stroke="#9ca3af" />
                <YAxis fontSize={10} stroke="#9ca3af" />
                <Tooltip cursor={{fill: '#f3f4f6'}} />
                <Bar dataKey="电量" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      
      {/* Map Placeholder */}
      <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
          <h3 className="font-bold text-gray-700 mb-4 flex items-center gap-2">
            <MapPin size={18} className="text-industrial-600" />
            实时位置监控
          </h3>
          <div className="w-full h-64 bg-gray-100 rounded-lg relative overflow-hidden flex items-center justify-center border-2 border-dashed border-gray-300">
             {/* Simulated Map Grid */}
             <div className="absolute inset-0 grid grid-cols-4 grid-rows-3 opacity-20 pointer-events-none">
                {[...Array(12)].map((_, i) => (
                    <div key={i} className="border border-gray-400"></div>
                ))}
             </div>
             
             {/* Simulated Forklift Markers */}
             {forklifts.map((forklift, idx) => (
                 <div 
                    key={forklift.id}
                    className="absolute flex flex-col items-center transform transition-all duration-500"
                    style={{
                        left: `${(idx * 20) + 10}%`,
                        top: `${(idx % 2 === 0 ? 30 : 60)}%`
                    }}
                 >
                    <div className={`w-3 h-3 rounded-full border-2 border-white shadow-md ${
                        forklift.status === ForkliftStatus.ACTIVE ? 'bg-green-500' : 
                        forklift.status === ForkliftStatus.MAINTENANCE ? 'bg-red-500' : 'bg-gray-400'
                    }`}></div>
                    <span className="text-[10px] bg-white/80 px-1 rounded mt-1 font-bold text-gray-700">{forklift.id}</span>
                 </div>
             ))}
             <span className="text-gray-400 font-medium">厂区平面图 (Demo)</span>
          </div>
      </div>
    </div>
  );
};

export default Dashboard;