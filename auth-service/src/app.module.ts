import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypedConfigService } from './config/typed-config.service';
import { authConfig } from './config/auth.config';
import { typeOrmConfig } from './config/database.config';
import { appConfigSchema } from './config/config.types';
import { UsersModule } from './users/users.module';
import { User } from './users/user.entity/user.entity';

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (configService: TypedConfigService) => ({
        ...configService.get('database'),
        entities: [User],
      }),
    }),
    ConfigModule.forRoot({
      isGlobal: true,
      load: [typeOrmConfig, authConfig],
      envFilePath: `.env.${process.env.NODE_ENV || 'development'}`,
      validationSchema: appConfigSchema,
      validationOptions: {
        abortEarly: true,
      },
    }),
    UsersModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    {
      provide: TypedConfigService,
      useExisting: ConfigService,
    },
  ],
})
export class AppModule {}
