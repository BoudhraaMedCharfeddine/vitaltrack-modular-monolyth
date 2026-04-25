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
import { RegisterPatientHandler } from '../../application/commands/register-patient.handler';
import { GetPatientHandler } from '../../application/queries/get-patient.handler';
import { ListPatientsHandler } from '../../application/queries/list-patients.handler';
import { RegisterPatientDto } from '../../application/dtos/register-patient.dto';
import { RegisterPatientCommand } from '../../application/commands/register-patient.command';
import { GetPatientQuery } from '../../application/queries/get-patient.query';
import { ListPatientsQuery } from '../../application/queries/list-patients.query';

@ApiTags('patients')
@Controller('patients')
export class PatientController {
  constructor(
    private readonly registerHandler: RegisterPatientHandler,
    private readonly getHandler: GetPatientHandler,
    private readonly listHandler: ListPatientsHandler,
  ) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Enregistrer un nouveau patient' })
  async register(@Body() dto: RegisterPatientDto) {
    const id = await this.registerHandler.execute(
      new RegisterPatientCommand(
        dto.firstName,
        dto.lastName,
        new Date(dto.birthDate),
        dto.socialSecurityNumber,
        dto.pathologies,
        dto.referringPractitionerId ?? null,
      ),
    );
    return { id };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Récupérer un patient par ID' })
  getOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.getHandler.execute(new GetPatientQuery(id));
  }

  @Get()
  @ApiOperation({ summary: 'Lister tous les patients (paginé)' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  list(@Query('page') page = 1, @Query('limit') limit = 20) {
    return this.listHandler.execute(new ListPatientsQuery(+page, +limit));
  }
}
