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
    nombre: 'Gestión de técnicos',
    resumen: 'App Android para solicitudes y asignación de técnicos.',
    problema: 'Completar',
    arquitectura: 'Completar',
    tecnologias: 'Completar',
    videos: [],
    capturas: [],
    repo: ''
  },
  {
    nombre: 'Plataforma web',
    resumen: 'Proyecto académico en equipo.',
    problema: 'Completar',
    arquitectura: 'Completar',
    tecnologias: 'React, JavaScript, Java y MongoDB.',
    videos: [],
    capturas: [],
    repo: ''
  },

    {
    estado: 'en-desarrollo',
    nombre: 'Contaling',
    resumen: 'ERP conectado al SII.',
    problema: 'Centralizar la gestión de un negocio y su relación con el SII.',
    solucion: ['ERP en construcción'],
    arquitectura: 'En definición.',
    beneficios: ['Gestión en un solo lugar'],
    tecnologias: 'En definición.',
    videos: [], capturas: []
  },

  {
    estado: 'en-desarrollo',
    nombre: 'App para vendedores en terreno', 
    resumen: 'App móvil con IA conectada al SII.'
  },

  { estado: 'proximas', nombre: 'Agendamiento con pago', resumen: 'Reserva de horas, pago previo y boleta o factura.' },
  { estado: 'proximas', nombre: 'Tests con IA', resumen: 'Adapta pruebas automatizadas a cada aplicación.' }
];