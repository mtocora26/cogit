import { DocumentoLegal } from "@/components/documento-legal"
import { TERMINOS_FECHA, TERMINOS_SECCIONES, TERMINOS_VERSION } from "@/lib/terminos"

export const metadata = { title: "Términos y condiciones · COGIT" }

export default function TerminosPage() {
  return (
    <DocumentoLegal
      titulo="Términos y condiciones"
      version={TERMINOS_VERSION}
      fecha={TERMINOS_FECHA}
      secciones={TERMINOS_SECCIONES}
      otro={{ href: "/politica-datos", texto: "Política de datos" }}
    />
  )
}
