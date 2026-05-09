import { CodeVerificationType } from './code-verification.consts';

export interface CodeVerificationModel {
  title: string;
  subtitle: string;
  type: CodeVerificationType;
  resendMessage: string;
  delayResend: boolean;
  email?: string;
  customTimerValue?: number;
}

export interface CodeVerificationResult {
  succeed: boolean;
  restrictUser: boolean;
}
