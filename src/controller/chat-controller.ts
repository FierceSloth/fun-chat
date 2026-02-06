import type { IContact, IMessageRequest } from '@/common/types/types';
import { chatEmitter } from '@/common/utils/emitter';
import type { Chat } from '@/components/features/chat/chat';
import { webSocketService } from '@/service/socket';

export class ChatController {
  private view: Chat;

  private currentContact: IContact = {
    login: null,
    isLogined: false,
  };

  constructor(view: Chat) {
    this.view = view;

    this.initListeners();
  }

  /* ========================================================================== */
  /*                               Destroy Method                               */
  /* ========================================================================== */

  public destroy(): void {
    chatEmitter.off('chat:open', this.onChatOpen);
  }

  /* ========================================================================== */
  /*                               Initialization                               */
  /* ========================================================================== */

  private initSocketListeners(): void {
    // TODO: subscribe to events
  }

  private initListeners(): void {
    chatEmitter.on<IContact>('chat:open', this.onChatOpen);

    this.view.sendButton.addListener('click', this.onSendMessage);
    this.view.inputField.addListener('input', this.onInputValidate);
  }

  /* ========================================================================== */
  /*                                  Listeners                                 */
  /* ========================================================================== */

  private onChatOpen = (contactData: IContact): void => {
    const { login, isLogined } = contactData;
    console.log(`open chat with: ${login}`);

    if (login) {
      this.view.setChatContact(login, isLogined);
      this.currentContact = contactData;
    }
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
}
