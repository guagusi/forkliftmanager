import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import FleetManager from './components/FleetManager'; // Use new wrapper
import TaskScheduler from './components/TaskScheduler';
import { Forklift, ForkliftStatus, Task, TaskPriority, TaskStatus, Battery, BatteryStatus } from './types';

// --- Mock Data ---
const MOCK_FORKLIFTS: Forklift[] = [
  { 
    id: '050358W9517', 
    name: '叉车-050358W9517', 
    model: '合力', 
    status: ForkliftStatus.RENTAL, 
    batteryLevel: 68, 
    location: '安发园区-A区', 
    lastMaintenance: '2024-03-15', 
    operatingHours: 2850, 
    driver: '李师傅', 
    avatarUrl: '/images/forklift_icon_deep.jpg',
    park: '安发',
    brand: '合力',
    bodyCode: '050358W9517',
    order: 'DPZH20240425001广州市白云区石井兴广安货运服务部',
    plateNumber: '粤AG8154'
  },
  { 
    id: '050358W9523', 
    name: '叉车-050358W9523', 
    model: '合力', 
    status: ForkliftStatus.ACTIVE, 
    batteryLevel: 82, 
    location: '安发园区-B区', 
    lastMaintenance: '2024-03-20', 
    operatingHours: 2100, 
    driver: '王师傅', 
    avatarUrl: '/images/forklift_icon_deep.jpg',
    park: '安发',
    brand: '合力',
    bodyCode: '050358W9523',
    order: 'DPZH20240426002广州市天河区宏达物流有限公司',
    plateNumber: '粤AG8155'
  },
  { 
    id: '050358W9531', 
    name: '叉车-050358W9531', 
    model: '合力', 
    status: ForkliftStatus.CHARGING, 
    batteryLevel: 95, 
    location: '安发园区-充电站1', 
    lastMaintenance: '2024-03-18', 
    operatingHours: 1650, 
    avatarUrl: '/images/forklift_icon_deep.jpg',
    park: '安发',
    brand: '合力',
    bodyCode: '050358W9531',
    order: 'DPZH20240427003广州市番禺区顺发运输服务部',
    plateNumber: '粤AG8156'
  },
  { 
    id: '050358W9545', 
    name: '叉车-050358W9545', 
    model: '合力', 
    status: ForkliftStatus.RENTAL, 
    batteryLevel: 45, 
    location: '安发园区-C区', 
    lastMaintenance: '2024-03-10', 
    operatingHours: 3200, 
    driver: '张师傅', 
    avatarUrl: '/images/forklift_icon_deep.jpg',
    park: '安发',
    brand: '合力',
    bodyCode: '050358W9545',
    order: 'DPZH20240428004广州市海珠区通达货运代理有限公司',
    plateNumber: '粤AG8157'
  },
  { 
    id: '050358W9552', 
    name: '叉车-050358W9552', 
    model: '合力', 
    status: ForkliftStatus.ACTIVE, 
    batteryLevel: 73, 
    location: '安发园区-D区', 
    lastMaintenance: '2024-03-22', 
    operatingHours: 1950, 
    driver: '刘师傅', 
    avatarUrl: '/images/forklift_icon_deep.jpg',
    park: '安发',
    brand: '合力',
    bodyCode: '050358W9552',
    order: 'DPZH20240429005广州市越秀区金运物流服务有限公司',
    plateNumber: '粤AG8158'
  },
  { 
    id: '050358W9568', 
    name: '叉车-050358W9568', 
    model: '合力', 
    status: ForkliftStatus.IDLE, 
    batteryLevel: 58, 
    location: '安发园区-E区', 
    lastMaintenance: '2024-03-12', 
    operatingHours: 2450, 
    avatarUrl: '/images/forklift_icon_deep.jpg',
    park: '安发',
    brand: '合力',
    bodyCode: '050358W9568',
    order: 'DPZH20240430006广州市荔湾区盛达运输有限公司',
    plateNumber: '粤AG8159'
  },
  { 
    id: '050358W9574', 
    name: '叉车-050358W9574', 
    model: '合力', 
    status: ForkliftStatus.RENTAL, 
    batteryLevel: 89, 
    location: '安发园区-F区', 
    lastMaintenance: '2024-03-25', 
    operatingHours: 1200, 
    driver: '陈师傅', 
    avatarUrl: '/images/forklift_icon_deep.jpg',
    park: '安发',
    brand: '合力',
    bodyCode: '050358W9574',
    order: 'DPZH20240501007广州市白云区新广安货运服务部',
    plateNumber: '粤AG8160'
  },
  { 
    id: '050358W9581', 
    name: '叉车-050358W9581', 
    model: '合力', 
    status: ForkliftStatus.MAINTENANCE, 
    batteryLevel: 0, 
    location: '安发园区-维修车间', 
    lastMaintenance: '2024-03-28', 
    operatingHours: 3800, 
    avatarUrl: '/images/forklift_icon_deep.jpg',
    park: '安发',
    brand: '合力',
    bodyCode: '050358W9581',
    order: 'DPZH20240502008广州市天河区恒通物流服务有限公司',
    plateNumber: '粤AG8161'
  },
  { 
    id: '050358W9592', 
    name: '叉车-050358W9592', 
    model: '合力', 
    status: ForkliftStatus.ACTIVE, 
    batteryLevel: 52, 
    location: '安发园区-G区', 
    lastMaintenance: '2024-03-14', 
    operatingHours: 2750, 
    driver: '赵师傅', 
    avatarUrl: '/images/forklift_icon_deep.jpg',
    park: '安发',
    brand: '合力',
    bodyCode: '050358W9592',
    order: 'DPZH20240503009广州市番禺区永发运输服务部',
    plateNumber: '粤AG8162'
  },
  { 
    id: '050358W9605', 
    name: '叉车-050358W9605', 
    model: '合力', 
    status: ForkliftStatus.CHARGING, 
    batteryLevel: 91, 
    location: '安发园区-充电站2', 
    lastMaintenance: '2024-03-19', 
    operatingHours: 1500, 
    avatarUrl: '/images/forklift_icon_deep.jpg',
    park: '安发',
    brand: '合力',
    bodyCode: '050358W9605',
    order: 'DPZH20240504010广州市海珠区昌盛货运代理有限公司',
    plateNumber: '粤AG8163'
  },
];

