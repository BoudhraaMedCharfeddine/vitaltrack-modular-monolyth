import {
  Controller,
  Post,
  Get,
  Param,
  Body,
  Query,
  ParseUUIDPipe,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { SubmitMeasurementHandler } from '../../application/commands/submit-measurement.handler';
import { GetMeasurementHistoryHandler } from '../../application/queries/get-measurement-history.handler';
import { SubmitMeasurementDto } from '../../application/dtos/submit-measurement.dto';
import { SubmitMeasurementCommand } from '../../application/commands/submit-measurement.command';
import { GetMeasurementHistoryQuery } from '../../application/queries/get-measurement-history.query';
import { MeasurementType } from '../../domain/enums/measurement-type.enum';

@ApiTags('measurements')
@Controller()
export class MeasurementController {
  constructor(
    private readonly submitHandler: SubmitMeasurementHandler,
    private readonly historyHandler: GetMeasurementHistoryHandler,
  ) {}

  @Post('measurements')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Soumettre une nouvelle mesure' })
  async submit(@Body() dto: SubmitMeasurementDto) {
    const id = await this.submitHandler.execute(
      new SubmitMeasurementCommand(
        dto.patientId,
        dto.type,
        dto.value,
        dto.source,
        new Date(dto.recordedAt),
      ),
    );
    return { id };
  }

  @Get('patients/:id/measurements')
  @ApiOperation({ summary: 'Historique des mesures d\'un patient' })
  @ApiQuery({ name: 'type', required: false, enum: MeasurementType })
  @ApiQuery({ name: 'from', required: false, type: String })
  @ApiQuery({ name: 'to', required: false, type: String })
  history(
    @Param('id', ParseUUIDPipe) patientId: string,
    @Query('type') type?: MeasurementType,
    @Query('from') from?: string,
    @Query('to') to?: string,
  ) {
    return this.historyHandler.execute(
      new GetMeasurementHistoryQuery(
        patientId,
        type,
        from ? new Date(from) : undefined,
        to ? new Date(to) : undefined,
      ),
    );
  }
}
