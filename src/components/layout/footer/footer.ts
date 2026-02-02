import type { IComponentChild } from '@/common/types/types';
import { Component } from '@/common/component';

import styles from './footer.module.scss';
import { GlassCard } from '../glass-card/glass-card';
import { footerMessages } from '@/common/constants/messages';

interface IProps extends IComponentChild {}

const githunLinkAttributes = {
  href: 'https://github.com/FierceSloth',
  target: '_blank',
};

export class Footer extends GlassCard {
  private rssSchoolLink: Component;
  private githubLink: Component;
  private year: Component;

  constructor({ className = [] }: IProps, ...children: Component[]) {
    super({ tag: 'footer', className: [styles.footer, ...className] }, ...children);

    this.rssSchoolLink = new Component({ className: styles.text, text: footerMessages.rssLink });

    this.githubLink = new Component({
      tag: 'a',
      className: [styles.text, styles.link],
      attrs: githunLinkAttributes,
      text: footerMessages.githubLink,
    });

    this.year = new Component({ className: styles.text, text: footerMessages.year });

    this.append([this.rssSchoolLink, this.githubLink, this.year]);
  }
}
