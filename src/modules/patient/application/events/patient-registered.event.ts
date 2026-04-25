export class PatientRegisteredEvent {
  constructor(
    public readonly patientId: string,
    public readonly fullName: string,
    public readonly pathologies: string[],
  ) {}
}
