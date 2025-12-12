import React, { useState } from 'react';
import { Battery, BatteryStatus } from '../types';
import { BatteryCharging, Thermometer, Activity, Zap, AlertTriangle, CheckCircle2, Search, ArrowUpDown, ArrowDown, ArrowUp } from 'lucide-react';

interface BatteryListProps {
  batteries: Battery[];
}

const BatteryList: React.FC<BatteryListProps> = ({ batteries }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc' | null>(null);
  
  const getStatusColor = (status: BatteryStatus) => {
    switch (status) {
      case BatteryStatus.AVAILABLE: return 'bg-green-100 text-green-700 border-green-200';
      case BatteryStatus.CHARGING: return 'bg-blue-100 text-blue-700 border-blue-200';
      case BatteryStatus.IN_USE: return 'bg-orange-100 text-orange-700 border-orange-200';
      case BatteryStatus.MAINTENANCE: return 'bg-gray-100 text-gray-700 border-gray-200';
      case BatteryStatus.ABNORMAL: return 'bg-red-100 text-red-700 border-red-200';
      default: return 'bg-gray-100 text-gray-500';
    }
  };

  const getTempColor = (temp: number) => {
    if (temp >= 50) return 'text-red-600';
    if (temp >= 40) return 'text-orange-500';
    return 'text-green-600';
  };

  const getSohColor = (soh: number) => {
    if (soh < 80) return 'text-red-500';
    if (soh < 90) return 'text-yellow-600';
    return 'text-green-600';
  };

  const toggleSort = () => {
    if (sortOrder === null) setSortOrder('asc');
    else if (sortOrder === 'asc') setSortOrder('desc');
    else setSortOrder(null);
  };

  const filteredBatteries = batteries
    .filter(b => 
      b.id.toLowerCase().includes(searchTerm.toLowerCase()) || 
      b.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (b.batteryNumber && b.batteryNumber.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (b.hardwareId && b.hardwareId.toLowerCase().includes(searchTerm.toLowerCase()))
    )
    .sort((a, b) => {
        if (sortOrder === 'asc') return a.soc - b.soc;
        if (sortOrder === 'desc') return b.soc - a.soc;
        return 0;
    });

  return (
    <div className="space-y-4 animate-fade-in">
      {/* Summary Cards */}
      <div className="grid grid-cols-2 gap-3 mb-2">
         <div className="bg-white p-3 rounded-xl border border-gray-100 shadow-sm flex items-center gap-3">
             <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
                 <BatteryCharging size={20} />
             </div>
             <div>
                 <div className="text-xs text-gray-500">充电中</div>
                 <div className="text-lg font-bold">{batteries.filter(b => b.status === BatteryStatus.CHARGING).length} 组</div>
             </div>
         </div>
         <div className="bg-white p-3 rounded-xl border border-gray-100 shadow-sm flex items-center gap-3">
             <div className="p-2 bg-green-50 rounded-lg text-green-600">
                 <CheckCircle2 size={20} />
             </div>
             <div>
                 <div className="text-xs text-gray-500">可用电池</div>
                 <div className="text-lg font-bold">{batteries.filter(b => b.status === BatteryStatus.AVAILABLE).length} 组</div>
             </div>
         </div>
      </div>

      <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-gray-800">BMS 实时监控</h2>
      </div>

       {/* Search and Filter Bar */}
       <div className="flex gap-2 bg-white p-2 rounded-xl border border-gray-100 shadow-sm sticky top-0 z-10">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="搜索电池编号、硬件ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-industrial-500 focus:bg-white transition-all"
          />
        </div>
        <button 
          onClick={toggleSort}
          className={`px-3 py-2 rounded-lg border flex items-center gap-1 text-sm font-medium transition-colors ${
            sortOrder 
              ? 'bg-industrial-50 text-industrial-600 border-industrial-200' 
              : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
          }`}
        >
          {sortOrder === 'asc' ? <ArrowUp size={16} /> : sortOrder === 'desc' ? <ArrowDown size={16} /> : <ArrowUpDown size={16} />}
          <span className="hidden md:inline">电量</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {filteredBatteries.length === 0 ? (
            <div className="text-center py-8 text-gray-400">
                <p>未找到匹配的电池</p>
            </div>
        ) : (
        filteredBatteries.map((battery) => (
          <div key={battery.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 relative overflow-hidden animate-fade-in">
            {/* Status Stripe */}
            <div className={`absolute left-0 top-0 bottom-0 w-1 ${
                battery.status === BatteryStatus.ABNORMAL ? 'bg-red-500' : 
                battery.status === BatteryStatus.CHARGING ? 'bg-blue-500' :
                battery.status === BatteryStatus.IN_USE ? 'bg-orange-500' : 'bg-green-500'
            }`}></div>

            <div className="pl-3">
                <div className="flex justify-between items-start mb-3">
                    <div>
                        <div className="flex items-center gap-2 flex-wrap">
                            <h3 className="font-bold text-gray-800">{battery.batteryNumber || battery.id}</h3>
                            <span className={`text-[10px] px-2 py-0.5 rounded border ${getStatusColor(battery.status)}`}>
                                {battery.status}
                            </span>
                        </div>
                        <p className="text-xs text-gray-400 mt-1">{battery.model} • 位置: {battery.location}</p>
                        {battery.hardwareId && (
                            <p className="text-xs text-gray-400 mt-1 font-mono">HWID: {battery.hardwareId}</p>
                        )}
                    </div>
                    <div className="text-right">
                         <div className="text-xs text-gray-500">循环次数</div>
                         <div className="font-mono font-bold text-gray-700">{battery.cycles}</div>
                    </div>
                </div>

                <div className="grid grid-cols-3 gap-4 py-2 border-t border-gray-50">
                    <div className="text-center">
                        <div className="flex justify-center items-center gap-1 text-gray-500 text-xs mb-1">
                            <Zap size={14} /> SOC (电量)
                        </div>
                        <div className="font-bold text-lg text-gray-800">{battery.soc}%</div>
                    </div>
                    
                    <div className="text-center border-l border-r border-gray-100">
                         <div className="flex justify-center items-center gap-1 text-gray-500 text-xs mb-1">
                            <Activity size={14} /> SOH (健康)
                        </div>
                        <div className={`font-bold text-lg ${getSohColor(battery.soh)}`}>{battery.soh}%</div>
                    </div>

                    <div className="text-center">
                         <div className="flex justify-center items-center gap-1 text-gray-500 text-xs mb-1">
                            <Thermometer size={14} /> 温度
                        </div>
                        <div className={`font-bold text-lg ${getTempColor(battery.temperature)}`}>{battery.temperature}°C</div>
                    </div>
                </div>
                
                {/* Advanced Info / Warnings */}
                {battery.status === BatteryStatus.ABNORMAL && (
                    <div className="mt-2 bg-red-50 text-red-600 text-xs p-2 rounded flex items-center gap-2">
                        <AlertTriangle size={14} />
                        <span>检测到电芯压差过大，建议立即维护</span>
                    </div>
                )}
                 {battery.temperature >= 45 && battery.status !== BatteryStatus.ABNORMAL && (
                    <div className="mt-2 bg-orange-50 text-orange-600 text-xs p-2 rounded flex items-center gap-2">
                        <Thermometer size={14} />
                        <span>电池温度偏高，请注意散热</span>
                    </div>
                )}
            </div>
          </div>
        )))}
      </div>
    </div>
  );
};

export default BatteryList;