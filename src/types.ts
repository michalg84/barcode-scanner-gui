export interface ScanLog {
  scanned: string;
  scanDateTime: string;
  id: number;
}

export interface Task {
  name: string;
  timeMinutes: number;
  percentageOfTotalWork: number;
}

export interface WorkerStat {
  name: string;
  totalTimeMinutes: number;
  tasks: Task[];
}
