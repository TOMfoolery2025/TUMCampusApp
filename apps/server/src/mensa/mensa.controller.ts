// apps/server/src/mensa/mensa.controller.ts

import { Controller, Get, Query } from '@nestjs/common';
import { MensaService } from './mensa.service';
import { MensaMeal } from './mensa.types';

@Controller('mensa')
export class MensaController {
    constructor(private readonly mensaService: MensaService) {}


    @Get()
    async getMenu(
        @Query('date') dateStr?: string,
    ): Promise<MensaMeal[]> {
        const date = dateStr ? new Date(dateStr) : new Date();
        return this.mensaService.getMenuForDate(date);
    }

    @Get('today')
    async getTodayMenu(): Promise<MensaMeal[]> {
        const today = new Date();
        return this.mensaService.getMenuForDate(today);
    }
}
