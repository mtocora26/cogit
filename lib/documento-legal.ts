/** Estructura de los textos legales (términos y política de datos). En los textos se admite **negrita** y [enlace](/ruta). */
export type Bloque = string | { lista: string[]; ordenada?: boolean } | { tabla: string[][] }

export interface Seccion {
  titulo: string
  bloques: Bloque[]
}
