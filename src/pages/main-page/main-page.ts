import type { Component } from '@common/component';

// import styles from './main-page.module.scss';

export class MainPage {
  private container: Component;

  constructor(container: Component) {
    this.container = container;
  }

  public render(): void {
    this.container.node.innerHTML = '<h1> Main Page </h1>';
  }

  public destroy(): void {}
}
