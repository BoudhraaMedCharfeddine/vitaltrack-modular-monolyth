import { Entity, PrimaryColumn, Column } from 'typeorm';
import { RecipientType } from '../../../domain/enums/recipient-type.enum';
import { NotificationChannel } from '../../../domain/enums/notification-channel.enum';
import { NotificationStatus } from '../../../domain/enums/notification-status.enum';

@Entity('notifications')
export class NotificationOrmEntity {
  @PrimaryColumn('uuid')
  id: string;

  @Column({ name: 'recipient_id', type: 'uuid' })
  recipientId: string;

  @Column({ name: 'recipient_type', type: 'varchar' })
  recipientType: RecipientType;

  @Column({ name: 'channel', type: 'varchar' })
  channel: NotificationChannel;

  @Column({ name: 'subject', type: 'varchar' })
  subject: string;

  @Column({ name: 'body', type: 'text' })
  body: string;

  @Column({ name: 'status', type: 'varchar' })
  status: NotificationStatus;

  @Column({ name: 'sent_at', type: 'timestamptz' })
  sentAt: Date;
}
