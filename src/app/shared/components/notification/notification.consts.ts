export enum NotificationModes {
  INFO = 'info',
  SUCCESS = 'success',
  WARNING = 'warning',
  ERROR = 'error',
}

export enum NotificationTypes {
  TERMS_AND_PRIVACY = 'terms & privacy',
  TERMS = 'terms',
  PRIVACY = 'privacy',
  LEAVE_REGISTRATION = 'leave_registration',
  CONFIRM_EMAIL = 'confirm_email',
  COMMON_ERROR = 'common_error',
}

export const NOTIFICATION_TEMPLATES = {
  [NotificationTypes.TERMS]: {
    title: 'Please Review Terms and Conditions',
    message: 'It is required to accept terms and conditions to proceed',
    mode: NotificationModes.WARNING,
    submitMessage: 'Continue',
    canUserDecide: false,
  },
  [NotificationTypes.PRIVACY]: {
    title: 'Please Review Privacy Policy',
    message: 'It is required to accept privacy policy to proceed',
    mode: NotificationModes.WARNING,
    submitMessage: 'Continue',
    canUserDecide: false,
  },
  [NotificationTypes.LEAVE_REGISTRATION]: {
    title: 'Leave Sign-Up Process',
    message: `Are you sure you want to exit registration?
You will lose any progress you have made`,
    mode: NotificationModes.ERROR,
    submitMessage: 'Discard and Exit',
    canUserDecide: true,
  },
  [NotificationTypes.CONFIRM_EMAIL]: {
    title: 'Confirm Your Email',
    message: `Confirm your email to finalize account registration.
An activation link has been sent to your email. Check it out to find further instructions.`,
    mode: NotificationModes.WARNING,
    submitMessage: 'Got it',
    canUserDecide: false,
  },
  [NotificationTypes.COMMON_ERROR]: {
    title: 'Error',
    message: `Something went wrong. Please try again later.`,
    mode: NotificationModes.ERROR,
    submitMessage: 'OK',
    canUserDecide: false,
  },
};
