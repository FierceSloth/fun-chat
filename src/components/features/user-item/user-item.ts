import type { IComponentChild } from '@/common/types/types';
import { Component } from '@/common/component';

import styles from './user-item.module.scss';
import { textMessages } from '@/common/constants/messages';

interface IProps extends IComponentChild {
  login: string;
  isLogined: boolean;
}

export class UserItem extends Component {
  public login: string;
  public isLogined: boolean;

  private statusEl: Component;

  constructor({ className = [], login, isLogined }: IProps) {
    super({ className: [styles.userItem, 'userItem', ...className] });

    this.login = login;
    this.isLogined = isLogined;

    const avatar = new Component({ className: styles.avatar });

    const loginElement = new Component({ className: styles.login, text: login });
    this.statusEl = new Component({ className: styles.status });

    this.setStatus(isLogined);

    const userInfoContainer = new Component({ className: styles.userInfoContainer }, loginElement, this.statusEl);

    this.append([avatar, userInfoContainer]);
  }

  public setStatus(isLogined: boolean): void {
    this.isLogined = isLogined;

    if (isLogined) {
      this.statusEl.removeClass(styles.offline);
      this.statusEl.setText(textMessages.statusOnline);
      this.statusEl.addClass(styles.online);
    } else {
      this.statusEl.removeClass(styles.online);
      this.statusEl.setText(textMessages.statusOffline);
      this.statusEl.addClass(styles.offline);
    }
  }

  public setActive(isActive: boolean): void {
    if (isActive) {
      this.addClass(styles.active);
    } else {
      this.removeClass(styles.active);
    }
  }
}
