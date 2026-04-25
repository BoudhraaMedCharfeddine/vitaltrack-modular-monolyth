import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Pathology } from '../../domain/enums/pathology.enum';
import { Patient } from '../../domain/entities/patient.entity';

export class PatientResponseDto {
  @ApiProperty() id: string;
  @ApiProperty() firstName: string;
  @ApiProperty() lastName: string;
  @ApiProperty() fullName: string;
  @ApiProperty() birthDate: Date;
  @ApiProperty() socialSecurityNumber: string;
  @ApiProperty({ enum: Pathology, isArray: true }) pathologies: Pathology[];
  @ApiPropertyOptional() referringPractitionerId: string | null;
  @ApiProperty() createdAt: Date;

  static fromDomain(patient: Patient): PatientResponseDto {
    const dto = new PatientResponseDto();
    dto.id = patient.id;
    dto.firstName = patient.firstName;
    dto.lastName = patient.lastName;
    dto.fullName = patient.fullName;
    dto.birthDate = patient.birthDate;
    dto.socialSecurityNumber = patient.ssn.value;
    dto.pathologies = patient.pathologies;
    dto.referringPractitionerId = patient.referringPractitionerId;
    dto.createdAt = patient.createdAt;
    return dto;
  }
}

export class PaginatedPatientResponseDto {
  @ApiProperty({ type: [PatientResponseDto] }) data: PatientResponseDto[];
  @ApiProperty() total: number;
  @ApiProperty() page: number;
  @ApiProperty() limit: number;
}
