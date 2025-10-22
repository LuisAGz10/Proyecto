console.log('-------------------- Actividad 10 - Interfaces y Enumeraciones -------------------);');

// Enumeración para los dueños
export enum Owner {
  DC = "DC",
  Marvel = "Marvel",
}

// Interface para definir la estructura de un héroe
export interface Hero {
  id: number;
  name: string;
  owner: Owner;
}
