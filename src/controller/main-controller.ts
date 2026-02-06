import type { MainPage } from '@/pages/main-page/main-page';

import { UserListController } from '@/controller/user-list-controller';
import { ChatController } from '@/controller/chat-controller';

import { appEmitter } from '@/common/utils/emitter';
import { PagePath } from '@/common/enums/enums';
import { authService } from '@/service/auth';

export class MainController {
  private view: MainPage;
  private userListController: UserListController;
  private chatController: ChatController;

  constructor(view: MainPage) {
    this.view = view;
    this.userListController = new UserListController(this.view.userList);
    this.chatController = new ChatController(this.view.chat);

    this.initListeners();
  }

  /* ========================================================================== */
  /*                               Destroy Method                               */
  /* ========================================================================== */

  public destroy(): void {
    this.userListController.destroy();
    this.chatController.destroy();
  }

  /* ========================================================================== */
  /*                               Initialization                               */
  /* ========================================================================== */

  private initListeners(): void {
    this.view.header.aboutButton.addListener('click', () => {
      this.onAboutClick();
    });
    this.view.header.logoutButton.addListener('click', () => {
      this.onLogoutClick();
    });
  }

  /* ========================================================================== */
  /*                                  Listeners                                 */
  /* ========================================================================== */

  private onAboutClick(): void {
    appEmitter.emit('router:navigate', PagePath.ABOUT);
  }

  private onLogoutClick(): void {
    authService.logout();
    appEmitter.emit('router:navigate', PagePath.LOGIN);
  }
}
