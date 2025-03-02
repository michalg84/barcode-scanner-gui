<template>
  <div id="app">
    <div class="header">
      <img src="./assets/logo.jpg" alt="Logo" class="logo" />
      <div class="control-section">
        <select v-model="type">
          <option disabled value="">Wybierz typ</option>
          <option>Zadanie</option>
          <option>Pracownik</option>
          <option>Inne</option>
        </select>
        <input type="text" v-model="value" placeholder="Wpisz wartość" />
        <button @click="send">Wyślij</button>
      </div>
      <div class="message-section-header">
        <h2>Logs</h2>
        <ul class="message-list-header">
          <li
            v-for="(message, index) in messages.slice(0, 5)"
            :key="index"
            class="message-item-header"
          >
            <div>
              <span class="message-scanned">{{ message.scanned }}</span>
              <span class="message-scanDateTime">
                Start: {{ formatDate(message.scanDateTime) }}
              </span>
            </div>
          </li>
        </ul>
      </div>
      <div
        :class="[
          'scanner-toggle',
          {
            'control-section-green': isScanning,
            'control-section-red': !isScanning,
          },
        ]"
      >
        <button @click="toggleScanning">Skaner ON/OFF</button>
        <div class="scanning-status">{{ isScanning ? 'ON' : 'OFF' }}</div>
      </div>
    </div>
    <h1>Worker Statistics</h1>
    <div class="worker-statistics">
      <div
        class="worker-section"
        v-for="(worker, index) in workers"
        :key="index"
      >
        <h2 class="worker-name">{{ worker.name }}</h2>
        <p class="worker-time">
          Total Time: {{ worker.totalTimeMinutes }} minutes
        </p>
        <ul class="task-list">
          <li v-for="(task, taskIndex) in worker.tasks" :key="taskIndex">
            <div class="task-item">
              <span class="task-name">{{ task.name }}</span>
              <span class="task-time">{{ task.timeMinutes }} minutes</span>
              <span class="task-percentage">
                {{ task.percentageOfTotalWork }}%
              </span>
            </div>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import { connect, disconnect } from './services/WebSocketService';
import restCalls from './services/RestCalls';
import { Message, Task, Worker } from './types'; // Adjust the import path as necessary

export default defineComponent({
  data() {
    return {
      messages: [] as Message[],
      type: '',
      options: [
        { text: 'Zadanie', value: 'Zadanie' },
        { text: 'Pracownik', value: 'Pracownik' },
        { text: 'Inne', value: 'Inne' },
      ],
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

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
}

.header {
  display: grid;
  grid-template-columns: auto 1fr auto auto;
  align-items: center;
  gap: 20px;
  padding: 20px;
  border: 1px solid #ccc;
  border-radius: 8px;
  background-color: #f0f8ff;
  margin-bottom: 20px;
}

.logo {
  width: 100px;
  height: auto;
}

.control-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.control-section select,
.control-section input,
.control-section button {
  margin: 10px 0;
  padding: 10px;
  border-radius: 5px;
  border: 1px solid #ccc;
}

.message-section-header {
  display: flex;
  flex-direction: column;
  align-items: center;
  max-height: 100px;
  overflow-y: auto;
  font-size: 0.8em;
}

.message-list-header {
  list-style-type: none;
  padding: 0;
  margin: 0;
}

.message-item-header {
  background-color: #f9f9f9;
  padding: 5px;
  border-radius: 5px;
  margin-bottom: 5px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.message-scanned,
.message-scanDateTime {
  display: inline-block;
  margin-right: 10px;
}

.scanner-toggle {
  display: flex;
  align-items: center;
}

.control-section-green {
  background-color: #d4edda;
}

.control-section-red {
  background-color: #f8d7da;
}

.scanning-status {
  margin-left: 10px;
  font-weight: bold;
  color: #2c3e50;
  padding: 5px;
}

.message-section {
  border: 1px solid #ccc;
  padding: 20px;
  margin: 20px 0;
  border-radius: 8px;
  background-color: #f0f8ff;
  max-height: 200px;
  overflow-y: auto;
}

.worker-statistics {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  justify-content: center;
}

.worker-section {
  border: 1px solid #ccc;
  padding: 20px;
  border-radius: 8px;
  background-color: #f0f8ff;
  flex: 1 1 calc(50% - 40px);
  /* Adjust width and gap */
  box-sizing: border-box;
}

.worker-name {
  font-size: 24px;
  font-weight: bold;
  margin-bottom: 10px;
  color: #2e8b57;
}

.worker-time {
  font-size: 18px;
  margin-bottom: 10px;
  color: #4682b4;
}

.task-list {
  list-style-type: none;
  padding: 0;
}

.task-list li {
  margin-bottom: 1px;
}

.task-item {
  background-color: #e6e6fa;
  padding: 10px;
  border-radius: 5px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.task-name {
  font-weight: bold;
  color: #8a2be2;
}

.task-time {
  color: #555;
}

.task-percentage {
  color: #888;
}
</style>
