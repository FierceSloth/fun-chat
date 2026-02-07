import type { IComponentChild } from '@/common/types/types';
import { Component } from '@/common/component';
import { Input } from '@/components/ui/input/input';
import { GlassCard } from '@/components/layout/glass-card/glass-card';
import { IconButton } from '@/components/ui/icon-button/icon-button';
import { inputMessages, textMessages } from '@/common/constants/messages';
import type { Message } from '@/components/features/message/message';
import { ContextMenu } from '@/components/features/context-menu/context-menu';

import sendIcon from '@assets/svg/send.svg';

import styles from './chat.module.scss';

interface IProps extends IComponentChild {}

export class Chat extends GlassCard {
  public messages: Map<string, Message> = new Map();

  public inputField: Input;
  public sendButton: IconButton;

  public messagesContainer: Component;

  private contactLoginEl: Component;
  private contactStatusEl: Component;

  private contextMenu: ContextMenu;

  constructor({ className = [] }: IProps, ...children: Component[]) {
    super({ className: [styles.chat, ...className] }, ...children);
    this.contextMenu = new ContextMenu({});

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

  public appendMessage(message: Message, id: string, isMine: boolean): void {
    this.messagesContainer.append(message);
    this.messages.set(id, message);

    if (isMine) {
      message.addListener('contextmenu', (event) => {
        event.preventDefault();

        this.contextMenu.open();
        this.contextMenu.setMessageId(id);

        this.contextMenu.node.style.left = `${event.clientX}px`;
        this.contextMenu.node.style.top = `${event.clientY}px`;
      });

      message.addListener('mouseleave', (event: MouseEvent) => {
        const target = event.relatedTarget as Node;
        if (this.contextMenu.node.contains(target)) {
          return;
        }

        this.contextMenu.close();
      });
    }
  }

  public clearAllMessage(): void {
    this.messagesContainer.destroyChildren();
    this.messages.clear();
    this.contextMenu.close();

    this.messageScrollTop();
  }

  public deleteMessage(id: string): void {
    const message = this.messages.get(id);

    if (message) {
      message.destroy();
      this.messages.delete(id);
    }
  }

  public messageScrollTop(): void {
    this.messagesContainer.node.scrollTop = this.messagesContainer.node.scrollHeight;
  }

  private setDisabledForm(isDisabled: boolean): void {
    this.inputField.setDisabled(isDisabled);
    this.sendButton.setDisabled(isDisabled);
  }
}
