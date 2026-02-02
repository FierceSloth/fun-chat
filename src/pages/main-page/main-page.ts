import type { Component } from '@common/component';
import { Header } from '@/components/layout/header/header';

import styles from './main-page.module.scss';

export class MainPage {
  public header!: Header;

  private container: Component;

  constructor(container: Component) {
    this.container = container;
  }

  public render(): void {
    this.header = new Header({ className: [styles.header] });

    this.container.append([this.header]);
  }

  public destroy(): void {}
}
