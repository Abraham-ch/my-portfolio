import {
  AttendanceService,
  BelcorpMvp,
  BessSolar,
  GaloissAcademy,
  JWControl,
  Nina,
  RxTeeth,
  SkyTech,
  SmartTransit,
  Surichakra,
} from '@/assets/img/Projects'

export const About = {
  title: ['Desarrollador Frontend', 'Diseñador UI/UX'],
  description:
    'Desarrollador Full-Stack, especializado en Frontend con una sólida base en electrónica y programación, enfocado en el desarrollo de software y el uso de herramientas tecnológicas. Experiencia en la creación de soluciones innovadoras y coordinación de iniciativas que integran tecnología y estrategia para el crecimiento de nuevos proyectos.',
}

export const Services = [
  {
    title: 'Identidad de Marca.',
    description:
      'Ayudo a las marcas a traducir su visión en una identidad digital consistente. Desde el lenguaje visual hasta los sistemas de diseño, creo interfaces que reflejan los valores de la marca, mejoran el reconocimiento y aseguran coherencia en productos web y digitales.',
  },
  {
    title: 'Tecnología.',
    description:
      'Diseño y construyo aplicaciones web escalables y de alto rendimiento utilizando tecnologías modernas. Desde arquitecturas frontend hasta integraciones backend, me enfoco en código limpio, mantenibilidad y soluciones reales que generan un impacto medible.',
  },
  {
    title: 'Diseño UX/UI.',
    description:
      'Creo experiencias de usuario intuitivas y accesibles respaldadas por principios de diseño y necesidades reales de los usuarios. A través de investigación, prototipado e iteración, diseño interfaces que son funcionales y visualmente refinadas.',
  },
]

export const WorkExperience = [
  {
    company: 'Aynitech',
    role: 'Desarrollador de Software',
    period: 'Ene 2026 — Actualidad',
    highlights: [
      'Desarrollo widgets y componentes reutilizables para crear dashboards interactivos de BI, desde el desarrollo hasta producción.',
      'Adapto cada vista según el rol del usuario, para que cada persona vea solo la información que le corresponde.',
      'Me encargo del QA con apoyo de IA en varios proyectos: uso IA para generar casos de prueba y escribo pruebas unitarias, de integración y end-to-end con Playwright, Supertest y Testcontainers.',
    ],
    stack: ['TypeScript', 'React', 'Playwright', 'Supertest', 'Testcontainers'],
  },
  {
    company: 'JW Control',
    role: 'Desarrollador Fullstack',
    period: 'Nov 2024 — Sep 2025',
    highlights: [
      'Diseñé y desarrollé la landing page de JW Control con Astro y Sanity CMS, estilizada con Tailwind CSS, metadatos OpenGraph para redes sociales, desplegada en Vercel con dominio gestionado en Cloudflare.',
      'Bess Solar: desarrollé una plataforma de e-commerce de energía solar con carrito de compras y un flujo de cotización automatizado vía email y WhatsApp, usando Remix, TypeScript, Tailwind CSS, Sanity como CMS headless y EmailJS.',
      'Galoiss Academy: desarrollé un sistema de asistencia por escaneo de códigos QR con React y Vite, leyendo códigos desde la cámara del navegador para validar estudiantes, con backend en Node.js y Firebase, autenticación OAuth y reportes con Chart.js.',
    ],
    stack: [
      'Astro',
      'Remix',
      'React',
      'TypeScript',
      'Sanity',
      'Node.js',
      'Firebase',
      'Tailwind CSS',
      'Vercel',
      'Cloudflare',
    ],
  },
  {
    company: 'SkyTech Lima (Remoto)',
    role: 'Desarrollador Frontend · Diseñador UI/UX',
    period: 'Ene 2024 — Actualidad',
    highlights: [
      'Participé desde el inicio en el desarrollo y evolución de la startup, diseñando interfaces accesibles e intuitivas en Figma.',
      'Construí el frontend con Remix y Vite, usando Tailwind CSS y shadcn/ui, con Sanity como CMS.',
    ],
    stack: ['Figma', 'Remix', 'Vite', 'Tailwind CSS', 'shadcn/ui', 'Sanity'],
  },
  {
    company: 'Instituto ITS & Smart City Lima, Rímac',
    role: 'Investigador',
    period: 'Ago 2023 — Sep 2023',
    highlights: [
      'Presenté un dispositivo capaz de registrar parámetros meteorológicos para la recolección de datos en las regiones de Florida y Yambrasbamba, con el fin de evaluar el impacto ambiental y turístico.',
    ],
    stack: [],
  },
]

