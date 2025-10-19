export interface ScanLog {
  scanned: string;
  scanDateTime: string;
  id: number;
}

export interface Task {
  name: string;
  timeInMinutes: number;
  percentageOfTotalWork: number;
}

export interface WorkerStat {
  name: string;
  totalTimeInMinutes: number;
  tasks: Task[];
}
