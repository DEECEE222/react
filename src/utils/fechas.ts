import { differenceInDays } from 'date-fns';

/**
 * Calcula la diferencia en días entre dos fechas.
 */
export function diasEntre(fechaInicio: Date, fechaFin: Date): number {
  return differenceInDays(fechaFin, fechaInicio);
}
