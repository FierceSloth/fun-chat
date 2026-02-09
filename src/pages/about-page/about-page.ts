import { aboutPageMessages } from '@/common/constants/messages';
import { Component } from '@common/component';
import { GlassCard } from '@/components/layout/glass-card/glass-card';
import { Button } from '@/components/ui/button/button';
import { appEmitter } from '@/common/utils/emitter';
import { PagePath } from '@/common/enums/enums';

import styles from './about-page.module.scss';

export class AboutPage {
  private container: Component;

  constructor(container: Component) {
    this.container = container;
  }

  public render(): void {
    const card = new GlassCard({ className: [styles.card] });

    const title = new Component({ tag: 'h1', className: styles.title, text: aboutPageMessages.title });
    const description = new Component({ tag: 'p', className: styles.description, text: aboutPageMessages.description });

    const featuresContainer = new Component({ className: styles.featuresList });
    aboutPageMessages.features.forEach((feat) => {
      const tag = new Component({ className: styles.featureTag, text: feat });
      featuresContainer.append(tag);
    });

    const footer = new Component({ className: styles.footer });

    const authorLink = new Component({
      tag: 'a',
      className: styles.link,
      text: 'My GitHub',
      attrs: { href: 'https://github.com/FierceSloth', target: '_blank' },
    });

    const schoolLink = new Component({
      tag: 'a',
      className: styles.link,
      text: aboutPageMessages.school,
      attrs: { href: 'https://rs.school/', target: '_blank' },
    });

    footer.append([new Component({ tag: 'span', text: aboutPageMessages.author + ' ' }, authorLink), schoolLink]);

    const backButton = new Button({
      className: [styles.backButton],
      text: aboutPageMessages.backButton,
      onClick: (): void => {
        appEmitter.emit('router:navigate', PagePath.MAIN);
      },
    });

    card.append([title, description, featuresContainer, footer, backButton]);
    this.container.append(card);
  }

  public destroy(): void {}
}
