import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { PatientModule } from '@modules/patient';
import { PractitionerModule } from '@modules/practitioner';
import { MeasurementModule } from '@modules/measurement';
import { AlertModule } from '@modules/alert';
import { NotificationModule } from '@modules/notification';
import { ReportModule } from '@modules/report';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    EventEmitterModule.forRoot(),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        host: config.get<string>('DATABASE_HOST', 'localhost'),
        port: config.get<number>('DATABASE_PORT', 5432),
        database: config.get<string>('DATABASE_NAME', 'vitaltrack'),
        username: config.get<string>('DATABASE_USER', 'postgres'),
        password: config.get<string>('DATABASE_PASSWORD', 'postgres'),
        autoLoadEntities: true,
        synchronize: config.get<string>('NODE_ENV') !== 'production',
      }),
    }),
    PatientModule,
    PractitionerModule,
    MeasurementModule,
    AlertModule,
    NotificationModule,
    ReportModule,
  ],
})
export class AppModule {}
