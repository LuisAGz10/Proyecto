console.log('-------------------- Actividad 7 - Funciones -------------------);');
//definimos función
function greet(name : string): string {
    return `Hola, ${name}`;
}

//mandamos a llamar la función y imprime
const message = greet('Luis Angel, bienvenido a TypeScript y Vite.'); 
console.log(message);

//definir nueva función
const greet2 = (name: string): string => {
    return `Hola, ${name}`;
}

//mandamos a llamar la función e imprime
const message2 = greet2('Lionel Messi, bienvenido a PSG.');
console.log(message, message2);

//convertir la sig funcion a una funcion de arrow function
function getuser(){
    return {
        id: 'abc123',
        username: 'profesor'
    }
}

//llamar la función e imprimir
//console.log(getuser());
console.log('getuser', getuser());
const user = getuser();
console.log(user); 

//respuesta
const getuser2 = () => {
    return {
      id: 'abc123456',
      username: 'elprofesor'
    };
}
//llamar la función getuser2 e imprimir
const user2 = getuser2();
console.log(user2);

const getstudent = () => ({
    id: 'stu-001',
    username: 'Angel Gomez'
});
const student = getstudent();
console.log(student);

const myNumber: number[] = [1, 2, 3, 4, 5];
myNumber.forEach((value) =>{
    console.log({value});
});

function greet3(name: string, title?: string): string {
    return title ? `Hola, ${title} ${name}` : `Hola, ${name}`;
}

// Usar la función greet3 e imprimir el resultado
const message3 = greet3('Gomez, como esta?', 'Sr.');
console.log(message, message2, message3);

function padleft(text: string, count: number = 2, char: string = ''): string {
    return char.repeat(count) + text;
}

// Usar la función padleft e imprimir el resultado
const paddedText = padleft('Hola', 4, '*');
console.log(paddedText);

function average(...values: number[]): number {
    return values.length ? values.reduce((a,b) => a + b, 0) / values.length : 0;   
}

// Usar la función average e imprimir el resultado
const avg = average(10, 20, 30, 40);
console.log('average:', avg);

type FormatOpts = {upper?: boolean; trim?: boolean; prefix?: string};

function formatText(text: string, { upper = false, trim = true, prefix = '' }: 
    FormatOpts = {}): string 
{
    const cleaned = trim ? text.trim() : text;
    const core = upper ? cleaned.toUpperCase() : cleaned;
    return `${prefix}${core}`; 
}

// Usar la función formatText e imprimir el resultado
const formatted = formatText('  ejemplo ', { upper: true, prefix: '>> ' });
console.log('formatted:', formatted);

console.log(greet3('Ana, como se encuentra?.'), greet3('Ana', 'Lic.'));
console.log(padleft('TS', 5, '-'), average(10, 20, 30));
console.log(formatText('  hola mundo  ', { upper: true, prefix:'>' }))
