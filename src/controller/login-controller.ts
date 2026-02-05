import { defaultErrorMessages, validatorMessages } from '@/common/constants/messages';
import { PagePath } from '@/common/enums/enums';
import { appEmitter } from '@/common/utils/emitter';
import { passwordValidator, userValidator } from '@/common/utils/validator';
import { authService } from '@/service/auth';
import { webSocketService } from '@/service/socket';
import type { IAuthenticationResponse, IDefaultError } from '@/common/types/types';
import type { LoginPage } from '@/pages/login-page/login-page';

export class LoginController {
  private view: LoginPage;

  private validationState = {
    user: false,
    password: false,
  };

  constructor(view: LoginPage) {
    this.view = view;

    this.initListeners();
    this.initSocketListeners();

    this.handleButton();
  }

  /* ========================================================================== */
  /*                               Destroy Method                               */
  /* ========================================================================== */

  public destroy(): void {
    appEmitter.off('USER_LOGIN', this.onLoginSuccess);
    appEmitter.off('ERROR', this.onLoginError);
  }

  /* ========================================================================== */
  /*                               Initialization                               */
  /* ========================================================================== */

  private initListeners(): void {
    this.view.aboutButton.addListener('click', () => {
      appEmitter.emit('router:navigate', PagePath.ABOUT);
    });

    this.view.loginButton.addListener('click', (event) => {
      event.preventDefault();
      this.handleLogin();
    });

    this.view.userInput.addListener('input', () => {
      const valid = this.view.userInput.validate(userValidator);
      this.validationState.user = valid;
      this.handleButton();
    });

    this.view.passwordInput.addListener('input', () => {
      const valid = this.view.passwordInput.validate(passwordValidator);
      this.validationState.password = valid;
      this.handleButton();
    });
  }

  private initSocketListeners(): void {
    appEmitter.on<IAuthenticationResponse['payload']>('USER_LOGIN', this.onLoginSuccess);
    appEmitter.on<IDefaultError['payload']>('ERROR', this.onLoginError);
  }

  /* ========================================================================== */
  /*                                  Handlers                                  */
  /* ========================================================================== */

  private handleLogin(): void {
    const isUserValid = this.view.userInput.validate(userValidator);
    const isPasswordValid = this.view.passwordInput.validate(passwordValidator);

    if (isUserValid && isPasswordValid) {
      const userData = {
        user: {
          login: this.view.userInput.getValue(),
          password: this.view.passwordInput.getValue(),
        },
      };

      this.view.loginButton.setDisabled(true);
      webSocketService.send('USER_LOGIN', userData);
    }
  }

  private handleButton(): void {
    const state = this.validationState.password && this.validationState.user;
    this.view.loginButton.setDisabled(!state);
  }

  /* ========================================================================== */
  /*                              Socket Listeners                              */
  /* ========================================================================== */

  private onLoginSuccess = (payload: IAuthenticationResponse['payload']): void => {
    if (payload.user.isLogined) {
      console.log('Login success:', payload.user.login);

      const password = this.view.passwordInput.getValue();
      authService.login(payload.user.login, password);
      appEmitter.emit('router:navigate', PagePath.MAIN);
    }
  };

  private onLoginError = ({ error }: IDefaultError['payload']): void => {
    this.view.loginButton.setDisabled(false);

    switch (error) {
      case defaultErrorMessages.incorrectPassword: {
        this.view.passwordInput.setError(validatorMessages.server.incorrectPassword);
        this.view.passwordInput.setValue('');
        break;
      }

      case defaultErrorMessages.alreadyAuthorized:
      case defaultErrorMessages.alreadyLogged: {
        this.view.userInput.setError(validatorMessages.server.userAlreadyLogined);
        break;
      }

      default: {
        this.view.userInput.setError(error);
        break;
      }
    }
  };
}
