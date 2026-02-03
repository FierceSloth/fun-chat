import type { IComponentChild } from '@/common/types/types';
import { Component } from '@/common/component';
import { GlassCard } from '@components/layout/glass-card/glass-card';
import { Input } from '@/components/ui/input/input';

import styles from './user-list.module.scss';
import { inputMessages } from '@/common/constants/messages';
import { UserItem } from '../user-item/user-item';

interface IProps extends IComponentChild {}

export class UserList extends GlassCard {
  public searchInput: Input;
  private userListContainer: Component;

  constructor({ className = [] }: IProps, ...children: Component[]) {
    super({ tag: 'aside', className: [styles.sidebar, ...className] }, ...children);

    this.searchInput = new Input({ className: [styles.search], placeholder: inputMessages.searchPlaceholder });
    this.userListContainer = new Component({ className: styles.userList });

    this.append([this.searchInput, this.userListContainer]);
  }

  public clearList(): void {
    this.userListContainer.destroyChildren();
  }

  public appendUser(login: string, isLogined: boolean): void {
    const userItem = new UserItem({ className: [styles.userItem], login, isLogined });
    this.userListContainer.append(userItem);
  }
}
