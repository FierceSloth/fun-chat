import type { IGetUsersResponse, IThirdPartyResponse, IUserState } from '@/common/types/types';
import { appEmitter, chatEmitter } from '@/common/utils/emitter';
import { UserItem } from '@/components/features/user-item/user-item';
import type { UserList } from '@/components/features/user-list/user-list';
import { authService } from '@/service/auth';
import { webSocketService } from '@/service/socket';

export class UserListController {
  private view: UserList;
  private users: IUserState[] = [];

  private activeUserLogin: string | null = null;

  constructor(view: UserList) {
    this.view = view;

    this.initSocketListeners();
    this.initSearchListeners();

    this.fetchUsers();
  }

  /* ========================================================================== */
  /*                               Destroy Method                               */
  /* ========================================================================== */

  public destroy(): void {
    appEmitter.off('USER_ACTIVE', this.onUserActive);
    appEmitter.off('USER_INACTIVE', this.onUserInactive);
    appEmitter.off('USER_EXTERNAL_LOGIN', this.onExternalLogin);
    appEmitter.off('USER_EXTERNAL_LOGOUT', this.onExternalLogout);
  }

  /* ========================================================================== */
  /*                                Logic Methods                               */
  /* ========================================================================== */

  private fetchUsers(): void {
    webSocketService.send('USER_ACTIVE', null);
    webSocketService.send('USER_INACTIVE', null);
  }

  private updateUserState(user: IUserState): void {
    const currentUser = this.users.find((item) => item.login === user.login);

    if (currentUser) {
      currentUser.isLogined = user.isLogined;
    } else {
      this.users.push(user);
    }

    this.renderList();
  }

  /* ========================================================================== */
  /*                                  Listeners                                 */
  /* ========================================================================== */

  private onUserActive = (payload: IGetUsersResponse): void => {
    payload.users.forEach((user) => this.updateUserState(user));
  };

  private onUserInactive = (payload: IGetUsersResponse): void => {
    payload.users.forEach((user) => this.updateUserState(user));
  };

  private onExternalLogin = (payload: IThirdPartyResponse): void => {
    this.updateUserState(payload.user);
  };

  private onExternalLogout = (payload: IThirdPartyResponse): void => {
    this.updateUserState(payload.user);
  };

  private initSocketListeners(): void {
    appEmitter.on<IGetUsersResponse>('USER_ACTIVE', this.onUserActive);
    appEmitter.on<IGetUsersResponse>('USER_INACTIVE', this.onUserInactive);
    appEmitter.on<IThirdPartyResponse>('USER_EXTERNAL_LOGIN', this.onExternalLogin);
    appEmitter.on<IThirdPartyResponse>('USER_EXTERNAL_LOGOUT', this.onExternalLogout);
  }

  private initSearchListeners(): void {
    this.view.searchInput.addListener('input', () => {
      this.renderList();
    });
  }

  /* ========================================================================== */
  /*                               Render Methods                               */
  /* ========================================================================== */

  private renderList(): void {
    this.view.clearList();

    const searchValue = this.view.searchInput.getValue().toLowerCase() || '';
    const searchedUsers = this.users.filter((user) => {
      if (user.login === authService.getUserLogin()) return;
      return user.login.toLowerCase().includes(searchValue);
    });

    const onlineUsers: IUserState[] = [];
    const offlineUsers: IUserState[] = [];
    searchedUsers.forEach((user) => {
      if (user.isLogined) {
        onlineUsers.push(user);
      } else {
        offlineUsers.unshift(user);
      }
    });

    const allUsers = [...onlineUsers, ...offlineUsers];

    allUsers.forEach((user) => {
      const userItem = new UserItem({
        login: user.login,
        isLogined: user.isLogined,
      });

      if (user.login === this.activeUserLogin) {
        userItem.setActive(true);
      }

      userItem.addListener('click', () => {
        if (this.activeUserLogin === user.login) return;
        this.activeUserLogin = user.login;

        chatEmitter.emit('chat:open', { login: user.login, isLogined: user.isLogined });
        this.renderList();
      });

      this.view.appendUser(userItem);
    });
  }
}
