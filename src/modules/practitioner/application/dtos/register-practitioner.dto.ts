import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsEnum, Matches } from 'class-validator';
import { MedicalSpecialty } from '../../domain/enums/medical-specialty.enum';

export class RegisterPractitionerDto {
  @ApiProperty()
  @IsString()
  firstName: string;

  @ApiProperty()
  @IsString()
  lastName: string;

  @ApiProperty({ description: 'Numéro RPPS (11 chiffres)', example: '12345678901' })
  @Matches(/^\d{11}$/, { message: 'RPPS must be exactly 11 digits' })
  rppsNumber: string;

  @ApiProperty({ enum: MedicalSpecialty })
  @IsEnum(MedicalSpecialty)
  specialty: MedicalSpecialty;
}
