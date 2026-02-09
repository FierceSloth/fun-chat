import type { IComponentChild } from '@/common/types/types';
import { Component } from '@/common/component';

import styles from './user-item.module.scss';
import { StatusMessages } from '@/common/enums/enums';

interface IProps extends IComponentChild {
  login: string;
  isLogined: boolean;
}

export class UserItem extends Component {
  public login: string;
  public isLogined: boolean;

  private statusEl: Component;
  private counterEl: Component;

  private unreadCount: number = 0;

  constructor({ className = [], login, isLogined }: IProps) {
    super({ className: [styles.userItem, 'userItem', ...className] });

    this.login = login;
    this.isLogined = isLogined;

    const avatar = new Component({ className: styles.avatar });

    const loginElement = new Component({ className: styles.login, text: login });
    this.statusEl = new Component({ className: styles.status });

    const userInfoContainer = new Component({ className: styles.userInfoContainer }, loginElement, this.statusEl);

    this.counterEl = new Component({ className: [styles.counter, styles.hide], text: '1' });

    this.append([avatar, userInfoContainer, this.counterEl]);
    this.setStatus(isLogined);
  }

  public setUnreadCounter(count?: number): void {
    if (count === undefined) {
      this.unreadCount += 1;
    } else {
      this.unreadCount = count;
    }
    this.updateCounterUi();
  }

  public decrementUnreadCounter(): void {
    if (this.unreadCount > 0) {
      this.unreadCount -= 1;
      this.updateCounterUi();
    }
  }

  public setStatus(isLogined: boolean): void {
    this.isLogined = isLogined;

    this.statusEl.toggleClass(styles.online, isLogined);
    this.statusEl.toggleClass(styles.offline, !isLogined);

    if (isLogined) {
      this.statusEl.setText(`● ${StatusMessages.StatusOnline}`);
    } else {
      this.statusEl.setText(`● ${StatusMessages.StatusOffline}`);
    }
  }

  public setActive(isActive: boolean): void {
    if (isActive) {
      this.addClass(styles.active);
    } else {
      this.removeClass(styles.active);
    }
  }

  private updateCounterUi(): void {
    if (this.unreadCount > 0) {
      this.counterEl.removeClass(styles.hide);
      this.counterEl.setText(String(this.unreadCount));
    } else {
      this.counterEl.addClass(styles.hide);
    }
  }
}
