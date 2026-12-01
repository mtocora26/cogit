import { beforeEach, describe, expect, it, vi } from "vitest"
import { NextRequest, NextResponse } from "next/server"

const h = vi.hoisted(() => ({ getSession: vi.fn(), findUnique: vi.fn(), update: vi.fn() }))
vi.mock("@/lib/auth", () => ({
  getSession: (r: unknown) => h.getSession(r),
  unauthorized: () => NextResponse.json({ error: "No autenticado" }, { status: 401 }),
}))
vi.mock("@/lib/prisma", () => ({
  prisma: { usuario: { findUnique: (a: unknown) => h.findUnique(a), update: (a: unknown) => h.update(a) } },
}))

import { GET, POST } from "./route"
import { TERMINOS_VERSION } from "@/lib/terminos"

const url = "http://localhost/api/usuario/terminos"
const get = () => new NextRequest(url)
const post = (body: unknown) => new NextRequest(url, { method: "POST", body: JSON.stringify(body) })

beforeEach(() => {
  h.getSession.mockReset().mockResolvedValue({ uid: 7, rol: "estudiante" })
  h.findUnique.mockReset()
  h.update.mockReset().mockResolvedValue({ id: 7 })
})

describe("GET /api/usuario/terminos", () => {
  it.each([[null], ["1.0"]])("una cuenta con versión %s tiene la aceptación pendiente", async (terminosVersion) => {
    h.findUnique.mockResolvedValue({ terminosVersion })
    expect(await (await GET(get())).json()).toEqual({ pendiente: true })
  })

  it("con la versión vigente no hay nada pendiente", async () => {
    h.findUnique.mockResolvedValue({ terminosVersion: TERMINOS_VERSION })
    expect(await (await GET(get())).json()).toEqual({ pendiente: false })
  })

  it("sin sesión recibe 401", async () => {
    h.getSession.mockResolvedValue(null)
    expect((await GET(get())).status).toBe(401)
  })
})

describe("POST /api/usuario/terminos", () => {
  it.each([[{}], [{ aceptaTerminos: false }], [{ aceptaTerminos: "true" }], [null]])(
    "sin aceptación explícita (%j) no guarda nada",
    async (body) => {
      expect((await POST(post(body))).status).toBe(400)
      expect(h.update).not.toHaveBeenCalled()
    },
  )

  it("guarda versión y fecha solo en la cuenta de la sesión", async () => {
    const res = await POST(post({ aceptaTerminos: true, userId: 99 }))
    expect(res.status).toBe(200)
    const { where, data } = h.update.mock.calls[0][0]
    expect(where).toEqual({ id: 7 })
    expect(data.terminosVersion).toBe(TERMINOS_VERSION)
    expect(data.terminosAceptadosEn).toBeInstanceOf(Date)
  })

  it("sin sesión no guarda nada", async () => {
    h.getSession.mockResolvedValue(null)
    expect((await POST(post({ aceptaTerminos: true }))).status).toBe(401)
    expect(h.update).not.toHaveBeenCalled()
  })
})
