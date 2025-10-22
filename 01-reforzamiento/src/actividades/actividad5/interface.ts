// Part 1:
/* Fase 1. */
console.log('\n\n--- Actividad 5 -- Fase 1. Modelado básico con interfaces ----\n\n');

// Modelado de la interface Student
export interface Student {
  readonly id: string;
  name: string;
  email?: string; // opcional
  progress: number; // 0..100
}

// Modelado de la interface Course
export interface Course {
  readonly id: string;
  title: string;
  units: number; // horas o créditos
}

// Part 2:
const stdnt1: Student = {
  id: 'stu-001',
  name: 'Ana',
  progress: 82,
  // role: 'admin' // ❌ Error si lo des-comentas: propiedad no declarada
};

console.log(stdnt1);

// From part 3:
/* Fase 2 */
console.log('\n\n--- Fase 2. Inmutabilidad y colecciones legibles -----\n\n');

// Modelado de la interface Enrollment
export interface Enrollment {
  readonly studentId: string;
  readonly courseId: string;
  status: 'active' | 'completed' | 'dropped' | 'paused';
}

// Example showing an error with an invalid status:
const e2: Enrollment = { studentId: 'x', courseId: 'y', status: 'paused' };
console.log(e2);

// From part 4:
// Emplea readonly y ReadonlyArray<T> para expresar intención inmutable:
export const students: ReadonlyArray<Student> = [
  { id: 'stu-001', name: 'Ana', progress: 82, email: 'ana@ues.mx'},
  { id: 'stu-002', name: 'Luis', progress: 75, email: 'luis@ues.mx' },
];

export const courses: ReadonlyArray<Course> = [
  { id: 'c-101', title: 'JS/TS Basics', units: 20 },
  { id: 'c-102', title: 'Frontend Foundations', units: 24 },
];

// From the image:
/* Fase 3 */
console.log('\n\n--- Fase 3. Composición: extends y segregación de interfaces ----\n\n');

// Interfaces pequeñas y cohesionadas; extiende cuando haga sentido.
export interface WithTimestamps {
  readonly createdAt: Date;
  readonly updatedAt: Date;
}

export interface EnrolledStudent extends Student, WithTimestamps {
  courseId: string;
}

const stdnt2: EnrolledStudent = {
  id: 'stu-003',
  name: 'Mia',
  progress: 90,
  courseId: 'c-101',
  createdAt: new Date(),
  updatedAt: new Date(),
};

console.log(stdnt2);

export function formatStudent(s: Student): string {
  const p = Math.max(0, Math.min(100, s.progress));
  return `${s.name} - ${p}%`;
}

export function findCourseById(
  list: ReadonlyArray<Course>,
  id: string
): Course | undefined {
  return list.find(c => c.id === id);
}

export function computeWorkload(list: ReadonlyArray<Course>): number {
  return list.reduce((acc, c) => acc + c.units, 0);
}

