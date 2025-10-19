///
<reference path="./shims-bootstrap.d.ts" />

<template>
  <div id="app" class="container-fluid">
    <div class="row mb-2 g-0">
      <div class="col-2 align-self-center p-3" id="logo">
        <img src="./assets/logo.jpg" alt="Logo" class="img-fluid rounded-4" />
      </div>
      <div class="col-8 align-self-center p-3">
        <div
          v-if="errorMessages.length"
          class="alert alert-danger"
          role="alert"
        >
          <ul>
            <li v-for="(error, index) in errorMessages" :key="index">
              {{ error }}
            </li>
          </ul>
        </div>
        <div v-else class="digital-clock">
          {{ currentTime }}
        </div>
      </div>
      <!-- Scanning -->
      <div class="col-2 align-self-center" id="scanning">
        <div
          class="rounded-3"
          :class="['p-2', isScanning ? 'bg-success' : 'bg-danger']"
        >
          <button @click="toggleScanning" class="btn btn-primary w-100 mb-2">
            Skaner ON/OFF
          </button>
          <h3 class="text-white d-flex justify-content-center m-1">
            {{ isScanning ? 'ON' : 'OFF' }}
          </h3>
        </div>
        <!-- Report button pod polem skanera -->
        <button
          class="btn btn-outline-primary w-100 mt-3"
          @click="openReportModal"
        >
          Raport
        </button>
      </div>
    </div>
    <!-- Modal -->
    <div
      class="modal fade"
      id="reportModal"
      tabindex="-1"
      aria-labelledby="reportModalLabel"
      aria-hidden="true"
      ref="reportModal"
    >
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title" id="reportModalLabel">Generuj raport</h5>
            <button
              type="button"
              class="btn-close"
              data-bs-dismiss="modal"
              aria-label="Close"
              @click="closeReportModal"
            ></button>
          </div>
          <div class="modal-body">
            <label>Od:</label>
            <input
              type="date"
              v-model="reportStartDate"
              class="form-control mb-2"
              required
            />
            <label>Do:</label>
            <input
              type="date"
              v-model="reportEndDate"
              class="form-control"
              required
            />
          </div>
          <div class="modal-footer">
            <button
              type="button"
              class="btn btn-secondary"
              @click="closeReportModal"
            >
              Zamknij
            </button>
            <button
              type="button"
              class="btn btn-primary"
              @click="generateReport"
            >
              Generuj raport
            </button>
          </div>
        </div>
      </div>
    </div>
    <div>
      <div class="row align-items-start">
        <h2 class="col-4">Zeskanuj ręcznie</h2>
        <h2 class="col-8">Skanowania:</h2>
      </div>
      <div class="row align-items-start mb-4">
        <div class="col-4 toast-containter" id="manual-scan">
          <div class="mb-3">
            <select v-model="type" class="form-select">
              <option disabled value="">Wybierz typ</option>
              <option>Zadanie</option>
              <option>Pracownik</option>
            </select>
          </div>
          <div class="mb-3">
            <input
              type="text"
              v-model="value"
              placeholder="Zadanie / Imię pracownika"
              class="form-control"
            />
          </div>
          <button @click="addManualScan" class="btn btn-primary mb-3">
            Skanuj ręcznie
          </button>
          <div class="mb-3">
            <textarea
              class="form-control"
              placeholder="Miejsce na skany skanerem"
              id="hisScanPlace"
            ></textarea>
          </div>
        </div>
        <div class="col-8" id="logs">
          <ul class="list-group mb-2" v-if="scanLogs.length">
            <li
              v-for="(message, index) in scanLogs"
              :key="index"
              class="list-group-item mb-2 row"
            >
              <div class="d-flex">
                <div class="col-7">{{ message.scanned }}</div>
                <div class="col-5">
                  {{ formatDate(message.scanDateTime) }}
                </div>
              </div>
            </li>
          </ul>
          <div v-else class="alert alert-light mt-0 p-2">
            Najpierw zeskanuj kod pracownika
          </div>
        </div>
      </div>
    </div>
    <h2>Czas pracy</h2>
    <div class="row" id="worker-statistics">
      <div
        class="col-md-6 mb-4"
        v-for="(worker, index) in workers"
        :key="index"
      >
        <div class="card">
          <div class="card-body">
            <h5 class="card-title">{{ worker.name }}</h5>
            <p class="card-text">
              Czas całkowity dzisiaj:
              {{ formatMinutesToHHmm(worker.totalTimeInMinutes) }}
            </p>
            <ul class="list-group list-group-flush">
              <li
                v-for="(task, taskIndex) in worker.tasks"
                :key="taskIndex"
                class="list-group-item mb-2 row"
              >
                <div class="d-flex">
                  <div class="col-6">{{ task.name }}</div>
                  <div class="col-4">
                    {{ formatMinutesToHHmm(task.timeInMinutes) }}
                  </div>
                  <div class="col-2">
                    {{ task.percentageOfTotalWork.toFixed(1) }}%
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, onMounted } from 'vue';
import { connect, disconnect } from './services/WebSocketService';
import restCalls from './services/RestCalls';
import { ScanLog, WorkerStat } from './types';
import { Modal } from 'bootstrap';

