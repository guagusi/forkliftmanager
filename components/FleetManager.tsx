import React, { useState } from 'react';
import ForkliftList from './ForkliftList';
import BatteryList from './BatteryList';
import { Forklift, Battery, ForkliftStatus } from '../types';
import { Truck, Battery as BatteryIcon } from 'lucide-react';

interface FleetManagerProps {
  forklifts: Forklift[];
  batteries: Battery[];
  onUpdateForkliftStatus: (id: string, status: ForkliftStatus) => void;
  onUpdateForkliftBattery: (id: string) => void;
}

const FleetManager: React.FC<FleetManagerProps> = ({ 
  forklifts, 
  batteries,
  onUpdateForkliftStatus,
  onUpdateForkliftBattery
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'forklift' | 'battery'>('forklift');

  return (
    <div className="space-y-4">
      {/* Sub-navigation Switcher */}
      <div className="bg-white p-1 rounded-xl shadow-sm border border-gray-200 flex">
        <button
          onClick={() => setActiveSubTab('forklift')}
          className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-bold transition-all ${
            activeSubTab === 'forklift'
              ? 'bg-industrial-500 text-white shadow-sm'
              : 'text-gray-500 hover:bg-gray-50'
          }`}
        >
          <Truck size={16} />
          叉车管理
        </button>
        <button
          onClick={() => setActiveSubTab('battery')}
          className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-bold transition-all ${
            activeSubTab === 'battery'
              ? 'bg-industrial-500 text-white shadow-sm'
              : 'text-gray-500 hover:bg-gray-50'
          }`}
        >
          <BatteryIcon size={16} />
          BMS 电池管理
        </button>
      </div>

      {/* Content Area */}
      {activeSubTab === 'forklift' ? (
        <ForkliftList 
          forklifts={forklifts}
          onUpdateStatus={onUpdateForkliftStatus}
          onUpdateBattery={onUpdateForkliftBattery}
        />
      ) : (
        <BatteryList batteries={batteries} />
      )}
    </div>
  );
};

export default FleetManager;