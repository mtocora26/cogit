"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { MENSAJE_ACEPTAR_TERMINOS, TERMINOS_VERSION } from "@/lib/terminos"

// Los documentos deben poder leerse antes de aceptar.
const RUTAS_LIBRES = ["/terminos", "/politica-datos"]
const claseEnlace = "text-purple-400 underline underline-offset-2 hover:text-purple-300"

/** REQ-021: las cuentas que no han aceptado la versión vigente deben aceptarla (o salir) antes de seguir. */
export function AceptacionTerminos() {
  const pathname = usePathname()
  const router = useRouter()
  const [pendiente, setPendiente] = useState(false)
  const [acepta, setAcepta] = useState(false)
  const [guardando, setGuardando] = useState(false)
  const [error, setError] = useState("")
  const libre = RUTAS_LIBRES.includes(pathname)

  // Se vuelve a preguntar al cambiar de página: así también cubre un inicio de sesión posterior.
  useEffect(() => {
    if (libre) return
    let vigente = true
    fetch("/api/usuario/terminos", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (vigente) setPendiente(d?.pendiente === true)
      })
      .catch(() => {})
    return () => {
      vigente = false
    }
  }, [pathname, libre])

  const aceptar = async () => {
    if (!acepta) {
      setError(MENSAJE_ACEPTAR_TERMINOS)
      return
    }
    setGuardando(true)
    setError("")
    try {
      const res = await fetch("/api/usuario/terminos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ aceptaTerminos: true }),
      })
      if (!res.ok) throw new Error()
      setPendiente(false)
    } catch {
      setError("No pudimos guardar tu aceptación. Inténtalo de nuevo.")
    } finally {
      setGuardando(false)
    }
  }

  const cerrarSesion = async () => {
    try {
      await fetch("/api/usuario/logout", { method: "POST" })
    } catch {}
    try {
      localStorage.removeItem("usuario")
      localStorage.removeItem("userId")
      localStorage.removeItem("userRol")
    } catch {}
    setPendiente(false)
    setAcepta(false)
    setError("")
    router.replace("/login")
  }

  if (!pendiente || libre) return null

  return (
    <AlertDialog open>
      <AlertDialogContent
        className="max-h-[90dvh] w-[calc(100%-2rem)] overflow-y-auto"
        onEscapeKeyDown={(e) => e.preventDefault()}
      >
        <AlertDialogHeader>
          <AlertDialogTitle>Actualizamos los términos</AlertDialogTitle>
          <AlertDialogDescription>
            Para seguir usando COGIT necesitas aceptar la versión {TERMINOS_VERSION}. Si no estás de acuerdo, puedes cerrar
            tu cuenta sin costo escribiendo a contacto@domasystems.co.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <div className="flex items-start gap-3">
          <Checkbox
            id="aceptar-version"
            className="mt-0.5"
            checked={acepta}
            disabled={guardando}
            onCheckedChange={(v) => {
              setAcepta(v === true)
              setError("")
            }}
          />
          <label htmlFor="aceptar-version" className="text-sm leading-relaxed">
            Acepto los{" "}
            <Link href="/terminos" target="_blank" rel="noopener" className={claseEnlace}>
              términos y condiciones
            </Link>{" "}
            y autorizo el tratamiento de mis datos según la{" "}
            <Link href="/politica-datos" target="_blank" rel="noopener" className={claseEnlace}>
              Política de datos
            </Link>
          </label>
        </div>
        {error && (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        )}
        <AlertDialogFooter className="gap-2">
          <AlertDialogCancel className="min-h-11" disabled={guardando} onClick={cerrarSesion}>
            Cerrar sesión
          </AlertDialogCancel>
          <Button className="min-h-11" disabled={guardando} onClick={aceptar}>
            {guardando ? "Guardando..." : "Aceptar y continuar"}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
