import { ApiProperty } from '@nestjs/swagger';
import { RecipientType } from '../../domain/enums/recipient-type.enum';
import { NotificationChannel } from '../../domain/enums/notification-channel.enum';
import { NotificationStatus } from '../../domain/enums/notification-status.enum';
import { Notification } from '../../domain/entities/notification.entity';

export class NotificationResponseDto {
  @ApiProperty() id: string;
  @ApiProperty() recipientId: string;
  @ApiProperty({ enum: RecipientType }) recipientType: RecipientType;
  @ApiProperty({ enum: NotificationChannel }) channel: NotificationChannel;
  @ApiProperty() subject: string;
  @ApiProperty() body: string;
  @ApiProperty({ enum: NotificationStatus }) status: NotificationStatus;
  @ApiProperty() sentAt: Date;

  static fromDomain(n: Notification): NotificationResponseDto {
    const dto = new NotificationResponseDto();
    dto.id = n.id;
    dto.recipientId = n.recipientId;
    dto.recipientType = n.recipientType;
    dto.channel = n.channel;
    dto.subject = n.subject;
    dto.body = n.body;
    dto.status = n.status;
    dto.sentAt = n.sentAt;
    return dto;
  }
}
