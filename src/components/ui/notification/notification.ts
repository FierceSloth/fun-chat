import { Component } from '@/common/component';
import styles from './notification.module.scss';
import { notificationMessage } from '@/common/constants/messages';

export class Notification extends Component {
  constructor() {
    super({
      className: [styles.notification, styles.hidden],
      text: notificationMessage.error,
    });

    document.body.append(this.node);
    this.hide();
  }

  public show(): void {
    this.removeClass(styles.hidden);
  }

  public hide(): void {
    this.addClass(styles.hidden);
  }
}
