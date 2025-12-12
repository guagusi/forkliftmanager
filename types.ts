import React from 'react';

export enum ForkliftStatus {
  ACTIVE = '作业中',
  IDLE = '空闲',
  CHARGING = '充电中',
  MAINTENANCE = '维修中',
  RENTAL = '租赁中'
}

export enum BatteryStatus {
  AVAILABLE = '可用',
  CHARGING = '充电中',
  IN_USE = '使用中',
  MAINTENANCE = '维护中',
  ABNORMAL = '异常'
}

export enum TaskPriority {
  HIGH = '高',
  MEDIUM = '中',
  LOW = '低'
}

export enum TaskStatus {
  PENDING = '待分配',
  IN_PROGRESS = '进行中',
  COMPLETED = '已完成'
}

export interface Forklift {
  id: string;
  name: string;
  model: string;
  status: ForkliftStatus;
  batteryLevel: number; // 0-100
  location: string; // Simulated coordinates or zone name
  lastMaintenance: string;
  operatingHours: number;
  driver?: string;
  avatarUrl: string;
  park?: string; // 园区
  brand?: string; // 品牌
  bodyCode?: string; // 车体编码
  order?: string; // 关联订单
  plateNumber?: string; // 车牌号
}

export interface Battery {
  id: string;
  model: string;
  status: BatteryStatus;
  soc: number; // State of Charge %
  soh: number; // State of Health %
  temperature: number; // Celsius
  voltage: number; // Volts
  cycles: number; // Charge cycles
  location: string; // Forklift ID or Charging Station ID
  installDate: string;
  batteryNumber?: string; // 电池编号
  hardwareId?: string; // 硬件ID
}

export interface Task {
  id: string;
  title: string;
  priority: TaskPriority;
  status: TaskStatus;
  assignedTo?: string; // Forklift ID
  fromLocation: string;
  toLocation: string;
  timestamp: string;
}

export interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
}