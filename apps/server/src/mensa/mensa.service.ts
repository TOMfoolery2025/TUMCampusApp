import { Injectable, InternalServerErrorException } from '@nestjs/common';
import axios from 'axios';
import { MensaMeal } from './mensa.types';

const BASE_URL =
    'https://www.stw.uni-heidelberg.de/external-tools/speiseplan/speiseplan.php';
const MODE = 'Mensa Bildungscampus Heilbronn';

@Injectable()
export class MensaService {
    async getMenuForDate(date: Date): Promise<MensaMeal[]> {
        try {
            const text = await this.fetchTextForDate(date);
            const meals = this.parseSpeiseplanText(text);
            return meals;
        } catch (e) {
            console.error('Error loading mensa menu', e);
            throw new InternalServerErrorException('Could not load mensa menu');
        }
    }

    private async fetchTextForDate(date: Date): Promise<string> {
        const ddmmyyyy = this.formatDateForSpeiseplan(date); // DD.MM.YYYY

        const url =
            `${BASE_URL}?lang=de` +
            `&mode=${encodeURIComponent(MODE)}` +
            `&date=${encodeURIComponent(ddmmyyyy)}`;

        const res = await axios.get(url, {
            responseType: 'text',
            headers: {
                'User-Agent':
                    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 ' +
                    '(KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
                Accept: 'text/html,application/xhtml+xml',
            },
        });

        return res.data as string;
    }

    private formatDateForSpeiseplan(date: Date): string {
        const d = `${date.getDate()}`.padStart(2, '0');
        const m = `${date.getMonth() + 1}`.padStart(2, '0');
        const y = date.getFullYear();
        return `${d}.${m}.${y}`;
    }

    private parseSpeiseplanText(text: string): MensaMeal[] {
        // 1) Remove HTML tags
        const cleaned = text.replace(/<[^>]+>/g, " ");

        // 2) Collapse whitespace
        let flat = cleaned.replace(/\s+/g, " ").trim();

        // 3) If closed → no meals
        if (flat.includes("Die Mensa ist an diesem Tag geschlossen")) {
            console.log("Mensa closed on this day.");
            return [];
        }

        // 4) Cut off everything BEFORE the header "Gericht Ausgabe Studis Bed. Gast"
        const headerMarker = "Gericht Ausgabe Studis Bed. Gast";
        const headerIndex = flat.indexOf(headerMarker);

        if (headerIndex !== -1) {
            flat = flat.slice(headerIndex + headerMarker.length).trim();
        }

        // 5) Extract EVERY dish pattern:
        // "<title> Ausgabe:<category> Studis:<x>€Bed.:<y>€Gast:<z>€"
        const dishRegex =
            /(.*?)\s+Ausgabe:\s*(.*?)\s+Studis?:\s*([\d.,]+)€?\s*Bed\.?:\s*([\d.,]+)€?\s*Gast:?\s*([\d.,]+)€?/g;

        const meals: MensaMeal[] = [];
        let match: RegExpExecArray | null;
        let index = 0;

        while ((match = dishRegex.exec(flat)) !== null) {
            const title = match[1].trim();
            const category = match[2].trim();
            const studisRaw = match[3];
            const bedRaw = match[4];
            const gastRaw = match[5];

            const toNumber = (s: string) => parseFloat(s.replace(",", "."));

            const titleLower = title.toLowerCase();
            const categoryLower = category.toLowerCase();

            const isVegan =
                categoryLower.includes("vegan") || titleLower.includes("vegan");
            const isVegetarian =
                isVegan ||
                categoryLower.includes("vegetar") ||
                titleLower.includes("vegetar");

            meals.push({
                id: `${Date.now()}-${index}`,
                title,
                category,
                priceStudent: toNumber(studisRaw),
                priceStaff: toNumber(bedRaw),
                priceGuest: toNumber(gastRaw),
                isVegan,
                isVegetarian,
            });

            index++;
        }

        console.log("Extracted meals:", meals);

        return meals;
    }
}