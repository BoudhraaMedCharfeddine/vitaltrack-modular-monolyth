import {
  Controller,
  Post,
  Get,
  Param,
  Body,
  ParseUUIDPipe,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { RegisterPractitionerHandler } from '../../application/commands/register-practitioner.handler';
import { GetPractitionerHandler } from '../../application/queries/get-practitioner.handler';
import { RegisterPractitionerDto } from '../../application/dtos/register-practitioner.dto';
import { RegisterPractitionerCommand } from '../../application/commands/register-practitioner.command';
import { GetPractitionerQuery } from '../../application/queries/get-practitioner.query';

@ApiTags('practitioners')
@Controller('practitioners')
export class PractitionerController {
  constructor(
    private readonly registerHandler: RegisterPractitionerHandler,
    private readonly getHandler: GetPractitionerHandler,
  ) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Enregistrer un médecin' })
  async register(@Body() dto: RegisterPractitionerDto) {
    const id = await this.registerHandler.execute(
      new RegisterPractitionerCommand(dto.firstName, dto.lastName, dto.rppsNumber, dto.specialty),
    );
    return { id };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Récupérer un médecin par ID' })
  getOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.getHandler.execute(new GetPractitionerQuery(id));
  }
}
