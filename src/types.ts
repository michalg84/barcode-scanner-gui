export interface Message {
  scanned: string;
  scanDateTime: string;
}

export interface Task {
  name: string;
  timeMinutes: number;
  percentageOfTotalWork: number;
}

export interface Worker {
  name: string;
  totalTimeMinutes: number;
  tasks: Task[];
}
