import type { Seccion } from "@/lib/documento-legal"

// Política de Tratamiento de Datos Personales. Al cambiar el contenido, sube la versión y la fecha.
// Si cambian las finalidades, hay que pedir una nueva autorización (sube también TERMINOS_VERSION).
export const POLITICA_VERSION = "1.0"
export const POLITICA_FECHA = "2026-11-30"

export const POLITICA_SECCIONES: Seccion[] = [
  {
    titulo: "1. Responsable del tratamiento",
    bloques: [
      {
        tabla: [
          ["Dato", "Detalle"],
          ["Razón social", "DOMA Systems S.A.S."],
          ["NIT", "901.876.543-1"],
          ["Domicilio", "Calle 12 n.º 3068, Aguachica (Cesar), Colombia"],
          ["Correo general", "contacto@domasystems.co"],
          ["Correo para datos personales", "datos@domasystems.co"],
        ],
      },
      "DOMA Systems es la responsable del tratamiento de los datos personales que se recogen a través de Cogit, plataforma web educativa para practicar pensamiento computacional.",
    ],
  },
  {
    titulo: "2. Marco legal",
    bloques: [
      "Esta Política se expide en cumplimiento del artículo 15 de la Constitución Política, la Ley 1581 de 2012, el Decreto 1377 de 2013 y el Decreto 1074 de 2015 en lo que regula esta materia. Se lee junto con los [Términos y Condiciones de Uso](/terminos) de Cogit.",
    ],
  },
  {
    titulo: "3. Definiciones",
    bloques: [
      {
        lista: [
          "**Dato personal:** información que identifica o permite identificar a una persona.",
          "**Titular:** la persona a quien pertenecen los datos.",
          "**Tratamiento:** cualquier operación sobre los datos: recoger, guardar, usar, compartir o suprimir.",
          "**Responsable:** quien decide para qué y cómo se tratan los datos. En Cogit, DOMA Systems.",
          "**Encargado:** quien trata datos por cuenta del responsable, como los proveedores de infraestructura.",
          "**Institución licenciataria:** la universidad o entidad educativa que contrata con DOMA Systems el uso de Cogit para sus estudiantes.",
        ],
      },
    ],
  },
  {
    titulo: "4. Datos que se recogen y para qué",
    bloques: [
      "Cogit pide solo lo necesario. No pide nombre completo, documento de identidad, teléfono ni dirección, y como no cobra al Usuario tampoco recoge datos de pago.",
      {
        tabla: [
          ["Dato", "Para qué se usa"],
          ["Nombre de usuario (alias)", "Identificar la cuenta y mostrar al Usuario en el Ranking"],
          ["Correo electrónico", "Recuperar el acceso y enviar avisos de la cuenta. No se muestra a otros usuarios"],
          ["Contraseña", "Iniciar sesión. Se guarda cifrada y DOMA Systems no puede verla"],
          ["Rol de la cuenta y preferencia de Ranking", "Dar las funciones correctas y respetar si el Usuario quiere aparecer o no en el Ranking"],
          ["Versión y fecha de aceptación de los Términos", "Probar la autorización"],
          ["Progreso: actividades completadas, puntajes, tiempos, neuronas y estado de actividades a medias", "Guardar el avance, mostrar el Ranking y generar estadísticas"],
          ["Datos técnicos de la sesión e intentos de acceso, incluida la dirección IP", "Seguridad: proteger la cuenta y prevenir fraudes"],
          ["Autorización del representante legal y su correo", "Solo para menores de 18 años; se reciben en datos@domasystems.co"],
        ],
      },
    ],
  },
  {
    titulo: "5. Finalidades del tratamiento",
    bloques: [
      {
        ordenada: true,
        lista: [
          "Crear y administrar la cuenta del Usuario.",
          "Prestar el servicio: guardar el avance, mostrar el progreso y el Ranking.",
          "Recuperar el acceso a la cuenta y enviar avisos relacionados con ella.",
          "Garantizar la seguridad de la Plataforma y prevenir fraudes o abusos.",
          "Dar a la institución licenciataria el seguimiento académico de sus estudiantes, según la sección 9.",
          "Generar estadísticas para mejorar Cogit.",
          "Atender peticiones, quejas y reclamos.",
          "Cumplir obligaciones legales.",
        ],
      },
      "DOMA Systems no usa los datos para publicidad de terceros ni para perfilar a los Usuarios con fines comerciales.",
    ],
  },
  {
    titulo: "6. Principios",
    bloques: [
      "DOMA Systems trata los datos con base en los principios de legalidad, finalidad, libertad, veracidad, transparencia, acceso y circulación restringida, seguridad y confidencialidad.",
    ],
  },
  {
    titulo: "7. Autorización",
    bloques: [
      "El Usuario autoriza el tratamiento al marcar la casilla de aceptación, durante el registro o al entrar con una cuenta ya creada, después de poder consultar los Términos y esta Política. Cogit guarda la versión aceptada y la fecha. El Usuario puede revocar la autorización o pedir la supresión de sus datos en cualquier momento, salvo que exista un deber legal o contractual de conservarlos; si lo hace, la cuenta se cierra porque Cogit no puede funcionar sin ellos.",
      "No se tratan datos sensibles.",
    ],
  },
  {
    titulo: "8. Menores de edad",
    bloques: [
      "Los datos de los menores de 18 años se tratan con respeto a su interés superior y a sus derechos fundamentales, y solo con autorización de su padre, madre o representante legal.",
      "Esta versión de Cogit no pregunta la edad ni tramita la autorización dentro de la plataforma. El representante legal la envía a datos@domasystems.co antes de que se cree la cuenta. Si DOMA Systems detecta una cuenta de un menor sin autorización, la elimina junto con sus datos.",
      "El representante legal puede conocer, rectificar o pedir la supresión de los datos del menor escribiendo al mismo correo.",
    ],
  },
  {
    titulo: "9. Institución licenciataria",
    bloques: [
      "Cuando el Usuario accede a Cogit por la licencia de una institución, como la Universidad Popular del Cesar, DOMA Systems puede entregarle su avance individual (actividades completadas, puntajes y tiempos) y estadísticas de su grupo. La institución los usa solo con fines de seguimiento académico, según su contrato con DOMA Systems, no recibe la contraseña del Usuario y se compromete a no usar esos datos para otros fines ni a compartirlos con terceros. Excluirse del Ranking no cambia lo que recibe la institución.",
    ],
  },
  {
    titulo: "10. Encargados, proveedores y transmisión internacional",
    bloques: [
      "DOMA Systems usa proveedores de infraestructura que tratan datos por su cuenta:",
      {
        tabla: [
          ["Proveedor", "Servicio"],
          ["Vercel", "Alojamiento de la aplicación"],
          ["Prisma Postgres", "Base de datos"],
          ["Resend", "Envío de los correos de la cuenta"],
        ],
      },
      "Estos proveedores operan servidores fuera de Colombia, en Estados Unidos, por lo que los datos pueden transmitirse y almacenarse allí. DOMA Systems les exige condiciones de seguridad y confidencialidad y solo los usa para prestar el servicio. Al aceptar esta Política, el Usuario autoriza esa transmisión.",
    ],
  },
  {
    titulo: "11. No venta ni cesión de datos",
    bloques: [
      "DOMA Systems no vende datos personales ni los entrega a patrocinadores ni a otros terceros con fines comerciales o publicitarios. Los datos solo se comparten con la institución licenciataria (sección 9), con los proveedores de la sección 10 o cuando una autoridad competente lo ordene. Si hay patrocinadores, solo reciben estadísticas anónimas y agregadas que no permiten identificar a nadie.",
    ],
  },
  {
    titulo: "12. Seguridad",
    bloques: [
      "DOMA Systems aplica medidas técnicas y organizativas razonables: contraseñas cifradas, sesiones con cookies firmadas y protegidas, límite de intentos fallidos de inicio de sesión, enlaces temporales y de un solo uso para recuperar la contraseña, acceso restringido al personal autorizado y copias de seguridad de la base de datos. Si ocurre un incidente que afecte los datos, DOMA Systems lo informará a los titulares afectados y a la institución licenciataria cuando corresponda, y a la Superintendencia de Industria y Comercio cuando la ley lo exija.",
    ],
  },
  {
    titulo: "13. Cookies y almacenamiento del navegador",
    bloques: [
      "Cogit usa solo la cookie necesaria para mantener la sesión iniciada. No usa cookies de publicidad ni de seguimiento de terceros. Además, guarda en el almacenamiento local del navegador los datos de la cuenta que muestra en pantalla, la preferencia de tema y las marcas de los minijuegos.",
    ],
  },
  {
    titulo: "14. Conservación y supresión",
    bloques: [
      "Los datos se conservan mientras la cuenta esté activa. Cuando el Usuario cierra su cuenta o revoca la autorización, DOMA Systems suprime o anonimiza sus datos personales, salvo los que la ley obligue a conservar. Terminada la licencia de una institución, las cuentas individuales se manejan según los Términos, con aviso previo a cada Usuario.",
    ],
  },
  {
    titulo: "15. Derechos del titular",
    bloques: [
      "El Usuario tiene derecho a:",
      {
        ordenada: true,
        lista: [
          "Conocer, actualizar y rectificar sus datos.",
          "Pedir prueba de la autorización otorgada.",
          "Ser informado sobre el uso que se da a sus datos.",
          "Presentar quejas ante la Superintendencia de Industria y Comercio por infracciones a la ley.",
          "Revocar la autorización y pedir la supresión de sus datos cuando no se respeten los principios o no haya deber legal de conservarlos.",
          "Acceder gratuitamente a sus datos.",
        ],
      },
    ],
  },
  {
    titulo: "16. Cómo ejercer los derechos",
    bloques: [
      "Las consultas y los reclamos se envían a **datos@domasystems.co**, indicando el nombre de usuario, el correo de la cuenta y lo que se solicita.",
      {
        lista: [
          "**Consultas:** se responden en máximo 10 días hábiles. Si no es posible, se avisa el motivo y se responde en máximo 5 días hábiles más.",
          "**Reclamos** (corrección, actualización, supresión o revocación): se responden en máximo 15 días hábiles. Si el reclamo está incompleto, se pide completarlo dentro de los 5 días siguientes. Si no es posible responder en ese plazo, se informa el motivo y la nueva fecha, que no pasará de 8 días hábiles más.",
          "**Queja ante la SIC:** el titular puede acudir a la Superintendencia de Industria y Comercio una vez agotado el trámite con DOMA Systems.",
        ],
      },
    ],
  },
  {
    titulo: "17. Cambios a esta Política",
    bloques: [
      "DOMA Systems publica cualquier nueva versión en la plataforma, con su número y fecha, y la avisa por correo con al menos 15 días calendario de anticipación. Si el cambio afecta las finalidades del tratamiento, pedirá una nueva autorización. Esta Política no se modifica unilateralmente en perjuicio del titular sin su aceptación.",
    ],
  },
  {
    titulo: "18. Vigencia",
    bloques: ["Esta Política rige desde el 30 de noviembre de 2026."],
  },
]
