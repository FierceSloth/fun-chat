import type { IComponentChild } from '@/common/types/types';
import { Component } from '@/common/component';
import styles from './context-menu.module.scss';
import { Button } from '@/components/ui/button/button';
import { buttonMessages } from '@/common/constants/messages';

interface IProps extends IComponentChild {}

const animationDuration = 100;

export class ContextMenu extends Component {
  public editButton: Button;
  public deleteButton: Button;

  public messageId: string | null = null;

  constructor({ className = [] }: IProps, ...children: Component[]) {
    super({ className: [styles.contextMenu, ...className] }, ...children);

    this.editButton = new Button({ className: [styles.button], text: buttonMessages.edit });
    this.deleteButton = new Button({ className: [styles.button], text: buttonMessages.delete });

    this.append([this.editButton, this.deleteButton]);

    this.addListener('click', (event) => event.stopPropagation());
  }

  public setMessageId(id: string): void {
    this.messageId = id;
  }

  public open(): void {
    this.removeClass(styles.close);
    document.body.append(this.node);
    this.addClass(styles.open);

    setTimeout(() => {
      document.addEventListener('click', this.handleDocument);
      this.addListener('mouseleave', this.handleDocument);
    }, 0);
  }

  public close(): void {
    this.removeClass(styles.open);
    this.addClass(styles.close);
    this.messageId = null;

    setTimeout(() => {
      this.node.remove();
    }, animationDuration);

    document.removeEventListener('click', this.handleDocument);
    this.removeListener('mouseleave', this.handleDocument);
  }

  private handleDocument = (): void => {
    this.close();
  };
}
