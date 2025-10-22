console.log('-------------------- Actividad 8 - Destructuracion -------------------);');


//Crear una interface denominado Hero
interface Hero {
    name: string;
    age: number;
    key: string;
    rank?: string;
}

//Crear un objeto denominado person
const person: Hero = {
    name: 'Tony Start',
    age: 42,
    key: 'Iroman'
};

//Función useContext mejorada
const useContext = ({ name, age, key, rank }: Hero) => {
    return {
        keyName: key,
        user: {
            name,
            age
        },
        rank: rank
    }
};


//Desestructurar person para almacenar sus propiedades en constantes
console.log("--- Desestructuración Básica ---");
const { name, age, key } = person;
console.log({ name, age, key });      // Imprime como un objeto
console.log(name, age, key);          // Imprime solo los valores

//Usar alias para almacenar el valor de las propiedades
console.log("\n--- Desestructuración con Alias ---");
const { name: nameHero, age: ageHero, key: keyHero } = person;
console.log({ nameHero, ageHero, keyHero });


//Invoca la función useContext()
console.log("\n--- Resultado de la Función ---");
const context = useContext(person);
console.log(context);

//Desestructura el objeto obtenido de la llamada de useContext
console.log("\n--- Desestructuración del Resultado ---");
const { keyName, user, rank } = useContext(person);
console.log({ keyName, user, rank });

//Desestructura el objeto anidado 'user' y cambia los nombres por alias
console.log("\n--- Desestructuración Anidada con Alias ---");
const { name: nameH, age: ageH } = user;
console.log({ keyName, nameH, ageH, rank });