export const Experiences = [
  {
    title: 'NINA',
    description:
      'Atlas satelital de incendios creado para NASA Space Apps 2026. NINA une dos generaciones de satélites de fuego de la NASA (MODIS y VIIRS) en un solo registro comparable desde el año 2000. Así, quien gestiona incendios puede ver dónde y cuándo ardió un territorio y si esta temporada es inusual. Incluye globo 3D, calendario del fuego año × mes, un analista con IA y un reporte técnico imprimible.',
    stack:
      'React 19 · TypeScript · Vite · CesiumJS · FastAPI · DuckDB · Parquet · Claude API · Docker · Fly.io',
    link: 'https://fly.io/apps/nina-cold-stone-3421',
    img: Nina,
  },
  {
    title: 'Attendance Service',
    description:
      'Una plataforma de asistencia escolar en tiempo real desarrollada con Rust, Axum y React. Permite registrar asistencias mediante códigos QR con validación de ubicación, sincronizar registros al instante mediante WebSockets y gestionar usuarios con autenticación JWT y permisos por roles. Incluye gráficos de asistencia y un modo demo con una escuela simulada, accesible desde un solo enlace.',
    stack:
      'Rust · Axum · PostgreSQL · sqlx · WebSockets · JWT · React 19 · TypeScript · React Router · Tailwind CSS · ECharts · WebAssembly · GitHub Actions · Vercel',
    link: 'https://attendance-service-pearl.vercel.app/',
    img: AttendanceService,
  },
  {
    title: 'JW Control',
    description:
      'Diseño y desarrollo de una página de aterrizaje con Astro, integrada con Sanity CMS para la gestión de contenido. Usé tailwindcss para los estilos, OpenGraph para metadatos sociales, publicado en Vercel con dominio gestionado a través de Cloudflare.',
    link: 'https://jw-control.com',
    img: JWControl,
  },
  {
    title: 'Galoiss Academy',
    description:
      'Desarrollé un sistema de asistencia mediante escaneo de códigos QR con React y Vite, con acceso a la cámara desde el navegador para la lectura de códigos y validación de estudiantes. Backend implementado con Node.js y Firebase, autenticación OAuth, estilos con tailwindcss y visualización con Chart.js.',
    link: 'https://qr-assistance.vercel.app',
    img: GaloissAcademy,
  },
  {
    title: 'Bess Solar',
    description:
      'Desarrollé una plataforma de e-commerce responsive para Bess Solar, una empresa de energía limpia. La plataforma cuenta con integración de CMS, funcionalidad de carrito de compras y sistema de cotización integrado con enrutamiento de WhatsApp/email. También incluye un panel para seguimiento de pedidos, clientes y ventas.',
    link: 'https://bess-solar.vercel.app',
    img: BessSolar,
  },
  {
    title: 'App de Segmentación RX',
    description:
      'Construí una aplicación de escritorio multiplataforma (Electron, Vite, TypeScript) integrando un modelo exportado en ONNX para inferencia en tiempo real (<3s/imagen) con visualizaciones intuitivas de cajas delimitadoras.',
    link: 'https://github.com/Abraham-ch/Rx-TeethLesion',
    img: RxTeeth,
  },
  {
    title: 'Surichakra',
    description:
      'Participé desde el inicio en el desarrollo y evolución de una startup, diseñando interfaces accesibles e intuitivas a través de Figma, con Frameworks como Remix, Vite usando bibliotecas UI como tailwindcss y shadcn/ui, integrando Sanity como CMS.',
    link: '',
    img: Surichakra,
  },
  {
    title: 'SkyTech',
    description:
      'Diseñé y desarrollé una página de aterrizaje responsive para SkyTech, una empresa de consultoría. Entregué una interfaz moderna y amigable con rendimiento optimizado y compatibilidad móvil, asegurando una experiencia fluida en todos los dispositivos.',
    link: 'https://skytech-services.vercel.app/',
    img: SkyTech,
  },
  {
    title: 'Smart Transit UI',
    description:
      'Presentando el diseño para Smart Transit, una aplicación web desarrollada para SkyTech. Proporciona seguimiento de autobuses en tiempo real, paradas cercanas y planificación de rutas, todo en una plataforma intuitiva. Diseñado para eficiencia y facilidad de uso.',
    link: 'https://www.figma.com/community/file/1415097760195199937/smart-transit-landing-page',
    img: SmartTransit,
  },
  {
    title: 'Belcorp Mvp',
    description:
      'Primer diseño del registro para una aplicación de cuidado de la piel, hecho para el Hackaton de Belcorp.',
    link: 'https://www.figma.com/community/file/1429287727958038197/mobile-ui-register',
    img: BelcorpMvp,
  },
]

