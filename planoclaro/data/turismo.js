/* turismo.js — Datos de destinos turísticos y hospedajes del Perú.
   Empresas peruanas verificadas. Precios en soles (S/) con IGV.
   Rango: desde económico hasta exclusivo. Revisado: nov-2026. */

window.PC_TURISMO = {
  version: '1.0',
  fechaConsulta: '2026-11-01',
  moneda: 'PEN',
  nota: 'Precios referenciales por noche o entrada en soles con IGV. Varían por temporada y disponibilidad. Verifica siempre en el sitio oficial o plataforma antes de reservar.',

  destinos: [
    {
      id: 'cusco',
      nombre: 'Cusco y Valle Sagrado',
      region: 'Cusco',
      tipo: 'historico',
      descripcion: 'Capital histórica del Imperio Inca. Incluye Machu Picchu, el Valle Sagrado, Pisac, Ollantaytambo y el Qoricancha. Patrimonio de la Humanidad.',
      altitudMsnm: 3400,
      mejoresMeses: ['Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep'],
      atracciones: [
        'Machu Picchu (Patrimonio Mundial UNESCO)',
        'Plaza de Armas y Catedral de Cusco',
        'Qoricancha (Templo del Sol)',
        'Valle Sagrado de los Incas',
        'Montaña de Colores (Vinicunca)',
        'Sacsayhuamán'
      ],
      costoEntradas: {
        'Machu Picchu (turista extranjero)': { precio: 200, moneda: 'PEN', nota: 'Incluye circuito Machu Picchu ciudadela; compra anticipada obligatoria en machupicchu.gob.pe' },
        'Machu Picchu (turista nacional/residente)': { precio: 70, moneda: 'PEN', nota: 'Con DNI peruano' },
        'Boleto Turístico Cusco (BTC completo)': { precio: 130, moneda: 'PEN', nota: 'Incluye Qoricancha, Sacsayhuamán y otros sitios arqueológicos; válido para circuitos parciales' },
        'Montaña de Colores': { precio: 70, moneda: 'PEN', nota: 'Tour desde Cusco ~S/ 55-80 por persona, incluye transporte' }
      },
      transporte: {
        'Lima → Cusco (vuelo, económico)': { precioDesde: 150, precioHasta: 300, moneda: 'PEN', nota: 'Latam, Sky, JetSmart. Mejor precio reservando con 30+ días de anticipación' },
        'Cusco → Aguas Calientes (tren PeruRail)': { precioDesde: 250, precioHasta: 800, moneda: 'PEN', nota: 'Vistadome o Expedition; reserva en perurail.com' },
        'Aguas Calientes → Machu Picchu (bus Consettur)': { precioDesde: 50, precioHasta: 50, moneda: 'PEN', nota: 'Bus oficial autorizado; compra anticipada en consettur.com' }
      },
      fuentes: ['https://www.machupicchu.gob.pe', 'https://www.perurail.com', 'https://www.cusco.gob.pe'],
      imagen: '🏔️',
      etiquetas: ['UNESCO', 'Inca', 'Historia', 'Naturaleza', 'Montaña']
    },
    {
      id: 'arequipa',
      nombre: 'Arequipa y Cañón del Colca',
      region: 'Arequipa',
      tipo: 'historico',
      descripcion: 'La Ciudad Blanca de sillar volcánico. Acceso al Cañón del Colca, uno de los más profundos del mundo. Avistamiento de cóndores y convento de Santa Catalina.',
      altitudMsnm: 2335,
      mejoresMeses: ['Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep'],
      atracciones: [
        'Monasterio de Santa Catalina',
        'Plaza de Armas de Arequipa',
        'Cañón del Colca (avistamiento de cóndores)',
        'Volcán Misti (trekking)',
        'Oasis de Sangalle',
        'Museo Santuarios Andinos (Momia Juanita)'
      ],
      costoEntradas: {
        'Monasterio de Santa Catalina': { precio: 60, moneda: 'PEN', nota: 'Visita con guía incluido; precio referencial 2026' },
        'Boleto turístico Colca': { precio: 70, moneda: 'PEN', nota: 'Pago en control vehicular; incluye ingreso al cañón' },
        'Museo Santuarios Andinos': { precio: 30, moneda: 'PEN', nota: 'Incluye tour guiado de 25 min con la Momia Juanita' }
      },
      transporte: {
        'Lima → Arequipa (vuelo)': { precioDesde: 120, precioHasta: 280, moneda: 'PEN', nota: 'Latam, Sky, JetSmart' },
        'Lima → Arequipa (bus nocturno)': { precioDesde: 60, precioHasta: 150, moneda: 'PEN', nota: 'Cruz del Sur, Oltursa, Civa; ~16 h de viaje' },
        'Arequipa → Colca (tour 2 días)': { precioDesde: 110, precioHasta: 250, moneda: 'PEN', nota: 'Tour operado; precio por persona incluye transporte y guía' }
      },
      fuentes: ['https://www.santacatalina.org.pe', 'https://www.colcaperu.gob.pe'],
      imagen: '🌋',
      etiquetas: ['Historia', 'Naturaleza', 'Cóndores', 'Trekking', 'Colonial']
    },
    {
      id: 'iquitos',
      nombre: 'Iquitos y Amazonía',
      region: 'Loreto',
      tipo: 'naturaleza',
      descripcion: 'Ciudad más grande del mundo no conectada por carretera. Puerta de entrada a la selva amazónica peruana: fauna, flora y comunidades nativas.',
      altitudMsnm: 104,
      mejoresMeses: ['Jun', 'Jul', 'Ago', 'Sep', 'Oct'],
      atracciones: [
        'Reserva Nacional Pacaya Samiria',
        'Belén (barrio flotante)',
        'Isla de los Monos',
        'Lago Quistococha',
        'Río Amazonas y pesca de pirañas',
        'Canopy y observación de delfines rosados'
      ],
      costoEntradas: {
        'Reserva Pacaya Samiria (entrada)': { precio: 30, moneda: 'PEN', nota: 'Pago en la jefatura de la reserva; guía adicional' },
        'Lago Quistococha': { precio: 10, moneda: 'PEN', nota: 'Zoo-parque incluido' }
      },
      transporte: {
        'Lima → Iquitos (vuelo, única opción)': { precioDesde: 180, precioHasta: 400, moneda: 'PEN', nota: 'No hay carretera; vuelo es obligatorio. Latam, Star Perú' }
      },
      fuentes: ['https://www.sernamp.gob.pe', 'https://www.iquitos.pe'],
      imagen: '🌿',
      etiquetas: ['Amazonas', 'Selva', 'Fauna', 'Aventura', 'Ecoturismo']
    },
    {
      id: 'paracas',
      nombre: 'Paracas e Islas Ballestas',
      region: 'Ica',
      tipo: 'naturaleza',
      descripcion: 'Reserva Nacional de Paracas, conocida como el Galápagos de América. Pingüinos de Humboldt, lobos marinos, pelícanos y el Candelabro. A 4 h de Lima.',
      altitudMsnm: 10,
      mejoresMeses: ['Dic', 'Ene', 'Feb', 'Mar', 'Jul', 'Ago'],
      atracciones: [
        'Islas Ballestas (lobos marinos, pingüinos, piqueros)',
        'Reserva Nacional de Paracas',
        'Playa Roja (La Mina)',
        'El Candelabro (geoglifo)',
        'Vuelo en avioneta a Líneas de Nazca (desde Ica o Pisco)'
      ],
      costoEntradas: {
        'Tour Islas Ballestas (lancha)': { precio: 50, moneda: 'PEN', nota: '~2 h en bote. Precio por persona; desde el muelle de Paracas' },
        'Entrada Reserva Nacional Paracas': { precio: 15, moneda: 'PEN', nota: 'Pago en la entrada de la reserva' },
        'Vuelo en avioneta Nazca (desde Ica)': { precioDesde: 450, precioHasta: 700, moneda: 'PEN', nota: 'Tour de 30-35 min sobre las Líneas' }
      },
      transporte: {
        'Lima → Paracas (bus)': { precioDesde: 25, precioHasta: 70, moneda: 'PEN', nota: 'Soyuz, Cruz del Sur. ~4 h de viaje' }
      },
      fuentes: ['https://www.sernamp.gob.pe', 'https://www.paracas.com'],
      imagen: '🐧',
      etiquetas: ['Fauna Marina', 'Desierto', 'Playa', 'Nazca', 'Nature']
    },
    {
      id: 'lima',
      nombre: 'Lima y la Costa',
      region: 'Lima',
      tipo: 'cultural',
      descripcion: 'Capital gastronómica de América. Circuito Mágico del Agua, el Larco, Miraflores, Barranco, el Centro Histórico (Patrimonio UNESCO) y la mejor gastronomía del continente.',
      altitudMsnm: 154,
      mejoresMeses: ['Dic', 'Ene', 'Feb', 'Mar'],
      atracciones: [
        'Centro Histórico de Lima (UNESCO)',
        'Museo Larco (colección precolombina)',
        'Circuito Mágico del Agua',
        'Miraflores y Barranco (surf, gastronomía)',
        'Huaca Pucllana',
        'Mercado Surquillo y Gastroría'
      ],
      costoEntradas: {
        'Museo Larco': { precio: 46, moneda: 'PEN', nota: 'Ticket adulto; precio referencial 2026' },
        'Circuito Mágico del Agua': { precio: 6, moneda: 'PEN', nota: 'Espectáculo nocturno de miércoles a domingo' },
        'Huaca Pucllana': { precio: 25, moneda: 'PEN', nota: 'Tour guiado incluido' }
      },
      transporte: {
        'Metropolitano (Lima)': { precioDesde: 2.5, precioHasta: 2.5, moneda: 'PEN', nota: 'BRT rápido y económico' },
        'Taxi/Cabify/InDriver': { precioDesde: 8, precioHasta: 40, moneda: 'PEN', nota: 'Según distancia; evita taxis informales' }
      },
      fuentes: ['https://www.miraflores.gob.pe', 'https://www.museoarco.pe'],
      imagen: '🌊',
      etiquetas: ['Gastronomía', 'Historia', 'Colonial', 'Surf', 'UNESCO']
    },
    {
      id: 'puno',
      nombre: 'Puno y Lago Titicaca',
      region: 'Puno',
      tipo: 'cultural',
      descripcion: 'El lago navegable más alto del mundo (3812 msnm). Islas flotantes de los Uros, Isla Taquile, Isla Amantaní y la cultura aymara y quechua.',
      altitudMsnm: 3812,
      mejoresMeses: ['Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct'],
      atracciones: [
        'Islas flotantes de los Uros',
        'Isla Taquile (tejedores tradicionales)',
        'Isla Amantaní (turismo comunitario)',
        'Chullpas de Sillustani',
        'Festividad de la Virgen de la Candelaria (feb)'
      ],
      costoEntradas: {
        'Tour Uros + Taquile (1 día)': { precio: 50, moneda: 'PEN', nota: 'Tour en lancha; precio por persona, sin comida' },
        'Tour Amantaní (2 días, noche con familia)': { precio: 120, moneda: 'PEN', nota: 'Incluye alojamiento comunitario y algunas comidas' }
      },
      transporte: {
        'Lima → Puno (vuelo a Juliaca + taxi)': { precioDesde: 180, precioHasta: 350, moneda: 'PEN', nota: 'Vuelo a Juliaca; taxi ~45 min a Puno' },
        'Cusco → Puno (tren Belmond)': { precioDesde: 650, precioHasta: 1100, moneda: 'PEN', nota: 'Tren turístico de lujo; opción económica: bus (~6 h, S/ 30-80)' }
      },
      fuentes: ['https://www.puno.gob.pe', 'https://www.titikaka.com'],
      imagen: '🚤',
      etiquetas: ['Titicaca', 'Cultura', 'Islas', 'Altura', 'Comunitario']
    },
    {
      id: 'mancora',
      nombre: 'Máncora y el Norte Chico',
      region: 'Piura',
      tipo: 'playa',
      descripcion: 'Mejor playa del Perú según viajeros. Sol casi todo el año, surf, kitesurf, langostinos frescos y ambiente bohemio. A 1300 km de Lima.',
      altitudMsnm: 10,
      mejoresMeses: ['Dic', 'Ene', 'Feb', 'Mar', 'Nov'],
      atracciones: [
        'Playa de Máncora (surf y kitesurf)',
        'Los Órganos (esnórquel con tortugas)',
        'Poza de Barro (El Ñuro)',
        'Lobitos (olas largas, surf)',
        'Restaurantes de mariscos al paso'
      ],
      costoEntradas: {
        'Poza de Barro El Ñuro': { precio: 5, moneda: 'PEN', nota: 'Entrada al humedal' },
        'Clase de surf': { precioDesde: 50, precioHasta: 100, moneda: 'PEN', nota: 'Por persona, incluye tabla y profesor' }
      },
      transporte: {
        'Lima → Máncora (bus nocturno)': { precioDesde: 80, precioHasta: 200, moneda: 'PEN', nota: 'Cruz del Sur, Oltursa; ~16-18 h de viaje' },
        'Lima → Piura (vuelo + bus)': { precioDesde: 150, precioHasta: 300, moneda: 'PEN', nota: 'Vuelo a Piura + bus ~3 h a Máncora' }
      },
      fuentes: ['https://www.mancora.pe', 'https://www.peru.travel'],
      imagen: '🏄',
      etiquetas: ['Playa', 'Surf', 'Sol', 'Gastronomía', 'Relajación']
    },
    {
      id: 'huaraz',
      nombre: 'Huaraz y la Cordillera Blanca',
      region: 'Áncash',
      tipo: 'aventura',
      descripcion: 'Capital del andinismo latinoamericano. Glaciares, lagunas turquesas, el nevado Huascarán (6768 msnm) y el Parque Nacional Huascarán (UNESCO).',
      altitudMsnm: 3052,
      mejoresMeses: ['May', 'Jun', 'Jul', 'Ago', 'Sep'],
      atracciones: [
        'Laguna 69 (trekking)',
        'Laguna Churup',
        'Nevado Huascarán (escalada)',
        'Pastoruri (glaciar)',
        'Chavín de Huántar (zona arqueológica)'
      ],
      costoEntradas: {
        'Entrada Parque Nacional Huascarán': { precio: 30, moneda: 'PEN', nota: 'Por día o pase anual; válido para varias zonas del parque' },
        'Tour Laguna 69 (transporte + guía)': { precio: 55, moneda: 'PEN', nota: 'Tour operado; precio por persona' },
        'Chavín de Huántar': { precio: 15, moneda: 'PEN', nota: 'Entrada al sitio arqueológico' }
      },
      transporte: {
        'Lima → Huaraz (bus nocturno)': { precioDesde: 50, precioHasta: 120, moneda: 'PEN', nota: 'Movil Tours, Cruz del Sur; ~8 h de viaje' }
      },
      fuentes: ['https://www.sernamp.gob.pe', 'https://www.andeshuaraz.com'],
      imagen: '🏔️',
      etiquetas: ['Andinismo', 'Trekking', 'Glaciares', 'UNESCO', 'Aventura']
    }
  ],

  hospedajes: [
    // ───── ECONÓMICO (hasta S/ 100/noche) ─────
    {
      id: 'selina-miraflores',
      nombre: 'Selina Miraflores',
      empresa: 'Selina',
      origen: 'internacional con sede Lima',
      ciudad: 'Lima',
      region: 'Lima',
      categoria: 'hostal',
      estrellas: null,
      rango: 'economico',
      precioDesde: 45,
      precioHasta: 95,
      moneda: 'PEN',
      tipoCama: 'Dormitorio compartido (4-8 camas) / habitación privada',
      descripcion: 'Hostal boutique con espacios de coworking, piscina rooftop, bar y eventos. Ideal para mochileros y nómadas digitales.',
      incluye: ['WiFi de alta velocidad', 'Coworking', 'Desayuno (opcional)', 'Pool rooftop'],
      aceptaWalletPeru: true,
      plataformas: ['https://www.selina.com/es/peru/miraflores-lima/'],
      imagen: '🛏️',
      etiquetas: ['Mochilero', 'Coworking', 'Social', 'WiFi', 'Piscina']
    },
    {
      id: 'flying-dog-miraflores',
      nombre: 'Flying Dog Hostel Miraflores',
      empresa: 'Flying Dog Hostels',
      origen: 'peruano',
      ciudad: 'Lima',
      region: 'Lima',
      categoria: 'hostal',
      estrellas: null,
      rango: 'economico',
      precioDesde: 40,
      precioHasta: 90,
      moneda: 'PEN',
      tipoCama: 'Dormitorio 4-10 camas / habitación privada',
      descripcion: 'Cadena hostelera peruana clásica en Miraflores. Excelente ubicación, ambiente social y tours organizados desde recepción.',
      incluye: ['WiFi', 'Cocina compartida', 'Lockers', 'Terraza'],
      aceptaWalletPeru: true,
      plataformas: ['https://www.flyingdog.com.pe'],
      imagen: '🐶',
      etiquetas: ['Mochilero', 'Social', 'Céntrico', 'Peruano']
    },
    {
      id: 'ecopackers-cusco',
      nombre: 'Ecopackers Hostel Cusco',
      empresa: 'Ecopackers',
      origen: 'peruano',
      ciudad: 'Cusco',
      region: 'Cusco',
      categoria: 'hostal',
      estrellas: null,
      rango: 'economico',
      precioDesde: 35,
      precioHasta: 85,
      moneda: 'PEN',
      tipoCama: 'Dormitorio 4-8 camas / privada con baño compartido o privado',
      descripcion: 'El hostel más premiado de Cusco. A pasos de la Plaza de Armas. Bar, terraza y organización de tours a Machu Picchu.',
      incluye: ['WiFi', 'Desayuno incluido (privadas)', 'Bar', 'Tours', 'Terraza con vista'],
      aceptaWalletPeru: true,
      plataformas: ['https://www.ecopackershostel.com'],
      imagen: '🌄',
      etiquetas: ['Cusco', 'Mochilero', 'Céntrico', 'Peruano', 'Tours']
    },
    {
      id: 'inka-paradise-puno',
      nombre: 'Inka Paradise Puno',
      empresa: 'Inka Paradise',
      origen: 'peruano',
      ciudad: 'Puno',
      region: 'Puno',
      categoria: 'hostal',
      estrellas: 2,
      rango: 'economico',
      precioDesde: 60,
      precioHasta: 100,
      moneda: 'PEN',
      tipoCama: 'Habitación privada doble/triple',
      descripcion: 'Hotel económico a orillas del Titicaca. Vista al lago, agua caliente y desayuno buffet andino incluido.',
      incluye: ['WiFi', 'Desayuno buffet', 'Agua caliente', 'Vista al lago'],
      aceptaWalletPeru: true,
      plataformas: ['https://www.booking.com'],
      imagen: '🌊',
      etiquetas: ['Puno', 'Titicaca', 'Económico', 'Desayuno']
    },

    // ───── MODERADO (S/ 100 – S/ 300/noche) ─────
    {
      id: 'casa-andina-select-cusco',
      nombre: 'Casa Andina Select Cusco',
      empresa: 'Casa Andina',
      origen: 'peruano',
      ciudad: 'Cusco',
      region: 'Cusco',
      categoria: 'hotel',
      estrellas: 4,
      rango: 'moderado',
      precioDesde: 250,
      precioHasta: 450,
      moneda: 'PEN',
      tipoCama: 'Habitación deluxe doble',
      descripcion: 'La cadena hotelera peruana más grande. Hotel de 4 estrellas en casona colonial del s. XVII a 1 cuadra de la Plaza de Armas. Restaurante, spa y tours.',
      incluye: ['WiFi', 'Desayuno buffet', 'Spa', 'Restaurante', 'Estacionamiento'],
      aceptaWalletPeru: true,
      plataformas: ['https://www.casa-andina.com'],
      imagen: '🏛️',
      etiquetas: ['Cusco', '4 estrellas', 'Colonial', 'Cadena peruana', 'Spa']
    },
    {
      id: 'casa-andina-select-lima',
      nombre: 'Casa Andina Select Lima Miraflores',
      empresa: 'Casa Andina',
      origen: 'peruano',
      ciudad: 'Lima',
      region: 'Lima',
      categoria: 'hotel',
      estrellas: 4,
      rango: 'moderado',
      precioDesde: 230,
      precioHasta: 400,
      moneda: 'PEN',
      tipoCama: 'Habitación Superior doble',
      descripcion: 'Hotel 4 estrellas en el corazón de Miraflores. A pasos de Larcomar y la costa verde. Restaurante peruano, bar y sala de reuniones.',
      incluye: ['WiFi', 'Desayuno', 'Gym', 'Restaurante', 'Bar'],
      aceptaWalletPeru: true,
      plataformas: ['https://www.casa-andina.com'],
      imagen: '🌆',
      etiquetas: ['Miraflores', '4 estrellas', 'Negocios', 'Cadena peruana']
    },
    {
      id: 'tierra-viva-paracas',
      nombre: 'Tierra Viva Paracas',
      empresa: 'Tierra Viva Hoteles',
      origen: 'peruano',
      ciudad: 'Paracas',
      region: 'Ica',
      categoria: 'hotel',
      estrellas: 3,
      rango: 'moderado',
      precioDesde: 200,
      precioHasta: 380,
      moneda: 'PEN',
      tipoCama: 'Habitación doble estándar',
      descripcion: 'Cadena de hoteles boutique peruanos. Ubicado frente a la bahía de Paracas. Desayuno buffet, piscina y tours a las Ballestas incluidos a precio preferencial.',
      incluye: ['WiFi', 'Desayuno buffet', 'Piscina', 'Vista al mar', 'Tours opcionales'],
      aceptaWalletPeru: true,
      plataformas: ['https://www.tierraviva.com.pe'],
      imagen: '🐦',
      etiquetas: ['Paracas', 'Boutique', 'Vista al mar', 'Cadena peruana']
    },
    {
      id: 'inkaterra-hacienda-arequipa',
      nombre: 'Hotel Los Tambos Arequipa',
      empresa: 'Los Tambos',
      origen: 'peruano',
      ciudad: 'Arequipa',
      region: 'Arequipa',
      categoria: 'hotel',
      estrellas: 3,
      rango: 'moderado',
      precioDesde: 180,
      precioHasta: 320,
      moneda: 'PEN',
      tipoCama: 'Habitación doble en sillar',
      descripcion: 'Hotel construido en sillar volcánico blanco típico de Arequipa. Centro histórico, a pasos de Santa Catalina y la Plaza de Armas.',
      incluye: ['WiFi', 'Desayuno', 'Terraza con vista al Misti'],
      aceptaWalletPeru: true,
      plataformas: ['https://www.booking.com'],
      imagen: '🌋',
      etiquetas: ['Arequipa', 'Sillar', 'Histórico', '3 estrellas']
    },
    {
      id: 'lar-hotel-mancora',
      nombre: 'Del Wawa Hotel Máncora',
      empresa: 'Del Wawa',
      origen: 'peruano',
      ciudad: 'Máncora',
      region: 'Piura',
      categoria: 'hotel',
      estrellas: 3,
      rango: 'moderado',
      precioDesde: 150,
      precioHasta: 280,
      moneda: 'PEN',
      tipoCama: 'Cabaña o habitación doble',
      descripcion: 'Hotel boutique frente al mar en Máncora. Cabañas con hamacas, piscina infinita, restaurante de mariscos y acceso directo a la playa.',
      incluye: ['WiFi', 'Piscina infinita', 'Desayuno', 'Acceso directo a playa'],
      aceptaWalletPeru: true,
      plataformas: ['https://www.delwawa.com'],
      imagen: '🌊',
      etiquetas: ['Máncora', 'Playa', 'Piscina', 'Boutique', 'Surf']
    },

    // ───── SUPERIOR (S/ 300 – S/ 700/noche) ─────
    {
      id: 'casa-andina-premium-cusco',
      nombre: 'Casa Andina Premium Miraflores',
      empresa: 'Casa Andina',
      origen: 'peruano',
      ciudad: 'Lima',
      region: 'Lima',
      categoria: 'hotel',
      estrellas: 5,
      rango: 'superior',
      precioDesde: 450,
      precioHasta: 700,
      moneda: 'PEN',
      tipoCama: 'Habitación Junior Suite',
      descripcion: 'La joya de la cadena Casa Andina en Lima. 5 estrellas frente al Malecón Cisneros. Vista al Pacífico, Piscina rooftop, spa y restaurante gastronómico.',
      incluye: ['WiFi premium', 'Desayuno gourmet', 'Spa', 'Piscina rooftop', 'Gym', 'Concierge 24h'],
      aceptaWalletPeru: true,
      plataformas: ['https://www.casa-andina.com'],
      imagen: '✨',
      etiquetas: ['Lima', '5 estrellas', 'Vista al mar', 'Lujo moderado', 'Cadena peruana']
    },
    {
      id: 'libertador-lago-titicaca',
      nombre: 'Libertador Lago Titicaca',
      empresa: 'Libertador Hotels',
      origen: 'peruano',
      ciudad: 'Puno',
      region: 'Puno',
      categoria: 'hotel',
      estrellas: 5,
      rango: 'superior',
      precioDesde: 500,
      precioHasta: 850,
      moneda: 'PEN',
      tipoCama: 'Habitación lago view',
      descripcion: 'El único hotel 5 estrellas en una isla del Lago Titicaca (Isla Esteves). Vista panorámica al lago, restaurante gourmet, spa andino y muelle privado.',
      incluye: ['WiFi', 'Desayuno buffet', 'Muelle privado', 'Spa andino', 'Restaurante gourmet', 'Tour a Uros'],
      aceptaWalletPeru: true,
      plataformas: ['https://www.libertador.com.pe'],
      imagen: '🌅',
      etiquetas: ['Puno', 'Titicaca', '5 estrellas', 'Isla', 'Cadena peruana']
    },
    {
      id: 'palacio-del-inka',
      nombre: 'Palacio del Inka, a Luxury Collection',
      empresa: 'Palacio del Inka / Marriott',
      origen: 'peruano gestionado internacionalmente',
      ciudad: 'Cusco',
      region: 'Cusco',
      categoria: 'hotel',
      estrellas: 5,
      rango: 'superior',
      precioDesde: 650,
      precioHasta: 1100,
      moneda: 'PEN',
      tipoCama: 'Habitación Deluxe Colonial',
      descripcion: 'Casa Concha del s. XVI, frente al Qoricancha. Historia y lujo en un solo lugar. Restaurante de alta cocina novoandina, spa y vista a los jardines incas.',
      incluye: ['WiFi premium', 'Desayuno gourmet', 'Spa', 'Restaurante novoandino', 'Concierge en quechua y español'],
      aceptaWalletPeru: false,
      plataformas: ['https://www.marriott.com'],
      imagen: '🏛️',
      etiquetas: ['Cusco', '5 estrellas', 'Lujo', 'Colonial', 'Novoandino']
    },

    // ───── EXCLUSIVO (más de S/ 700/noche) ─────
    {
      id: 'inkaterra-machu-picchu',
      nombre: 'Inkaterra Machu Picchu Pueblo Hotel',
      empresa: 'Inkaterra',
      origen: 'peruano',
      ciudad: 'Aguas Calientes',
      region: 'Cusco',
      categoria: 'lodge',
      estrellas: 5,
      rango: 'exclusivo',
      precioDesde: 1200,
      precioHasta: 2500,
      moneda: 'PEN',
      tipoCama: 'Cabaña deluxe en bosque nublado',
      descripcion: 'El único ecolodge 5 estrellas junto a Machu Picchu. 83 casitas de estilo andino en 12 acres de bosque nublado. Restaurante de fusión, spa y orquideario privado con más de 372 especies. Líder en turismo sostenible.',
      incluye: ['WiFi', 'Desayuno y cena', 'Tours guiados a Machu Picchu', 'Orquideario', 'Spa', 'Trekkings privados', 'Traslados en tren'],
      aceptaWalletPeru: false,
      plataformas: ['https://www.inkaterra.com'],
      imagen: '🌺',
      etiquetas: ['Machu Picchu', 'Ecolodge', '5 estrellas', 'Sostenible', 'Peruano', 'Exclusivo']
    },
    {
      id: 'aqua-expeditions',
      nombre: 'Aqua Expeditions (crucero Amazonía)',
      empresa: 'Aqua Expeditions',
      origen: 'peruano',
      ciudad: 'Iquitos',
      region: 'Loreto',
      categoria: 'crucero',
      estrellas: 5,
      rango: 'exclusivo',
      precioDesde: 2800,
      precioHasta: 6000,
      moneda: 'PEN',
      tipoCama: 'Suite con ventanal panorámico al Amazonas',
      descripcion: 'Crucero de lujo de 4-7 noches por el Amazonas peruano. 20 cabinas exclusivas, chef de talla internacional, kayaks, botes de expedición y guías naturistas. El river cruise más exclusivo de Sudamérica.',
      incluye: ['Todo incluido (comida, bebidas, excursiones)', 'Guías naturalistas', 'Kayaks', 'Expediciones nocturnas', 'Spa a bordo'],
      aceptaWalletPeru: false,
      plataformas: ['https://www.aquaexpeditions.com'],
      imagen: '🚢',
      etiquetas: ['Amazonas', 'Crucero', 'Todo incluido', 'Exclusivo', 'Lujo', 'Peruano']
    },
    {
      id: 'titilaka-titicaca',
      nombre: 'Titilaka Lodge Titicaca',
      empresa: 'Titilaka',
      origen: 'peruano',
      ciudad: 'Puno',
      region: 'Puno',
      categoria: 'lodge',
      estrellas: 5,
      rango: 'exclusivo',
      precioDesde: 1800,
      precioHasta: 3500,
      moneda: 'PEN',
      tipoCama: 'Suite lago view todo incluido',
      descripcion: 'El lodge más exclusivo del Lago Titicaca. 18 suites contemporáneas con vista a 360° al lago. Todo incluido: excursiones a islas de los Uros, Taquile y Amantaní con guías privados, spa y gastronomía de alta cocina altiplánica.',
      incluye: ['Todo incluido', 'Excursiones privadas en lancha', 'Spa', 'Alta cocina altiplánica', 'Traslados desde Juliaca', 'Pisco bar'],
      aceptaWalletPeru: false,
      plataformas: ['https://www.titilaka.com'],
      imagen: '🌟',
      etiquetas: ['Titicaca', 'Todo incluido', '5 estrellas', 'Exclusivo', 'Peruano', 'Lodge']
    },
    {
      id: 'kaawa-house-colca',
      nombre: 'Colca Lodge Spa & Hot Springs',
      empresa: 'Colca Lodge',
      origen: 'peruano',
      ciudad: 'Chivay',
      region: 'Arequipa',
      categoria: 'lodge',
      estrellas: 5,
      rango: 'exclusivo',
      precioDesde: 900,
      precioHasta: 1800,
      moneda: 'PEN',
      tipoCama: 'Cabaña deluxe a orillas del río Colca',
      descripcion: 'Eco-lodge 5 estrellas a orillas del río Colca con aguas termales propias. Cascadas termales al aire libre, restaurante de cocina collagua y tour al cañón con cóndores al amanecer.',
      incluye: ['WiFi', 'Desayuno', 'Acceso a termas', 'Tour al cañón', 'Restaurante gourmet', 'Bar'],
      aceptaWalletPeru: true,
      plataformas: ['https://www.colca-lodge.com'],
      imagen: '♨️',
      etiquetas: ['Colca', 'Termas', 'Ecolodge', '5 estrellas', 'Cóndores', 'Peruano']
    }
  ]
};
