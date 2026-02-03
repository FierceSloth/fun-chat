import { Component } from '@common/component';
import { Header } from '@/components/layout/header/header';
import { Footer } from '@/components/layout/footer/footer';
import { GlassCard } from '@/components/layout/glass-card/glass-card';
// import { UserItem } from '@/components/features/user-item/user-item';

import styles from './main-page.module.scss';

export class MainPage {
  public header!: Header;
  public sidebar!: GlassCard;
  public chat!: GlassCard;
  public footer!: Footer;

  private container: Component;

  constructor(container: Component) {
    this.container = container;
  }

  public render(): void {
    this.header = new Header({ className: [styles.header] });

    this.sidebar = new GlassCard({ className: [styles.sidebar] }); // ? Temporary

    // for (let i = 0; i < 5; i += 1) {
    //   this.sidebar.append(new UserItem({ login: 'FierceSloth', isLogined: true }));
    // }
    // for (let i = 0; i < 5; i += 1) {
    //   this.sidebar.append(new UserItem({ login: 'FierceSloth', isLogined: false }));
    // }

    this.chat = new GlassCard({ className: [styles.chat] }); // ? Temporary

    const mainContent = new Component({ className: styles.mainContent }, this.sidebar, this.chat);

    this.footer = new Footer({ className: [styles.footer] });

    const pageContainer = new Component(
      { tag: 'main', className: ['pageContainer', styles.pageContainer] },
      this.header,
      mainContent,
      this.footer
    );
    this.container.append(pageContainer);
  }

  public destroy(): void {}
}
