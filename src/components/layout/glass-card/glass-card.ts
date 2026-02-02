import type { IComponentChild } from '@/common/types/types';
import { Component } from '@/common/component';
import styles from './glass-card.module.scss';

interface IProps extends IComponentChild {
  tag?: keyof HTMLElementTagNameMap;
}

export class GlassCard extends Component {
  constructor({ tag = 'div', className = [] }: IProps, ...children: Component[]) {
    super({ tag: tag, className: [styles.card, ...className] }, ...children);
  }
}
