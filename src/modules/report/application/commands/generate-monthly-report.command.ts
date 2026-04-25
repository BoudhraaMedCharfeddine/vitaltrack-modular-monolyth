export class GenerateMonthlyReportCommand {
  constructor(
    public readonly patientId: string,
    public readonly year: number,
    public readonly month: number,
  ) {}
}
