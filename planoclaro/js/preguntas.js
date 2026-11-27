/* Cuestionario en palabras de todos los días. Una pregunta por pantalla.
   Cada opción tiene icono + texto (el icono nunca va solo) y aporta valores al motor. */
PC.PREGUNTAS = {
  movil: [
    { id: 'fuera', icono: 'calle', texto: '¿Cuánto usas internet en el celular cuando estás fuera de casa?', ayuda: 'Piensa en un día normal: en la calle, en el trabajo o en la combi. Sin contar el WiFi.', opciones: [
      { v: 'poco', icono: 'chat', t: 'Poco', d: 'WhatsApp y mirar algo de vez en cuando', gb: 5 },
      { v: 'medio', icono: 'ubicacion', t: 'Normal', d: 'Redes sociales y mapas varias veces al día', gb: 12 },
      { v: 'mucho', icono: 'señal', t: 'Bastante', d: 'Estoy conectado casi todo el día', gb: 25 },
      { v: 'total', icono: 'maletin', t: 'Mi celular es mi trabajo', d: 'Videollamadas, apps y archivos todo el día', gb: 50 } ] },
    { id: 'video', icono: 'video', texto: '¿Ves videos o escuchas música fuera de casa?', ayuda: 'YouTube, TikTok, Netflix, Spotify… Ver videos es lo que más datos gasta.', opciones: [
      { v: 'no', icono: 'no', t: 'Casi nunca', d: 'Solo en casa con WiFi', gb: 0 },
      { v: 'aveces', icono: 'musica', t: 'A veces', d: 'Algunos videos o música en el camino', gb: 15 },
      { v: 'diario', icono: 'video', t: 'Todos los días', d: 'Varias horas al día', gb: 50 },
      { v: 'streaming', icono: 'señal', t: 'Streaming en vivo', d: 'Transmito clases, TikTok Live o partidos', gb: 80 } ] },
    { id: 'compartir', icono: 'compartir', texto: '¿Le pasas internet de tu celular a otro equipo?', ayuda: 'Por ejemplo, a tu laptop o al celular de otra persona (se llama «compartir datos» o «punto de acceso»).', opciones: [
      { v: 'no', icono: 'no', t: 'No', d: 'Nunca lo hago', gb: 0 },
      { v: 'aveces', icono: 'compartir', t: 'A veces', d: 'De vez en cuando', gb: 15 },
      { v: 'seguido', icono: 'maletin', t: 'Seguido', d: 'Lo uso para trabajar o estudiar', gb: 50 },
      { v: 'siempre', icono: 'señal', t: 'Es mi único internet', d: 'Mi laptop y otros dispositivos dependen de mi celular', gb: 80 } ] },
    { id: 'uso_tipo', icono: 'maletin', multiple: true, texto: '¿Para qué usas más internet en tu celular?', ayuda: 'Marca todo lo que aplica. Así calculamos mejor cuántos GB necesitas.', opciones: [
      { v: 'redes', icono: 'chat', t: 'Redes sociales', d: 'Instagram, TikTok, Facebook' },
      { v: 'trabajo', icono: 'maletin', t: 'Trabajo o estudio', d: 'Zoom, Meet, Google Drive, correo' },
      { v: 'mapas', icono: 'ubicacion', t: 'Mapas y delivery', d: 'Google Maps, Rappi, PedidosYa' },
      { v: 'juegos', icono: 'juego', t: 'Juegos en línea', d: 'Free Fire, League of Legends, Roblox' },
      { v: 'banca', icono: 'billetera', t: 'Banca y pagos', d: 'Yape, Plin, banca móvil' } ] },
    { id: 'intl', icono: 'mundo', texto: '¿Necesitas usar internet fuera del Perú?', ayuda: 'Cuéntanos si viajas o si necesitas conexión en zonas remotas como montañas, barcos o selva.', opciones: [
      { v: 'no', icono: 'no', t: 'No', d: 'Solo lo uso en el Perú' },
      { v: 'viaje_corto', icono: 'mundo', t: 'Viajes cortos', d: 'Vacaciones de 1 a 2 semanas al año' },
      { v: 'viaje_largo', icono: 'mundo', t: 'Viajes largos o frecuentes', d: 'Más de un mes o varios viajes al año' },
      { v: 'nomada', icono: 'maletin', t: 'Trabajo remoto viajando', d: 'Nómada digital o trabajo desde distintos países' },
      { v: 'zona_remota', icono: 'ubicacion', t: 'Zonas sin señal en Perú', d: 'Selva, montañas o localidades rurales' } ] },
    { id: 'viaje_destino', icono: 'mundo', texto: '¿A qué zona viajas principalmente?', ayuda: 'Esto nos ayuda a recomendarte la eSIM o plan de roaming más conveniente para ti.', opciones: [
      { v: 'latam', icono: 'ubicacion', t: 'América Latina', d: 'Chile, Argentina, Colombia, México…' },
      { v: 'eeuu_canada', icono: 'mundo', t: 'EE.UU. o Canadá', d: 'Norteamérica' },
      { v: 'europa', icono: 'mundo', t: 'Europa', d: 'España, Francia, Alemania y demás' },
      { v: 'asia_oceania', icono: 'mundo', t: 'Asia u Oceanía', d: 'Japón, Australia, Tailandia y demás' },
      { v: 'global', icono: 'señal', t: 'Varios continentes', d: 'Viajo a muchos destinos distintos' } ],
      _solo_si: { pregunta: 'intl', valores: ['viaje_corto','viaje_largo','nomada'] } },
    { id: 'presupuesto', icono: 'billetera', texto: '¿Cuánto es lo máximo que quieres pagar al mes?', ayuda: 'Pensamos en el precio de siempre, el que llega cuando se acaba la oferta.', opciones: [
      { v: '40', icono: 'billetera', t: 'Hasta S/ 40', d: 'Al mes', max: 40 },
      { v: '60', icono: 'billetera', t: 'Hasta S/ 60', d: 'Al mes', max: 60 },
      { v: '100', icono: 'billetera', t: 'Hasta S/ 100', d: 'Al mes', max: 100 },
      { v: 'sin', icono: 'infinito', t: 'Sin límite fijo', d: 'Quiero ver todas las opciones', max: Infinity } ] }
  ],
  hogar: [
    { id: 'personas', icono: 'personas', texto: '¿Cuántas personas usan internet en tu casa?', ayuda: 'Cuenta a todos los que se conectan, también a los niños.', opciones: [
      { v: '1-2', icono: 'personas', t: '1 o 2 personas', d: 'Casa pequeña', mbps: 100 },
      { v: '3-4', icono: 'personas', t: '3 o 4 personas', d: 'Familia mediana', mbps: 200 },
      { v: '5+', icono: 'personas', t: '5 o más', d: 'Familia grande', mbps: 400 } ] },
    { id: 'actividades', icono: 'casa', multiple: true, texto: '¿Para qué usan internet en casa?', ayuda: 'Puedes marcar varias. Marca al menos una.', opciones: [
      { v: 'basico', icono: 'chat', t: 'Lo básico', d: 'Redes, noticias y tareas', mbps: 0 },
      { v: 'teletrabajo', icono: 'maletin', t: 'Trabajo o clases', d: 'Videollamadas por Zoom o Meet', mbps: 100 },
      { v: 'streaming', icono: 'video', t: 'Series y fútbol', d: 'Netflix, YouTube, L1MAX', mbps: 100 },
      { v: 'juegos', icono: 'juego', t: 'Videojuegos', d: 'Juegos en línea', mbps: 100 } ] },
    { id: 'zona', icono: 'ubicacion', texto: '¿Dónde está tu casa?', ayuda: 'Algunas empresas solo llegan a Lima y Callao. En provincias, pregunta siempre por tu dirección exacta.', opciones: [
      { v: 'lima', icono: 'edificio', t: 'Lima o Callao', d: 'Lima Metropolitana o Callao' },
      { v: 'provincia', icono: 'ubicacion', t: 'Otra región', d: 'Arequipa, Piura, Cusco y demás' } ] },
    { id: 'vivienda', icono: 'edificio', texto: '¿Cómo es tu casa?', ayuda: 'Así sabemos si el WiFi llegará a todos los cuartos.', opciones: [
      { v: 'depa', icono: 'edificio', t: 'Un solo piso', d: 'Departamento o casa pequeña' },
      { v: 'casa', icono: 'casa', t: 'Dos pisos o más', d: 'O cuartos alejados del router' } ] },
    { id: 'presupuesto', icono: 'billetera', texto: '¿Cuánto es lo máximo que quieres pagar al mes?', ayuda: 'Pensamos en el precio de siempre, el que llega cuando se acaba la oferta.', opciones: [
      { v: '80', icono: 'billetera', t: 'Hasta S/ 80', d: 'Al mes', max: 80 },
      { v: '110', icono: 'billetera', t: 'Hasta S/ 110', d: 'Al mes', max: 110 },
      { v: '150', icono: 'billetera', t: 'Hasta S/ 150', d: 'Al mes', max: 150 },
      { v: 'sin', icono: 'infinito', t: 'Sin límite fijo', d: 'Quiero ver todas las opciones', max: Infinity } ] }
  ],
  viaje: [
    { id: 'destino', icono: 'mundo', texto: '¿A dónde viajas o dónde necesitas señal?', ayuda: 'Así filtramos las eSIM, planes de roaming o internet satelital con cobertura real en tu ruta.', opciones: [
      { v: 'latam', icono: 'ubicacion', t: 'América Latina', d: 'Chile, Colombia, Argentina, México…', region: 'América Latina' },
      { v: 'norteamerica', icono: 'mundo', t: 'EE.UU. o Canadá', d: 'Norteamérica', region: 'EE.UU.' },
      { v: 'europa', icono: 'mundo', t: 'Europa', d: 'España, Francia, Italia y más', region: 'Europa' },
      { v: 'global', icono: 'avion', t: 'Asia, Oceanía o varios países', d: 'Viaje multidestino', region: 'global' },
      { v: 'remoto_peru', icono: 'satelite', t: 'Zonas sin señal en Perú o ruta', d: 'Selva, sierra alta, barcos o carretera', region: 'remoto' } ] },
    { id: 'duracion', icono: 'calendario', texto: '¿Cuántos días dura tu viaje?', ayuda: 'Las eSIM se venden por 7, 15 o 30 días; los planes satelitales son mensuales.', opciones: [
      { v: 'corto', icono: 'calendario', t: 'Hasta 7 días', d: 'Escapada o viaje corto', dias: 7 },
      { v: 'medio', icono: 'calendario', t: '8 a 15 días', d: 'Vacaciones de dos semanas', dias: 15 },
      { v: 'largo', icono: 'calendario', t: '16 a 30 días o más', d: 'Mes completo o estadía larga', dias: 30 } ] },
    { id: 'uso_viaje', icono: 'señal', texto: '¿Qué tanto vas a usar internet en el viaje?', ayuda: 'Si trabajas en remoto o ves videos, necesitas más gigas o datos ilimitados.', opciones: [
      { v: 'ligero', icono: 'chat', t: 'Mapas y WhatsApp', d: 'Ubicación, reservas y mensajes (1–3 GB)', gb: 1 },
      { v: 'normal', icono: 'ubicacion', t: 'Redes, fotos y videollamadas', d: 'Uso diario normal (5–10 GB)', gb: 5 },
      { v: 'intensivo', icono: 'maletin', t: 'Trabajo remoto o ilimitado', d: 'Reuniones, archivos o streaming sin límite', gb: 20, ilimitado: true } ] },
    { id: 'compartir_viaje', icono: 'compartir', texto: '¿Necesitas compartir internet a tu laptop o a otra persona?', ayuda: 'Algunas eSIM ilimitadas (como Holafly) no permiten usar el celular como punto de acceso.', opciones: [
      { v: 'no', icono: 'no', t: 'Solo en mi celular', d: 'No necesito compartir datos' },
      { v: 'si', icono: 'compartir', t: 'Sí, a mi laptop o tablet', d: 'Necesito hotspot / tethering activo' } ] },
    { id: 'presupuesto', icono: 'billetera', texto: '¿Cuánto quieres gastar como máximo en conectividad?', ayuda: 'Precios convertidos a soles (S/) como referencia. Los servicios globales cobran en USD.', opciones: [
      { v: '60', icono: 'billetera', t: 'Hasta S/ 60', d: 'Opciones económicas (eSIM básica)', max: 60 },
      { v: '160', icono: 'billetera', t: 'Hasta S/ 160', d: 'Rango intermedio (5–10 GB o ilimitado 15d)', max: 160 },
      { v: '300', icono: 'billetera', t: 'Hasta S/ 300', d: 'Ilimitado 30d o Starlink básico', max: 300 },
      { v: 'sin', icono: 'infinito', t: 'Sin límite fijo', d: 'Incluye Starlink Priority y todo el catálogo', max: Infinity } ] }
  ]
};
