import { useState } from 'react';
import { DataTable } from './components/DataTable';
import { Estudiante, Columna, EstadoMatricula } from './types';
import { diasEntre } from './utils/fechas';

const estudiantes: Estudiante[] = [
  {
    id: '1',
    nombre: 'Ana García',
    email: 'ana@universidad.es',
    estado: { tipo: 'ACTIVA', asignaturas: ['Matemáticas', 'Programación'] },
  },
  {
    id: '2',
    nombre: 'Carlos Ruiz',
    email: 'carlos@universidad.es',
    estado: { tipo: 'FINALIZADA', notaMedia: 8.4 },
  },
  {
    id: '3',
    nombre: 'Laura Pérez',
    email: 'laura@universidad.es',
    estado: { tipo: 'SUSPENDIDA', motivoSuspension: 'Deuda pendiente' },
  },
];

function generarReporte(estado: EstadoMatricula): string {
  switch (estado.tipo) {
    case 'ACTIVA':
      return `Activa (${estado.asignaturas.length} asignaturas)`;
    case 'SUSPENDIDA':
      return `Suspendida: ${estado.motivoSuspension}`;
    case 'FINALIZADA':
      return `Finalizada — Nota: ${estado.notaMedia}`;
    default:
      const _exhaustivo: never = estado;
      throw new Error(`Estado no manejado: ${_exhaustivo}`);
  }
}

const estudiantesTabla = estudiantes.map((e) => ({
  id: e.id,
  nombre: e.nombre,
  email: e.email,
  estado: generarReporte(e.estado),
}));

const columnas: Columna<typeof estudiantesTabla[0]>[] = [
  { cabecera: 'Nombre', clave: 'nombre' },
  { cabecera: 'Email', clave: 'email' },
  { cabecera: 'Estado', clave: 'estado' },
];

export default function App() {
  const diasDesdeInicio = diasEntre(new Date('2024-09-01'), new Date());

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Sistema de Gestión Universitaria
        </h1>
        <p className="text-gray-500 mb-8">
          Días desde inicio del curso: <strong>{diasDesdeInicio}</strong>
        </p>
        <DataTable datos={estudiantesTabla} columnas={columnas} />
      </div>
    </div>
  );
}
