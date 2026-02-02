import { Component } from '@common/component';
import type { IComponentChild } from '@/common/types/types';

import styles from './image-button.module.scss';

interface IImageAttributes {
  src: string;
  alt?: string;
}

interface IProps extends IComponentChild {
  attrs: IImageAttributes;
  type?: 'button' | 'submit' | 'reset';
}

export class ImageButton extends Component {
  constructor({ className = [], attrs, type = 'button' }: IProps) {
    super({ tag: 'button', className: [styles.button, ...className], attrs: { type } });

    const imageAttributes = {
      src: attrs.src,
      alt: attrs.alt || 'icon',
    };

    const image = new Component({
      tag: 'img',
      className: styles.icon,
      attrs: imageAttributes,
    });

    this.append(image);
  }
}
