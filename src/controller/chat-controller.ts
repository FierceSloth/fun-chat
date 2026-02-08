import type {
  IContact,
  IDeleteResponse,
  IEditResponse,
  IHistoryResponse,
  IMessageData,
  IMessageResponse,
} from '@/common/types/types';
import type { Chat } from '@/components/features/chat/chat';

import { appEmitter, chatEmitter } from '@/common/utils/emitter';
import { webSocketService } from '@/service/socket';

import { Message } from '@/components/features/message/message';
import { authService } from '@/service/auth';

export class ChatController {
  private view: Chat;

  private currentContact: IContact = {
    login: null,
    isLogined: false,
  };

  private editingMessageId: string | null = null;

  constructor(view: Chat) {
    this.view = view;

    this.initListeners();
    this.initSocketListeners();
  }

  /* ========================================================================== */
  /*                               Destroy Method                               */
  /* ========================================================================== */

  public destroy(): void {
    chatEmitter.off('chat:open', this.onChatOpen);

    appEmitter.off('MSG_SEND', this.onMessageReceive);
    appEmitter.off('MSG_FROM_USER', this.onHistoryReceive);

    appEmitter.off('MSG_DELETE', this.onMessageDelete);
  }

  /* ========================================================================== */
  /*                               Initialization                               */
  /* ========================================================================== */

  private initListeners(): void {
    chatEmitter.on<IContact>('chat:open', this.onChatOpen);

    this.view.sendButton.addListener('click', this.onSendMessage);
    this.view.inputField.addListener('input', this.onInputValidate);

    this.view.contextMenu.editButton.addListener('click', this.onEditClick);
    this.view.contextMenu.deleteButton.addListener('click', this.onDeleteClick);
  }

  private initSocketListeners(): void {
    appEmitter.on<IMessageResponse['payload']>('MSG_SEND', this.onMessageReceive);
    appEmitter.on<IHistoryResponse['payload']>('MSG_FROM_USER', this.onHistoryReceive);

    appEmitter.on<IDeleteResponse['payload']>('MSG_DELETE', this.onMessageDelete);
    appEmitter.on<IEditResponse['payload']>('MSG_EDIT', this.onMessageEdit);
  }

  /* ========================================================================== */
  /*                                  Listeners                                 */
  /* ========================================================================== */

  private onChatOpen = (contactData: IContact): void => {
    const { login, isLogined } = contactData;
    if (!login || this.currentContact.login === login) return;

    this.currentContact = contactData;

    this.view.setChatContact(login, isLogined);
    this.view.clearAllMessage();

    webSocketService.send('MSG_FROM_USER', {
      user: {
        login,
      },
    });
  };

  private onSendMessage = (event: Event): void => {
    event.preventDefault();

    const messageText = this.view.inputField.getValue();
    if (!messageText || !this.currentContact.login) return;

    if (this.editingMessageId) {
      webSocketService.send('MSG_EDIT', {
        message: {
          id: this.editingMessageId,
          text: messageText,
        },
      });

      this.editingMessageId = null;
    } else {
      webSocketService.send('MSG_SEND', {
        message: {
          to: this.currentContact.login,
          text: messageText,
        },
      });
    }

    this.view.inputField.setValue('');
    this.view.sendButton.setDisabled(true);
  };

  private onInputValidate = (): void => {
    const value = this.view.inputField.getValue();
    const isEmpty = value.length <= 0;

    this.view.sendButton.setDisabled(isEmpty);
  };

  private onDeleteClick = (): void => {
    const messageId = this.view.contextMenu.messageId;
    if (!messageId) return;

    webSocketService.send('MSG_DELETE', {
      message: {
        id: messageId,
      },
    });
    this.view.contextMenu.close();
  };

  private onEditClick = (): void => {
    const messageId = this.view.contextMenu.messageId;
    if (!messageId) return;

    const messageText = this.view.getMessageText(messageId);
    if (!messageText) return;

    this.view.inputField.setValue(messageText);
    this.editingMessageId = messageId;

    this.view.contextMenu.close();
  };

  /* ========================================================================== */
  /*                              Socket Listeners                              */
  /* ========================================================================== */

  private onMessageReceive = (payload: IMessageResponse['payload']): void => {
    const messageData = payload.message;

    const isFromCurrent = messageData.from === this.currentContact.login;
    const isToCurrent = messageData.to === this.currentContact.login;

    if (isFromCurrent || isToCurrent) {
      this.renderMessage(messageData);
    }
  };

  private onHistoryReceive = (payload: IHistoryResponse['payload']): void => {
    const messages = payload.messages;
    messages.forEach((message) => {
      this.renderMessage(message, false);
    });
    this.view.messageScrollTop();
  };

  private onMessageDelete = (payload: IDeleteResponse['payload']): void => {
    this.view.deleteMessage(payload.message.id);
  };

  private onMessageEdit = (payload: IEditResponse['payload']): void => {
    this.view.editMessage(payload.message.id, payload.message.text);
  };

  /* ========================================================================== */
  /*                                Utils Methods                               */
  /* ========================================================================== */

  private renderMessage(messageData: IMessageData, shouldScroll = true): void {
    const isMine = messageData.from === authService.getUserLogin();

    const messageElement = new Message({
      messageAttrs: {
        isMine,
        ...messageData,
      },
    });

    this.view.appendMessage(messageElement, messageData.id, isMine);

    if (shouldScroll) {
      this.view.messageScrollTop();
    }
  }
}
