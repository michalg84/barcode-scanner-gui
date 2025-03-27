import axios from 'axios';
import { ScanLog } from '@/types';

export default {
  toggleScanning(): Promise<any> {
    return axios
      .get('http://localhost:8081/api/scanning/toggle')
      .then((response) => response.data)
      .catch((error) => {
        console.error('Błąd włączania/wyłączania skanera:', error);
        throw error;
      });
  },
  getScanningStatus(): Promise<any> {
    return axios
      .get('http://localhost:8081/api/scanning/toggle/status')
      .then((response) => response.data)
      .catch((error) => {
        console.error('Błąd włączania/wyłączania skanera:', error);
        throw error;
      });
  },
  addManualScan(type: string, value: string): Promise<any> {
    return axios
      .post('http://localhost:8081/api/scanning/manual', { type, value })
      .then((response) => response.data)
      .catch((error) => {
        console.error('Błąd podczas skanowania ręcznego:', error);
        throw error;
      });
  },
  getWorkerStatistics(): Promise<
    {
      name: string;
      totalTimeMinutes: number;
      tasks: {
        name: string;
        timeMinutes: number;
        percentageOfTotalWork: number;
      }[];
    }[]
  > {
    return axios
      .get('http://localhost:8081/api/scanning/statistics')
      .then((response) => response.data)
      .catch((error) => {
        console.error('Błąd podczas pobierania statystyk pracownika:', error);
        throw error;
      });
  },
  getScanLogs(): Promise<ScanLog[]> {
    return axios
      .get('http://localhost:8081/api/scanning/logs')
      .then((response) => response.data)
      .catch((error) => {
        console.error('Błąd podczas pobierania scan-logów:', error);
        throw error;
      });
  },
};
