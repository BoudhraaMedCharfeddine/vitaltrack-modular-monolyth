import { MedicalSpecialty } from '../../domain/enums/medical-specialty.enum';

export class RegisterPractitionerCommand {
  constructor(
    public readonly firstName: string,
    public readonly lastName: string,
    public readonly rppsNumber: string,
    public readonly specialty: MedicalSpecialty,
  ) {}
}
