// =====================================================================
//  Configuración de la invitación — lo único que necesitas editar
// =====================================================================
window.CONFIG = {
  // 1) Supabase → Project Settings → API (o "Data API" / "API Keys")
  SUPABASE_URL: "https://wymaikcmghsnzsiuhhth.supabase.co",          // ej. "https://abcdxyz.supabase.co"
  SUPABASE_KEY: "sb_publishable_kPOJ2dPWD3RtzlRJyvg-Sg_zxZhRvoK",          // la clave "anon" o "publishable" (es pública, no la "service_role")

  // 2) La dirección pública de tu invitación en GitHub Pages
  URL_INVITACION: "https://leslieyerick.github.io/revelacion/",        // ej. "https://erick.github.io/revelacion/"

  // 3) Datos del evento
  PAPAS: "Leslie & Erick",
  FECHA_TEXTO: "Martes 8 de diciembre",
  HORA_TEXTO: "3:00 p. m.",
  EVENTO_ISO: "2026-12-08T15:30:00-05:00",
  DURACION_HORAS: 7,         // para el calendario del celular
  LUGAR: "Alessio’s Salón de Eventos",                 // ej. "Casa de los abuelos · Av. Los Pinos 123, Surco" (vacío = "por confirmar")
  MAPA_URL: "https://maps.app.goo.gl/xkbcMKYN7VvPq7BGA",              // enlace de Google Maps (empieza con https://)
  WHATSAPP: "51962225826",              // número para consultas, con código de país: "51987654321"

  // 4) Fotos y música (súbelas a la carpeta assets/ con estos nombres)
  FOTO_ECO: "assets/ecografia.jpg",
  FOTO_PAPAS: "assets/nosotros.jpg",
  MUSICA: "assets/cancion.mp3",   // opcional; si no existe, el botón se oculta
  CANCION_TITULO: "Te Esperaba",
  CANCION_ARTISTA: "Carlos Rivera",
  CANCION_SPOTIFY: "https://open.spotify.com/track/22t10FTx8y3pC5fjLuKJ8K",
  CANCION_YOUTUBE: "https://www.youtube.com/watch?v=Rir_fuLX7HM",
  AUTO_CANCION: true,
  CANCION_INICIO: 0,

  // Nuestra canción (botón que abre la canción oficial). Para quitarla, deja CANCION_TITULO: ""
  CANCION_TITULO: "Te Esperaba",
  CANCION_ARTISTA: "Carlos Rivera",
  CANCION_SPOTIFY: "https://open.spotify.com/track/22t10FTx8y3pC5fjLuKJ8K",
  CANCION_YOUTUBE: "https://www.youtube.com/watch?v=Rir_fuLX7HM",
  AUTO_CANCION: true,        // suena sola al abrir el sobre (pon false para desactivarlo)
  CANCION_INICIO: 0,         // segundo desde el que empieza (ej. 30 para saltar la intro)

  // Fotos de los regalos sugeridos (si no las subes, se muestra un dibujo)
  IMG_TOALLITAS: "assets/toallitas.jpg",
  IMG_PANALES: "assets/panales.jpg",

  // 5) Archivo para agregar al calendario del iPhone (edita LOCATION dentro cuando tengan el lugar)
  CALENDARIO_ICS: "evento.ics"
};
