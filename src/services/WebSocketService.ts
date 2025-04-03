import { Client, Message } from '@stomp/stompjs';
import SockJS from 'sockjs-client';
import config from '../config';

let stompClient: Client;

export function connect(handleMessage: (message: any) => void) {
  const socket = new SockJS(`${config.websocketUrl}/ws`);
  stompClient = new Client({
    webSocketFactory: () => socket,
    reconnectDelay: 5000,
    onConnect: () => {
      console.log('WebSocket connection opened');
      stompClient.subscribe('/topic/scans', (message: Message) => {
        const data = JSON.parse(message.body);
        console.log('WebSocket message received:', data);
        handleMessage(data);
      });
    },
    onStompError: (frame) => {
      console.error('Broker reported error: ' + frame.headers['message']);
      console.error('Additional details: ' + frame.body);
    },
  });

  stompClient.activate();
}

export function disconnect() {
  if (stompClient) {
    stompClient.deactivate();
  }
}

export const sendMessage = (message: string) => {
  if (stompClient && stompClient.connected) {
    console.log('Sending message: ', message);
    stompClient.publish({
      destination: '/app/send',
      body: JSON.stringify({ text: message }),
    });
  }
};
