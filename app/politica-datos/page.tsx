import { DocumentoLegal } from "@/components/documento-legal"
import { POLITICA_FECHA, POLITICA_SECCIONES, POLITICA_VERSION } from "@/lib/politica-datos"

export const metadata = { title: "Política de datos · COGIT" }

export default function PoliticaDatosPage() {
  return (
    <DocumentoLegal
      titulo="Política de tratamiento de datos personales"
      version={POLITICA_VERSION}
      fecha={POLITICA_FECHA}
      secciones={POLITICA_SECCIONES}
      otro={{ href: "/terminos", texto: "Términos y condiciones" }}
    />
  )
}
