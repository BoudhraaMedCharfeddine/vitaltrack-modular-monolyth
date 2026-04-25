export class GetReportQuery {
  constructor(
    public readonly patientId: string,
    public readonly year: number,
    public readonly month: number,
  ) {}
}
