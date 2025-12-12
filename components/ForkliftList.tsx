import React, { useState } from 'react';
import { Forklift, ForkliftStatus } from '../types';
import { Wrench, RefreshCw, AlertCircle, Search, ArrowUpDown, ArrowDown, ArrowUp } from 'lucide-react';
import { analyzeMaintenanceImage } from '../services/geminiService';

interface ForkliftListProps {
  forklifts: Forklift[];
  onUpdateStatus: (id: string, status: ForkliftStatus) => void;
  onUpdateBattery: (id: string) => void;
}

const ForkliftList: React.FC<ForkliftListProps> = ({ forklifts, onUpdateStatus, onUpdateBattery }) => {
  const [selectedForklift, setSelectedForklift] = useState<Forklift | null>(null);
  const [reportText, setReportText] = useState('');
  const [showReportModal, setShowReportModal] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState('');
  
  // Search and Sort State
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc' | null>(null);

  const getStatusColor = (status: ForkliftStatus) => {
    switch (status) {
      case ForkliftStatus.ACTIVE: return 'bg-green-100 text-green-700 border-green-200';
      case ForkliftStatus.IDLE: return 'bg-gray-100 text-gray-600 border-gray-200';
      case ForkliftStatus.CHARGING: return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case ForkliftStatus.MAINTENANCE: return 'bg-red-100 text-red-700 border-red-200';
      case ForkliftStatus.RENTAL: return 'bg-purple-100 text-purple-700 border-purple-200';
      default: return 'bg-gray-100 text-gray-500';
    }
  };

  const getBatteryColor = (level: number) => {
    if (level > 60) return 'bg-green-500';
    if (level > 20) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const handleReportIssue = (forklift: Forklift) => {
    setSelectedForklift(forklift);
    setReportText('');
    setAnalysisResult('');
    setShowReportModal(true);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setIsAnalyzing(true);
      const file = e.target.files[0];
      const reader = new FileReader();
      
      reader.onloadend = async () => {
        const base64String = reader.result as string;
        // Strip prefix for API
        const base64Data = base64String.split(',')[1];
        
        // Call Gemini
        const result = await analyzeMaintenanceImage(base64Data, reportText || "车体外观受损");
        setAnalysisResult(result);
        setIsAnalyzing(false);
      };
      
      reader.readAsDataURL(file);
    }
  };

  const submitMaintenance = () => {
    if (selectedForklift) {
      onUpdateStatus(selectedForklift.id, ForkliftStatus.MAINTENANCE);
      setShowReportModal(false);
      alert(`已提交报修单：${selectedForklift.id} - ${reportText}`);
    }
  };

  const toggleSort = () => {
    if (sortOrder === null) setSortOrder('asc');
    else if (sortOrder === 'asc') setSortOrder('desc');
    else setSortOrder(null);
  };

  // Filter and Sort Logic
  const filteredForklifts = forklifts
    .filter(f => 
      f.id.toLowerCase().includes(searchTerm.toLowerCase()) || 
      f.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (f.bodyCode && f.bodyCode.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (f.plateNumber && f.plateNumber.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (f.park && f.park.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (f.brand && f.brand.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (f.order && f.order.toLowerCase().includes(searchTerm.toLowerCase()))
    )
    .sort((a, b) => {
      if (sortOrder === 'asc') return a.batteryLevel - b.batteryLevel;
      if (sortOrder === 'desc') return b.batteryLevel - a.batteryLevel;
      return 0; // Default order
    });

  return (
    <div className="space-y-4">
      {/* Search and Filter Bar */}
      <div className="flex gap-2 bg-white p-2 rounded-xl border border-gray-100 shadow-sm sticky top-0 z-10">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="搜索车体编码、车牌号、园区、订单..."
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

      {filteredForklifts.length === 0 ? (
        <div className="text-center py-10 text-gray-400">
            <Search className="mx-auto mb-2 opacity-50" size={32} />
            <p>未找到匹配的车辆</p>
        </div>
      ) : (
        filteredForklifts.map((forklift) => (
            <div key={forklift.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 animate-fade-in">
            
            {/* Main Info */}
            <div className="flex items-center gap-4">
                <img src={forklift.avatarUrl} alt="Forklift" className="w-16 h-16 rounded-lg object-cover bg-gray-200" />
                <div className="flex-1">
                <h3 className="font-bold text-lg text-gray-800 mb-1">{forklift.bodyCode || forklift.id}</h3>
                <div className="flex items-center gap-2 flex-wrap mb-1">
                    <span className={`text-xs px-2 py-0.5 rounded-full border ${getStatusColor(forklift.status)}`}>
                    {forklift.status}
                    </span>
                    {forklift.park && (
                        <span className="text-xs px-2 py-0.5 rounded bg-blue-50 text-blue-600 border border-blue-200">
                            {forklift.park}
                        </span>
                    )}
                    {forklift.plateNumber && (
                        <span className="text-xs px-2 py-0.5 rounded bg-gray-50 text-gray-600 border border-gray-200 font-mono">
                            {forklift.plateNumber}
                        </span>
                    )}
                </div>
                <p className="text-sm text-gray-500 mt-1">
                    {forklift.brand || forklift.model} • {forklift.driver || '无驾驶员'}
                </p>
                <div className="flex items-center gap-1 text-xs text-gray-400 mt-1">
                    <MapPinIcon size={12} /> {forklift.location}
                </div>
                {forklift.order && (
                    <div className="text-xs text-gray-500 mt-1 break-words">
                        订单: {forklift.order}
                    </div>
                )}
                </div>
            </div>

            {/* Battery & Actions */}
            <div className="flex flex-col md:flex-row items-start md:items-center gap-4 w-full md:w-auto">
                <div className="w-full md:w-32">
                <div className="flex justify-between text-xs text-gray-500 mb-1">
                    <span>电量</span>
                    <span>{forklift.batteryLevel}%</span>
                </div>
                <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                    className={`h-full rounded-full ${getBatteryColor(forklift.batteryLevel)}`} 
                    style={{ width: `${forklift.batteryLevel}%` }}
                    ></div>
                </div>
                </div>

                <div className="flex gap-2 w-full md:w-auto">
                    {forklift.status !== ForkliftStatus.CHARGING && (
                        <button 
                        onClick={() => onUpdateBattery(forklift.id)}
                        className="flex-1 md:flex-none flex items-center justify-center gap-1 px-3 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-sm font-medium transition-colors"
                        >
                        <RefreshCw size={16} />
                        <span className="hidden md:inline">换电</span>
                        </button>
                    )}
                    
                    <button 
                    onClick={() => handleReportIssue(forklift)}
                    className="flex-1 md:flex-none flex items-center justify-center gap-1 px-3 py-2 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg text-sm font-medium transition-colors"
                    >
                    <Wrench size={16} />
                    <span className="hidden md:inline">报修</span>
                    </button>
                </div>
            </div>
            </div>
        ))
      )}

      {/* Maintenance Modal */}
      {showReportModal && selectedForklift && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-md p-6 animate-scale-up">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <AlertCircle className="text-red-500" />
                故障报修 ({selectedForklift.id})
              </h3>
              <button onClick={() => setShowReportModal(false)} className="text-gray-400 hover:text-gray-600">
                ✕
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">故障描述</label>
                <textarea 
                  className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-industrial-500 focus:border-transparent outline-none"
                  rows={3}
                  placeholder="请描述具体问题..."
                  value={reportText}
                  onChange={(e) => setReportText(e.target.value)}
                ></textarea>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">拍照上传 (AI 诊断)</label>
                <input 
                  type="file" 
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="block w-full text-sm text-gray-500
                    file:mr-4 file:py-2 file:px-4
                    file:rounded-full file:border-0
                    file:text-sm file:font-semibold
                    file:bg-industrial-50 file:text-industrial-700
                    hover:file:bg-industrial-100
                  "
                />
              </div>

              {isAnalyzing && (
                <div className="text-sm text-blue-500 flex items-center gap-2">
                   <div className="animate-spin h-4 w-4 border-2 border-blue-500 border-t-transparent rounded-full"></div>
                   正在分析故障图片...
                </div>
              )}

              {analysisResult && (
                <div className="bg-blue-50 p-3 rounded-lg text-sm text-blue-800 border border-blue-100">
                  <strong>AI 初步诊断：</strong> {analysisResult}
                </div>
              )}

              <button 
                onClick={submitMaintenance}
                className="w-full bg-red-500 text-white py-3 rounded-xl font-bold hover:bg-red-600 transition-colors"
              >
                提交报修单
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Helper Icon
const MapPinIcon = ({ size }: { size: number }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

export default ForkliftList;