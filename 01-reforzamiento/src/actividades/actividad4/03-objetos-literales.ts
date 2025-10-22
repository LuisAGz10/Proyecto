console.log("\n -------- Actividad 4 -- Objetos Literales -------- \n \n");

const student = {
    firstName: "Luis",
    lastName: "Gomez",
    semestre: 5,
    tutor: { firstName: "Angel" }, // tutor is now an object with firstName
    age: 21,
    active: true,
    major: 'Ingeniería en Sistemas', 
}

//imprime valor de una propiedad de un objeto
console.log('Person', student);
console.log("Nombre: " + student.firstName);
console.log("Apellido: " + student.lastName);
console.log("Edad: " + student.age); 

// Modificar un valor de un objeto

//FASE 2
console.log("\n -- Acceso, act y propiedades -- \n");

//acceso
console.log(student.firstName);
console.log(student['major'] );

student.age = 22; //modificar
student.semestre = 6; //agregar nueva propiedad

// console.log(student.notExist); // Removed: Property does not exist

console.log(student.tutor?.firstName ?? 'No tutor'); //undefined

//fase3
console.log('\n\n--- Métodos y this ---\n\n\n');

const course = {
  title: 'JS/TS Basics',
  enrolled: 25,
  add(n: number) { this.enrolled += n; },
  summary() { return `${this.title} (${this.enrolled} enrolled)`; }
};

course.add(5);
console.log(course.summary());

// Nota: Evita arrow functions para métodos con this (por ahora).


/* Fase 4 */
console.log('\n\n--- Atajos y propiedades computadas ---\n\n\n');

const name = 'Luis';
const group = 'IS-301';

// shorthand
const profile = { name, group };
console.log(profile);

// Propiedad computada
const fieldKey = 'average';
const record = { [fieldKey]: 89, status: 'regular' }; //Observa el comportamiento de fieldKey
console.log(record);


/* Fase 5 */
console.log('\n\n--- Copias superficiales y fusión (spread) ---\n\n\n');

const base = { x: 1, nested: { z: 2 }};

// Copias superficiales
const shallowCopy = { ...base, x: 9 };
console.log('shallowCopy:', shallowCopy);

// Fusión
const preferences = { theme: 'dark' };
const user = { id: 7, name: 'Ana' };
const userProfile = { ...user, ...preferences }; // Fusión de user y preferences
console.log('userProfile:', userProfile);

// Warning: copia superficial -> referencias compartidas
shallowCopy.nested.z = 100;
console.log(base.nested.z); // 100


/* Fase 6 */
console.log('\n\n--- Arreglos de objetos + render en DOM---\n\n\n');

// Crear un arreglo de objetos.
const students = [
  { name: 'Ana', progress: 85, topic: 'Objects' },
  { name: 'Luis', progress: 91, topic: 'Spread' },
  { name: 'Mia', progress: 72, topic: 'Destructuring'}
];

// Render en DOM del Objeto students
const listHTML = `
  <section>
    <h2>Students</h2>
    <ul>
      ${students.map(s => `<li>${s.name} - ${s.topic} (${s.progress}%)</li>`).join('')}
    </ul>
  </section>
`;

// Export para la opción modular
export function rendeListHTML() {
  return listHTML;
}


/* Fase 7 */
console.log('\n\n--- Destructuración con valores por defecto ---\n\n\n');

const config: { port: number; mode: string; host?: string } = { port: 5173, mode: 'dev' };

// Destructuración de config
const { port, mode, host = 'localhost' } = config;
console.log(`Server: http://${host}:${port} | mode: ${mode}`);


/* Fase 8 */
console.log('\n\n--- JSON: serializar y recuperar ---\n\n\n');

// Convertir a string un objeto
const jsonText = JSON.stringify(students);
console.log('JSON:', jsonText);

// Recurper objeto - convierte de string a objeto
const studentsParsed = JSON.parse(jsonText);
console.log('Parsed:', studentsParsed);



