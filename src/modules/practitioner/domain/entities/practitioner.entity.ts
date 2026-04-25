import { RPPS } from '../value-objects/rpps.value-object';
import { MedicalSpecialty } from '../enums/medical-specialty.enum';

export class Practitioner {
  readonly id: string;
  readonly firstName: string;
  readonly lastName: string;
  readonly rppsNumber: RPPS;
  readonly specialty: MedicalSpecialty;
  readonly createdAt: Date;

  constructor(props: {
    id: string;
    firstName: string;
    lastName: string;
    rppsNumber: RPPS;
    specialty: MedicalSpecialty;
    createdAt: Date;
  }) {
    this.id = props.id;
    this.firstName = props.firstName;
    this.lastName = props.lastName;
    this.rppsNumber = props.rppsNumber;
    this.specialty = props.specialty;
    this.createdAt = props.createdAt;
  }

  get fullName(): string {
    return `${this.firstName} ${this.lastName}`;
  }
}
