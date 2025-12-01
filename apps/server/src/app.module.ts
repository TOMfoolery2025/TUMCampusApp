import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';

import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { MensaController } from './mensa/mensa.controller';
import { MensaService } from './mensa/mensa.service';
import { MensaModule } from './mensa/mensa.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['apps/server/.env.test'], // your env file
    }),

    MongooseModule.forRoot(
      process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/tum-campus-app',
    ),

    AuthModule,

    MensaModule,
  ],
  controllers: [AppController, MensaController], // 👈 this hooks up GET /
  providers: [AppService, MensaService],      // can be empty for now
})
export class AppModule {}
