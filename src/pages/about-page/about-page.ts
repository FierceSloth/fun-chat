import type { Component } from '@common/component';

// import styles from './about-page.module.scss';

export class AboutPage {
  private container: Component;

  constructor(container: Component) {
    this.container = container;
  }

  public render(): void {
    this.container.node.innerHTML = '<h1> About Page </h1>';
  }

  public destroy(): void {}
}
