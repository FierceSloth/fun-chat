import { maxInputLength, minPasswordLength, minUserNameLength, USER_NAME_REGEX } from '@constants/constants';
import { validatorMessages } from '@constants/messages';
import type { IValidateResult } from '@app-types/types';

export function userValidator(value: string): IValidateResult {
  const brokenRules = [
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
      condition: (name: string): boolean => !USER_NAME_REGEX.test(name),
      errorMessage: validatorMessages.username.invalidChars,
    },
  ];

  const firstBrokenRule = brokenRules.find((rule) => rule.condition(value));

  if (firstBrokenRule) {
    return { isValid: false, errorMessage: firstBrokenRule.errorMessage };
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
