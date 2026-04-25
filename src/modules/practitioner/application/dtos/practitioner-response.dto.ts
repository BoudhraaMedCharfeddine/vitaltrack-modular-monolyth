import { ApiProperty } from '@nestjs/swagger';
import { MedicalSpecialty } from '../../domain/enums/medical-specialty.enum';
import { Practitioner } from '../../domain/entities/practitioner.entity';

export class PractitionerResponseDto {
  @ApiProperty() id: string;
  @ApiProperty() firstName: string;
  @ApiProperty() lastName: string;
  @ApiProperty() fullName: string;
  @ApiProperty() rppsNumber: string;
  @ApiProperty({ enum: MedicalSpecialty }) specialty: MedicalSpecialty;
  @ApiProperty() createdAt: Date;

  static fromDomain(p: Practitioner): PractitionerResponseDto {
    const dto = new PractitionerResponseDto();
    dto.id = p.id;
    dto.firstName = p.firstName;
    dto.lastName = p.lastName;
    dto.fullName = p.fullName;
    dto.rppsNumber = p.rppsNumber.value;
    dto.specialty = p.specialty;
    dto.createdAt = p.createdAt;
    return dto;
  }
}
