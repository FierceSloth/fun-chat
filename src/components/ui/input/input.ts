import type { IComponentChild, IValidateResult } from '@common/types/types';
import { Component } from '@common/component';
import styles from './input.module.scss';

interface IProps extends IComponentChild {
  type?: string;
  labelText?: string;
  placeholder?: string;
  validator?: (value: string) => IValidateResult;
}

export class Input extends Component {
  private inputEl: HTMLInputElement;
  private errorEl: HTMLElement;
  private valid = false;

  constructor({ className = [], type = 'text', labelText = '', placeholder = '', validator }: IProps) {
    super({ className: [styles.сontainer, ...className] });

    const inputAttributes = {
      type,
      placeholder,
    };

    const label = new Component<HTMLLabelElement>({ tag: 'label', className: styles.label, text: labelText });
    const input = new Component<HTMLInputElement>({ tag: 'input', className: styles.input, attrs: inputAttributes });
    const inputWrapper = new Component({ className: styles.inputWrapper }, input);

    const error = new Component({ className: styles.errorText });

    this.append([label, inputWrapper, error]);

    this.inputEl = input.node;
    this.errorEl = error.node;

    if (validator) {
      input.addListener('input', () => {
        this.validate(validator);
      });
    }
  }

  public validate(validator: (value: string) => IValidateResult): boolean {
    const result = validator(this.getValue());

    if (!result.isValid && result.errorMessage) {
      this.setError(result.errorMessage);
      this.valid = false;
    } else {
      this.setSuccess();
      this.valid = true;
    }
    return this.valid;
  }

  public getValue(): string {
    return this.inputEl.value;
  }

  public setValue(value: string): void {
    this.inputEl.value = value;
  }

  public setError(message: string): void {
    this.removeClass(styles.success);
    this.addClass(styles.error);
    this.errorEl.textContent = message;
  }

  public setSuccess(): void {
    this.removeClass(styles.error);
    this.errorEl.textContent = '';
    this.addClass(styles.success);
  }

  public setDisabled(isDisabled: boolean): void {
    this.inputEl.disabled = isDisabled;
    if (isDisabled) {
      this.addClass(styles.disabled);
    } else {
      this.removeClass(styles.disabled);
    }
  }

  public isValid(): boolean {
    return this.valid;
  }
}
