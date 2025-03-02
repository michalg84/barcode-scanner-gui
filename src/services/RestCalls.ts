import axios from 'axios';

export default {
  toggleScanning(): Promise<any> {
    console.log('Toggling scanning');
    return axios
      .get('http://localhost:8081/api/scanning/toggle')
      .then((response) => response.data)
      .catch((error) => {
        console.error('Error toggling scanning:', error);
        throw error;
      });
  },
  addEntity(type: string, value: string): Promise<any> {
    console.log(`Adding entity of type ${type} with value ${value}`);
    return axios
      .post('http://localhost:8081/api/scanning/manual', { type, value })
      .then((response) => response.data)
      .catch((error) => {
        console.error('Error adding entity:', error);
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
    console.log('Fetching worker statistics');
    return axios
      .get('http://localhost:8081/api/scanning/statistics')
      .then((response) => response.data)
      .catch((error) => {
        console.error('Error fetching worker statistics:', error);
        throw error;
      });
  },
};
