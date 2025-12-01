// apps/server/src/mensa/mensa.module.ts

import { Module } from '@nestjs/common';
import { MensaController } from './mensa.controller';
import { MensaService } from './mensa.service';

@Module({
    controllers: [MensaController],
    providers: [MensaService],
})
export class MensaModule {}
