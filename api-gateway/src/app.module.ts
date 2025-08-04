import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AuthConfig, authConfig } from 'config/auth.config';
import { appConfigSchema } from 'config/config.types';
import { TypedConfigService } from 'config/typed-config.service';
import { JwtModule } from '@nestjs/jwt';
import { HttpModule } from '@nestjs/axios';
import { HealthController } from './health.controller';
import { JwtConditionalGuard } from './auth.guard';
import { RolesGuard } from './roles.guard';
import { RateLimitGuard } from './rate-limit.guard';
@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [authConfig],
      envFilePath: `.env.${process.env.NODE_ENV || 'development'}`,
      validationSchema: appConfigSchema,
      validationOptions: {
        abortEarly: true,
      },
    }),
    HttpModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: TypedConfigService) => ({
        secret: config.get<AuthConfig>('auth')?.jwt.secret,
        signOptions: {
          expiresIn: config.get<AuthConfig>('auth')?.jwt.expiresIn,
        },
      }),
    }),
  ],
  controllers: [AppController, HealthController],
  providers: [
    AppService,
    JwtConditionalGuard,
    RolesGuard,
    RateLimitGuard,
    {
      provide: TypedConfigService,
      useExisting: ConfigService,
    },
  ],
})
export class AppModule {}
