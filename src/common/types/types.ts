import type { Component } from '@common/component';

/* ========================================================================== */
/*                              Global Interfaces                             */
/* ========================================================================== */

// prettier-ignore
export type AppEvents =
  | 'router:navigate';

// prettier-ignore
export type GameEvents =
  | 'temporary';

export interface IPage {
  render: () => void;
  destroy: () => void;
}

export interface IComponent {
  tag?: keyof HTMLElementTagNameMap;
  className?: string | string[];
  text?: string;
  attrs?: Record<string, string>;
}

export interface IComponentChild {
  className?: string[];
  children?: Component[];
}

/* ========================================================================== */
/*                            Validation Interfaces                           */
/* ========================================================================== */

export interface IValidateResult {
  isValid: boolean;
  errorMessage?: string;
}
