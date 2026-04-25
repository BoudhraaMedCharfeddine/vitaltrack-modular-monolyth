import { Controller, Get, Param, ParseUUIDPipe } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { GetNotificationsHandler } from '../../application/queries/get-notifications.handler';
import { GetNotificationsQuery } from '../../application/queries/get-notifications.query';

@ApiTags('notifications')
@Controller('notifications')
export class NotificationController {
  constructor(private readonly getNotificationsHandler: GetNotificationsHandler) {}

  @Get(':recipientId')
  @ApiOperation({ summary: 'Historique des notifications d\'un destinataire' })
  getByRecipient(@Param('recipientId', ParseUUIDPipe) recipientId: string) {
    return this.getNotificationsHandler.execute(new GetNotificationsQuery(recipientId));
  }
}