const MOCK_BATTERIES: Battery[] = [
  { 
    id: 'BAT-786E3D00016', 
    model: 'LiFePO4-48V', 
    status: BatteryStatus.IN_USE, 
    soc: 68, 
    soh: 96, 
    temperature: 35, 
    voltage: 50.8, 
    cycles: 285, 
    location: '050358W9517', 
    installDate: '2023-08-15',
    batteryNumber: '786E3D00016',
    hardwareId: '34504A454E0A31381209161D610E1A17'
  },
  { 
    id: 'BAT-786E3D00023', 
    model: 'LiFePO4-48V', 
    status: BatteryStatus.IN_USE, 
    soc: 82, 
    soh: 97, 
    temperature: 38, 
    voltage: 52.1, 
    cycles: 210, 
    location: '050358W9523', 
    installDate: '2023-09-20',
    batteryNumber: '786E3D00023',
    hardwareId: '34504A454E0A31381209161D610E1A18'
  },
  { 
    id: 'BAT-786E3D00031', 
    model: 'LiFePO4-48V', 
    status: BatteryStatus.CHARGING, 
    soc: 95, 
    soh: 98, 
    temperature: 42, 
    voltage: 53.8, 
    cycles: 165, 
    location: '050358W9531', 
    installDate: '2023-10-18',
    batteryNumber: '786E3D00031',
    hardwareId: '34504A454E0A31381209161D610E1A19'
  },
  { 
    id: 'BAT-786E3D00045', 
    model: 'LiFePO4-48V', 
    status: BatteryStatus.IN_USE, 
    soc: 45, 
    soh: 94, 
    temperature: 40, 
    voltage: 49.2, 
    cycles: 320, 
    location: '050358W9545', 
    installDate: '2023-07-10',
    batteryNumber: '786E3D00045',
    hardwareId: '34504A454E0A31381209161D610E1A20'
  },
  { 
    id: 'BAT-786E3D00052', 
    model: 'LiFePO4-48V', 
    status: BatteryStatus.IN_USE, 
    soc: 73, 
    soh: 95, 
    temperature: 36, 
    voltage: 51.5, 
    cycles: 195, 
    location: '050358W9552', 
    installDate: '2023-09-22',
    batteryNumber: '786E3D00052',
    hardwareId: '34504A454E0A31381209161D610E1A21'
  },
  { 
    id: 'BAT-786E3D00068', 
    model: 'LiFePO4-48V', 
    status: BatteryStatus.IN_USE, 
    soc: 58, 
    soh: 93, 
    temperature: 34, 
    voltage: 50.2, 
    cycles: 245, 
    location: '050358W9568', 
    installDate: '2023-08-12',
    batteryNumber: '786E3D00068',
    hardwareId: '34504A454E0A31381209161D610E1A22'
  },
  { 
    id: 'BAT-786E3D00074', 
    model: 'LiFePO4-48V', 
    status: BatteryStatus.IN_USE, 
    soc: 89, 
    soh: 99, 
    temperature: 33, 
    voltage: 53.2, 
    cycles: 120, 
    location: '050358W9574', 
    installDate: '2023-11-25',
    batteryNumber: '786E3D00074',
    hardwareId: '34504A454E0A31381209161D610E1A23'
  },
  { 
    id: 'BAT-786E3D00081', 
    model: 'LiFePO4-48V', 
    status: BatteryStatus.MAINTENANCE, 
    soc: 0, 
    soh: 78, 
    temperature: 22, 
    voltage: 24.5, 
    cycles: 380, 
    location: '维修车间', 
    installDate: '2023-05-28',
    batteryNumber: '786E3D00081',
    hardwareId: '34504A454E0A31381209161D610E1A24'
  },
  { 
    id: 'BAT-786E3D00092', 
    model: 'LiFePO4-48V', 
    status: BatteryStatus.IN_USE, 
    soc: 52, 
    soh: 92, 
    temperature: 37, 
    voltage: 49.8, 
    cycles: 275, 
    location: '050358W9592', 
    installDate: '2023-08-14',
    batteryNumber: '786E3D00092',
    hardwareId: '34504A454E0A31381209161D610E1A25'
  },
  { 
    id: 'BAT-786E3D00105', 
    model: 'LiFePO4-48V', 
    status: BatteryStatus.CHARGING, 
    soc: 91, 
    soh: 97, 
    temperature: 41, 
    voltage: 53.6, 
    cycles: 150, 
    location: '050358W9605', 
    installDate: '2023-10-19',
    batteryNumber: '786E3D00105',
    hardwareId: '34504A454E0A31381209161D610E1A26'
  },
  { 
    id: 'BAT-786E3D00112', 
    model: 'LiFePO4-48V', 
    status: BatteryStatus.AVAILABLE, 
    soc: 100, 
    soh: 100, 
    temperature: 23, 
    voltage: 54.0, 
    cycles: 8, 
    location: '充电站2', 
    installDate: '2024-01-15',
    batteryNumber: '786E3D00112',
    hardwareId: '34504A454E0A31381209161D610E1A27'
  },
  { 
    id: 'BAT-786E3D00125', 
    model: 'LiFePO4-48V', 
    status: BatteryStatus.ABNORMAL, 
    soc: 60, 
    soh: 85, 
    temperature: 55, 
    voltage: 50.0, 
    cycles: 450, 
    location: '隔离区', 
    installDate: '2023-05-05',
    batteryNumber: '786E3D00125',
    hardwareId: '34504A454E0A31381209161D610E1A28'
  },
];

