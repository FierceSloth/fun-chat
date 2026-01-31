import { Input } from '@/components/ui/input/input';
import { Button } from '@/components/ui/button/button';
import { Component } from '@common/component';

import styles from './login-page.module.scss';
import { GlassCard } from '@/components/layout/glass-card/glass-card';
import { buttonMessages, inputMessages, pageTitleMessages } from '@/common/constants/messages';

export class LoginPage {
  public userInput!: Input;
  public passwordInput!: Input;

  public loginButton!: Button;
  public aboutButton!: Button;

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
      // TODO: add validator
    });

    this.passwordInput = new Input({
      className: [styles.input],
      type: 'password',
      labelText: inputMessages.passwordLabel,
      placeholder: inputMessages.passwordPlaceholder,
      // TODO: add validator
    });

    // this.userInput.setError('Error: invalid string max 10 length');
    // this.passwordInput.setSuccess();

    this.aboutButton = new Button({
      className: [styles.button, styles.aboutButton],
      type: 'button',
      text: buttonMessages.about,
    });
    this.loginButton = new Button({ className: [styles.button], type: 'submit', text: buttonMessages.login });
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

    this.container.append(glassCard);
  }

  public destroy(): void {}
}
