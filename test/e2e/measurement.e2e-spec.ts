import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from '../../src/app.module';

describe('Measurement (e2e)', () => {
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
      firstName: 'Alice',
      lastName: 'Martin',
      birthDate: '1975-07-20',
      socialSecurityNumber: '275076512345678',
      pathologies: ['DIABETES'],
    });
    patientId = res.body.id;
  });

  afterAll(async () => {
    await app.close();
  });

  it('POST /measurements — submits a valid measurement', async () => {
    const res = await request(app.getHttpServer())
      .post('/measurements')
      .send({
        patientId,
        type: 'BLOOD_GLUCOSE',
        value: 1.2,
        source: 'MANUAL',
        recordedAt: new Date().toISOString(),
      })
      .expect(201);

    expect(res.body.id).toBeDefined();
  });

  it('POST /measurements — rejects value out of physical range', async () => {
    await request(app.getHttpServer())
      .post('/measurements')
      .send({
        patientId,
        type: 'BLOOD_GLUCOSE',
        value: 99,
        source: 'MANUAL',
        recordedAt: new Date().toISOString(),
      })
      .expect(400);
  });

  it('POST /measurements — rejects unknown patient', async () => {
    await request(app.getHttpServer())
      .post('/measurements')
      .send({
        patientId: '00000000-0000-0000-0000-000000000000',
        type: 'HEART_RATE',
        value: 75,
        source: 'MANUAL',
        recordedAt: new Date().toISOString(),
      })
      .expect(404);
  });

  it('GET /patients/:id/measurements — returns measurement history', async () => {
    const res = await request(app.getHttpServer())
      .get(`/patients/${patientId}/measurements`)
      .expect(200);

    expect(res.body).toBeInstanceOf(Array);
  });
});
