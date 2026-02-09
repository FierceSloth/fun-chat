import { Notification } from '@/components/ui/notification/notification';
import type { IDefaultResponse, SocketEvents } from '@app-types/types';
import { appEmitter } from '@utils/emitter';
import { authService } from './auth';

const SERVER_URL = 'ws://127.0.0.1:4000';
const RECONNECT_DELAY = 3000;

class SocketService {
  private socket: WebSocket | null = null;
  private taskQueue: Array<{ type: SocketEvents; payload: unknown }> = [];

  private isRestoringSession = false;
  private notification = new Notification();

  /* ========================================================================== */
  /*                                Logic Methods                               */
  /* ========================================================================== */

  public connect(): void {
    if (this.socket && this.socket.readyState === WebSocket.OPEN) {
      return;
    }

    this.socket = new WebSocket(SERVER_URL);

    this.socket.addEventListener('open', this.onOpen);

    this.socket.addEventListener('message', this.onMessage);

    this.socket.addEventListener('error', this.onError);

    this.socket.addEventListener('close', this.onClose);
  }

  public send(type: SocketEvents, payload: unknown, requestId?: string): void {
    if (this.socket && this.socket.readyState === WebSocket.OPEN && !this.isRestoringSession) {
      const messages: IDefaultResponse = {
        id: requestId || String(Date.now() * Math.random()),
        type,
        payload,
      };

      this.socket.send(JSON.stringify(messages));
    } else {
      this.taskQueue.push({ type, payload });
    }
  }

  /* ========================================================================== */
  /*                                  Listeners                                 */
  /* ========================================================================== */

  private onOpen = (): void => {
    console.log('Connected to server');
    this.notification.hide();

    if (authService.isAuthorized()) {
      const login = authService.getUserLogin();
      const password = authService.getUserPassword();
      if (login && password) {
        this.isRestoringSession = true;

        this.socket?.send(
          JSON.stringify({
            id: String(Date.now() * Math.random()),
            type: 'USER_LOGIN',
            payload: { user: { login, password } },
          })
        );
      }
    } else {
      this.clearQueue();
    }
  };

  private onMessage = (event: MessageEvent): void => {
    try {
      const data: IDefaultResponse = JSON.parse(event.data);

      if (this.isRestoringSession && data.type === 'USER_LOGIN') {
        this.isRestoringSession = false;
        this.clearQueue();
      }

      if (typeof data.payload === 'object' && data.payload !== null) {
        appEmitter.emit(data.type, { ...data.payload, responseId: data.id });
      } else {
        appEmitter.emit(data.type, data.payload);
      }
    } catch (error) {
      console.error('Failed to parse message:', error);
    }
  };

  private onClose = (): void => {
    this.notification.show();
    this.socket = null;
    this.isRestoringSession = false;

    setTimeout(() => {
      this.connect();
    }, RECONNECT_DELAY);
  };

  private onError = (error: unknown): void => {
    console.error('Socket error:', error);
  };

  /* ========================================================================== */
  /*                                Utils Methods                               */
  /* ========================================================================== */

  private clearQueue(): void {
    while (this.taskQueue.length > 0) {
      const task = this.taskQueue.shift();
      if (task) this.send(task.type, task.payload);
    }
  }
}

export const webSocketService = new SocketService();
