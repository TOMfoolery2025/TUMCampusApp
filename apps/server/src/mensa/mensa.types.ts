
export interface MensaMeal {
    id: string;
    title: string;
    category: string;
    priceStudent: number;
    priceStaff: number;
    priceGuest: number;
    isVegetarian?: boolean;
    isVegan?: boolean;
}
