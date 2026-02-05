import type { MainPage } from '@/pages/main-page/main-page';
import { UserListController } from './user-list-controller';
import { appEmitter, chatEmitter } from '@/common/utils/emitter';
import { PagePath } from '@/common/enums/enums';
import { authService } from '@/service/auth';

export class MainController {
  private view: MainPage;
  private userListController: UserListController;

  constructor(view: MainPage) {
    this.view = view;
    this.userListController = new UserListController(this.view.userList);

    this.initListeners();
  }

  /* ========================================================================== */
  /*                               Destroy Method                               */
  /* ========================================================================== */

  public destroy(): void {
    this.userListController.destroy();
  }

  /* ========================================================================== */
  /*                                Logic Methods                               */
  /* ========================================================================== */

  private openChat(login: string): void {
    console.log(`Open chat with ${login}`);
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

    chatEmitter.on<string>('chat:open', (login) => {
      this.openChat(login);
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
