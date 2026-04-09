export interface Columna<T> {
  cabecera: string;
  clave: keyof T;
}

export interface MatriculaActiva {
  tipo: 'ACTIVA';
  asignaturas: string[];
}

export interface MatriculaSuspendida {
  tipo: 'SUSPENDIDA';
  motivoSuspension: string;
}

export interface MatriculaFinalizada {
  tipo: 'FINALIZADA';
  notaMedia: number;
}

export type EstadoMatricula =
  | MatriculaActiva
  | MatriculaSuspendida
  | MatriculaFinalizada;

export interface Estudiante {
  id: string;
  nombre: string;
  email: string;
  estado: EstadoMatricula;
}
