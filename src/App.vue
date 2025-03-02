<template>
  <div id="app">
    <div>
      <button @click="toggleScanning">Toggle Scanning</button>
    </div>
    <div>
      <select v-model="type">
        <option disabled value="">Wybierz typ</option>
        <option>Zadanie</option>
        <option>Pracownik</option>
        <option>Inne</option>
      </select>
      <span>:</span>
      <input type="text" v-model="value" placeholder="Wpisz wartość" />
      <button @click="send">Wyślij</button>
    </div>
    <div>type:{{ type }}:{{ value }}</div>
    <h1>Wiadomości z WebSocket:</h1>
    <div class="message-section">
      <ul class="message-list">
        <li
          v-for="(message, index) in messages"
          :key="index"
          class="message-item"
        >
          <div>
            <span class="message-scanned">Scanned: {{ message.scanned }}</span>
            <span class="message-scanDateTime">
              Scan DateTime: {{ message.scanDateTime }}
            </span>
          </div>
        </li>
      </ul>
    </div>
    <h1>Worker Statistics</h1>
    <div class="worker-section" v-for="(worker, index) in workers" :key="index">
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
    };
  },
  methods: {
    handleMessage(message: Message) {
      // Przetwarzanie odebranego komunikatu
      console.log('Received message: ', message);
      this.messages.push(message);
    },
    toggleScanning() {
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

.message-list {
  list-style-type: none;
  padding: 0;
}

.message-item {
  background-color: #f9f9f9;
  padding: 10px;
  border-radius: 5px;
  margin-bottom: 10px;
}

.message-scanned,
.message-scanDateTime {
  display: block;
  margin-bottom: 5px;
}

.worker-section {
  border: 1px solid #ccc;
  padding: 20px;
  margin: 20px 0;
  border-radius: 8px;
  background-color: #f0f8ff;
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
  margin-bottom: 10px;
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