export default defineComponent({
  data() {
    return {
      scanLogs: [] as ScanLog[],
      type: '',
      value: '',
      workers: [] as WorkerStat[],
      isScanning: true,
      errorMessages: [] as string[],
      currentTime: '',
      reportStartDate: '',
      reportEndDate: '',
    };
  },
  methods: {
    updateTime() {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        weekday: 'short',
        year: 'numeric',
        month: 'numeric',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      };
      this.currentTime = now.toLocaleDateString('pl-PL', options);
    },
    handleMessage(message: ScanLog) {
      console.log('Received message: ', message);
      this.backendStatus();
      this.fetchScanLogs();
      this.fetchWorkerStatistics();
    },
    toggleScanning() {
      restCalls
        .toggleScanning()
        .then((status) => {
          this.isScanning = status;
        })
        .catch((error) => {
          this.addErrorMessage(
            'Błąd włączania/wyłączania skanera: ' + error.response.data
          );
        });
    },
    getScanningStatus() {
      restCalls
        .getScanningStatus()
        .then((status) => {
          this.isScanning = status;
        })
        .catch((error) => {
          this.addErrorMessage(
            'Błąd podczas skanowania ręcznego: ' + error.response.data
          );
        });
    },
    addManualScan() {
      restCalls
        .addManualScan(this.type, this.value)
        .then((response) => {
          console.log('Manual scan response:', response);
          this.fetchScanLogs();
          this.fetchWorkerStatistics();
          this.backendStatus();
        })
        .catch((error) => {
          this.addErrorMessage(
            'Błąd podczas skanowania ręcznego: ' + error.response.data
          );
        });
    },
    fetchScanLogs() {
      restCalls
        .getScanLogs()
        .then((data: ScanLog[]) => {
          this.scanLogs = data;
        })
        .catch((error) => {
          this.addErrorMessage(
            'Błąd podczas pobierania skanów: ' + error.response.data
          );
        });
    },
    backendStatus() {
      restCalls.backendHealth().catch((error) => {
        this.addErrorMessage(
          'Aplikacja do skanowania nie działa. Zrestartuj aplikacje.'
        );
      });
    },
    fetchWorkerStatistics() {
      restCalls
        .getWorkerStatistics()
        .then((data: WorkerStat[]) => {
          this.workers = data;
        })
        .catch((error) => {
          this.addErrorMessage(
            'Błąd podczas pobierania statystyk pracownika: ' +
              error.response.data
          );
        });
    },
    synchronizeWithFullMinute() {
      const now = new Date();
      const millisecondsUntilNextMinute =
        (60 - now.getSeconds()) * 1000 - now.getMilliseconds();

      // Wait until the next full minute
      setTimeout(() => {
        this.fetchWorkerStatistics(); // Fetch immediately at the full minute
        setInterval(() => {
          this.fetchWorkerStatistics();
        }, 60000); // Fetch every 60 seconds after that
      }, millisecondsUntilNextMinute);
    },
    formatDate(timeString: string) {
      const [time] = timeString.split('.');
      return time;
    },
    addErrorMessage(message: string) {
      const currentTime = new Date().toLocaleTimeString('en-US', {
        hour12: false,
      });
      this.errorMessages.push(`[${currentTime}] ${message}`);
      console.warn('Error message added:', `[${currentTime}] ${message}`);
      setTimeout(() => {
        this.errorMessages.shift();
      }, 30000); // Remove the error message after 30 seconds
    },
    clearErrorMessages() {
      this.errorMessages = [];
    },
    formatMinutesToHHmm(minutes: number): string {
      const hours = Math.floor(minutes / 60);
      const mins = minutes % 60;
      return `${hours.toString().padStart(2, '0')} h : ${mins
        .toString()
        .padStart(2, '0')} m`;
    },
    openReportModal() {
      let modal = Modal.getInstance(this.$refs.reportModal as HTMLElement);
      if (!modal) {
        modal = new Modal(this.$refs.reportModal as HTMLElement);
      }
      modal.show();
    },
    closeReportModal() {
      const modal = Modal.getInstance(this.$refs.reportModal as HTMLElement);
      if (modal) {
        modal.hide();
      }
    },
    generateReport() {
      if (!this.reportStartDate || !this.reportEndDate) {
        alert('Obie daty są wymagane.');
        return;
      }
      if (this.reportEndDate < this.reportStartDate) {
        alert('Data końcowa nie może być wcześniejsza niż początkowa.');
        return;
      }
      const start = `${this.reportStartDate}T00:00:00`;
      const end = `${this.reportEndDate}T23:59:59`;

      restCalls
        .getReport(start, end)
        .then((response) => {
          if (typeof response.data === 'string') {
            this.addErrorMessage('Błąd generowania raportu: ' + response.data);
            return;
          }
          const jsonString = JSON.stringify(response.data, null, 2);
          const blob = new Blob([jsonString], { type: 'application/json' });
          const url = URL.createObjectURL(blob);

          const link = document.createElement('a');
          link.href = url;
          link.download = `raport_${start}_${end}.json`;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          URL.revokeObjectURL(url);

          this.closeReportModal();
        })
        .catch((error) => {
          let msg = 'Błąd generowania raportu: ';
          if (error.response && error.response.data) {
            if (typeof error.response.data === 'string') {
              msg += error.response.data;
            } else if (error.response.data.message) {
              msg += error.response.data.message;
            } else {
              msg += JSON.stringify(error.response.data);
            }
          } else if (error.message) {
            msg += error.message;
          } else {
            msg += JSON.stringify(error);
          }
          this.addErrorMessage(msg);
        });
    },
  },
  created() {
    console.log('App created');
    connect(this.handleMessage);
    this.fetchScanLogs();
    this.fetchWorkerStatistics();
    this.getScanningStatus();
    this.backendStatus();
    this.updateTime();
    setInterval(this.updateTime, 1000);
    this.synchronizeWithFullMinute();
  },
  beforeUnmount() {
    console.log('Before Unmount lifecycle hook');
    disconnect();
  },
});
</script>

<style scoped>
#app {
  background-color: azure;
}

#logs {
  max-height: 250px;
  overflow-y: auto;
}

.list-group-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.alert {
  margin-top: 10px;
}

.digital-clock {
  font-size: 4rem;
  font-weight: bold;
  text-align: center;
  color: #333;
}
</style>
