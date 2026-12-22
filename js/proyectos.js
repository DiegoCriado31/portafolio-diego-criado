const PROYECTOS = [
  {
    nombre: 'InformeYa',
    imagen: 'img/informeya.png',
    resumen: 'Convierte tus Datos en Reportes en segundos.',
    problema: 'Muchas pymes e independientes guardan su información en Excel. Armar informes a mano, cruzando tablas, consume tiempo, requiere conocer fórmulas y aumenta el riesgo de errores.',
    solucion: [
      'Subes un archivo Excel o CSV de hasta 10 MB',
      'El sistema detecta las columnas y sus tipos de datos',
      'Cruzas dos tablas por una columna en común y aplicas filtros',
      'Exportas el informe o lo compartes con un link público'
    ],
    arquitectura: 'Monolito en Flask organizado por módulos (Blueprints). Pandas procesa los datos, PostgreSQL guarda la información, Cloudinary almacena los archivos, Brevo envía los correos y Render publica la aplicación.',
    tecnologias: 'Python, Flask, pandas, PostgreSQL y Bootstrap.',
    logos: ['python', 'flask', 'pandas', 'postgresql', 'bootstrap'],
    beneficios: [
      'Automatización de informes',
      'Filtrado y análisis de datos',
      'Exportación a PDF, Excel y CSV',
      'Acceso online, sin instalaciones'
    ],
    propaganda: 'video/propaganda.mp4',
    videos: [],    // 'https://www.youtube.com/embed/ID'
    capturas: ['img/reporte.png'],  // 'img/informeya-1.png'
    url: 'https://informeya-hmpd.onrender.com',
    repo: 'https://github.com/diegocriado31/informeYA'
  },

    {
    nombre: 'UrbanStyle',
    imagen: 'img/urbanstyle.png',
    resumen: 'Tienda online de ropa urbana y zapatillas. Proyecto en equipo.',
    problema: 'Una boutique de moda urbana necesita vender en línea y administrar su catálogo y usuarios.',
    solucion: [
      'Catálogo por categoría, detalle de producto y carrito',
      'Registro e inicio de sesión',
      'Panel de administración según el rol',
      'Blogs y contacto'
    ],
    arquitectura: 'Front en React que consume una API REST en Spring Boot, organizada en controladores, servicios y repositorios, con datos en MongoDB Atlas.',
    beneficios: [
      'Autenticación con JWT',
      'Roles de supervisor, comercial y cliente',
      'API documentada con Swagger'
    ],
    tecnologias: 'React, Vite, Bootstrap, Java, Spring Boot y MongoDB. Proyecto de Desarrollo Fullstack II, Duoc UC.',
    logos: ['react', 'java', 'spring', 'mongodb', 'bootstrap'],
    propaganda: 'video/GrabacionUrban.mp4',
    videos: [],
    capturas: [],
    url: 'https://urbanfront.onrender.com',
     nota: '⏳ La primera carga puede tardar un minuto, porque el servidor gratuito se duerme cuando no hay visitas.',
    repo: 'https://github.com/DiegoCriado31/urbanBack',
    repoFront:'https://github.com/DiegoCriado31/urbanFront'
  },

  {
    nombre: 'TicketTI',
    imagen: 'img/logoti.png',
    resumen: 'App Android para registrar y seguir solicitudes de servicios informáticos.',
    problema: 'Las solicitudes llegan por WhatsApp y se pierde la trazabilidad: no tienen código, estado, prioridad ni responsable.',
    solucion: [
      'El cliente crea una solicitud y recibe un código automático',
      'El administrador asigna técnico y prioridad',
      'El técnico cambia el estado y agrega comentarios con foto',
      'El cliente confirma la solución o pide reapertura'
    ],
    arquitectura: 'MVVM: pantallas en Compose, lógica en ViewModels y datos mediante repositorios, con Room para guardar en el teléfono y Retrofit para consultar una API de solo lectura.',
    beneficios: [
      'Trazabilidad con historial de cambios',
      'Vistas según el rol: administrador, técnico y cliente',
      'Evidencia con cámara o galería',
      'Resumen para compartir por WhatsApp'
    ],
    tecnologias: 'Kotlin, Jetpack Compose, Room, Retrofit y pruebas automatizadas.',
    logos: ['kotlin', 'android', 'jetpackcompose'],
    videos: [],
    capturas: ['img/ticketti-1.png', 'img/ticketti-2.png', 'img/ticketti-3.png', 'img/ticketti-4.png', 'img/ticketti-5.png'],
    repo: 'https://github.com/DiegoCriado31/TicketTI-Grupo10-DSY1105'
  },

  {
    estado: 'en-desarrollo',
    nombre: 'ContaLink',
    imagen: 'img/contalink.png',
    resumen: 'Contabilidad y facturación electrónica para pymes chilenas. En desarrollo.',
    problema: 'Las pymes y contadores necesitan llevar libros, documentos tributarios y remuneraciones de forma simple y en un solo lugar.',
    solucion: [
      'Ya en código: registro, inicio de sesión y verificación por código',
      'Diseñado en mockups: panel, emisión de documentos y alertas',
      'Planificado: integración con el SII y libros contables'
    ],
    arquitectura: 'Front y back separados: aplicación en Angular y API REST en FastAPI, con base de datos PostgreSQL.',
    beneficios: [
      'Autenticación con JWT y códigos OTP',
      'Control de dispositivos y licencias',
      'Registro de auditoría y límite de solicitudes'
    ],
    tecnologias: 'Angular, TypeScript, Python, FastAPI, SQLAlchemy y PostgreSQL.',
    logos: ['angular', 'typescript', 'python', 'fastapi', 'postgresql'],
    capturas: ['img/contalink-1.png', 'img/contalink-2.png']
  },

  {
    estado: 'en-desarrollo',
    nombre: 'App para vendedores en terreno', 
    resumen: 'App móvil con IA conectada al SII.'
  },

  { estado: 'proximas', nombre: 'Agendamiento con pago', resumen: 'Reserva de horas, pago previo y boleta o factura.' },
  { estado: 'proximas', nombre: 'Tests con IA', resumen: 'Adapta pruebas automatizadas a cada aplicación.' }
];