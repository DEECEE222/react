export type Columna<T> = {
  cabecera: string;
  clave: keyof T;
};

export type MatriculaActiva = {
  tipo: 'ACTIVA';
  asignaturas: string[];
};

export type MatriculaSuspendida = {
  tipo: 'SUSPENDIDA';
  motivoSuspension: string;
};

export type MatriculaFinalizada = {
  tipo: 'FINALIZADA';
  notaMedia: number;
};

export type EstadoMatricula =
  | MatriculaActiva
  | MatriculaSuspendida
  | MatriculaFinalizada;

export type Estudiante = {
  id: string;
  nombre: string;
  email: string;
  estado: EstadoMatricula;
};
