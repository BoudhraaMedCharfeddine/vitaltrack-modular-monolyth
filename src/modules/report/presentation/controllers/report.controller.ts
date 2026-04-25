import {
  Controller,
  Post,
  Get,
  Param,
  Body,
  ParseUUIDPipe,
  ParseIntPipe,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { GenerateMonthlyReportHandler } from '../../application/commands/generate-monthly-report.handler';
import { GetReportHandler } from '../../application/queries/get-report.handler';
import { GenerateReportDto } from '../../application/dtos/generate-report.dto';
import { GenerateMonthlyReportCommand } from '../../application/commands/generate-monthly-report.command';
import { GetReportQuery } from '../../application/queries/get-report.query';

@ApiTags('reports')
@Controller()
export class ReportController {
  constructor(
    private readonly generateHandler: GenerateMonthlyReportHandler,
    private readonly getHandler: GetReportHandler,
  ) {}

  @Post('reports/generate')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Générer un rapport mensuel pour un patient' })
  async generate(@Body() dto: GenerateReportDto) {
    const id = await this.generateHandler.execute(
      new GenerateMonthlyReportCommand(dto.patientId, dto.year, dto.month),
    );
    return { id };
  }

  @Get('patients/:id/reports/:year/:month')
  @ApiOperation({ summary: 'Récupérer un rapport par patient et période' })
  getOne(
    @Param('id', ParseUUIDPipe) patientId: string,
    @Param('year', ParseIntPipe) year: number,
    @Param('month', ParseIntPipe) month: number,
  ) {
    return this.getHandler.execute(new GetReportQuery(patientId, year, month));
  }
}
