import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { MENSAJE_ACEPTAR_TERMINOS, TERMINOS_VERSION } from "@/lib/terminos"
import { getSession, unauthorized } from "@/lib/auth"

// GET: indica si la cuenta de la sesión todavía no ha aceptado la versión vigente de los términos (REQ-021).
export async function GET(req: NextRequest) {
  const session = await getSession(req)
  if (!session) return unauthorized()
  const u = await prisma.usuario.findUnique({ where: { id: session.uid }, select: { terminosVersion: true } })
  if (!u) return unauthorized()
  return NextResponse.json({ pendiente: u.terminosVersion !== TERMINOS_VERSION })
}

// POST: la propia cuenta acepta la versión vigente. Exige la aceptación explícita y guarda versión y fecha.
export async function POST(req: NextRequest) {
  const session = await getSession(req)
  if (!session) return unauthorized()
  const body = await req.json().catch(() => null)
  if (body?.aceptaTerminos !== true) {
    return NextResponse.json({ error: MENSAJE_ACEPTAR_TERMINOS }, { status: 400 })
  }
  try {
    await prisma.usuario.update({
      where: { id: session.uid },
      data: { terminosVersion: TERMINOS_VERSION, terminosAceptadosEn: new Date() },
      select: { id: true },
    })
    return NextResponse.json({ pendiente: false })
  } catch {
    return NextResponse.json({ error: "No pudimos guardar tu aceptación. Inténtalo de nuevo." }, { status: 500 })
  }
}
