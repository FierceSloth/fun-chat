import { Input } from '@/components/ui/input/input';
import { Button } from '@/components/ui/button/button';
import { Component } from '@common/component';

import styles from './login-page.module.scss';
import { GlassCard } from '@/components/layout/glass-card/glass-card';
import { buttonMessages, inputMessages, pageTitleMessages } from '@/common/constants/messages';
import { LoginController } from '@/controller/login-controller';

export class LoginPage {
  public userInput!: Input;
  public passwordInput!: Input;

  public loginButton!: Button;
  public aboutButton!: Button;

  private controller!: LoginController;
  private container: Component;

  constructor(container: Component) {
    this.container = container;
  }

  public render(): void {
    const pageTitle = new Component({ tag: 'h1', className: styles.title, text: pageTitleMessages.authorization });

    /* ========================================================================== */
    /*                                 Form Render                                */
    /* ========================================================================== */

    this.userInput = new Input({
      className: [styles.input],
      type: 'text',
      labelText: inputMessages.userLabel,
      placeholder: inputMessages.userPlaceholder,
    });

    this.passwordInput = new Input({
      className: [styles.input],
      type: 'password',
      labelText: inputMessages.passwordLabel,
      placeholder: inputMessages.passwordPlaceholder,
    });

    this.aboutButton = new Button({
      className: [styles.button, styles.aboutButton],
      type: 'button',
      text: buttonMessages.about,
    });
    this.loginButton = new Button({
      className: [styles.button],
      type: 'submit',
      text: buttonMessages.login,
    });
    this.loginButton.setDisabled(true);

    const buttonContainer = new Component({ className: styles.buttonContainer }, this.aboutButton, this.loginButton);

    const form = new Component(
      { tag: 'form', className: styles.form },
      this.userInput,
      this.passwordInput,
      buttonContainer
    );

    /* ========================================================================== */
    /*                                 Containers                                 */
    /* ========================================================================== */

    const glassCard = new GlassCard({ className: [styles.card] }, pageTitle, form);
    const pageContainer = new Component({ tag: 'main', className: ['pageContainer', styles.pageContainer] }, glassCard);
    this.container.append(pageContainer);

    /* ========================================================================== */
    /*                                 Controller                                 */
    /* ========================================================================== */

    this.controller = new LoginController(this);
  }

  public destroy(): void {
    this.controller?.destroy();
  }
}
