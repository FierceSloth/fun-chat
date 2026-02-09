import type {
  IDeleteResponse,
  IGetUsersResponse,
  IMessageResponse,
  IReadResponse,
  IThirdPartyResponse,
  IUnreadCountResponse,
  IUserState,
} from '@/common/types/types';
import type { UserList } from '@/components/features/user-list/user-list';

import { appEmitter, chatEmitter } from '@/common/utils/emitter';
import { UserItem } from '@/components/features/user-item/user-item';
import { authService } from '@/service/auth';
import { webSocketService } from '@/service/socket';
import { notificationSoundVolume } from '@/common/constants/constants';

import notificationSrc from '@assets/sounds/notification_sound.mp3';

type RequestId = string;
type UserLogin = string;

export class UserListController {
  private view: UserList;
  private userStates: IUserState[] = [];

  private userItems: Map<UserLogin, UserItem> = new Map();
  private userRequests: Map<RequestId, UserLogin> = new Map();
  private unreadMessageSenders: Map<RequestId, UserLogin> = new Map();

  private activeUserLogin: string | null = null;

  private notificationSound = new Audio(notificationSrc);

  constructor(view: UserList) {
    this.view = view;

    this.initSocketListeners();
    this.initSearchListeners();

    this.fetchUsers();

    this.notificationSound.volume = notificationSoundVolume;
  }

  /* ========================================================================== */
  /*                               Destroy Method                               */
  /* ========================================================================== */

  public destroy(): void {
    appEmitter.off('USER_ACTIVE', this.onUserActive);
    appEmitter.off('USER_INACTIVE', this.onUserInactive);

    appEmitter.off('USER_EXTERNAL_LOGIN', this.onExternalLogin);
    appEmitter.off('USER_EXTERNAL_LOGOUT', this.onExternalLogout);

    appEmitter.off('MSG_COUNT_NOT_READED_FROM_USER', this.onUnreadCountReceive);
    appEmitter.off('MSG_SEND', this.onMessageReceiveGlobal);

    appEmitter.off<IDeleteResponse['payload']>('MSG_DELETE', this.onMessageDeleteGlobal);
    appEmitter.off<IReadResponse['payload']>('MSG_READ', this.onMessageReadGlobal);
  }

  /* ========================================================================== */
  /*                                Logic Methods                               */
  /* ========================================================================== */

  private fetchUsers(): void {
    webSocketService.send('USER_ACTIVE', null);
    webSocketService.send('USER_INACTIVE', null);
  }

  private updateUserState(user: IUserState): void {
    const currentUser = this.userStates.find((item) => item.login === user.login);

    if (currentUser) {
      currentUser.isLogined = user.isLogined;
    } else {
      this.userStates.push(user);
    }

    this.renderList();
  }

  /* ========================================================================== */
  /*                                  Listeners                                 */
  /* ========================================================================== */

  private onUserActive = (payload: IGetUsersResponse['payload']): void => {
    payload.users.forEach((user) => this.updateUserState(user));
  };

  private onUserInactive = (payload: IGetUsersResponse['payload']): void => {
    payload.users.forEach((user) => this.updateUserState(user));
  };

  private onExternalLogin = (payload: IThirdPartyResponse['payload']): void => {
    this.updateUserState(payload.user);
  };

  private onExternalLogout = (payload: IThirdPartyResponse['payload']): void => {
    this.updateUserState(payload.user);
  };

  private onUnreadCountReceive = (payload: IUnreadCountResponse['payload']): void => {
    const id = payload.responseId;
    const userLogin = this.userRequests.get(id);
    if (!userLogin) return;

    const userItem = this.userItems.get(userLogin);

    if (userItem) {
      userItem.setUnreadCounter(payload.count);
    }
    this.userRequests.delete(id);
  };

