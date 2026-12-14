
export type Size = 'piccola' | 'media' | 'grande';

export const sizes: Size[] = ['piccola', 'media', 'grande'];

export type Shelter = {
    id: string;
    name: string;
    city: string;
}

export type Dog = {
    id: string;
    name: string;
    breed: string;
    ageYears: number;
    size: Size;
    vaccinated: boolean;
    shelterId: string;
}


export type DogInput = Omit<Dog, 'id'>;


export type DogWithShelter = Dog & {
    shelter: Shelter | null;
}
