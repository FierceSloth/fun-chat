import type { IDefaultResponse, SocketEvents } from '@app-types/types';
import { appEmitter } from '@utils/emitter';

const SERVER_URL = 'ws://127.0.0.1:4000';
const RECONNECT_DELAY = 3000;

class SocketService {
  private socket: WebSocket | null = null;

  public connect(): void {
    if (this.socket && this.socket.readyState === WebSocket.OPEN) {
      return;
    }

    this.socket = new WebSocket(SERVER_URL);

    this.socket.addEventListener('open', () => {
      console.warn('Connected to server');
    });

    this.socket.addEventListener('message', (event: MessageEvent) => {
      try {
        const data: IDefaultResponse = JSON.parse(event.data);

        appEmitter.emit(data.type, data.payload);
      } catch (error) {
        console.error('Failed to parse message:', error);
      }
    });

    this.socket.addEventListener('error', (error) => {
      console.error('Socket error:', error);
    });

    this.socket.addEventListener('close', () => {
      console.warn('Connection closed. Reconnecting...');
      this.socket = null;

      setTimeout(() => {
        this.connect();
      }, RECONNECT_DELAY);
    });
  }

  public send(type: SocketEvents, payload: unknown): void {
    if (this.socket && this.socket.readyState === WebSocket.OPEN) {
      const messages: IDefaultResponse = {
        id: String(Date.now() * Math.random()),
        type,
        payload,
      };

      this.socket.send(JSON.stringify(messages));
    } else {
      console.error('Socket is not connected.');
    }
  }
}

export const webSocketService = new SocketService();
