import type { Seccion } from "@/lib/documento-legal"

// REQ-021: texto vigente de los términos y condiciones. Al cambiar el contenido, sube la versión y la fecha:
// quien tenga aceptada otra versión debe aceptar la nueva al entrar.
export const TERMINOS_VERSION = "2.0"
export const TERMINOS_FECHA = "2026-11-30"
export const MENSAJE_ACEPTAR_TERMINOS = "Debes aceptar los términos y condiciones"

export const TERMINOS_SECCIONES: Seccion[] = [
  {
    titulo: "Preámbulo",
    bloques: [
      "Estos Términos y Condiciones regulan el uso de Cogit, una plataforma web educativa para fortalecer el pensamiento computacional, ofrecida por DOMA Systems S.A.S. (en adelante, «DOMA Systems»), sociedad por acciones simplificada con NIT 901.876.543-1, domicilio en Aguachica (Cesar), Colombia, dirección Calle 12 n.º 3068 y correo de contacto contacto@domasystems.co.",
      "Al crear una cuenta o usar la plataforma, la persona usuaria celebra con DOMA Systems un contrato de adhesión. Estos Términos se leen junto con la Política de Tratamiento de Datos Personales de Cogit (disponible en la plataforma, en la sección [«Política de datos»](/politica-datos)), que explica cómo se recogen y usan sus datos, y con las condiciones de la licencia institucional bajo la cual acceda, si la hay.",
      "Si alguna disposición de estos Términos contradice lo que la ley colombiana reconoce a la persona usuaria como consumidora o como titular de datos personales, prevalece la ley.",
    ],
  },
  {
    titulo: "1. Aceptación, edad y capacidad",
    bloques: [
      "La persona acepta estos Términos al marcar la casilla de aceptación durante el registro; sin esa aceptación no se crea la cuenta. Quien ya tenía una cuenta acepta la nueva versión con la misma casilla al entrar a la plataforma. Cogit guarda la versión aceptada y la fecha de aceptación.",
      {
        lista: [
          "**Mayores de edad:** aceptan por sí mismos.",
          "**Menores de 18 años:** solo pueden usar Cogit con autorización previa de su padre, madre o representante legal. Esta versión no pregunta la edad ni tramita esa autorización dentro de la plataforma: el representante legal la envía a datos@domasystems.co antes de que se cree la cuenta. Si DOMA Systems detecta una cuenta de un menor sin autorización, la elimina junto con sus datos. El tratamiento de datos de menores responde a su interés superior y respeta sus derechos fundamentales.",
          "**Uso en una institución:** si la persona usa Cogit porque su universidad contrató una licencia, igualmente crea su propia cuenta y acepta estos Términos de forma individual.",
        ],
      },
      "Al aceptar, la persona declara que es mayor de 18 años o que cuenta con la autorización de su representante legal, que los datos que entrega son verdaderos y que puede obligarse conforme a la ley.",
    ],
  },
  {
    titulo: "2. Definiciones",
    bloques: [
      "Estos términos tienen el mismo significado en todo el documento, en singular o plural.",
      {
        tabla: [
          ["Término", "Significado"],
          ["Cogit o Plataforma", "Aplicación web educativa de DOMA Systems para practicar pensamiento computacional, con su código, diseño, misiones, minijuegos y marca."],
          ["DOMA Systems", "DOMA Systems S.A.S., titular de la Plataforma y responsable del tratamiento de los datos personales."],
          ["Usuario", "Persona que crea una cuenta y usa la Plataforma."],
          ["Cuenta", "Registro personal del Usuario, con su nombre de usuario, correo, contraseña y progreso."],
          ["Institución licenciataria", "Entidad educativa que contrata con DOMA Systems una licencia de uso para sus estudiantes, como la Universidad Popular del Cesar."],
          ["Misión", "Conjunto de actividades cortas y progresivas, organizadas por nivel, con un objetivo de aprendizaje."],
          ["Minijuego", "Actividad interactiva de la Plataforma: Sudoku, nonogramas y Robot Programmer."],
          ["Neuronas", "Vidas que el Usuario consume al fallar en una actividad y que se recuperan con el tiempo."],
          ["Ranking", "Clasificación de Usuarios por puntaje."],
          ["Contenido de Cogit", "Todo lo que DOMA Systems pone en la Plataforma: textos, actividades, reglas, ejemplos, imágenes, logos y código."],
          ["Política de Datos", "Política de Tratamiento de Datos Personales de Cogit."],
        ],
      },
    ],
  },
  {
    titulo: "3. Descripción del servicio",
    bloques: [
      "Cogit es una herramienta complementaria para practicar pensamiento computacional (descomposición, patrones, abstracción y algoritmos) sin necesidad de escribir código. En esta versión incluye:",
      {
        lista: [
          "Misiones cortas y progresivas, organizadas por niveles, con objetivo y duración estimada.",
          "Tres minijuegos: Sudoku, nonogramas y Robot Programmer.",
          "Reglas, ejemplos, pistas y retroalimentación cuando hay un error.",
          "Guardado del progreso en la cuenta, para retomar una actividad a medias desde otro dispositivo.",
          "Consulta del avance personal y Ranking.",
          "Una sección de comunidad en versión demostrativa.",
          "Un panel básico de administración, solo para personal autorizado.",
        ],
      },
      "Cogit se encuentra en fase piloto (MVP): sus funciones pueden cambiar y puede tener fallos. No otorga títulos, créditos ni certificaciones, y no reemplaza las evaluaciones ni los cursos de ninguna institución.",
    ],
  },
  {
    titulo: "4. Cuentas y tipos de usuario",
    bloques: [
      "Cada persona puede tener una sola cuenta, que es personal e intransferible. Para crearla se piden un nombre de usuario, un correo electrónico y una contraseña. El correo se usa solo para recuperar el acceso y enviar avisos de la cuenta.",
      {
        lista: [
          "**Tipos de cuenta:** estudiante y administrador. Las funciones de administración son solo para el personal que DOMA Systems autorice.",
          "**Credenciales:** el Usuario debe mantener su contraseña en secreto y avisar de inmediato si sospecha un uso no autorizado. DOMA Systems almacena las contraseñas cifradas y no puede verlas.",
          "**Seguridad:** la Plataforma limita los intentos fallidos de inicio de sesión. Al cambiar la contraseña se cierran las demás sesiones abiertas.",
          "**Recuperación de acceso:** se hace con un enlace temporal y de un solo uso enviado al correo registrado. La respuesta es la misma exista o no una cuenta con ese correo.",
          "**Responsabilidad:** el Usuario responde por la actividad realizada con su cuenta mientras no haya avisado de un uso no autorizado.",
        ],
      },
    ],
  },
  {
    titulo: "5. Uso permitido y conductas prohibidas",
    bloques: [
      "Cogit se usa para aprender, de forma personal y por cuenta propia. Está prohibido:",
      {
        ordenada: true,
        lista: [
          "Compartir la cuenta, suplantar a otra persona o acceder a cuentas ajenas.",
          "Alterar puntajes o resultados, usar bots o scripts, o aprovechar errores para obtener puntos o neuronas.",
          "Extraer datos o contenido de forma masiva (scraping) o usar el Contenido de Cogit para entrenar sistemas de inteligencia artificial sin autorización escrita.",
          "Copiar, descompilar o hacer ingeniería inversa del código o de las actividades.",
          "Sobrecargar, atacar o interferir con el servicio, o intentar acceder a funciones de administración.",
          "Elegir un alias ofensivo, discriminatorio o que revele datos personales de otra persona.",
          "Revender el acceso o usar Cogit con fines comerciales sin autorización de DOMA Systems.",
          "Usar Cogit para actividades ilícitas.",
        ],
      },
      "Si una institución usa Cogit dentro de una asignatura, el Usuario debe resolver las actividades por cuenta propia. El incumplimiento puede llevar a las medidas de la cláusula 11.",
    ],
  },
  {
    titulo: "6. Ranking, alias y comunidad",
    bloques: [
      "El Ranking ordena a los Usuarios por puntaje y muestra su nombre de usuario como alias, nunca su correo. Por defecto el Usuario aparece en el Ranking y puede excluirse en cualquier momento desde su perfil.",
      {
        lista: [
          "**Alias:** el nombre de usuario es público dentro del Ranking. El Usuario no debe usar su nombre real si no quiere mostrarlo. DOMA Systems puede pedir el cambio de un alias que incumpla la cláusula 5.",
          "**Puntajes:** los calcula la Plataforma. DOMA Systems puede corregirlos si hubo un error técnico o una conducta prohibida.",
          "**Comunidad:** en esta versión es demostrativa y de solo lectura. Sus publicaciones son ejemplos identificados como tales y no expresan la opinión de usuarios reales ni de DOMA Systems. Si se habilita publicar, DOMA Systems lo avisará y publicará reglas adicionales.",
        ],
      },
    ],
  },
  {
    titulo: "7. Propiedad intelectual y licencia de uso",
    bloques: [
      "El Usuario no adquiere el software: recibe un derecho limitado a usarlo. Cogit y su Contenido (código, diseño, misiones, minijuegos, textos, logo y la marca COGIT) pertenecen a DOMA Systems o a sus licenciantes y están protegidos por las normas colombianas y andinas de derecho de autor y de propiedad industrial.",
      {
        lista: [
          "**Licencia al Usuario:** DOMA Systems le concede una licencia personal, limitada, no exclusiva, intransferible, no sublicenciable y revocable, para usar Cogit con fines educativos mientras su cuenta esté activa.",
          "**Reserva de derechos:** todo derecho que estos Términos no concedan expresamente queda reservado. El uso de la marca COGIT o de su logo requiere autorización escrita.",
          "**Componentes de terceros:** las librerías de código abierto que usa Cogit conservan sus propias licencias.",
          "**Datos del Usuario:** el alias y el progreso siguen siendo del Usuario. Le da a DOMA Systems solo el permiso necesario para guardarlos, mostrar el alias en el Ranking y operar la Plataforma.",
          "**Sugerencias:** si el Usuario envía ideas para mejorar Cogit, DOMA Systems puede usarlas sin compensación, sin afectar los derechos morales que la ley reconoce al autor.",
        ],
      },
    ],
  },
  {
    titulo: "8. Costo del servicio",
    bloques: [
      "En esta versión (fase piloto) Cogit no cobra nada al Usuario: no hay plan premium, suscripciones ni pasarela de pagos, y no se piden datos de tarjetas. Si la universidad del Usuario contrata una licencia, sus condiciones se rigen por ese contrato y no generan cobros al Usuario.",
      "Si DOMA Systems ofrece planes de pago más adelante, publicará antes una nueva versión de estos Términos con el precio, la forma de cancelar y el derecho de retracto del artículo 47 de la Ley 1480 de 2011. No se hará ningún cobro sin aceptación expresa del Usuario.",
    ],
  },
  {
    titulo: "9. Tratamiento de datos personales",
    bloques: [
      "DOMA Systems es la responsable del tratamiento de los datos personales de Cogit y los trata conforme a la Ley 1581 de 2012 y sus decretos reglamentarios. Al registrarse, el Usuario autoriza este tratamiento; los detalles están en la [Política de Datos](/politica-datos).",
      "**Datos que se recogen.** Cogit solo pide un nombre de usuario, un correo y una contraseña. No pide nombre completo, documento de identidad ni teléfono. Además guarda:",
      {
        lista: [
          "el rol de la cuenta y la preferencia de visibilidad en el Ranking;",
          "la versión y la fecha de aceptación de estos Términos;",
          "el progreso: actividades completadas, puntajes, tiempos y estado de las actividades a medias;",
          "las neuronas disponibles y los datos técnicos necesarios para la seguridad de la sesión.",
        ],
      },
      "**Para qué se usan.** Para crear y proteger la cuenta, guardar el avance, mostrar el Ranking, recuperar el acceso, prevenir fraudes y mejorar la Plataforma con estadísticas. DOMA Systems no vende datos personales ni los entrega a patrocinadores ni a otros terceros con fines comerciales o publicitarios. Si hay patrocinadores, solo reciben estadísticas anónimas y agregadas que no permiten identificar a nadie. El correo no se muestra a otros usuarios.",
      "**Institución licenciataria.** Si el Usuario accede por la licencia de una institución, DOMA Systems puede entregarle su avance individual (actividades completadas, puntajes y tiempos) y estadísticas de su grupo, para el seguimiento académico, según su contrato. La institución no recibe su contraseña y solo puede usar esos datos con fines académicos. Excluirse del Ranking no cambia lo que recibe la institución.",
      "**Menores de edad.** Sus datos solo se tratan con la autorización de su representante legal, obtenida como explica la cláusula 1, atendiendo a su interés superior. El representante legal puede conocer, rectificar o pedir la supresión de los datos del menor.",
      "**Proveedores y transmisión internacional.** DOMA Systems usa Vercel para alojar la aplicación, Prisma Postgres para alojar la base de datos y Resend para enviar los correos de la cuenta. Estos proveedores operan servidores fuera de Colombia, en Estados Unidos, por lo que los datos pueden transmitirse y almacenarse allí. DOMA Systems les exige condiciones de seguridad y confidencialidad, y el Usuario autoriza esta transmisión al aceptar la Política de Datos.",
      "**Derechos del titular.** El Usuario puede conocer, actualizar y rectificar sus datos, pedir prueba de la autorización, saber cómo se usan, revocar la autorización y pedir la supresión de sus datos cuando no haya un deber legal de conservarlos, y presentar quejas ante la Superintendencia de Industria y Comercio. Puede ejercerlos escribiendo a datos@domasystems.co.",
    ],
  },
  {
    titulo: "10. Disponibilidad, garantías y responsabilidad",
    bloques: [
      "DOMA Systems procura que Cogit esté disponible y funcione bien, pero en fase piloto no puede garantizar un servicio continuo ni libre de errores. Avisará con anticipación razonable los mantenimientos programados.",
      {
        lista: [
          "**Resultados de aprendizaje:** Cogit es un apoyo complementario. DOMA Systems no garantiza un resultado académico concreto.",
          "**Progreso:** una falla técnica puede afectar el progreso guardado. La Plataforma avisa cuando un guardado falla y permite reintentarlo.",
          "**Causas ajenas:** DOMA Systems no responde por fallas de internet o de los dispositivos del Usuario, por fuerza mayor ni por servicios de terceros fuera de su control.",
          "**Alcance de la responsabilidad:** DOMA Systems responde por los daños directos, previsibles y probados que le sean imputables y no responde por daños indirectos ni lucro cesante, salvo dolo o culpa grave.",
        ],
      },
      "Nada en esta cláusula limita las garantías legales ni los derechos irrenunciables que la ley colombiana reconoce al consumidor.",
    ],
  },
  {
    titulo: "11. Suspensión y terminación de cuentas",
    bloques: [
      "El Usuario puede cerrar su cuenta cuando quiera, pidiéndolo a contacto@domasystems.co. DOMA Systems puede suspender o cancelar una cuenta en estos casos:",
      {
        lista: [
          "incumplimiento grave o reiterado de la cláusula 5;",
          "fraude o alteración de puntajes;",
          "riesgo para la seguridad de la Plataforma o de otros Usuarios;",
          "orden de una autoridad competente;",
          "terminación de la licencia institucional con la que el Usuario accede, con aviso previo.",
        ],
      },
      "**Procedimiento.** Antes de cancelar por incumplimiento, DOMA Systems comunica al correo del Usuario el motivo y le da 5 días hábiles para responder. Solo puede suspender de inmediato si hay un riesgo de seguridad, y en ese caso explica el motivo después.",
      "**Efectos.** La cuenta sale del Ranking y sus datos personales se suprimen o anonimizan según la Política de Datos, salvo que la ley obligue a conservarlos. Sobreviven a la terminación las cláusulas 7, 10 y 14.",
    ],
  },
  {
    titulo: "12. Modificaciones",
    bloques: [
      "DOMA Systems no cambia estos Términos sin avisar y sin la aceptación del Usuario.",
      {
        ordenada: true,
        lista: [
          "La nueva versión se publica en la página de términos de Cogit, con su número y su fecha.",
          "Se avisa por correo al menos 15 días calendario antes de que entre en vigor.",
          "El Usuario debe aceptarla con la casilla de aceptación, que Cogit le muestra al entrar. Seguir usando Cogit no se entiende como aceptación de una versión que no ha aceptado.",
          "Si no está de acuerdo, puede cerrar su cuenta sin costo.",
        ],
      },
      "Cuando la ley obligue a cambiar estos Términos, el cambio aplica desde que la norma lo exija, con aviso al Usuario. Cualquier otro cambio requiere la aceptación del Usuario.",
    ],
  },
  {
    titulo: "13. Atención al usuario, peticiones, quejas y reclamos",
    bloques: [
      "El Usuario puede enviar peticiones, quejas y reclamos a contacto@domasystems.co y recibe respuesta en un máximo de 15 días hábiles.",
      "Para los datos personales aplican los plazos de la Ley 1581 de 2012: las consultas se responden en 10 días hábiles, prorrogables por 5 más, y los reclamos en 15 días hábiles, prorrogables por 8 más, con aviso de los motivos de la prórroga.",
      "Si el Usuario no queda conforme, puede acudir a la Superintendencia de Industria y Comercio.",
    ],
  },
  {
    titulo: "14. Ley aplicable, jurisdicción y disposiciones finales",
    bloques: [
      "Estos Términos se rigen por la ley colombiana. Las partes intentarán resolver primero cualquier diferencia por comunicación directa durante 30 días calendario, sin perjuicio del derecho del Usuario de acudir en cualquier momento a la Superintendencia de Industria y Comercio o a los jueces de la República de Colombia, incluidos los de su domicilio o los de Aguachica (Cesar). No hay arbitraje obligatorio ni renuncia a las acciones de protección al consumidor.",
      {
        lista: [
          "**Divisibilidad:** si una cláusula resulta ineficaz, las demás siguen vigentes.",
          "**Cesión:** DOMA Systems puede ceder estos Términos a la sociedad que continúe el servicio, avisándolo a los Usuarios. El Usuario no puede cederlos.",
          "**Acuerdo completo:** estos Términos y la Política de Datos forman el acuerdo entre las partes. La relación con una institución licenciataria se rige por su contrato aparte.",
          "**Idioma:** español.",
        ],
      },
    ],
  },
]
