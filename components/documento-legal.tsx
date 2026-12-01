import Link from "next/link"
import { Fragment } from "react"
import { Logo } from "@/components/brand/logo"
import { ThemeToggle } from "@/components/theme-toggle"
import type { Bloque, Seccion } from "@/lib/documento-legal"

const claseEnlace = "text-purple-400 underline underline-offset-2 hover:text-purple-300"

/** Convierte **negrita** y [enlace](/ruta) en elementos; el resto queda como texto. */
function enLinea(texto: string) {
  return texto.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/).map((parte, i) => {
    const enlace = parte.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
    if (enlace) {
      return (
        <Link key={i} href={enlace[2]} className={claseEnlace}>
          {enlace[1]}
        </Link>
      )
    }
    if (parte.startsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-foreground">
          {parte.slice(2, -2)}
        </strong>
      )
    }
    return <Fragment key={i}>{parte}</Fragment>
  })
}

function BloqueLegal({ bloque }: { bloque: Bloque }) {
  if (typeof bloque === "string") return <p className="leading-relaxed">{enLinea(bloque)}</p>
  if ("lista" in bloque) {
    const Lista = bloque.ordenada ? "ol" : "ul"
    return (
      <Lista className={`space-y-2 pl-6 leading-relaxed ${bloque.ordenada ? "list-decimal" : "list-disc"}`}>
        {bloque.lista.map((item) => (
          <li key={item}>{enLinea(item)}</li>
        ))}
      </Lista>
    )
  }
  const [columnas, ...filas] = bloque.tabla
  return (
    <div className="overflow-x-auto rounded-lg border border-border">
      <table className="w-full text-left text-sm">
        <thead className="bg-card text-foreground">
          <tr>
            {columnas.map((c) => (
              <th key={c} scope="col" className="px-3 py-2 font-semibold">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {filas.map((fila) => (
            <tr key={fila[0]} className="border-t border-border align-top">
              {fila.map((celda, i) => (
                <td key={i} className="px-3 py-2">
                  {enLinea(celda)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function DocumentoLegal({
  titulo,
  version,
  fecha,
  secciones,
  otro,
}: {
  titulo: string
  version: string
  fecha: string
  secciones: Seccion[]
  otro: { href: string; texto: string }
}) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border bg-background/90 backdrop-blur-sm">
        <div className="container mx-auto flex items-center justify-between px-4 py-3">
          <Link href="/" aria-label="COGIT, inicio" className="flex min-h-11 items-center">
            <Logo className="h-8 w-auto" />
          </Link>
          <ThemeToggle />
        </div>
      </header>
      <main className="container mx-auto max-w-3xl px-4 py-10">
        <h1 className="text-3xl font-bold">{titulo}</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Versión {version} · vigente desde el <time dateTime={fecha}>{fecha}</time>
        </p>
        <div className="mt-8 space-y-8">
          {secciones.map((s) => (
            <section key={s.titulo}>
              <h2 className="text-xl font-semibold">{s.titulo}</h2>
              <div className="mt-3 space-y-3 text-muted-foreground">
                {s.bloques.map((b, i) => (
                  <BloqueLegal key={i} bloque={b} />
                ))}
              </div>
            </section>
          ))}
        </div>
        <nav aria-label="Más información" className="mt-10 flex flex-wrap gap-x-6">
          <Link href={otro.href} className="inline-flex min-h-11 items-center text-purple-400 hover:text-purple-300">
            {otro.texto}
          </Link>
          <Link href="/registro" className="inline-flex min-h-11 items-center text-purple-400 hover:text-purple-300">
            Volver al registro
          </Link>
        </nav>
      </main>
    </div>
  )
}
