import type { Component } from '@common/component';

// import styles from './login-page.module.scss';

export class LoginPage {
  private container: Component;

  constructor(container: Component) {
    this.container = container;
  }

  public render(): void {
    this.container.node.innerHTML = '<h1> Login Page </h1>';
  }

  public destroy(): void {}
}
