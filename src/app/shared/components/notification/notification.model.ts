import { NotificationModes } from './notification.consts';

export interface NotificationModel {
  title: string;
  message: string;
  mode: NotificationModes;
  submitMessage: string;
  canUserDecide: boolean;
}
