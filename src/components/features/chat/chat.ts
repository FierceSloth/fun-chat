import type { IComponentChild } from '@/common/types/types';
import { Component } from '@/common/component';
import { Input } from '@/components/ui/input/input';
import { GlassCard } from '@/components/layout/glass-card/glass-card';
import { IconButton } from '@/components/ui/icon-button/icon-button';
import { inputMessages, textMessages } from '@/common/constants/messages';
import type { Message } from '@/components/features/message/message';

import sendIcon from '@assets/svg/send.svg';

import styles from './chat.module.scss';

interface IProps extends IComponentChild {}

export class Chat extends GlassCard {
  public inputField: Input;
  public sendButton: IconButton;

  public messagesContainer: Component;

  private contactLoginEl: Component;
  private contactStatusEl: Component;

  constructor({ className = [] }: IProps, ...children: Component[]) {
    super({ className: [styles.chat, ...className] }, ...children);

    this.contactLoginEl = new Component({ className: [styles.text, styles.contactLogin] });
    this.contactStatusEl = new Component({ className: [styles.text, styles.contactStatus] });
    const header = new Component({ className: styles.header }, this.contactLoginEl, this.contactStatusEl);

    this.messagesContainer = new Component({ className: styles.messagesContainer });

    this.inputField = new Input({ className: [styles.input], placeholder: inputMessages.messagePlaceholder });
    this.sendButton = new IconButton({ className: [styles.button], type: 'submit', attrs: { src: sendIcon } });
    const sendContainer = new Component(
      { tag: 'form', className: styles.sendContainer },
      this.inputField,
      this.sendButton
    );

    this.append([header, this.messagesContainer, sendContainer]);

    this.setDisabledForm(true);
  }

  public setChatContact(login: string, isLogined: boolean): void {
    this.inputField.setDisabled(false);

    this.contactLoginEl.setText(login);
    this.contactStatusEl.toggleClass(styles.online, isLogined);
    this.contactStatusEl.toggleClass(styles.offline, !isLogined);

    if (isLogined) {
      this.contactStatusEl.setText(textMessages.statusOnline);
    } else {
      this.contactStatusEl.setText(textMessages.statusOffline);
    }
  }

  public appendMessage(message: Message): void {
    this.messagesContainer.append(message);
    this.messageScrollTop();
  }

  public clearAllMessage(): void {
    this.messagesContainer.destroyChildren();
    this.messageScrollTop();
  }

  public messageScrollTop(): void {
    this.messagesContainer.node.scrollTop = this.messagesContainer.node.scrollHeight;
  }

  private setDisabledForm(isDisabled: boolean): void {
    this.inputField.setDisabled(isDisabled);
    this.sendButton.setDisabled(isDisabled);
  }
}
