console.log('----------------------------Actividad 6----------------------------');//Definir array 
const myArray:number[] = [1,2,3,4,5,6];

//Imprimir array
for(const myNumber of myArray){
    console.log(myNumber, 'Hola Luis Angel');
}

//agg datos al final del array
myArray.push(7);
myArray.push(8);

//imprimir array
console.log(myArray);

//Nuevo array usando spread
const myArray2 = [...myArray];
console.log({myArray, myArray2});

//Agregar datos al nuevo array
myArray2.push(9);
myArray2.push(10);
myArray2.push(11);

console.log({myArray, myArray2});

//declaracion y tipado basico
const numbersA: number[] = [1,2,3]; //tipo dato numerio
const numbersB: Array<number> = [4,5,6]; //tipo dato array de numeros

const tags: string[] = ['js','ts']; //tipo strings
const mixed: Array<number | string> = [1,'dos',3]; //tipo mixto string y numericos

console.log(numbersA, numbersB, tags, mixed);

//patron inmutable crear nuevos arrays
const base: ReadonlyArray<number> = [10,20,25,40,50,5,30];
//toSorted requiere target moderno
const sortedcopy = [...base].sort((a,b) => a-b); //ordena de menor a mayor
const addedcopy = [...base, 40]; //crea una copia y agrega el 40
const filteredcopy = base.filter(n => n > 15); //crea una copia y filtra los mayores a 15

//imprimios los resultados
console.log('base', base);
console.log('sortedcopy', sortedcopy);
console.log('addedcopy', addedcopy);
console.log('filteredcopy', filteredcopy);

