import { Pathology } from '../../domain/enums/pathology.enum';

export class RegisterPatientCommand {
  constructor(
    public readonly firstName: string,
    public readonly lastName: string,
    public readonly birthDate: Date,
    public readonly socialSecurityNumber: string,
    public readonly pathologies: Pathology[],
    public readonly referringPractitionerId: string | null,
  ) {}
}
