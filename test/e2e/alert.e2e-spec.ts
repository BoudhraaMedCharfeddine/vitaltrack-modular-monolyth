import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from '../../src/app.module';

describe('Alert (e2e) — full flow', () => {
  let app: INestApplication;
  let patientId: string;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
    await app.init();

    const res = await request(app.getHttpServer()).post('/patients').send({
      firstName: 'Bob',
      lastName: 'Leroy',
      birthDate: '1960-11-05',
      socialSecurityNumber: '160116512345678',
      pathologies: ['HYPERTENSION'],
    });
    patientId = res.body.id;
  });

  afterAll(async () => {
    await app.close();
  });

  it('submits a critical measurement and creates an alert and notification', async () => {
    // Submit a critically low glucose value (0.5 g/L ≤ 0.6 → CRITICAL_LOW)
    await request(app.getHttpServer())
      .post('/measurements')
      .send({
        patientId,
        type: 'BLOOD_GLUCOSE',
        value: 0.55,
        source: 'DEVICE',
        recordedAt: new Date().toISOString(),
      })
      .expect(201);

    // Give the event emitter time to process
    await new Promise((r) => setTimeout(r, 200));

    // Alert should have been created
    const alertsRes = await request(app.getHttpServer())
      .get(`/patients/${patientId}/alerts`)
      .expect(200);

    expect(alertsRes.body.length).toBeGreaterThanOrEqual(1);
    const alert = alertsRes.body[0];
    expect(alert.type).toBe('CRITICAL_LOW');
    expect(alert.status).toBe('PENDING');

    // Notification should have been created
    const notifRes = await request(app.getHttpServer())
      .get(`/notifications/${patientId}`)
      .expect(200);
    expect(notifRes.body.length).toBeGreaterThanOrEqual(1);

    // Acknowledge the alert
    await request(app.getHttpServer())
      .patch(`/alerts/${alert.id}/acknowledge`)
      .expect(204);

    // Verify status changed
    const updatedAlerts = await request(app.getHttpServer())
      .get(`/patients/${patientId}/alerts`)
      .expect(200);
    const pendingAlerts = updatedAlerts.body.filter((a: any) => a.id === alert.id);
    expect(pendingAlerts.length).toBe(0);
  });

  it('GET /patients/:id/alerts — returns empty for patient with no alerts', async () => {
    const res = await request(app.getHttpServer())
      .post('/patients')
      .send({
        firstName: 'Healthy',
        lastName: 'Patient',
        birthDate: '1990-01-01',
        socialSecurityNumber: '190016512345679',
        pathologies: [],
      });

    const freshPatientId = res.body.id;

    const alertsRes = await request(app.getHttpServer())
      .get(`/patients/${freshPatientId}/alerts`)
      .expect(200);

    expect(alertsRes.body).toEqual([]);
  });
});
