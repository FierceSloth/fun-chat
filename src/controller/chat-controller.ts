import type { IContact, IMessageData, IMessageRequest, IMessageResponse } from '@/common/types/types';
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
  }

  /* ========================================================================== */
  /*                               Initialization                               */
  /* ========================================================================== */

  private initListeners(): void {
    chatEmitter.on<IContact>('chat:open', this.onChatOpen);

    this.view.sendButton.addListener('click', this.onSendMessage);
    this.view.inputField.addListener('input', this.onInputValidate);
  }

  private initSocketListeners(): void {
    appEmitter.on<IMessageResponse['payload']>('MSG_SEND', this.onMessageReceive);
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
  };

  private onSendMessage = (event: Event): void => {
    event.preventDefault();

    const messageText = this.view.inputField.getValue();

    if (!messageText || !this.currentContact.login) return;

    const payload: IMessageRequest['payload'] = {
      message: {
        to: this.currentContact.login,
        text: messageText,
      },
    };

    webSocketService.send('MSG_SEND', payload);

    this.view.inputField.setValue('');
    this.view.sendButton.setDisabled(true);
  };

  private onInputValidate = (): void => {
    const value = this.view.inputField.getValue();
    const isEmpty = value.length <= 0;

    this.view.sendButton.setDisabled(isEmpty);
    console.log(isEmpty);
  };

  private onMessageReceive = (payload: IMessageResponse['payload']): void => {
    const messageData = payload.message;

    const isFromCurrent = messageData.from === this.currentContact.login;
    const isToCurrent = messageData.to === this.currentContact.login;

    if (isFromCurrent || isToCurrent) {
      this.renderMessage(messageData);
    }
  };

  /* ========================================================================== */
  /*                                Utils Methods                               */
  /* ========================================================================== */

  private renderMessage(messageData: IMessageData): void {
    const isMine = messageData.from === authService.getUserLogin();

    const messageElement = new Message({
      messageAttrs: {
        isMine,
        ...messageData,
      },
    });

    this.view.appendMessage(messageElement);
    this.view.messageScrollTop();
  }
}
