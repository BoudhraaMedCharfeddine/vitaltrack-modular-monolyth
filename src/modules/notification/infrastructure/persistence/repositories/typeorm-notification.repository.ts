import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { NotificationOrmEntity } from '../entities/notification-orm.entity';
import { INotificationRepository } from '../../../domain/ports/notification-repository.port';
import { Notification } from '../../../domain/entities/notification.entity';

@Injectable()
export class TypeOrmNotificationRepository implements INotificationRepository {
  constructor(
    @InjectRepository(NotificationOrmEntity)
    private readonly repo: Repository<NotificationOrmEntity>,
  ) {}

  async save(notification: Notification): Promise<void> {
    await this.repo.save(this.toOrm(notification));
  }

  async findByRecipient(recipientId: string): Promise<Notification[]> {
    const rows = await this.repo.find({
      where: { recipientId },
      order: { sentAt: 'DESC' },
    });
    return rows.map((r) => this.toDomain(r));
  }

  private toOrm(n: Notification): NotificationOrmEntity {
    const orm = new NotificationOrmEntity();
    orm.id = n.id;
    orm.recipientId = n.recipientId;
    orm.recipientType = n.recipientType;
    orm.channel = n.channel;
    orm.subject = n.subject;
    orm.body = n.body;
    orm.status = n.status;
    orm.sentAt = n.sentAt;
    return orm;
  }

  private toDomain(orm: NotificationOrmEntity): Notification {
    return new Notification({
      id: orm.id,
      recipientId: orm.recipientId,
      recipientType: orm.recipientType,
      channel: orm.channel,
      subject: orm.subject,
      body: orm.body,
      status: orm.status,
      sentAt: orm.sentAt,
    });
  }
}
