import { Component } from '@common/component';
import { Header } from '@/components/layout/header/header';
import { Footer } from '@/components/layout/footer/footer';
import { GlassCard } from '@/components/layout/glass-card/glass-card';
import { UserList } from '@/components/features/user-list/user-list';

import styles from './main-page.module.scss';
import { UserListController } from '@/controller/user-list-controller';

export class MainPage {
  public header!: Header;
  public userList!: UserList;
  public chat!: GlassCard;
  public footer!: Footer;

  private container: Component;
  private controller: UserListController | null = null;

  constructor(container: Component) {
    this.container = container;
  }

  public render(): void {
    this.header = new Header({ className: [styles.header] });

    this.userList = new UserList({ className: [styles.userList] }); // ? Temporary

    this.chat = new GlassCard({ className: [styles.chat] }); // ? Temporary

    const mainContent = new Component({ className: styles.mainContent }, this.userList, this.chat);

    this.footer = new Footer({ className: [styles.footer] });

    const pageContainer = new Component(
      { tag: 'main', className: ['pageContainer', styles.pageContainer] },
      this.header,
      mainContent,
      this.footer
    );
    this.container.append(pageContainer);

    this.controller = new UserListController(this.userList);
  }

  public destroy(): void {
    this.controller?.destroy();
    this.controller = null;
  }
}
