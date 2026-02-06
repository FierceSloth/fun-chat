import { Component } from '@common/component';
import { Header } from '@/components/layout/header/header';
import { Footer } from '@/components/layout/footer/footer';
import { UserList } from '@/components/features/user-list/user-list';
import { Chat } from '@/components/features/chat/chat';

import styles from './main-page.module.scss';
import { MainController } from '@/controller/main-controller';

export class MainPage {
  public header!: Header;
  public userList!: UserList;
  public chat!: Chat;
  public footer!: Footer;

  private container: Component;
  private controller: MainController | null = null;

  constructor(container: Component) {
    this.container = container;
  }

  public render(): void {
    this.header = new Header({ className: [styles.header] });

    this.userList = new UserList({ className: [styles.userList] });

    this.chat = new Chat({ className: [styles.chat] });

    const mainContent = new Component({ className: styles.mainContent }, this.userList, this.chat);

    this.footer = new Footer({ className: [styles.footer] });

    const pageContainer = new Component(
      { tag: 'main', className: ['pageContainer', styles.pageContainer] },
      this.header,
      mainContent,
      this.footer
    );
    this.container.append(pageContainer);

    this.controller = new MainController(this);
  }

  public destroy(): void {
    this.controller?.destroy();
    this.controller = null;
  }
}
