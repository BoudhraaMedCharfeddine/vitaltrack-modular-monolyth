import { RecipientType } from '../enums/recipient-type.enum';
import { NotificationChannel } from '../enums/notification-channel.enum';
import { NotificationStatus } from '../enums/notification-status.enum';

export class Notification {
  readonly id: string;
  readonly recipientId: string;
  readonly recipientType: RecipientType;
  readonly channel: NotificationChannel;
  readonly subject: string;
  readonly body: string;
  readonly status: NotificationStatus;
  readonly sentAt: Date;

  constructor(props: {
    id: string;
    recipientId: string;
    recipientType: RecipientType;
    channel: NotificationChannel;
    subject: string;
    body: string;
    status: NotificationStatus;
    sentAt: Date;
  }) {
    this.id = props.id;
    this.recipientId = props.recipientId;
    this.recipientType = props.recipientType;
    this.channel = props.channel;
    this.subject = props.subject;
    this.body = props.body;
    this.status = props.status;
    this.sentAt = props.sentAt;
  }
}
