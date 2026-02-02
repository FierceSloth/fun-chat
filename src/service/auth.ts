import { AUTH_STORAGE_KEY } from '@/common/constants/constants';
import { webSocketService } from './socket';

class AuthService {
  private authorized = false;
  private currentUser: string | null = null;

  constructor() {
    this.authorized = Boolean(sessionStorage.getItem(AUTH_STORAGE_KEY));
  }

  public login(userLogin: string): void {
    this.authorized = true;
    this.currentUser = userLogin;
    sessionStorage.setItem(AUTH_STORAGE_KEY, 'true');
  }

  public logout(): void {
    if (this.currentUser) {
      webSocketService.send('USER_LOGOUT', {
        user: {
          login: this.currentUser,
          password: '',
        },
      });
    }

    this.authorized = false;
    this.currentUser = null;
    sessionStorage.removeItem(AUTH_STORAGE_KEY);
  }

  public getUser(): string | null {
    return this.currentUser;
  }

  public isAuthorized(): boolean {
    return this.authorized;
  }
}

export const authService = new AuthService();
