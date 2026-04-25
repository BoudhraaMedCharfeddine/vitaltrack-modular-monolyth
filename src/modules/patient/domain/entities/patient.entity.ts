import { SSN } from '../value-objects/ssn.value-object';
import { Pathology } from '../enums/pathology.enum';

export class Patient {
  readonly id: string;
  readonly firstName: string;
  readonly lastName: string;
  readonly birthDate: Date;
  readonly ssn: SSN;
  readonly pathologies: Pathology[];
  readonly referringPractitionerId: string | null;
  readonly createdAt: Date;

  constructor(props: {
    id: string;
    firstName: string;
    lastName: string;
    birthDate: Date;
    ssn: SSN;
    pathologies: Pathology[];
    referringPractitionerId: string | null;
    createdAt: Date;
  }) {
    this.id = props.id;
    this.firstName = props.firstName;
    this.lastName = props.lastName;
    this.birthDate = props.birthDate;
    this.ssn = props.ssn;
    this.pathologies = props.pathologies;
    this.referringPractitionerId = props.referringPractitionerId;
    this.createdAt = props.createdAt;
  }

  get fullName(): string {
    return `${this.firstName} ${this.lastName}`;
  }
}
