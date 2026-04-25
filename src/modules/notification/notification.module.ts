import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NotificationOrmEntity } from './infrastructure/persistence/entities/notification-orm.entity';
import { TypeOrmNotificationRepository } from './infrastructure/persistence/repositories/typeorm-notification.repository';
import { NOTIFICATION_REPOSITORY } from './domain/ports/notification-repository.port';
import { SendAlertNotificationHandler } from './application/commands/send-alert-notification.handler';
import { GetNotificationsHandler } from './application/queries/get-notifications.handler';
import { AlertTriggeredListener } from './application/listeners/alert-triggered.listener';
import { NotificationController } from './presentation/controllers/notification.controller';
import { PatientModule } from '@modules/patient';

@Module({
  imports: [TypeOrmModule.forFeature([NotificationOrmEntity]), PatientModule],
  controllers: [NotificationController],
  providers: [
    { provide: NOTIFICATION_REPOSITORY, useClass: TypeOrmNotificationRepository },
    SendAlertNotificationHandler,
    GetNotificationsHandler,
    AlertTriggeredListener,
  ],
})
export class NotificationModule {}
