/**
 * Ajustá el avance real del emprendimiento (0–100).
 * La línea de tiempo marca hitos completados, el actual y los próximos.
 *
 * Cada hito puede incluir `media`:
 * - Imagen: { type: "image", src: "assets/....jpg", alt: "...", caption?: "..." }
 * - Video: { type: "video", src: "https://....mp4", poster?: "assets/....jpg", mimeType?: "video/mp4", caption?: "..." }
 * Si omitís `media` o dejás `src` vacío en video, ese bloque no se muestra.
 */
window.TORRE_MADISON_CONFIG = {
  progressPercent: 40,
  contact: {
    whatsappPhone: "5491134168734",
    phoneDisplay: "11 3416-8734",
    phoneTel: "+541134168734",
    landlineDisplay: "4225-7575",
    landlineTel: "+541142257575",
    email: "peyrasbienesraices@gmail.com",
  },
  whatsappDefaultMessage:
    "Hola, soy interesado/a en Torre Madison. Quiero hablar con un asesor de Peyras para conocer disponibilidad y condiciones de compra.",
  milestones: [
    {
      pct: 0,
      title: "Lanzamiento del proyecto",
      text: "Definición de producto, estudios de mercado y presentación preliminar a inversores.",
      media: {
        type: "image",
        src: "assets/logo-peyras-f929dbe7-da10-4c67-a07c-019be492111e.png",
        alt: "Peyras Bienes Raíces, respaldo del proyecto",
        caption: "Identidad comercial y lanzamiento al mercado.",
      },
    },
    {
      pct: 10,
      title: "Planificación y permisos",
      text: "Anteproyecto, gestión municipal y documentación técnica base.",
      media: {
        type: "image",
        src: "assets/WhatsApp_Image_2026-05-13_at_12.48.46_PM__1_-6f255e62-cbab-4787-b4fd-f8840da2eb42.png",
        alt: "Vista exterior del edificio",
        caption: "Imagen de referencia del volumen y fachada.",
      },
    },
    {
      pct: 20,
      title: "Movimiento de suelos",
      text: "Excavación, pilotines y preparación de la caja para fundaciones.",
      media: {
        type: "image",
        src: "assets/WhatsApp_Image_2026-05-13_at_12.48.46_PM__2_-756fe44e-0eca-4d0a-8497-bc4deed2fe36.png",
        alt: "Torre con iluminación nocturna",
        caption: "Adelanto visual del emprendimiento en altura.",
      },
    },
    {
      pct: 30,
      title: "Fundaciones y estructura baja",
      text: "Hormigón armado, columnas planta baja y instalaciones enterradas.",
      media: {
        type: "image",
        src: "assets/WhatsApp_Image_2026-05-13_at_12.48.45_PM-b482bbcc-f06a-4521-a309-c8e118139abe.png",
        alt: "Espacio común de doble altura",
        caption: "Ejemplo de terminaciones en áreas comunes.",
      },
    },
    {
      pct: 40,
      title: "Estructura en altura",
      text: "Avance de losas y núcleo de circulación vertical (ascensores / escaleras).",
      media: {
        type: "image",
        src: "assets/WhatsApp_Image_2026-05-13_at_12.48.45_PM__1_-1594727c-667e-47ee-8956-6585ca2d04cf.png",
        alt: "Living y cocina integrados",
        caption: "Estado actual de obra — reemplazá por foto real de estructura cuando la tengas.",
      },
    },
    {
      pct: 50,
      title: "Cerramiento y fachada",
      text: "Muros, aberturas, cerramientos térmicos y primeras líneas de diseño exterior.",
      media: {
        type: "image",
        src: "assets/WhatsApp_Image_2026-05-13_at_12.48.44_PM-714cd949-7197-41d8-bbad-d8b84f0994f7.png",
        alt: "Cocina con mesada y mobiliario",
        caption: "Muestra de línea de terminaciones.",
      },
    },
    {
      pct: 60,
      title: "Instalaciones",
      text: "Electricidad, sanitarias, climatización y previsiones para domótica.",
      media: {
        type: "image",
        src: "assets/WhatsApp_Image_2026-05-13_at_12.48.46_PM-6f8b2698-3bcd-4f4d-8648-26ffe6b8e4f8.png",
        alt: "Departamento tipo living comedor",
        caption: "Podés sustituir por un video MP4 (véase hito 70).",
      },
    },
    {
      pct: 70,
      title: "Terminaciones comunes",
      text: "Hall, amenities, portería y espacios compartidos con estándar premium.",
      media: {
        type: "video",
        src: "",
        poster:
          "assets/WhatsApp_Image_2026-05-13_at_12.48.45_PM__2_-c389447b-e1e3-431c-9066-f4f70786b128.png",
        caption:
          "Ejemplo de campo video: cargá la URL del archivo en `src` (MP4 en tu servidor o CDN).",
      },
    },
    {
      pct: 80,
      title: "Terminaciones de unidades",
      text: "Pisos, cocinas, baños y detalles de cada departamento según brochure.",
      media: {
        type: "image",
        src: "assets/WhatsApp_Image_2026-05-13_at_12.48.45_PM__2_-c389447b-e1e3-431c-9066-f4f70786b128.png",
        alt: "Espacio corporativo / sala de reuniones",
        caption: "Material institucional o de obra fina.",
      },
    },
    {
      pct: 90,
      title: "Pruebas y puesta a punto",
      text: "Chequeos técnicos, limpieza final y habilitaciones.",
      media: {
        type: "image",
        src: "assets/WhatsApp_Image_2026-05-13_at_12.48.46_PM__1_-6f255e62-cbab-4787-b4fd-f8840da2eb42.png",
        alt: "Fachada del proyecto",
        caption: "Pre-entrega y detalles finales.",
      },
    },
    {
      pct: 100,
      title: "Entrega",
      text: "Recepción de unidades, escrituración y bienvenida a propietarios.",
      media: {
        type: "image",
        src: "assets/WhatsApp_Image_2026-05-13_at_12.48.46_PM__2_-756fe44e-0eca-4d0a-8497-bc4deed2fe36.png",
        alt: "Torre Madison iluminada",
        caption: "Cierre de obra — imagen o video de entrega.",
      },
    },
  ],
};
