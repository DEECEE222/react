import { Columna } from '../types';

interface DataTableProps<T> {
  datos: T[];
  columnas: Columna<T>[];
}

export function DataTable<T extends { id: string }>({ datos, columnas }: DataTableProps<T>) {
  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            {columnas.map((col) => (
              <th
                key={String(col.clave)}
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                {col.cabecera}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {datos.map((fila) => (
            <tr key={fila.id} className="hover:bg-gray-50 transition-colors">
              {columnas.map((col) => (
                <td
                  key={String(col.clave)}
                  className="px-6 py-4 whitespace-nowrap text-sm text-gray-900"
                >
                  {String(fila[col.clave])}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