export const Skills = [
  {
    title: 'Desarrollo Front-End',
    description:
      'Construcción de interfaces web atractivas y fáciles de usar utilizando frameworks y tecnologías modernas con experiencia.',
    icons: [
      'HTML',
      'JavaScript',
      'TypeScript',
      'React',
      'Astro',
      'Remix',
      'Vite',
      'WebAssembly',
      'Electron',
    ],
  },
  {
    title: 'Desarrollo Back-End',
    description:
      'Desarrollo de lógica del lado del servidor robusta y APIs para impulsar aplicaciones web dinámicas y escalables.',
    icons: ['Nodejs', 'Express', 'Rust', 'Firebase', 'Sanity'],
  },
  {
    title: 'Conceptos Fundamentales de Ciencias de la Computación',
    description:
      'Demostrando una sólida base en principios fundamentales de ciencias de la computación, incluyendo resolución de problemas, diseño de sistemas y técnicas de computación eficientes.',
    skills: [
      'Sistemas Operativos',
      'Redes de Computadoras',
      'Programación Orientada a Objetos',
      'Estructuras de Datos y Algoritmos',
      'Diseño de Sistemas',
    ],
  },
  {
    title: 'Desarrollo Personal',
    description:
      'Comprometido con el aprendizaje continuo y el crecimiento personal para sobresalir en entornos profesionales y colaborativos.',
    skills: [
      'Gestión del Tiempo',
      'Resolución de Problemas',
      'Comunicación',
      'Liderazgo',
    ],
  },
  {
    title: 'Estilos y Diseño',
    description:
      'Elaboración de diseños visualmente atractivos y responsivos con herramientas y frameworks de estilo avanzados.',
    icons: ['CSS', 'Tailwindcss', 'MUI', 'Shadcn', 'ECharts', 'Chartjs'],
  },
  {
    title: 'Animaciones Web',
    description:
      'Creación de animaciones y transiciones fluidas para mejorar el compromiso e interactividad del usuario.',
    icons: ['FramerMotion'],
  },
  {
    title: 'Nube y Despliegue',
    description:
      'Experiencia en despliegue y gestión de aplicaciones usando plataformas y herramientas de nube modernas.',
    icons: ['Docker', 'Vercel', 'Cloudflare', 'GithubActions'],
  },
  {
    title: 'Pruebas y Depuración',
    description:
      'Asegurando la calidad y confiabilidad del código a través de procesos rigurosos de pruebas y depuración.',
    icons: ['Jest', 'Postman', 'Playwright', 'Testcontainers', 'Supertest'],
  },
  {
    title: 'Lenguajes de Programación',
    description:
      'Competente en resolución de problemas y aplicación de lenguajes de programación para implementar estructuras de datos y algoritmos eficientes.',
    icons: ['Python', 'C', 'CPlus'],
  },
  {
    title: 'Gestión de Bases de Datos',
    description:
      'Diseño y gestión de bases de datos para asegurar almacenamiento y recuperación de datos segura y eficiente.',
    icons: ['MySQL', 'PostgreSQL'],
  },
  {
    title: 'Desarrollo de Aplicaciones Móviles',
    description:
      'Creación de aplicaciones móviles multiplataforma con diseños elegantes y funcionalidad robusta.',
    icons: ['React'],
  },
  {
    title: 'Control de Versiones y Colaboración',
    description:
      'Gestión efectiva de código y colaboración en proyectos para asegurar trabajo en equipo fluido.',
    icons: ['Git', 'Github'],
  },
  {
    title: 'Diseño UI/UX',
    description:
      'Diseño de interfaces centradas en el usuario que son intuitivas, visualmente atractivas y fáciles de navegar.',
    skills: ['Prototipado', 'Wireframing'],
    icons: ['Figma'],
  },
]

export const InTouch = {
  title: 'Construyamos algo',
  titleHighlight: 'increíble juntos',
  description:
    'Siempre estoy emocionado de colaborar en nuevos proyectos, discutir ideas innovadoras, o simplemente tener una conversación sobre tecnología y desarrollo. Creemos algo extraordinario.',
  features: [
    {
      title: 'Tiempo de respuesta rápido',
      icon: 'lightning',
    },
    {
      title: 'Colaboración profesional',
      icon: 'check',
    },
    {
      title: 'Soluciones flexibles',
      icon: 'adjustments',
    },
  ],
  form: {
    namePlaceholder: 'Tu nombre',
    emailPlaceholder: 'Tu correo electrónico',
    messagePlaceholder: 'Cuéntame sobre tu proyecto...',
    submitButton: 'Enviar Mensaje',
    formTitle: 'Trabajemos juntos',
    formSubtitle: 'Ayudemos a que tus proyectos construyan mejor.',
    nameLabel: 'Nombre',
    emailLabel: 'Correo electrónico',
    messageLabel: '¿Cómo puedo ayudarte?',
    namePlaceholderFull: 'Nombre y apellido',
    emailPlaceholderFull: 'Correo de trabajo',
    messagePlaceholderFull: 'Cuéntame sobre las necesidades de tu proyecto',
    submitButtonFull: 'Ponerse en contacto',
    toastTitle: 'Mensaje enviado',
    toastDescription: 'Muchas gracias por contactarme :)',
  },
}

export const Navigation = {
  menu: 'MENÚ',
  sections: {
    main: 'Inicio',
    services: 'Servicios',
    work: 'Trabajo',
    projects: 'Proyectos',
    skills: 'Habilidades',
    contact: 'Contacto',
  },
}

export const Subtitles = {
  services: 'Servicios',
  work: 'Experiencia laboral',
  projects: 'Algunos de mis proyectos recientes :)',
  skills: 'Habilidades',
}
