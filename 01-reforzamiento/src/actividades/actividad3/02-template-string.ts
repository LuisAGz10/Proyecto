console.log("\n -------- Actividad 3 -- Template String -------- \n \n");

// 3. Utilizar el backticks (`...`) y `${...}`:
const nombre = 'Luis';
const curso = 'JS/TS';
const msg1 = `Hola, ${nombre}. Bienvenido al curso ${curso}.`;
const msg2 = `Hoy es ${new Date().toLocaleDateString()}`;
console.log(msg1, msg2);

// 4. Practica con operaciones, llamadas a funciones y condicionales:
const a = 7, b = 5;
const etiqueta = (n: number) => (n % 2 === 0 ? 'par' : 'impar');
console.log(`${a} es ${etiqueta(a)}; ${b} es ${etiqueta(b)}; total -> ${a} + ${b} = ${a + b}`);

// 5. Crea un bloque multilinea y observa los saltos:
const ayuda = `
Comandos útiles:
- npm run dev
- npm run build
- npm run preview
`;
console.log(ayuda.trim());

// 6. Crea una pequeña "tarjeta" con HTML usando un template multilinea y pinta en el DOM y exportala:
export function renderFase4TemplateHtml() {
  const alumno = { nombre: 'Ana', avance: 85, tema: 'Template Strings' };

  const tarjeta = `
    <article class="card">
      <h2>${alumno.nombre}</h2>
      <p>Tema: <strong>${alumno.tema}</strong></p>
      <p>Avance: ${alumno.avance}%</p>
    </article>
  `;

  return tarjeta;
}

// 10. Usa la API Intl para mostrar formateos dentro de ${...}:
const precio = 1234.5;
const mxn = new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' }).format(precio);
const hoy = new Intl.DateTimeFormat('es-MX', { dateStyle: 'medium' }).format(new Date());
console.log(`Total: ${mxn} | Fecha: ${hoy}`);


// 11. Construye una sección de reporte con datos dinámicos:

// Objeto a crear: reporte
const reporte = {
  curso: 'JS/TS Bases',
  unidad: 1,
  temas: ['Variables', 'Template Strings', 'Funciones'],
  completado: 0.4
};

// Utilizando los valores de las propiedades del objeto reporte, muestra un bloque HTML
// usando un solo template string, ejemplo:

const templateHtmlReporte = `
<section>
  <h3>Curso: ${reporte.curso} (Unidad ${reporte.unidad})</h3>
  <p>Temas: ${reporte.temas.join(', ')}</p>
  <p>Progreso: ${Math.round(reporte.completado * 100)}%</p>
</section>
`;

console.log(templateHtmlReporte);