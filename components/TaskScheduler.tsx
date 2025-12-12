import React, { useState } from 'react';
import { Forklift, ForkliftStatus, Task, TaskPriority, TaskStatus } from '../types';
import { ClipboardList, ArrowRight, UserPlus, CheckCircle2 } from 'lucide-react';

interface TaskSchedulerProps {
  forklifts: Forklift[];
  tasks: Task[];
  onAssignTask: (taskId: string, forkliftId: string) => void;
}

const TaskScheduler: React.FC<TaskSchedulerProps> = ({ forklifts, tasks, onAssignTask }) => {
  const [assigningTask, setAssigningTask] = useState<string | null>(null);

  const getPriorityColor = (priority: TaskPriority) => {
    switch (priority) {
      case TaskPriority.HIGH: return 'text-red-600 bg-red-50 border-red-200';
      case TaskPriority.MEDIUM: return 'text-orange-600 bg-orange-50 border-orange-200';
      case TaskPriority.LOW: return 'text-green-600 bg-green-50 border-green-200';
    }
  };

  const availableForklifts = forklifts.filter(f => f.status === ForkliftStatus.IDLE || f.status === ForkliftStatus.ACTIVE);

  const handleAssignment = (taskId: string, forkliftId: string) => {
    onAssignTask(taskId, forkliftId);
    setAssigningTask(null);
  };

  // Split tasks
  const pendingTasks = tasks.filter(t => t.status === TaskStatus.PENDING);
  const activeTasks = tasks.filter(t => t.status === TaskStatus.IN_PROGRESS);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Pending Tasks Column */}
        <div>
          <h2 className="text-lg font-bold text-gray-800 mb-3 flex items-center gap-2">
            <ClipboardList className="text-industrial-600" />
            待分配任务 ({pendingTasks.length})
          </h2>
          
          <div className="space-y-3">
            {pendingTasks.length === 0 && (
                <div className="p-8 text-center text-gray-400 bg-white rounded-xl border border-dashed">
                    暂无待分配任务
                </div>
            )}
            
            {pendingTasks.map(task => (
              <div key={task.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 transition-all hover:shadow-md">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-gray-800">{task.title}</h3>
                  <span className={`text-xs px-2 py-1 rounded border font-medium ${getPriorityColor(task.priority)}`}>
                    {task.priority}
                  </span>
                </div>
                
                <div className="flex items-center text-sm text-gray-500 mb-3 gap-2">
                  <span className="bg-gray-100 px-2 py-0.5 rounded text-gray-700">{task.fromLocation}</span>
                  <ArrowRight size={14} />
                  <span className="bg-gray-100 px-2 py-0.5 rounded text-gray-700">{task.toLocation}</span>
                </div>

                {assigningTask === task.id ? (
                  <div className="mt-3 bg-gray-50 p-2 rounded-lg animate-fade-in">
                    <p className="text-xs font-semibold text-gray-500 mb-2">选择车辆:</p>
                    <div className="grid grid-cols-3 gap-2">
                      {availableForklifts.map(forklift => (
                        <button
                          key={forklift.id}
                          onClick={() => handleAssignment(task.id, forklift.id)}
                          className="text-xs bg-white border border-gray-200 p-2 rounded hover:border-industrial-500 hover:text-industrial-600 transition-colors"
                        >
                          <div className="font-bold">{forklift.id}</div>
                          <div className="text-gray-400 scale-90">{forklift.batteryLevel}%</div>
                        </button>
                      ))}
                    </div>
                    <button 
                      onClick={() => setAssigningTask(null)}
                      className="w-full mt-2 text-xs text-center text-gray-400 hover:text-gray-600"
                    >
                      取消
                    </button>
                  </div>
                ) : (
                  <button 
                    onClick={() => setAssigningTask(task.id)}
                    className="w-full py-2 bg-industrial-500 hover:bg-industrial-600 text-white rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2"
                  >
                    <UserPlus size={16} />
                    分配车辆
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* In Progress Column */}
        <div>
           <h2 className="text-lg font-bold text-gray-800 mb-3 flex items-center gap-2">
            <CheckCircle2 className="text-green-600" />
            进行中 ({activeTasks.length})
          </h2>
          
          <div className="space-y-3">
             {activeTasks.length === 0 && (
                <div className="p-8 text-center text-gray-400 bg-white rounded-xl border border-dashed">
                    无正在进行的任务
                </div>
            )}

             {activeTasks.map(task => (
              <div key={task.id} className="bg-white rounded-xl shadow-sm border border-l-4 border-l-green-500 p-4 opacity-90">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-gray-800">{task.title}</h3>
                    <p className="text-xs text-gray-500 mt-1">
                        执行车辆: <span className="font-bold text-gray-700">{task.assignedTo}</span>
                    </p>
                  </div>
                  <div className="text-right">
                      <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">进行中</span>
                      <div className="text-xs text-gray-400 mt-1">12:30 开始</div>
                  </div>
                </div>
                <div className="mt-3 w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-green-500 h-full w-2/3 animate-pulse"></div>
                </div>
              </div>
             ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default TaskScheduler;