  private onMessageReceiveGlobal = (payload: IMessageResponse['payload']): void => {
    const message = payload.message;
    const myLogin = authService.getUserLogin();

    const isToMe = message.to === myLogin;
    const isNotFromMe = message.from !== myLogin;
    const isFromCurrent = message.from === this.activeUserLogin;

    if (isToMe && isNotFromMe && !isFromCurrent) {
      this.playSound();
      const userItem = this.userItems.get(message.from);
      if (!userItem) return;

      userItem.setUnreadCounter();
      this.unreadMessageSenders.set(message.id, message.from);
    }
  };

  private onMessageDeleteGlobal = (payload: IDeleteResponse['payload']): void => {
    const id = payload.message.id;

    if (this.unreadMessageSenders.has(id)) {
      const senderLogin = this.unreadMessageSenders.get(id);

      if (senderLogin) {
        const userItem = this.userItems.get(senderLogin);
        if (userItem) {
          userItem.decrementUnreadCounter();
        }
      }

      this.unreadMessageSenders.delete(id);
    }
  };

  private onMessageReadGlobal = (payload: IReadResponse['payload']): void => {
    const id = payload.message.id;
    if (this.unreadMessageSenders.has(id)) {
      this.unreadMessageSenders.delete(id);
    }
  };

  private onUserClick = (user: IUserState): void => {
    if (this.activeUserLogin === user.login) return;
    this.activeUserLogin = user.login;

    chatEmitter.emit('chat:open', { login: user.login, isLogined: user.isLogined });
    this.renderList();
  };

  private initSocketListeners(): void {
    appEmitter.on<IGetUsersResponse['payload']>('USER_ACTIVE', this.onUserActive);
    appEmitter.on<IGetUsersResponse['payload']>('USER_INACTIVE', this.onUserInactive);

    appEmitter.on<IThirdPartyResponse['payload']>('USER_EXTERNAL_LOGIN', this.onExternalLogin);
    appEmitter.on<IThirdPartyResponse['payload']>('USER_EXTERNAL_LOGOUT', this.onExternalLogout);

    appEmitter.on<IUnreadCountResponse['payload']>('MSG_COUNT_NOT_READED_FROM_USER', this.onUnreadCountReceive);
    appEmitter.on<IMessageResponse['payload']>('MSG_SEND', this.onMessageReceiveGlobal);

    appEmitter.on<IDeleteResponse['payload']>('MSG_DELETE', this.onMessageDeleteGlobal);
    appEmitter.on<IReadResponse['payload']>('MSG_READ', this.onMessageReadGlobal);
  }

  private initSearchListeners(): void {
    this.view.searchInput.addListener('input', () => {
      this.renderList();
    });
  }

  /* ========================================================================== */
  /*                                Utils Methods                               */
  /* ========================================================================== */

  private renderList(): void {
    this.view.clearList();
    this.userItems.clear();

    const searchValue = this.view.searchInput.getValue().toLowerCase() || '';
    const searchedUsers = this.userStates.filter((user) => {
      if (user.login === authService.getUserLogin()) return;
      return user.login.toLowerCase().includes(searchValue);
    });

    const onlineUsers: IUserState[] = [];
    const offlineUsers: IUserState[] = [];
    searchedUsers.forEach((user) => {
      if (user.isLogined) {
        onlineUsers.push(user);
      } else {
        offlineUsers.push(user);
      }
    });

    const allUsers = [...onlineUsers, ...offlineUsers];

    allUsers.forEach((user) => {
      const userItem = new UserItem({
        login: user.login,
        isLogined: user.isLogined,
      });
      this.userItems.set(user.login, userItem);

      if (user.login === this.activeUserLogin) {
        userItem.setActive(true);
        userItem.setUnreadCounter(0);
      } else {
        const randomId = String(Date.now() * Math.random());
        this.userRequests.set(randomId, user.login);

        webSocketService.send('MSG_COUNT_NOT_READED_FROM_USER', { user: { login: user.login } }, randomId);
      }

      userItem.addListener('click', () => {
        this.onUserClick(user);
      });

      this.view.appendUser(userItem);
    });
  }

  private playSound(): void {
    this.notificationSound.play().catch((error) => {
      console.warn('Sound blocked until user interaction:', error);
    });
    this.notificationSound.currentTime = 0;
  }
}