const MOCK_TASKS: Task[] = [
  { id: 'T-101', title: 'A区原料搬运至B区', priority: TaskPriority.HIGH, status: TaskStatus.PENDING, fromLocation: 'A区-101', toLocation: 'B区-202', timestamp: '10:00' },
  { id: 'T-102', title: 'C区成品装车', priority: TaskPriority.MEDIUM, status: TaskStatus.IN_PROGRESS, assignedTo: 'FL-001', fromLocation: 'C区-成品库', toLocation: '装卸台3', timestamp: '10:15' },
  { id: 'T-103', title: '废料清理', priority: TaskPriority.LOW, status: TaskStatus.PENDING, fromLocation: '加工车间', toLocation: '废料站', timestamp: '10:30' },
  { id: 'T-104', title: '紧急补货', priority: TaskPriority.HIGH, status: TaskStatus.PENDING, fromLocation: '原料仓', toLocation: '产线4', timestamp: '11:00' },
];

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [forklifts, setForklifts] = useState<Forklift[]>(MOCK_FORKLIFTS);
  const [batteries, setBatteries] = useState<Battery[]>(MOCK_BATTERIES);
  const [tasks, setTasks] = useState<Task[]>(MOCK_TASKS);

  // Simulate real-time battery drain and movement
  useEffect(() => {
    const interval = setInterval(() => {
      // Update Forklifts
      setForklifts(prev => prev.map(f => {
        if (f.status === ForkliftStatus.ACTIVE && f.batteryLevel > 0) {
          return { ...f, batteryLevel: Math.max(0, f.batteryLevel - 1) };
        }
        if (f.status === ForkliftStatus.CHARGING && f.batteryLevel < 100) {
          return { ...f, batteryLevel: Math.min(100, f.batteryLevel + 5) };
        }
        return f;
      }));

      // Update Batteries (Sync with forklifts conceptually)
      setBatteries(prev => prev.map(b => {
        if (b.status === BatteryStatus.IN_USE && b.soc > 0) {
           // Simulate warming up when in use
           const newTemp = b.temperature < 45 ? b.temperature + 0.1 : b.temperature;
           return { ...b, soc: Math.max(0, b.soc - 1), temperature: parseFloat(newTemp.toFixed(1)) };
        }
        if (b.status === BatteryStatus.CHARGING && b.soc < 100) {
           return { ...b, soc: Math.min(100, b.soc + 5) };
        }
        return b;
      }));

    }, 5000); 

    return () => clearInterval(interval);
  }, []);

  const handleUpdateStatus = (id: string, status: ForkliftStatus) => {
    setForklifts(prev => prev.map(f => f.id === id ? { ...f, status } : f));
  };

  const handleUpdateBattery = (id: string) => {
    setForklifts(prev => prev.map(f => f.id === id ? { ...f, batteryLevel: 100, status: ForkliftStatus.IDLE } : f));
    // In a real app, this would also swap the battery entity assignment
    alert(`${id} 电池更换完成，电量已满。`);
  };

  const handleAssignTask = (taskId: string, forkliftId: string) => {
    setTasks(prev => prev.map(t => 
      t.id === taskId 
        ? { ...t, status: TaskStatus.IN_PROGRESS, assignedTo: forkliftId } 
        : t
    ));
    setForklifts(prev => prev.map(f => 
      f.id === forkliftId 
        ? { ...f, status: ForkliftStatus.ACTIVE } 
        : f
    ));
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard forklifts={forklifts} tasks={tasks} />;
      case 'fleet':
        return (
          <FleetManager 
             forklifts={forklifts}
             batteries={batteries}
             onUpdateForkliftStatus={handleUpdateStatus}
             onUpdateForkliftBattery={handleUpdateBattery}
          />
        );
      case 'schedule':
        return (
          <TaskScheduler 
            forklifts={forklifts} 
            tasks={tasks}
            onAssignTask={handleAssignTask}
          />
        );
      default:
        return <Dashboard forklifts={forklifts} tasks={tasks} />;
    }
  };

  return (
    <Layout activeTab={activeTab} onTabChange={setActiveTab}>
      {renderContent()}
    </Layout>
  );
}

export default App;