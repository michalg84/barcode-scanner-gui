<template>
  <div id="app" class="container-fluid">
    <div class="row mb-2 g-0">
      <div class="col-2 align-self-center p-3" id="logo">
        <img src="./assets/logo.jpg" alt="Logo" class="img-fluid rounded-4" />
      </div>
      <div class="col-8 align-self-center">place for messages</div>
      <div class="col-2 align-self-center" id="scanning">
        <div
          class="rounded-3"
          :class="['p-2', isScanning ? 'bg-success' : 'bg-danger']"
        >
          <button @click="toggleScanning" class="btn btn-primary">
            Skaner ON/OFF
          </button>
          <h3 class="text-white d-flex justify-content-center m-1">
            {{ isScanning ? 'ON' : 'OFF' }}
          </h3>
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
              <option>Inne</option>
            </select>
          </div>
          <div class="mb-3">
            <input
              type="text"
              v-model="value"
              placeholder="Wpisz wartość"
              class="form-control"
            />
          </div>
          <button @click="send" class="btn btn-primary">Skanuj ręcznie</button>
        </div>
        <div class="col-8" id="logs">
          <ul class="list-group mb-2" v-if="messages.length">
            <li
              v-for="(message, index) in messages.slice(0, 5)"
              :key="index"
              class="list-group-item mb-2 row"
            >
              <div class="d-flex">
                <div class="col-5">{{ message.scanned }}</div>
                <div class="col-32">
                  Start: {{ formatDate(message.scanDateTime) }}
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
              Czas całkowity dzisiaj: {{ worker.totalTimeMinutes }} minut
            </p>
            <ul class="list-group list-group-flush">
              <li
                v-for="(task, taskIndex) in worker.tasks"
                :key="taskIndex"
                class="list-group-item"
              >
                <div class="d-flex justify-content-between">
                  <div>{{ task.name }}</div>
                  <div>{{ task.timeMinutes }} minutes</div>
                  <div>{{ task.percentageOfTotalWork }}%</div>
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
import { defineComponent } from 'vue';
import { connect, disconnect } from './services/WebSocketService';
import restCalls from './services/RestCalls';
import { Message, Worker } from './types';

export default defineComponent({
  data() {
    return {
      messages: [] as Message[],
      type: '',
      value: '',
      workers: [] as Worker[],
      isScanning: true, // Start with green background
    };
  },
  methods: {
    handleMessage(message: Message) {
      // Przetwarzanie odebranego komunikatu
      console.log('Received message: ', message);
      this.messages.push(message);
    },
    toggleScanning() {
      this.isScanning = !this.isScanning;
      restCalls.toggleScanning();
    },
    send() {
      restCalls.addEntity(this.type, this.value).then((response) => {
        console.log('Manual scan response:', response);
        this.messages.push(response);
      });
    },
    fetchWorkerStatistics() {
      restCalls.getWorkerStatistics().then((data: Worker[]) => {
        this.workers = data;
      });
    },
    formatDate(dateTime: string) {
      const date = new Date(dateTime);
      return date.toLocaleTimeString('en-US', { hour12: false });
    },
  },
  created() {
    console.log('App created');
    connect(this.handleMessage);
    this.fetchWorkerStatistics();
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
</style>
