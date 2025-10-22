//type Owner = 'DC' | 'Marvel'; 
enum Owner {
    DC = 'DC',
    Marvel = 'Marvel'
}

// Definición de la interfaz Hero
export interface Hero {
    id: number;
    name: string;
    owner: string;
}

// Arreglo de héroes con el tipado de datos aplicado. [cite: 140, 178]
export const heroes: Hero[] = [
    {
        id: 1,
        name: 'Batman',
        owner: Owner.DC
    },
    {
        id: 2,
        name: 'Spiderman',
        owner: Owner.DC
    },
    {
        id: 3,
        name: 'Superman',
        owner: Owner.DC
    },
    {
        id: 4,
        name: 'Flash',
        owner: Owner.DC
    },
    {
        id: 5,
        name: 'Wolverine',
        owner: Owner.Marvel
    },
    {
        id: 6,
        name: 'Green Lantern',
        owner: Owner.DC
    },
];