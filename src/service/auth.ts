import { AUTH_STORAGE_KEY } from '@/common/constants/constants';
import { webSocketService } from './socket';

interface IUserData {
  userLogin: string | null;
  userPassword: string | null;
  authorized: boolean;
}

class AuthService {
  private authorized = false;
  private userLogin: string | null = null;
  private userPassword: string | null = null;

  constructor() {
    this.init();
  }

  public init(): void {
    const storageData = sessionStorage.getItem(AUTH_STORAGE_KEY);

    if (storageData) {
      try {
        const userData: IUserData = JSON.parse(storageData);
        this.authorized = userData.authorized;
        this.userLogin = userData.userLogin;
        this.userPassword = userData.userPassword;
      } catch (error) {
        console.error('Error parsing auth data', error);
        this.logout();
      }
    }
  }

  public login(userLogin: string, userPassword: string): void {
    this.authorized = true;
    this.userLogin = userLogin;

    const data: IUserData = {
      authorized: true,
      userLogin: userLogin,
      userPassword: userPassword,
    };
    sessionStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(data));
  }

  public logout(): void {
    if (this.userLogin) {
      webSocketService.send('USER_LOGOUT', {
        user: {
          login: this.userLogin,
          password: this.userPassword || '',
        },
      });
    }

    this.authorized = false;
    this.userLogin = null;
    this.userPassword = null;
    sessionStorage.removeItem(AUTH_STORAGE_KEY);
  }

  public getUserLogin(): string | null {
    return this.userLogin;
  }

  public getUserPassword(): string | null {
    return this.userPassword;
  }

  public isAuthorized(): boolean {
    return this.authorized;
  }
}

export const authService = new AuthService();
