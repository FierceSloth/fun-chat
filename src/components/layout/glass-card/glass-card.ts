import type { IComponentChild } from '@/common/types/types';
import { Component } from '@/common/component';
import styles from './glass-card.module.scss';

interface IProps extends IComponentChild {}

export class GlassCard extends Component {
  constructor({ className = [] }: IProps, ...children: Component[]) {
    super({ className: [styles.card, ...className] }, ...children);
  }
}
