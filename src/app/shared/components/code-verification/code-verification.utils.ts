import { CodeVerificationType } from './code-verification.consts';

export function getBanKey(type: CodeVerificationType): string {
  switch (type) {
    case CodeVerificationType.RegistrationEmail:
      return 'email_verification_ban_end';
    case CodeVerificationType.TwoFA:
      return 'twofa_ban_end';
    default:
      return 'verification_ban_end';
  }
}

export function getBanMessage(type: CodeVerificationType, banEnd: number): string {
  const minutesLeft = Math.ceil((banEnd - Date.now()) / 60000);

  return type === CodeVerificationType.RegistrationEmail
    ? `You have exhausted 3 attempts to verify your email. Please, take another try in ${minutesLeft} min.`
    : `You have exhausted 3 attempts to verify your phone number. Please, take another try in ${minutesLeft} min.`;
}
