import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsDateString, IsEnum, IsArray, IsOptional, IsUUID, Matches } from 'class-validator';
import { Pathology } from '../../domain/enums/pathology.enum';

export class RegisterPatientDto {
  @ApiProperty()
  @IsString()
  firstName: string;

  @ApiProperty()
  @IsString()
  lastName: string;

  @ApiProperty({ example: '1990-05-15' })
  @IsDateString()
  birthDate: string;

  @ApiProperty({ description: 'Numéro de sécurité sociale FR (15 chiffres)', example: '123456789012345' })
  @Matches(/^\d{15}$/, { message: 'SSN must be exactly 15 digits' })
  socialSecurityNumber: string;

  @ApiProperty({ enum: Pathology, isArray: true })
  @IsArray()
  @IsEnum(Pathology, { each: true })
  pathologies: Pathology[];

  @ApiPropertyOptional()
  @IsOptional()
  @IsUUID()
  referringPractitionerId?: string;
}
