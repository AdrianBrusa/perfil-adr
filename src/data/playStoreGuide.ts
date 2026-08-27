import { DeploymentStep } from '../types';

export const PLAY_STORE_STEPS: DeploymentStep[] = [
  {
    id: 'console-account',
    title: '1. Creación y Verificación de Cuenta en Google Play Console',
    category: 'cuenta',
    description: 'Registro oficial de desarrollador de Google con pago único y verificación de identidad.',
    details: [
      'Accede a Google Play Console (https://play.google.com/console).',
      'Selecciona tipo de cuenta: Personal (para desarrollador individual) u Organización (requiere número D-U-N-S).',
      'Realiza el pago único de $25 USD con tarjeta de crédito/débito.',
      'Completa la verificación de identidad (subir documento oficial con foto y comprobante de domicilio si se solicita).',
      'Configura la autenticación en dos pasos (2FA) en la cuenta de Google vinculada.'
    ],
    requirements: [
      'Cuenta de Google activa',
      '$25 USD (pago único de por vida)',
      'Documento de identidad oficial (DNI / Pasaporte)',
      'Número de teléfono verificado'
    ],
    toolsHelpful: ['ChatGPT / Claude para redactar información legal de la cuenta']
  },
  {
    id: 'app-bundling',
    title: '2. Generación del Android App Bundle (.aab) y Firma Digital',
    category: 'compilacion',
    description: 'Compilación optimizada del paquete en formato AAB y configuración del almacén de claves (Keystore).',
    details: [
      'Genera una clave de firma privada segura: `keytool -genkey -v -keystore my-release-key.jks -keyalg RSA -keysize 2048 -validity 10000 -alias my-alias`.',
      '¡Guarda el archivo .jks y las contraseñas en un lugar seguro! Si lo pierdes, no podrás actualizar la app.',
      'Configura `build.gradle` o tu herramienta (Capacitor, React Native, Flutter, Expo) con la firma de release.',
      'Compila el paquete en formato `.aab` (Android App Bundle), no `.apk`.',
      'Habilita "Play App Signing" en Google Play Console para que Google gestione la distribución segura.'
    ],
    requirements: [
      'Keystore seguro (.jks)',
      'Target SDK nivel 34 o superior (según requisitos vigentes)',
      'VersionCode incremental y VersionName descriptivo (ej: 1.0.0)'
    ],
    toolsHelpful: ['Cursor / Claude Code / Continue para configurar gradle scripts y scripts de packaging']
  },
  {
    id: 'store-listing',
    title: '3. Preparación de la Ficha de Play Store (Assets y Textos)',
    category: 'ficha',
    description: 'Material visual, títulos, descripciones y optimización ASO (App Store Optimization).',
    details: [
      'Nombre de la app: Hasta 30 caracteres, claro y descriptivo.',
      'Descripción breve: Hasta 80 caracteres (la que aparece en la vista preliminar).',
      'Descripción completa: Hasta 4000 caracteres, destacando beneficios y palabras clave.',
      'Ícono de la aplicación: 512 x 512 px (PNG de 32 bits con canal alfa, máx 1MB).',
      'Gráfico de funciones (Banner): 1024 x 500 px (JPG o PNG, sin bordes ni texto cortado).',
      'Capturas de pantalla: Mínimo 4 capturas de teléfono (1080x1920 o 1080x2400 px, relación 9:16 o 16:9).'
    ],
    requirements: [
      'Ícono 512x512 PNG',
      'Banner 1024x500 JPG/PNG',
      'Mínimo 4 capturas de pantalla de alta resolución',
      'Textos en español e inglés para mayor alcance'
    ],
    toolsHelpful: ['ChatGPT / Grok / Gemini para redacción de ASO y textos persuasivos']
  },
  {
    id: 'policies-safety',
    title: '4. Políticas de Privacidad y Declaración de Seguridad de Datos',
    category: 'politicas',
    description: 'Cuestionarios obligatorios de privacidad, seguridad de datos (Data Safety) y clasificación de contenido.',
    details: [
      'Aloja una URL pública con tu Política de Privacidad (puede ser en GitHub Pages, Notion pública o tu dominio).',
      'Completa el formulario de "Seguridad de los datos": especifica si recolectas IDs de usuario, ubicación, datos de diagnóstico o analíticas.',
      'Indica si los datos están cifrados en tránsito (HTTPS) y si los usuarios pueden solicitar eliminar su cuenta y datos.',
      'Responde el cuestionario de clasificación de contenido IARC para obtener la etiqueta de edad adecuada (PEGI / ESRB).',
      'Declara si la app contiene anuncios o compras integradas (In-App Purchases).'
    ],
    requirements: [
      'URL pública de Política de Privacidad activa',
      'Declaración exhaustiva de datos recolectados',
      'Certificado IARC completado'
    ],
    toolsHelpful: ['Perplexity AI para auditar requisitos de políticas de Google Play vigentes']
  },
  {
    id: 'closed-testing',
    title: '5. Prueba Cerrada de 20 Evaluadores (14 Días Obligatorios)',
    category: 'testing',
    description: 'Requisito mandatorio de Google para cuentas personales creadas después de noviembre de 2023.',
    details: [
      'Crea una lista de evaluadores en Google Play Console con al menos 20 correos electrónicos de Gmail.',
      'Crea un lanzamiento en la pista de "Prueba cerrada" (Closed Testing) y sube tu primer .aab.',
      'Comparte el enlace de adhesión (Opt-in link de Google Play) con tus evaluadores.',
      'Todos los 20 evaluadores deben descargar la app y mantenerla instalada interactuando con ella durante 14 días continuos.',
      'Tras los 14 días, se habilitará el botón "Solicitar acceso a producción" en el panel de control.'
    ],
    requirements: [
      '20 evaluadores reales con dispositivos Android',
      '14 días consecutivos de prueba activa',
      'Respuestas al cuestionario final sobre feedback de evaluadores'
    ],
    toolsHelpful: ['Comunidades de testing, grupos de desarrolladores y colegas']
  },
  {
    id: 'production-review',
    title: '6. Solicitud de Producción y Lanzamiento Global',
    category: 'lanzamiento',
    description: 'Envío formal a revisión por el equipo de Google y publicación final en Play Store.',
    details: [
      'Completa el cuestionario de preparación para producción explicando las mejoras implementadas durante la prueba.',
      'Crea un lanzamiento en la pista de "Producción" con el .aab final y las notas de la versión (What\'s New).',
      'Haz clic en "Enviar a revisión". El proceso de revisión humana y automática toma de 1 a 7 días hábiles.',
      'Una vez aprobada, tu aplicación se publicará automáticamente o en la fecha programada que hayas elegido.'
    ],
    requirements: [
      'Versión final testeada sin crashes',
      'Notas de lanzamiento claras',
      'Configuración de países/regiones de distribución seleccionada'
    ],
    toolsHelpful: ['Google Play Console App en tu teléfono para monitorear el estado']
  }
];
