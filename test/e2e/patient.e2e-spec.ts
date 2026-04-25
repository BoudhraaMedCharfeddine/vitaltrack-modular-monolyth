import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from '../../src/app.module';

describe('Patient (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('POST /patients — creates a patient', async () => {
    const res = await request(app.getHttpServer())
      .post('/patients')
      .send({
        firstName: 'Jean',
        lastName: 'Dupont',
        birthDate: '1980-03-15',
        socialSecurityNumber: '180036512345678',
        pathologies: ['DIABETES', 'HYPERTENSION'],
      })
      .expect(201);

    expect(res.body.id).toBeDefined();
  });

  it('POST /patients — rejects invalid SSN', async () => {
    await request(app.getHttpServer())
      .post('/patients')
      .send({
        firstName: 'Jean',
        lastName: 'Dupont',
        birthDate: '1980-03-15',
        socialSecurityNumber: '12345',
        pathologies: [],
      })
      .expect(400);
  });

  it('GET /patients/:id — returns 404 for unknown patient', async () => {
    await request(app.getHttpServer())
      .get('/patients/00000000-0000-0000-0000-000000000000')
      .expect(404);
  });

  it('GET /patients — lists patients', async () => {
    const res = await request(app.getHttpServer()).get('/patients').expect(200);
    expect(res.body.data).toBeInstanceOf(Array);
    expect(res.body.total).toBeGreaterThanOrEqual(0);
  });
});
