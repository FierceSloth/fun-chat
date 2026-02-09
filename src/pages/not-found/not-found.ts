import { GlassCard } from '@/components/layout/glass-card/glass-card';
import { Component } from '@common/component';

import styles from './not-found.module.scss';
import { notFoundPageMessages, pageTitleMessages } from '@/common/constants/messages';

export class NotFound {
  private container: Component;

  constructor(container: Component) {
    this.container = container;
  }

  public render(): void {
    const card = new GlassCard({ className: [styles.card] });

    const title = new Component({ tag: 'h1', className: styles.title, text: pageTitleMessages.notFound });
    const subtitle = new Component({ tag: 'p', className: styles.text, text: notFoundPageMessages.subtitle });

    const link = new Component({
      tag: 'a',
      className: styles.link,
      text: notFoundPageMessages.button,
      attrs: { href: '/' },
    });

    card.append([title, subtitle, link]);
    this.container.append(card);
  }

  public destroy(): void {}
}
