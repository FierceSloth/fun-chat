import type { IComponentChild } from '@/common/types/types';
import { Component } from '@/common/component';

import { defualtUserName, imageAlts, pageTitleMessages } from '@/common/constants/messages';
import { IconButton } from '@/components/ui/icon-button/icon-button';

import aboutIcon from '@assets/svg/about.svg';
import logoutIcon from '@assets/svg/logout.svg';

import styles from './header.module.scss';
import { authService } from '@/service/auth';
import { GlassCard } from '../glass-card/glass-card';

interface IProps extends IComponentChild {}

const aboutButtonAttributes = {
  alt: imageAlts.about,
  src: aboutIcon,
};
const logoutButtonAttributes = {
  alt: imageAlts.logout,
  src: logoutIcon,
};

export class Header extends GlassCard {
  public readonly aboutButton: IconButton;
  public readonly logoutButton: IconButton;
  private userNameEl: Component;

  constructor({ className = [] }: IProps, ...children: Component[]) {
    super({ tag: 'header', className: [styles.header, ...className] }, ...children);

    const user = authService.getUserLogin() || defualtUserName;
    this.userNameEl = new Component({ className: [styles.text] });
    this.updateUserName(user);

    const title = new Component({ tag: 'h2', className: [styles.text, styles.title], text: pageTitleMessages.main });

    this.aboutButton = new IconButton({ className: [styles.iconButton], attrs: aboutButtonAttributes });
    this.logoutButton = new IconButton({ className: [styles.iconButton], attrs: logoutButtonAttributes });
    const buttonContainer = new Component({ className: styles.buttonContainer }, this.aboutButton, this.logoutButton);

    this.append([this.userNameEl, title, buttonContainer]);
  }

  private updateUserName(name: string): void {
    this.userNameEl.destroyChildren();

    const label = new Component({ tag: 'span', className: styles.userLabel, text: 'User: ' });
    const nameText = new Component({ tag: 'span', text: name });

    this.userNameEl.append([label, nameText]);
  }
}
