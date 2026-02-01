import { stringRegex } from '@/common/constants/constants';
import { defaultErrorMessages, validatorMessages } from '@/common/constants/messages';
import { PagePath } from '@/common/enums/enums';
import type { IAuthenticationResponse, IDefaultError, IValidateResult } from '@/common/types/types';
import { appEmitter } from '@/common/utils/emitter';
import type { LoginPage } from '@/pages/login-page/login-page';
import { authService } from '@/service/auth';
import { webSocketService } from '@/service/socket';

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
      const valid = this.view.userInput.validate(this.userValidator);
      this.validationState.user = valid;
      this.handleButton();
    });

    this.view.passwordInput.addListener('input', () => {
      const valid = this.view.passwordInput.validate(this.passwordValidator);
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
    const isUserValid = this.view.userInput.validate(this.userValidator);
    const isPasswordValid = this.view.passwordInput.validate(this.passwordValidator);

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

      authService.login(payload.user.login);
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

  /* ========================================================================== */
  /*                              Validate Methods                              */
  /* ========================================================================== */

  private userValidator = (value: string): IValidateResult => {
    const minLength = 3;

    const rules = [
      {
        condition: (name: string): boolean => name.length === 0,
        errorMessage: validatorMessages.username.required,
      },
      {
        condition: (name: string): boolean => name.length > 0 && name[0] !== name[0].toUpperCase(),
        errorMessage: validatorMessages.username.firstLetterUppercase,
      },
      {
        condition: (name: string): boolean => name.length < minLength,
        errorMessage: validatorMessages.username.minLength,
      },
      {
        condition: (name: string): boolean => !stringRegex.test(name),
        errorMessage: validatorMessages.username.invalidChars,
      },
    ];

    const brokenRule = rules.find((rule) => rule.condition(value));

    if (brokenRule) {
      return { isValid: false, errorMessage: brokenRule.errorMessage };
    }

    return { isValid: true };
  };

  private passwordValidator = (value: string): IValidateResult => {
    const minLength = 4;

    const rules = [
      {
        condition: (pass: string): boolean => pass.length === 0,
        errorMessage: validatorMessages.password.required,
      },
      {
        condition: (pass: string): boolean => pass.length < minLength,
        errorMessage: validatorMessages.password.minLength,
      },
    ];

    const brokenRule = rules.find((rule) => rule.condition(value));

    if (brokenRule) {
      return { isValid: false, errorMessage: brokenRule.errorMessage };
    }

    return { isValid: true };
  };
}
