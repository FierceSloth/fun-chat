import type { IComponentChild } from '@/common/types/types';
import { Component } from '@/common/component';
import styles from './message.module.scss';
import { userMessageStatus } from '@/common/constants/messages';

interface IProps extends IComponentChild {
  messageAttrs: {
    isMine: boolean;
    from: string;
    text: string;
    datetime: number;
    status: {
      isDelivered: boolean;
      isReaded: boolean;
      isEdited: boolean;
    };
  };
}

export class Message extends Component {
  private props: IProps['messageAttrs'];

  constructor({ className = [], messageAttrs: messageAttributes }: IProps, ...children: Component[]) {
    super({ className: [styles.message, ...className] }, ...children);
    this.props = messageAttributes;

    this.addClass(this.props.isMine ? styles.outgoing : styles.incoming);

    this.renderMessage();
  }

  /* ========================================================================== */
  /*                               Destroy Method                               */
  /* ========================================================================== */

  public destroy(): void {
    const animationDuration = 400;
    this.addClass(styles.deleted);

    setTimeout(() => {
      this.node.remove();
    }, animationDuration);
  }

  /* ========================================================================== */
  /*                               Public Methods                               */
  /* ========================================================================== */

  public updateContent(newText: string): void {
    this.props.text = newText;
    this.props.status.isEdited = true;

    this.renderMessage();
  }

  public getText(): string {
    return this.props.text;
  }

  /* ========================================================================== */
  /*                                Build Methods                               */
  /* ========================================================================== */

  private renderMessage(): void {
    this.destroyChildren();

    if (!this.props.isMine) {
      const sender = this.buildSender();
      this.append(sender);
    }
    const info = this.buildInfo();
    const content = this.buildContent();

    this.append([content, info]);
  }

  private buildSender(): Component {
    const senderElement = new Component({
      tag: 'span',
      className: styles.sender,
      text: this.props.from,
    });
    return senderElement;
  }

  private buildInfo(): Component {
    const { datetime, status, isMine } = this.props;

    const header = new Component({ className: styles.header });

    /* ========================================================================== */
    /*                                    Time                                    */
    /* ========================================================================== */

    const formattedTime = this.getDateText(datetime);

    const timeElement = new Component({
      tag: 'span',
      className: styles.time,
      text: formattedTime,
    });

    /* ========================================================================== */
    /*                                 Info Group                                 */
    /* ========================================================================== */

    const infoGroup = new Component({ className: styles.infoGroup });

    if (status.isEdited) {
      const editedLabel = this.buildEditedLabel();
      infoGroup.append(editedLabel);
    }

    if (isMine) {
      const statusElement = new Component({
        tag: 'span',
        className: styles.statusIcon,
        text: this.getStatusText(status),
      });
      infoGroup.append(statusElement);
    }

    header.append([timeElement, infoGroup]);

    return header;
  }

  private buildContent(): Component {
    return new Component({
      tag: 'div',
      className: styles.content,
      text: this.props.text,
    });
  }

  private buildEditedLabel(): Component {
    const editedLabel = new Component({
      tag: 'span',
      className: styles.edited,
      text: userMessageStatus.edited,
    });
    return editedLabel;
  }

  /* ========================================================================== */
  /*                                Utils Methods                               */
  /* ========================================================================== */

  private getStatusText(status: IProps['messageAttrs']['status']): string {
    if (status.isReaded) return '✓✓';
    if (status.isDelivered) return '✓';
    return '✕';
  }

  private getDateText(datetime: number): string {
    const date = new Date(datetime);
    const now = new Date();

    const isToday = date.getFullYear() === now.getFullYear() && date.getMonth() === now.getMonth();

    let formatted;

    formatted = isToday
      ? date.toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        })
      : date.toLocaleString([], {
          day: 'numeric',
          month: 'long',
          hour: '2-digit',
          minute: '2-digit',
        });

    return formatted;
  }
}
