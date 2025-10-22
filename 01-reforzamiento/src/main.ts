import './style.css'
import './base/01-const-let'
import './actividades/actividad3/02-template-string'
//import { renderFase4TemplateHtml } from './actividades/actividad3/02-template-string'
import './actividades/actividad4/03-objetos-literales'
//import {rendeListHTML} from './actividades/actividad4/03-objetos-literales'
import './actividades/actividad5/interface.ts'
import {formatStudent, findCourseById, courses, computeWorkload, students } from './actividades/actividad5/interface';
import './actividades/actividad6/arrays.ts'
import './actividades/actividad7/functions.ts'
import './actividades/actividad8/destructuracion.ts'
import './actividades/actividad9/array-destructuracion.ts'
import './actividades/actividad10/interfaces-renumeraciones.ts'
import { getHeroeByID, getHeroeByOwner } from "./actividades/actividad10/GetHeroData";
import { Owner } from "./actividades/actividad10/interfaces-renumeraciones.ts";
import './actividades/actividad11/promise.ts';
import './actividades/actividad12/fetch-api.ts';
import './actividades/actividad13/async-await.ts';



console.log("Héroe con id=2:", getHeroeByID(2));
console.log("Héroes de DC:", getHeroeByOwner(Owner.DC));
console.log("Héroes de Marvel:", getHeroeByOwner(Owner.Marvel));


document.querySelector<HTMLDivElement>('#app')!.innerHTML = `

  <div>
    <section>
    ${formatStudent(students[0])}
    <br>
      ${formatStudent({ id: 'stu-002', name: 'Luis', progress: 71 })}
    </section>
    <section>
    <p> curso: ${courses[0].title} </p>
    <p> unidades: ${courses[0].units} </p>
    </section>
    <div class="card">
      <button id="counter" type="button"></button>
    </div>
    <p class="read-the-docs">
      Click on the Vite and TypeScript logos to learn more
    </p>
  </div>
`
const curse = findCourseById(courses, 'c-102');
`<section id='find-course'>
  <p>Curso: ${curse?.id} </p>
  <p>Titulo: ${curse?.title} </p>
  <p>Horas del curso: ${curse?.units} </p>
</section>`

const hours = computeWorkload(courses);
`<section id='compute-work-load'>
  <p>Horas totales de los cursos: ${ hours }</p>
</section>`

