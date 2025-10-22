console.log('-------------------- Actividad 9 - Array-Destructuracion -------------------);');


//Bases de la desestructuración
console.log("--- Fase 1 ---");
const characterNames = ['Leonel Messi', 'Cristiano Ronaldo', 'Neimar Jr.'];
const [data1, data2, data3] = characterNames;
console.log({ data1, data2, data3 });

const [, , neimar] = characterNames;
console.log({ neimar });


//Función que retorna un arreglo
console.log("\n--- Fase 2 ---");
const returnsArrayFn = () => {
    return ['ABC', 123] as const; // Agregamos const para evitar cambios en el array.
};

const [letters, numbers] = returnsArrayFn();
console.log(letters, numbers);


//Tarea - Implementar useState
console.log("\n--- Fase 3 ---");
const useState = (initialValue: string) => {
    const setValue = (newValue: string) => {
        console.log(newValue);
    };
    return [initialValue, setValue] as const;
};

//Ejemplo de uso
const [name, setName] = useState('Roberto carlos');
console.log(name); // Roberto carlos
setName('Ronaldiño Gaucho'); // Imprime "Ronaldiño Gaucho"