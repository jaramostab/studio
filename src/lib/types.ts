export interface Employee {
  id: string;
  name: string;
  department: string;
  role: string;
  avatarUrl: string;
}

export interface AccessLog {
  id: string;
  employeeId: string;
  employeeName: string;
  timestamp: Date;
  entryPointId: string;
  status: 'GRANTED' | 'MANUAL_CHECK' | 'DENIED';
  confidenceScore: number;
}

export interface Detection {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  isProcessing: boolean;
  employee?: Employee;
  score?: number;
}