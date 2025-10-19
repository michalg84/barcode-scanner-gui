import axios from 'axios';
import { ScanLog } from '@/types';
import config from '@/config'; // Import the configuration file

const baseUrl = config.websocketUrl; // Use the base URL from the config file

export default {
  toggleScanning(): Promise<any> {
    return axios
      .get(`${baseUrl}/api/scanning/toggle`)
      .then((response) => response.data)
      .catch((error) => {
        console.error('Błąd włączania/wyłączania skanera:', error);
        throw error;
      });
  },
  getScanningStatus(): Promise<any> {
    return axios
      .get(`${baseUrl}/api/scanning/toggle/status`)
      .then((response) => response.data)
      .catch((error) => {
        console.error('Błąd włączania/wyłączania skanera:', error);
        throw error;
      });
  },
  addManualScan(type: string, value: string): Promise<any> {
    return axios
      .post(`${baseUrl}/api/scanning/manual`, { type, value })
      .then((response) => response.data)
      .catch((error) => {
        console.error('Błąd podczas skanowania ręcznego:', error);
        throw error;
      });
  },
  getWorkerStatistics(): Promise<
    {
      name: string;
      totalTimeInMinutes: number;
      tasks: {
        name: string;
        timeInMinutes: number;
        percentageOfTotalWork: number;
      }[];
    }[]
  > {
    return axios
      .get(`${baseUrl}/api/scanning/statistics`)
      .then((response) => response.data)
      .catch((error) => {
        console.error('Błąd podczas pobierania statystyk pracownika:', error);
        throw error;
      });
  },
  getScanLogs(): Promise<ScanLog[]> {
    return axios
      .get(`${baseUrl}/api/scanning/logs`)
      .then((response) => response.data)
      .catch((error) => {
        console.error('Błąd podczas pobierania scan-logów:', error);
        throw error;
      });
  },
  backendHealth(): Promise<any> {
    return axios
      .get(`${baseUrl}/api/backend/health`)
      .then((response) => response.data)
      .catch((error) => {
        console.error('Aplikacja do skanowania nie działa:', error);
        throw error;
      });
  },
  getReport(start: string, end: string) {
    return axios.post(`${baseUrl}/api/scanning/report`, {
      start,
      end,
    });
  },
};
