import { maxInputLength, minPasswordLength, minUserNameLength, userNameRegex } from '@constants/constants';
import { validatorMessages } from '@constants/messages';
import type { IValidateResult } from '@app-types/types';

export function userValidator(value: string): IValidateResult {
  const rules = [
    {
      condition: (name: string): boolean => name.length === 0,
      errorMessage: validatorMessages.username.required,
    },
    {
      condition: (name: string): boolean => name.length > 0 && name[0] !== name[0].toUpperCase(),
      errorMessage: validatorMessages.username.firstLetterUppercase,
    },
    {
      condition: (name: string): boolean => name.length < minUserNameLength,
      errorMessage: validatorMessages.username.minLength,
    },
    {
      condition: (name: string): boolean => name.length > maxInputLength,
      errorMessage: validatorMessages.username.maxLength,
    },
    {
      condition: (name: string): boolean => !userNameRegex.test(name),
      errorMessage: validatorMessages.username.invalidChars,
    },
  ];

  const brokenRule = rules.find((rule) => rule.condition(value));

  if (brokenRule) {
    return { isValid: false, errorMessage: brokenRule.errorMessage };
  }

  return { isValid: true };
}

export function passwordValidator(value: string): IValidateResult {
  const rules = [
    {
      condition: (password: string): boolean => password.length === 0,
      errorMessage: validatorMessages.password.required,
    },
    {
      condition: (password: string): boolean => password.length < minPasswordLength,
      errorMessage: validatorMessages.password.minLength,
    },
    {
      condition: (password: string): boolean => password.length > maxInputLength,
      errorMessage: validatorMessages.password.maxLength,
    },
  ];

  const brokenRule = rules.find((rule) => rule.condition(value));

  if (brokenRule) {
    return { isValid: false, errorMessage: brokenRule.errorMessage };
  }

  return { isValid: true };
}
