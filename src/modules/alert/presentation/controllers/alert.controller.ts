import { Controller, Get, Patch, Param, ParseUUIDPipe, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { GetActiveAlertsHandler } from '../../application/queries/get-active-alerts.handler';
import { AcknowledgeAlertHandler } from '../../application/commands/acknowledge-alert.handler';
import { GetActiveAlertsQuery } from '../../application/queries/get-active-alerts.query';
import { AcknowledgeAlertCommand } from '../../application/commands/acknowledge-alert.command';

@ApiTags('alerts')
@Controller()
export class AlertController {
  constructor(
    private readonly getActiveAlertsHandler: GetActiveAlertsHandler,
    private readonly acknowledgeAlertHandler: AcknowledgeAlertHandler,
  ) {}

  @Get('patients/:id/alerts')
  @ApiOperation({ summary: 'Lister les alertes PENDING d\'un patient' })
  getActive(@Param('id', ParseUUIDPipe) patientId: string) {
    return this.getActiveAlertsHandler.execute(new GetActiveAlertsQuery(patientId));
  }

  @Patch('alerts/:id/acknowledge')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Marquer une alerte comme prise en compte' })
  async acknowledge(@Param('id', ParseUUIDPipe) alertId: string) {
    await this.acknowledgeAlertHandler.execute(new AcknowledgeAlertCommand(alertId));
  }
}
