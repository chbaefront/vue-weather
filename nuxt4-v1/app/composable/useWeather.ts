export type City = {
    id: number;
    name: string;
    state: string;
    country: string;
    coord: {
        lon: number;
        lat: number;
    };
}

const KEY = 'selectedCity';

export const useSelectedCity = () => useState<City | null>(KEY, () => null)