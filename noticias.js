window.EP = {
 "meta": {
  "actualizado": "2026-12-14",
  "ventana_dias": 30,
  "nota": "Archivo de datos de El Panadero. Lo actualiza la tarea diaria a partir del Radar informativo (solo Alcalá de Guadaíra), redactando cada pieza con la skill redaccion-el-panadero. Cada noticia: id único, sec (alcala|sucesos|politica|economia|cultura|hermandades|deportes|opinion), iso AAAA-MM-DD, src (medio o fuente), fuente_url, foto (archivo en fotos/), claves (2-4 frases), body (párrafos de 300 a 750 palabras en total; un párrafo que empiece por '## ' es un ladillo; uno que empiece por <span class='howto'> se muestra como recuadro práctico; enlaces internos con <a href='#id'>), seo [slug, titulo<=60, descripcion 140-155, etiquetas]. Las piezas de opinión llevan autor y autor_cargo. Campos de hora (desde el 30/10/2026): hora = hora de publicación en Madrid, «HH:MM» (se pone al crear la pieza, con la hora real de publicación); actualizada = «AAAA-MM-DDTHH:MM», solo si una pieza ya publicada se actualiza con información nueva (no por correcciones de erratas): la firma muestra entonces «Actualización: fecha · hora». No cambies iso ni hora al actualizar. Campo meta.apertura (2, 3 o 4): peso de la apertura de portada, según el sistema de diseño El Panadero. 2 = día normal (por defecto si no se pone); 3 = la noticia principal destaca; 4 = solo para noticias de impacto, con foto original horizontal. La noticia que abre es la primera del array con la fecha más reciente y debe llevar foto propia, no genérica. La sección «Pan de Alcalá» se eliminó el 30 de octubre de 2026: las noticias de pan, panaderías y molinos van a economia, cultura o alcala según su contenido. Campo opcional destacado: true marca la noticia que ocupa la banda «Destacado» de portada (una historia de Alcalá con tinte social, cultural o patrimonial); si ninguna lo lleva, la portada elige la más reciente de alcala, cultura o hermandades con foto propia. El destacado se renueva cada día en el turno de mañana (decisión de Pablo, 25/11/2026): solo una pieza lo lleva y meta.destacado_historial guarda los últimos para no repetirlos en 7 días.",
  "apertura": 2,
  "destacado_historial": [
   {
    "id": "zambomba-solidaria-te-naces-caseta-municipal-navidad-inclusiva",
    "fecha": "2026-11-30"
   },
   {
    "id": "zalo-formacion-sublimacion-transicion-vida-adulta-guadaprint",
    "fecha": "2026-12-01"
   },
   {
    "id": "escuela-carnaval-cantera-ensayos-comparsa-colegio-san-mateo",
    "fecha": "2026-12-02"
   },
   {
    "id": "tunel-tren-panaderos-reapertura-5-diciembre-via-ciclista",
    "fecha": "2026-12-03"
   },
   {
    "id": "juan-manuel-mantecon-premio-lorca-banda-sonora-ganivet",
    "fecha": "2026-12-04"
   },
   {
    "id": "encendido-alumbrado-navidad-2026-almazara-prolaya",
    "fecha": "2026-12-05"
   },
   {
    "id": "comparsa-el-patriota-reconocimiento-identidad-andaluza-ruta-blas-infante",
    "fecha": "2026-12-07"
   },
   {
    "id": "retablo-virgen-fatima-bendicion-iglesia-inmaculada-alcarazo",
    "fecha": "2026-12-08"
   },
   {
    "id": "rocio-peregrinacion-extraordinaria-almonte-ano-jubilar-hermandades",
    "fecha": "2026-12-09"
   },
   {
    "id": "perdon-angustias-40-aniversario-ajuar-amargura-exaltacion-navidad",
    "fecha": "2026-12-10"
   },
   {
    "id": "adrian-perez-vikingo-campeon-espana-boxeo-elite-salto-profesional",
    "fecha": "2026-12-11"
   },
   {
    "id": "centro-civico-medina-de-haro-inaugurado-distrito-este-juegos-tradicionales",
    "fecha": "2026-12-12"
   },
   {
    "id": "priscila-moreno-aira-devuelve-1200-euros-cartilla-pablo-vi",
    "fecha": "2026-12-13"
   },
   {
    "id": "zambomba-flamenca-castillo-guadaira-big-band-plazuela-navidad-cultura",
    "fecha": "2026-12-14"
   }
  ]
 },
 "agenda": [
  {
   "cuando": "Mar 15 dic, 21.00",
   "que": "Igualá general de costaleros de la Virgen del Dulce Nombre",
   "donde": "Sede del Consejo de Hermandades (Ntra. Sra. del Águila, 30)",
   "noticia": "belenes-zambombas-cartero-real-hermandades-entidades-8-15-diciembre",
   "hasta": "2026-12-15"
  },
  {
   "cuando": "16 dic, 19.00",
   "que": "Conversaciones de Vida: conferencia de Isabel Rojas Estapé (aplazada)",
   "donde": "Teatro Auditorio Riberas del Guadaíra",
   "hasta": "2026-12-16"
  },
  {
   "cuando": "17 dic",
   "que": "Estreno de los cortos de los Talleres de Cine para Jóvenes",
   "donde": "Teatro Gutiérrez de Alba",
   "noticia": null,
   "hasta": "2026-12-17"
  },
  {
   "cuando": "Hasta 18 dic",
   "que": "Recogida solidaria de productos infantiles del Club Natación Alcalá para el Ropero del Socorro",
   "donde": "Club Natación Alcalá (a monitores y entrenadores)",
   "noticia": "club-natacion-alcala-recogida-solidaria-ropero-socorro",
   "hasta": "2026-12-18"
  },
  {
   "cuando": "Vie 18 dic, 20.30",
   "que": "Concierto de Navidad de Cantores de Híspalis (gratuito; invitaciones desde el lun 14, 10.00, en los distritos)",
   "donde": "Teatro Auditorio Riberas del Guadaíra",
   "noticia": "cantores-hispalis-concierto-navidad-invitaciones-distritos-14-diciembre",
   "hasta": "2026-12-18"
  },
  {
   "cuando": "Sáb 19 dic, 21.00",
   "que": "XXXIX recital de villancicos «Pavo, turrón y a cantar» del coro del Dulce Nombre",
   "donde": "Parroquia de San Sebastián",
   "noticia": "dulce-nombre-coro-recital-villancicos-pavo-turron-19-diciembre",
   "hasta": "2026-12-19"
  },
  {
   "cuando": "20 dic",
   "que": "Zambomba de la Hermandad del Dulce Nombre",
   "donde": "Hermandad del Dulce Nombre",
   "noticia": null,
   "hasta": "2026-12-20"
  },
  {
   "cuando": "20 dic",
   "que": "Primera zambomba del Dulce Nombre, con Antonio Canales (donativo 5 €)",
   "donde": "Lugar por confirmar",
   "noticia": "dulce-nombre-zambomba-antonio-canales-20-diciembre-belen",
   "hasta": "2026-12-20"
  },
  {
   "cuando": "Hasta 24 dic",
   "que": "Plazo de la plaza de oficial de primera de mantenimiento",
   "donde": "Web municipal",
   "noticia": "convocatoria-plaza-oficial-primera-mantenimiento-24-diciembre",
   "hasta": "2026-12-24"
  },
  {
   "cuando": "27 dic, 10.00",
   "que": "I San Silvestre Solidaria de Alcalá (5 km)",
   "donde": "Club de Tenis Oromana",
   "hasta": "2026-12-27"
  },
  {
   "cuando": "30 dic",
   "que": "Comienza el LXXV aniversario del Dulce Nombre con la presentación del cartel",
   "donde": "Parroquia de San Sebastián",
   "noticia": "dulce-nombre-75-aniversario-programa-2027",
   "hasta": "2026-12-30"
  },
  {
   "cuando": "Hasta 31 dic",
   "que": "Plazo para entregar la documentación y optar a las 84 viviendas de alquiler del Zacatín",
   "donde": "VIVE Alcalá y sede electrónica",
   "noticia": "zacatin-84-viviendas-alquiler-adjudicacion-31-diciembre",
   "hasta": "2026-12-31"
  },
  {
   "cuando": "Hasta 31 dic",
   "que": "Recogida de juguetes de Matacandela y Personajes Solidarios del Soberano Poder para el Hospital Virgen Macarena",
   "donde": "Matacandela, calle Gamazo, 16 (Sevilla)",
   "noticia": "belenes-zambombas-cartero-real-hermandades-entidades-8-15-diciembre",
   "hasta": "2026-12-31"
  },
  {
   "cuando": "Sáb 2 ene",
   "que": "Procesión del Niño Dios de la Hermandad de la Amargura",
   "donde": "Calles de la feligresía",
   "noticia": "amargura-procesion-nino-dios-2-enero-cartel-adviento-hermandades",
   "hasta": "2027-01-02"
  },
  {
   "cuando": "Del 9 dic al 4 ene, 18.00-20.30",
   "que": "Visitas al Nacimiento de la Hermandad del Rosario (también de 11.00 a 13.00 desde el 21 dic)",
   "donde": "Casa de hermandad del Rosario",
   "noticia": "belenes-zambombas-cartero-real-hermandades-entidades-8-15-diciembre",
   "hasta": "2027-01-04"
  },
  {
   "cuando": "Lun 28 dic, 9.00",
   "que": "Actividades Multideportivas de Navidad (también 29 y 30 dic y 4, 7 y 8 ene)",
   "donde": "Complejos deportivos Malasmañanas y Distrito Sur",
   "noticia": "campus-navidad-multideportivas-malasmananas-distrito-sur",
   "hasta": "2027-01-08"
  },
  {
   "cuando": "Dom 17 ene, 13.00",
   "que": "Igualá del Santísimo Cristo del Perdón",
   "donde": "Salones de la parroquia de la Inmaculada Concepción",
   "noticia": "perdon-iguala-cristo-angustias-enero-2027",
   "hasta": "2027-01-17"
  },
  {
   "cuando": "Dom 24 ene, 13.00",
   "que": "Igualá de Nuestra Señora de las Angustias (Hermandad del Perdón)",
   "donde": "Salones de la parroquia de la Inmaculada Concepción",
   "noticia": "perdon-iguala-cristo-angustias-enero-2027",
   "hasta": "2027-01-24"
  },
  {
   "cuando": "5-7 mar 2027",
   "que": "II Concurso de Doma Vaquera y Enganches Ciudad de Alcalá",
   "donde": "Recinto ferial",
   "noticia": "rocio-cartel-evento-ecuestre-2027-sicab",
   "hasta": "2027-03-07"
  },
  {
   "cuando": "Hasta 30 sep 2027",
   "que": "Plazo de las ayudas de la Junta para eficiencia energética en viviendas",
   "donde": "Agencia Andaluza de la Energía, por vía telemática",
   "hasta": "2027-09-30"
  },
  {
   "cuando": "Hasta el 5 ene, lun-vie 10.00-14.00",
   "que": "Belén tradicional del Ayuntamiento (gratis)",
   "donde": "Ayuntamiento, antesala del Salón de Plenos",
   "noticia": "belen-ayuntamiento-abierto-5-enero-certamen-nacimientos-cabalgata",
   "hasta": "2027-01-05"
  },
  {
   "cuando": "Hasta el 23 dic",
   "que": "Inscripción en el XIII Certamen de Nacimientos de la Cabalgata",
   "donde": "cabalgatalcala.es",
   "noticia": "belen-ayuntamiento-abierto-5-enero-certamen-nacimientos-cabalgata",
   "hasta": "2026-12-23"
  },
  {
   "cuando": "Sáb 19 dic, 16.30",
   "que": "Rosco de Reyes Solidario de la Hermandad de la Tercera Palabra",
   "donde": "La Plazuela",
   "noticia": "rosco-reyes-solidario-2026-tercera-palabra-plazuela-19-diciembre",
   "hasta": "2026-12-19"
  },
  {
   "cuando": "Dom 20 dic, 12.00-20.00",
   "que": "«La ciudad de los cuentos de Navidad»: talleres, nevada y espectáculo de luces",
   "donde": "Exterior de la Harinera del Guadaíra",
   "noticia": "zambomba-flamenca-castillo-guadaira-big-band-plazuela-navidad-cultura",
   "hasta": "2026-12-20"
  },
  {
   "cuando": "Desde el vie 11 dic",
   "que": "Nacimiento del Consejo de Hermandades (11.30-13.30 y 18.00-20.00; consulta los días de cierre)",
   "donde": "Calle Nuestra Señora del Águila, 30",
   "noticia": "nacimiento-consejo-hermandades-sede-calle-aguila-horario",
   "hasta": "2027-01-05"
  },
  {
   "cuando": "Hasta el 10 ene, 11.00-14.00 y 18.00-21.00",
   "que": "Exposición colectiva «Arte Ikigai», de ocho artistas (24 y 31 dic y 5 ene solo mañana; cerrada 25 dic, 1 y 6 ene)",
   "donde": "Casa de la Cultura, sala 1",
   "noticia": "arte-ikigai-exposicion-casa-cultura-ocho-artistas-10-enero",
   "hasta": "2027-01-10"
  },
  {
   "cuando": "Sáb 16 y dom 17 ene",
   "que": "Copa de España de Mushing RFEDI – Trofeo Dunhuellas",
   "donde": "Pinar de la Boticaria",
   "noticia": "copa-espana-mushing-pinar-boticaria-16-17-enero-2027",
   "hasta": "2027-01-17"
  },
  {
   "cuando": "Mié 16 dic, 20.00",
   "que": "VII Zambomba Flamenca «Los Flamencos adoran al Mesías» (invitación en Oleum, avda. de Dos Hermanas, 3A)",
   "donde": "Teatro Gutiérrez de Alba",
   "noticia": "cantores-hispalis-concierto-navidad-invitaciones-distritos-14-diciembre",
   "hasta": "2026-12-16"
  },
  {
   "cuando": "Sáb 19 dic, 20.30",
   "que": "«Aidalai», tributo a Mecano (entradas por internet)",
   "donde": "Teatro Gutiérrez de Alba",
   "noticia": "cantores-hispalis-concierto-navidad-invitaciones-distritos-14-diciembre",
   "hasta": "2026-12-19"
  },
  {
   "cuando": "Dom 20 dic, 10.30",
   "que": "I Marcha de Papá Noel solidaria (inscripción hasta el 16 dic)",
   "donde": "Parque de La Nocla",
   "noticia": "cantores-hispalis-concierto-navidad-invitaciones-distritos-14-diciembre",
   "hasta": "2026-12-20"
  },
  {
   "cuando": "Dom 20 dic, 10.30",
   "que": "I Marcha Papá Noel (4 km, solidaria)",
   "donde": "Parque de la Nocla",
   "noticia": "i-marcha-papa-noel-el-naranjo-20-diciembre-nocla",
   "hasta": "2026-12-20"
  }
 ],
 "noticias": [
  {
   "id": "vox-critica-apertura-cabildo-la-mina-obras-sin-terminar",
   "sec": "politica",
   "kicker": "Obras del centro",
   "iso": "2026-12-14",
   "hora": "22:15",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=LHF1uwN2U70&t=324",
   "title": "Vox critica que el Ayuntamiento abra la calle La Mina y la Plaza del Cabildo antes de terminar las obras",
   "sub": "El portavoz Pedro Navarro pide conocer el coste final de una actuación que, según su grupo, tiene un presupuesto de seis millones de euros y un plazo inicial de 15 meses",
   "caption": "Vallas y una zanja abierta en las obras de remodelación de la calle La Mina y la Plaza del Cabildo, en el centro de Alcalá.",
   "foto": "vox-cabildo-la-mina-apertura-obras-tv.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "El grupo municipal de Vox en Alcalá de Guadaíra ha criticado el lunes 14 de diciembre de 2026 que el gobierno local abra al paso peatonal la calle La Mina y la Plaza del Cabildo antes de que terminen las obras.",
    "Según Vox, la remodelación tiene un presupuesto de seis millones de euros y un plazo inicial de ejecución de 15 meses; el grupo pide conocer el coste final y los posibles sobrecostes.",
    "El Ayuntamiento prevé abrir ambos espacios a partir del 23 de diciembre y terminar todos los trabajos en febrero de 2027."
   ],
   "body": [
    "El grupo municipal de Vox en Alcalá de Guadaíra ha criticado este lunes 14 de diciembre que el gobierno local abra al paso peatonal la calle Nuestra Señora del Águila, conocida como La Mina, y la Plaza del Cabildo antes de que terminen las obras de remodelación. Su portavoz, Pedro Navarro, reclama información sobre los retrasos y el coste final del proyecto, según ha publicado Vox en su perfil de Facebook.",
    "El Ayuntamiento anunció el sábado 12 de diciembre que <a href='#cabildo-la-mina-uso-peatonal-navidad-23-diciembre'>habilitará estos espacios de forma provisional a partir del 23 de diciembre</a>, para Navidad, Fin de Año y Reyes. Los trabajos seguirán después de las fiestas y la previsión municipal es darlos por concluidos en febrero de 2027.",
    "Vox sostiene que el gobierno local presenta como terminada una actuación que no lo está, y recuerda que el propio Ayuntamiento ha reconocido que las obras continuarán en 2027. Según el grupo, la remodelación cuenta con un presupuesto de seis millones de euros y tenía un plazo inicial de ejecución de 15 meses. El Ayuntamiento no ha dado en su nota de este fin de semana el importe de la obra ni el nombre de la empresa constructora.",
    "## Comparación con Malasmañanas y la Casa de la Juventud",
    "Navarro compara la situación con la de otras obras municipales, como la calle Malasmañanas o la Casa de la Juventud. «Todo lo hacen en clave electoral, sin pensar en el perjuicio real para vecinos y comerciantes», afirma el portavoz en el mensaje que Vox ha difundido en Facebook.",
    "La formación pide también que el Ayuntamiento informe del coste final del proyecto y de los posibles sobrecostes derivados de los retrasos.",
    "## Qué queda por hacer",
    "El gobierno local defiende que la apertura responde a la demanda de los vecinos y busca que el comercio de la zona no se vea perjudicado en unas fechas de mucho movimiento. Fuentes municipales explicaron a El Panadero que estas semanas se trabaja con más intensidad para terminar el solado de la calle y de la plaza y los accesos, y que los detalles pendientes se rematarán después de las fiestas.",
    "Según el calendario municipal, la pavimentación de La Mina terminará el 24 de diciembre y ese día se retirarán las vallas. Antes de Nochebuena estarán listas la rampa de acceso desde la calle Alcalá y Orti y la escalera desde la calle Nuestra Señora del Águila. El elevador automático, la iluminación, las cámaras, los monolitos informativos, el mobiliario, las jardineras, la fuente y las esculturas quedan para después de Reyes.",
    "<span class='howto'>Calendario municipal: paso peatonal en La Mina y el Cabildo desde el 23 de diciembre; fin de la pavimentación y retirada de vallas, 24 de diciembre; elevador, alumbrado, fuente, mobiliario y esculturas, después de Reyes; fin de las obras, febrero de 2027.</span>"
   ],
   "seo": [
    "vox-cabildo-calle-la-mina-obras-sin-terminar",
    "Vox critica la apertura del Cabildo sin acabar las obras",
    "Vox critica que Alcalá abra la calle La Mina y la Plaza del Cabildo el 23 de diciembre con las obras sin acabar y pide conocer su coste final.",
    [
     "Vox",
     "Pedro Navarro",
     "Plaza del Cabildo",
     "calle La Mina",
     "obras",
     "centro de Alcalá"
    ]
   ]
  },
  {
   "id": "santa-barbara-sistemas-camara-anecoica-inversion-25-millones",
   "sec": "economia",
   "kicker": "Industria",
   "iso": "2026-12-14",
   "hora": "22:15",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=LHF1uwN2U70&t=537",
   "title": "Santa Bárbara Sistemas moderniza la cámara anecoica de su planta de Alcalá dentro de un plan de 25 millones",
   "sub": "La instalación sirve para comprobar que los sistemas eléctricos y electrónicos de los vehículos militares no se interfieren entre sí",
   "caption": "Rótulo de General Dynamics European Land Systems - Santa Bárbara Sistemas a la entrada de su planta de Alcalá de Guadaíra.",
   "foto": "santa-barbara-sistemas-alcala-planta-tv.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "Santa Bárbara Sistemas ha puesto en marcha la modernización de la cámara anecoica de su planta de Alcalá de Guadaíra, dedicada a ensayos de compatibilidad electromagnética.",
    "La cámara prueba sensores, comunicaciones y sistemas de control de blindados de ruedas y cadenas y de nuevas plataformas terrestres no tripuladas.",
    "La actuación forma parte de un plan industrial con una inversión acumulada de 25 millones de euros en la planta de Alcalá durante los próximos tres ejercicios, tras 21 millones invertidos en el conjunto de sus instalaciones en los dos años anteriores."
   ],
   "body": [
    "Santa Bárbara Sistemas ha puesto en marcha un proyecto para modernizar la cámara anecoica de su planta de Alcalá de Guadaíra, la instalación en la que la empresa hace ensayos de compatibilidad electromagnética. La mejora forma parte de un plan industrial que prevé invertir 25 millones de euros en la fábrica alcalareña durante los próximos tres ejercicios.",
    "Una cámara anecoica es una sala aislada que permite medir las emisiones electromagnéticas de un equipo sin interferencias exteriores. En la planta de Alcalá sirve para comprobar que los distintos sistemas eléctricos y electrónicos de los vehículos militares funcionan bien y no se perturban entre sí. Se ponen a prueba, entre otros elementos, los sensores, las comunicaciones y los sistemas de control.",
    "## Más ensayos sin salir de Alcalá",
    "Con la actualización de la sala y la compra de nuevos equipos, la empresa pretende ampliar el tipo de pruebas que puede hacer en Alcalá y depender menos de centros externos. La cámara dará servicio a los vehículos blindados de ruedas y de cadenas y a las nuevas plataformas terrestres no tripuladas, y también podrá usarse para ensayar otros sistemas terrestres del Ejército de Tierra.",
    "La instalación se complementa con la pista de pruebas que la compañía tiene en Sevilla, donde se comprueban la movilidad y el comportamiento de los vehículos completos.",
    "## Un plan de 25 millones en tres años",
    "La modernización se enmarca en el plan industrial de Santa Bárbara Sistemas, que contempla una inversión acumulada de 25 millones de euros en la planta de Alcalá durante los próximos tres ejercicios. Esa cantidad da continuidad a los 21 millones que la empresa invirtió en el conjunto de sus instalaciones en los dos años anteriores.",
    "Santa Bárbara Sistemas forma parte de General Dynamics European Land Systems, cuyo rótulo luce a la entrada de la fábrica alcalareña. La información difundida no detalla el importe concreto de la modernización de la cámara anecoica ni el plazo previsto para que entre en servicio."
   ],
   "seo": [
    "santa-barbara-sistemas-camara-anecoica-alcala",
    "Santa Bárbara Sistemas moderniza su cámara en Alcalá",
    "Santa Bárbara Sistemas moderniza la cámara anecoica de su planta de Alcalá de Guadaíra, dentro de un plan de 25 millones de euros en tres años.",
    [
     "Santa Bárbara Sistemas",
     "General Dynamics",
     "industria de defensa",
     "cámara anecoica",
     "inversión industrial",
     "Ejército de Tierra"
    ]
   ]
  },
  {
   "id": "club-natacion-alcala-16-medallas-campeonato-andalucia-invierno",
   "sec": "deportes",
   "kicker": "Natación",
   "iso": "2026-12-14",
   "hora": "22:15",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "src": "Alcalá+Deporte",
   "fuente_url": "https://www.alcalamasdeporte.com/noticias/8466/el-club-de-natacion-alcala-cna-suma-16-medallas-en-el-campeonato-de-andalucia-infantil-y-junior-de-invierno",
   "title": "El Club Natación Alcalá cierra el Campeonato de Andalucía de invierno con 16 medallas y subcampeón infantil",
   "sub": "El club alcalareño suma cinco oros, seis platas y cinco bronces y es segundo en la clasificación general infantil masculina",
   "caption": "Nadadores y técnicos del Club Natación Alcalá con la bandera del club en la piscina del Campeonato de Andalucía Infantil y Júnior de Invierno.",
   "foto": "club-natacion-alcala-16-medallas-andalucia-invierno-of.jpg",
   "fotocredito": "Alcalá+Deporte",
   "claves": [
    "El Club Natación Alcalá (CNA) ha terminado el Campeonato de Andalucía Infantil y Júnior de Invierno con 16 medallas: cinco oros, seis platas y cinco bronces.",
    "El equipo infantil masculino del club ha quedado segundo en la clasificación general.",
    "En la última jornada, Fernando ganó el oro en 200 metros mariposa júnior, Alejandro fue plata en 100 libres infantil y Paulina, bronce en 100 espalda júnior; el relevo 4x100 estilos mixto júnior logró el bronce."
   ],
   "body": [
    "El Club Natación Alcalá (CNA) ha cerrado el Campeonato de Andalucía Infantil y Júnior de Invierno con 16 medallas: cinco oros, seis platas y cinco bronces. El equipo infantil masculino del club alcalareño ha terminado además en segundo lugar de la clasificación general, según el balance publicado el lunes 14 de diciembre por Alcalá+Deporte, el portal deportivo del Ayuntamiento.",
    "El club ya había sumado <a href='#club-natacion-alcala-cuatro-medallas-andalucia-infantil-junior-invierno'>ocho medallas en las dos primeras jornadas</a>, con victorias de Alejandro en 50 y 100 metros mariposa infantil y de Fernando en 200 metros libres júnior.",
    "## Cuatro medallas en la última jornada",
    "En la jornada final, el conjunto alcalareño añadió cuatro metales más. Fernando se impuso en los 200 metros mariposa júnior y logró así su segundo oro del campeonato. Alejandro fue plata en los 100 metros libres infantil y Paulina se colgó el bronce en los 100 metros espalda júnior.",
    "El cuarto metal llegó en el relevo 4x100 metros estilos mixto júnior, con el bronce para el equipo formado por Paulina, Carlos, Fernando y Ana.",
    "Además de las medallas, los nadadores del CNA se clasificaron para numerosas finales a lo largo del campeonato, según la nota municipal, que no detalla cuántas.",
    "## Cantera y nueva temporada",
    "La competición reúne a los mejores nadadores andaluces de categoría infantil y júnior en la temporada de invierno. El Club Natación Alcalá afronta la temporada 2026-2027 con <a href='#club-natacion-alcala-nueva-equipacion-temporada-2026-2027'>la nueva equipación que presentó a primeros de diciembre</a>. La Delegación de Deportes ha felicitado al club por los resultados y por su trabajo de formación con la cantera local."
   ],
   "seo": [
    "club-natacion-alcala-16-medallas-andalucia",
    "Natación Alcalá: 16 medallas en el Andaluz de invierno",
    "El Club Natación Alcalá suma 16 medallas en el Campeonato de Andalucía Infantil y Júnior de Invierno y es subcampeón en la general infantil masculina.",
    [
     "Club Natación Alcalá",
     "natación",
     "Campeonato de Andalucía",
     "Alcalá+Deporte",
     "deporte base"
    ]
   ]
  },
  {
   "id": "i-marcha-papa-noel-el-naranjo-20-diciembre-nocla",
   "sec": "deportes",
   "kicker": "Navidad deportiva",
   "iso": "2026-12-14",
   "hora": "22:15",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "src": "Alcalá+Deporte",
   "fuente_url": "https://www.alcalamasdeporte.com/noticias/8465/alcala-de-guadaira-celebrara-la-i-marcha-papa-noel-con-caracter-deportivo-y-solidario",
   "title": "La I Marcha Papá Noel recorrerá cuatro kilómetros desde el Parque de la Nocla el domingo 20 de diciembre",
   "sub": "La inscripción cuesta cinco euros, es gratis para menores de seis años y se cierra el miércoles 16; habrá recogida de alimentos y pañales",
   "caption": "Cartel de la I Marcha Papá Noel de Alcalá de Guadaíra, organizada por el Grupo Cultural Deportivo El Naranjo.",
   "foto": "marcha-papa-noel-el-naranjo-cartel-of.jpg",
   "fotocredito": "Alcalá+Deporte",
   "encuadre": "contain",
   "claves": [
    "Alcalá de Guadaíra celebra el domingo 20 de diciembre de 2026, a las 10.30, la I Marcha Papá Noel, con salida desde el Parque de la Nocla y un recorrido de cuatro kilómetros.",
    "La organiza el Grupo Cultural Deportivo El Naranjo con la colaboración de la Delegación de Deportes del Ayuntamiento.",
    "La inscripción cuesta cinco euros, es gratuita para menores de seis años y está abierta hasta el miércoles 16 de diciembre en corredorespopulares.es.",
    "La marcha recoge alimentos, pañales y productos de primera necesidad para niños."
   ],
   "body": [
    "Alcalá de Guadaíra celebrará el domingo 20 de diciembre la primera edición de la Marcha Papá Noel, una caminata navideña de cuatro kilómetros con salida a las 10.30 desde el Parque de la Nocla. La organiza el Grupo Cultural Deportivo El Naranjo con la colaboración de la Delegación de Deportes del Ayuntamiento, según ha informado Alcalá+Deporte.",
    "La inscripción cuesta cinco euros y es gratuita para los menores de seis años. El plazo está abierto hasta el miércoles 16 de diciembre en la web corredorespopulares.es.",
    "## Recogida solidaria en la salida y la meta",
    "La prueba tiene también un fin solidario. Durante la mañana se recogerán alimentos, pañales y productos de primera necesidad destinados a niños. Las donaciones se pueden entregar el mismo domingo en la zona de salida y meta del Parque de la Nocla.",
    "La organización presenta la marcha como una cita de deporte, convivencia familiar y solidaridad. No ha detallado el trazado del recorrido ni a qué entidad se entregarán los productos que se recojan.",
    "La marcha se suma a la programación deportiva de estas fiestas, en la que la ciudad acogerá también <a href='#copa-espana-mushing-pinar-boticaria-16-17-enero-2027'>la Copa de España de Mushing en el Pinar de la Boticaria</a> los días 16 y 17 de enero.",
    "<span class='howto'>I Marcha Papá Noel. Cuándo: domingo 20 de diciembre, 10.30. Salida y meta: Parque de la Nocla. Recorrido: cuatro kilómetros. Precio: cinco euros; gratis para menores de seis años. Inscripción: hasta el miércoles 16 de diciembre en corredorespopulares.es. Se recogen alimentos, pañales y productos de primera necesidad para niños.</span>"
   ],
   "seo": [
    "marcha-papa-noel-alcala-nocla-20-diciembre",
    "I Marcha Papá Noel en Alcalá el 20 de diciembre",
    "La I Marcha Papá Noel de Alcalá de Guadaíra sale el 20 de diciembre desde la Nocla: 4 km, 5 euros y recogida solidaria de alimentos y pañales.",
    [
     "Marcha Papá Noel",
     "Grupo Cultural Deportivo El Naranjo",
     "Parque de la Nocla",
     "Navidad",
     "marcha solidaria"
    ]
   ]
  },
  {
   "id": "aira-calificaciones-provisionales-operario-especialista-seis-plazas",
   "sec": "alcala",
   "kicker": "Empleo público",
   "iso": "2026-12-14",
   "hora": "22:15",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=LHF1uwN2U70&t=476",
   "title": "Aira publica las notas provisionales de la prueba práctica para seis plazas de operario especialista",
   "sub": "Se abre el plazo de alegaciones; las seis personas con mejor nota entrarán como fijas discontinuas y se incorporarán en las fiestas navideñas",
   "caption": "Camión de recogida de residuos de Aira Gestión Ambiental, la empresa municipal de limpieza de Alcalá de Guadaíra.",
   "foto": "aira-calificaciones-operario-especialista-tv.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "Aira Gestión Ambiental ha publicado las calificaciones provisionales del ejercicio práctico de su proceso para seis plazas de operario especialista fijo discontinuo, celebrado el miércoles 9 de diciembre de 2026.",
    "Las notas están en el tablón de anuncios de la sede electrónica de Aira y ahora se abre el plazo de alegaciones.",
    "Las seis personas con mejor puntuación pasarán a la plantilla fija discontinua de Aira y se incorporarán con motivo de las fiestas navideñas."
   ],
   "body": [
    "Aira Gestión Ambiental, la empresa municipal que presta los servicios de limpieza viaria y recogida de residuos en Alcalá de Guadaíra, ha publicado las calificaciones provisionales del ejercicio práctico de su proceso para cubrir seis plazas de operario especialista fijo discontinuo. La prueba se celebró el miércoles 9 de diciembre y las notas ya pueden consultarse en el tablón de anuncios de su sede electrónica.",
    "Con la publicación se abre el plazo para presentar alegaciones. Una vez estudiadas y resueltas, la empresa dará a conocer la relación definitiva de las seis personas con mejores calificaciones. Estas seis personas pasarán a formar parte de la plantilla fija discontinua de Aira y se incorporarán con motivo de las próximas fiestas navideñas.",
    "## Segunda prueba de un proceso de 14 plazas",
    "El ejercicio práctico era la segunda prueba de los procesos selectivos de acceso libre que Aira convocó para <a href='#aira-segundo-ejercicio-practico-9-diciembre-14-plazas'>14 plazas fijas discontinuas: ocho de oficial conductor y seis de operario especialista</a>. Las calificaciones que ahora se publican corresponden a la categoría de operario especialista.",
    "La información difundida no precisa cuántos días dura el plazo de alegaciones ni la fecha exacta de incorporación de las nuevas operarias y operarios. Tampoco detalla si se han publicado ya las notas de la prueba práctica de oficial conductor.",
    "Aira ha sido noticia estos días por el gesto de una de sus trabajadoras, Priscila Moreno, que <a href='#priscila-moreno-aira-devuelve-1200-euros-cartilla-pablo-vi'>encontró 1.200 euros y una cartilla en Pablo VI y los devolvió a su dueño</a>.",
    "<span class='howto'>Dónde consultar las notas: tablón de anuncios de la sede electrónica de Aira Gestión Ambiental (airagestionambiental.sedelectronica.es). Las alegaciones se presentan en el plazo que fija el anuncio del tribunal calificador.</span>"
   ],
   "seo": [
    "aira-notas-provisionales-operario-especialista",
    "Aira publica notas de operario especialista en Alcalá",
    "Aira Gestión Ambiental publica las notas provisionales de la prueba práctica para seis plazas de operario especialista en Alcalá y abre alegaciones.",
    [
     "Aira Gestión Ambiental",
     "empleo público",
     "oposiciones",
     "limpieza viaria",
     "fijo discontinuo"
    ]
   ]
  },
  {
   "id": "ue-79-deportivo-la-red-suspension-licencias-carboneria-cristaleria-bop",
   "sec": "alcala",
   "kicker": "Urbanismo",
   "iso": "2026-12-14",
   "hora": "07:11",
   "src": "BOP de Sevilla",
   "fuente_url": "https://bopsevilla.dipusevilla.es/export/sites/bop/.galleries/Documentos-BOPs-en-PDF/bop-14_12_2026-48161477-f563-11f1-a723-0050569ff69d-1797206447320.pdf",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "Alcalá suspende hasta tres años las licencias en la unidad «Deportivo La Red» mientras cambia su ordenación",
   "sub": "El BOP publica también las fases de urbanización de la UE-1B de Carbonería-Cristalería y la licencia ambiental de un taller de vehículos camper en La Red",
   "caption": "Camiones y concesionarios de vehículos industriales en el polígono La Red de Alcalá de Guadaíra.",
   "foto": "poligono-la-red-ue79-estudio-ordenacion-tv.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "El Boletín Oficial de la Provincia de Sevilla publicó el 14 de diciembre de 2026 la aprobación inicial de la modificación del Estudio de Ordenación de la unidad de ejecución nº 79 «Deportivo La Red», en Alcalá de Guadaíra.",
    "La Junta de Gobierno Local, que la aprobó el 13 de noviembre, suspendió durante un máximo de tres años las aprobaciones, autorizaciones y licencias urbanísticas en ese ámbito.",
    "La modificación, promovida por la sociedad Landcompany 2020 S.L., queda en información pública durante 20 días para presentar alegaciones.",
    "El mismo boletín recoge la delimitación de fases de urbanización de la UE-1B del SUO-15 Carbonería-Cristalería y la licencia ambiental de un taller de vehículos camper en la calle La Red Veintiuno."
   ],
   "body": [
    "El Ayuntamiento de Alcalá de Guadaíra ha suspendido durante un máximo de tres años la concesión de licencias urbanísticas en la unidad de ejecución nº 79, «Deportivo La Red», mientras tramita la modificación de su Estudio de Ordenación. El anuncio se publicó el lunes 14 de diciembre en el <a href='https://bopsevilla.dipusevilla.es/export/sites/bop/.galleries/Documentos-BOPs-en-PDF/bop-14_12_2026-48161477-f563-11f1-a723-0050569ff69d-1797206447320.pdf'>Boletín Oficial de la Provincia de Sevilla (BOP)</a>.",
    "La Junta de Gobierno Local aprobó de forma inicial esa modificación el 13 de noviembre. La promueve la sociedad Landcompany 2020 S.L., que presentó el documento el 9 de julio de 2026, según el anuncio firmado por el secretario general del Ayuntamiento, José Antonio Bonilla Ruiz.",
    "En el mismo acuerdo, la Junta de Gobierno suspendió el otorgamiento de «toda clase de aprobaciones, autorizaciones y licencias urbanísticas» en el ámbito del estudio. La suspensión dura como máximo tres años y se acaba antes si el nuevo instrumento de ordenación se publica y entra en vigor.",
    "El anuncio no detalla en qué consiste la modificación ni qué usos o edificaciones prevé. El documento puede consultarse en la sede electrónica municipal con el código seguro de verificación que figura en el BOP. Es el expediente 2274/2026.",
    "## Alegaciones durante 20 días",
    "El expediente queda en información pública durante 20 días contados desde el día siguiente a la publicación, es decir, desde el martes 15 de diciembre. En ese plazo, cualquier interesado puede examinarlo y presentar alegaciones. El trámite se apoya en el artículo 104 del reglamento de la Ley 7/2021 de impulso para la sostenibilidad del territorio de Andalucía (LISTA).",
    "## Fases de urbanización en Carbonería-Cristalería",
    "El mismo boletín publica otro acuerdo de la Junta de Gobierno del 13 de noviembre: la aprobación inicial de la delimitación de fases de las obras de urbanización de la UE-1B del sector SUO-15, «SUNP-I7 Carbonería-Cristalería» (expediente 13614/2026). Delimitar fases permite ejecutar la urbanización por partes. Este expediente se somete a información pública durante 20 días hábiles, y el documento se publicará en el Portal de Transparencia de la sede electrónica.",
    "El BOP incluye además la licencia ambiental favorable para un taller mecánico y de mantenimiento de vehículos camper en la calle La Red Veintiuno, números 1, 3 y 5, en el <a href='#vox-pedro-navarro-endesa-poligono-la-red-57-millones'>polígono La Red</a>. La concedió el concejal delegado de Urbanismo y Planificación Estratégica por una resolución del 20 de noviembre (expediente 12179/2026), conforme a la Ley 2/2026 de Gestión Ambiental de Andalucía.",
    "La Junta de Gobierno Local ha aprobado en las últimas semanas otros proyectos urbanísticos, como la <a href='#junta-gobierno-vial-intermedio-campo-beatas-jubilacion-parcial'>urbanización entre el vial intermedio y el Campo de las Beatas</a>.",
    "<span class='howto'>Alegaciones a la modificación de la UE 79 «Deportivo La Red»: 20 días desde el martes 15 de diciembre. Delimitación de fases de la UE-1B Carbonería-Cristalería: 20 días hábiles desde el 15 de diciembre. Los documentos se consultan en la sede electrónica del Ayuntamiento (ciudadalcala.sedelectronica.es).</span>"
   ],
   "seo": [
    "deportivo-la-red-suspension-licencias-carboneria-cristaleria",
    "Alcalá suspende licencias en la UE 79 Deportivo La Red",
    "El BOP publica la suspensión de licencias en la UE 79 Deportivo La Red de Alcalá de Guadaíra y las fases de urbanización de Carbonería-Cristalería.",
    [
     "urbanismo",
     "Polígono La Red",
     "Carbonería-Cristalería",
     "BOP de Sevilla",
     "Junta de Gobierno Local",
     "licencias urbanísticas"
    ]
   ]
  },
  {
   "id": "zambomba-flamenca-castillo-guadaira-big-band-plazuela-navidad-cultura",
   "sec": "cultura",
   "kicker": "Navidad",
   "iso": "2026-12-14",
   "hora": "07:11",
   "src": "Ayuntamiento de Alcalá de Guadaíra",
   "fuente_url": "https://www.alcaladeguadaira.es/noticias/10075/satisfaccion-por-el-desarrollo-de-las-primeras-actividades-navidenas-organizadas-por-la-delegacion-de-cultura",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "Villancicos flamencos en el Castillo y jazz en La Plazuela abren la Navidad cultural de Alcalá",
   "sub": "Cuatro grupos locales cantaron junto al Santuario del Águila y la Guadaíra Big Band tocó en la calle; el domingo 20 llega «La ciudad de los cuentos de Navidad» a la Harinera",
   "caption": "Concierto de la Guadaíra Big Band en La Plazuela de Alcalá de Guadaíra, con el público sentado y de pie alrededor de los músicos.",
   "foto": "guadaira-big-band-plazuela-zambomba-castillo-of.jpg",
   "fotocredito": "Ayuntamiento de Alcalá de Guadaíra",
   "claves": [
    "La delegación de Cultura de Alcalá de Guadaíra celebró el sábado 12 de diciembre una zambomba flamenca en el entorno del Santuario de Santa María del Águila, en el Castillo.",
    "Cantaron el Grupo Flamenco Alcazaba, Zambomba El Arrabal, el Coro de San Miguel y el Coro de la Cañá, con la colaboración del Centro de San Miguel y la Peña Flamenca El Arrabal.",
    "Esa noche, la Guadaíra Big Band, de la Asociación Musical Nuestra Señora del Águila, dio un concierto en La Plazuela dentro del ciclo «Alcalá EnClave de Música».",
    "La programación sigue el domingo 20 de diciembre, de 12.00 a 20.00, con «La ciudad de los cuentos de Navidad» en el exterior de la Harinera del Guadaíra."
   ],
   "body": [
    "La delegación de Cultura del Ayuntamiento de Alcalá de Guadaíra celebró el sábado 12 de diciembre sus dos primeras citas navideñas al aire libre: una zambomba flamenca junto al Santuario de Santa María del Águila, en el Castillo, y un concierto de la Guadaíra Big Band en La Plazuela. El Ayuntamiento hizo balance de ambas el domingo 13 en una nota.",
    "En la zambomba actuaron cuatro formaciones de la ciudad: el Grupo Flamenco Alcazaba, Zambomba El Arrabal, el Coro de San Miguel y el Coro de la Cañá, que cantaron villancicos por cantes flamencos. La cita se organizó con la colaboración de dos entidades culturales alcalareñas, el Centro de San Miguel y la Peña Flamenca El Arrabal.",
    "El delegado de Cultura, Patrimonio y Museos, Christopher Rivas, agradeció la ayuda de esas asociaciones y sostuvo que «la colaboración con este tipo de entidades permite construir una programación conectada con la realidad cultural de la ciudad». Según Rivas, estas fechas facilitan llevar la cultura a calles y plazas porque hay más gente en ellas.",
    "## Jazz a pie de calle en La Plazuela",
    "Por la noche, la Guadaíra Big Band, una de las formaciones de la Asociación Musical Nuestra Señora del Águila, conocida como Banda de Alcalá, tocó en La Plazuela. El público siguió el concierto sentado y de pie alrededor de los músicos. El recital formaba parte del ciclo «Alcalá EnClave de Música». La nota municipal no da cifras de asistencia.",
    "Las dos actividades estaban en la <a href='#zambomba-flamenca-aguila-big-band-plazuela-ciudad-cuentos-harinera'>programación navideña de la delegación de Cultura</a>. La víspera, el viernes 11, la Hermandad del Águila ya había reunido a sus devotos en el Santuario en una velada de villancicos con el grupo Al Compás del Guadaíra, según ha publicado la hermandad en su perfil de Facebook.",
    "## Próxima cita: la Harinera",
    "La programación de Cultura continúa el domingo 20 de diciembre, de 12.00 a 20.00, en el exterior de la Harinera del Guadaíra, con «La ciudad de los cuentos de Navidad». Habrá representaciones, talleres y juegos navideños, un espectáculo de luces y nevada, un concurso de postales y proyecciones pensadas para el público infantil.",
    "Antes, el miércoles 16 a las 20.00, el Teatro Gutiérrez de Alba acoge la VII Zambomba Flamenca «Los Flamencos adoran al Mesías», con entrada por invitación. El viernes 18 actúa Cantores de Híspalis en el Teatro Auditorio Riberas del Guadaíra, con <a href='#cantores-hispalis-concierto-navidad-invitaciones-distritos-14-diciembre'>invitaciones que se reparten desde este lunes en los distritos</a>.",
    "<span class='howto'>«La ciudad de los cuentos de Navidad»: domingo 20 de diciembre, de 12.00 a 20.00, exterior de la Harinera del Guadaíra. VII Zambomba Flamenca «Los Flamencos adoran al Mesías»: miércoles 16, 20.00, Teatro Gutiérrez de Alba; invitaciones en Oleum (avenida de Dos Hermanas, 3A).</span>"
   ],
   "seo": [
    "zambomba-flamenca-castillo-guadaira-big-band-plazuela-navidad",
    "Zambomba en el Castillo y Big Band en La Plazuela de Alcalá",
    "Alcalá de Guadaíra celebró una zambomba flamenca junto al Santuario del Águila y un concierto de la Guadaíra Big Band en La Plazuela el 12 de diciembre.",
    [
     "Navidad 2026",
     "zambomba flamenca",
     "Guadaíra Big Band",
     "Christopher Rivas",
     "Santuario del Águila",
     "Harinera del Guadaíra"
    ]
   ],
   "destacado": true
  },
  {
   "id": "cantores-hispalis-concierto-navidad-invitaciones-distritos-14-diciembre",
   "sec": "cultura",
   "kicker": "Navidad",
   "iso": "2026-12-13",
   "hora": "22:15",
   "src": "Alcaldesa de Alcalá de Guadaíra (Facebook)",
   "fuente_url": "https://www.facebook.com/anaisabeljimenezc/posts/pfbid0b2fAhTdvK1uR9r9YjD8DwWQdX3XUt5zCj4yXXCpaRZqFRwGjW26NuvnzAi2V5dHpl",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "Las invitaciones para el concierto navideño de Cantores de Híspalis se reparten desde el lunes 14",
   "sub": "El recital es el viernes 18 de diciembre a las 20.30 en el Teatro Auditorio Riberas del Guadaíra; las invitaciones se recogen en los distritos",
   "caption": "Cartel del concierto «¡Cantores de Navidad!» de Cantores de Híspalis en el Teatro Auditorio Riberas del Guadaíra.",
   "foto": "cantores-hispalis-concierto-navidad-cartel-of.jpg",
   "fotocredito": "Facebook de Ana Isabel Jiménez",
   "encuadre": "contain",
   "claves": [
    "Cantores de Híspalis actúa el viernes 18 de diciembre a las 20.30 en el Teatro Auditorio Riberas del Guadaíra de Alcalá de Guadaíra.",
    "Las invitaciones, gratuitas, se recogen desde las 10.00 del lunes 14 de diciembre en las oficinas de distrito.",
    "El concierto forma parte del programa municipal de Navidad presentado el 3 de diciembre."
   ],
   "body": [
    "Las invitaciones para el Concierto de Navidad de Cantores de Híspalis en Alcalá de Guadaíra se reparten desde las 10.00 del lunes 14 de diciembre en las oficinas de distrito. El recital es el viernes 18 a las 20.30 en el Teatro Auditorio Riberas del Guadaíra, según ha publicado la alcaldesa, Ana Isabel Jiménez, en su perfil de Facebook.",
    "El espectáculo se anuncia con el título «¡Cantores de Navidad!» y consiste en una noche de villancicos en directo. La entrada es gratuita, pero hace falta la invitación. La publicación no detalla cuántas invitaciones hay ni si existe un límite por persona.",
    "El concierto forma parte del <a href='#navidad-2026-programa-medio-centenar-actividades-gratuitas'>programa municipal de Navidad</a>, que el Ayuntamiento presentó el 3 de diciembre. Entonces la delegada de Fiestas Mayores, Rocío Bastida, lo citó entre las actividades principales del mes, aunque aún no había fecha para el reparto de invitaciones.",
    "Cantores de Híspalis es un grupo sevillano nacido en los años setenta, conocido por sus sevillanas y por sus espectáculos de temática religiosa.",
    "## Otras citas de la semana",
    "La agenda municipal recoge otras propuestas para esos días. El miércoles 16 de diciembre, a las 20.00, el Teatro Gutiérrez de Alba acoge la VII Zambomba Flamenca «Los Flamencos adoran al Mesías», con entrada por invitación que se recoge en Oleum, en la avenida de Dos Hermanas, 3A.",
    "El sábado 19, a las 20.30, el mismo teatro programa «Aidalai», un tributo a Mecano con entradas a la venta por internet. El domingo 20, a las 10.30, sale desde el parque de La Nocla la I Marcha de Papá Noel, de carácter solidario, con inscripciones abiertas hasta el 16 de diciembre.",
    "Ese domingo 20, de 12.00 a 20.00, el exterior de la Harinera del Guadaíra acoge además «La ciudad de los cuentos de Navidad», una de las <a href='#zambomba-flamenca-aguila-big-band-plazuela-ciudad-cuentos-harinera'>citas navideñas de la Delegación de Cultura</a>, con talleres, representaciones y un espectáculo de luces y nevada.",
    "<span class='howto'>Concierto de Navidad de Cantores de Híspalis: viernes 18 de diciembre, 20.30, Teatro Auditorio Riberas del Guadaíra. Invitaciones gratuitas desde el lunes 14 de diciembre, a partir de las 10.00, en las oficinas de distrito de Alcalá.</span>"
   ],
   "seo": [
    "cantores-hispalis-concierto-navidad-invitaciones-alcala",
    "Cantores de Híspalis en Alcalá: invitaciones desde el día 14",
    "Las invitaciones para ver a Cantores de Híspalis el 18 de diciembre en el Riberas del Guadaíra de Alcalá se recogen en los distritos desde el lunes 14.",
    [
     "Cantores de Híspalis",
     "Teatro Auditorio Riberas del Guadaíra",
     "Navidad 2026",
     "villancicos",
     "Ana Isabel Jiménez",
     "agenda cultural"
    ]
   ]
  },
  {
   "id": "angel-martinez-colomo-fallece-rey-baltasar-2003-cb-qalat",
   "sec": "alcala",
   "kicker": "Obituario",
   "iso": "2026-12-13",
   "hora": "22:15",
   "src": "Cabalgata de Reyes Magos de Alcalá de Guadaíra (Facebook)",
   "fuente_url": "https://www.facebook.com/cabalgatadealcala/posts/pfbid0Z3YwDr9TouM41vbNiGrWaNmuBpUaxYVojLnAB5GB3xUkmitYUq3nRkddNLn2SjYLl",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "Fallece Ángel Martínez Colomo, Rey Baltasar en 2003 y fundador del Club Baloncesto Qalat",
   "sub": "La Cabalgata de Reyes Magos de Alcalá recuerda que en su reinado salieron por primera vez los Heraldos Reales",
   "caption": "Ángel Martínez Colomo (segundo por la izquierda), entonces delegado provincial de la Federación Andaluza de Baloncesto, en la presentación de la final benjamín de baloncesto en el Ayuntamiento de Alcalá de Guadaíra, en mayo de 2013.",
   "foto": "angel-martinez-colomo-federacion-baloncesto-2013-of.jpg",
   "fotocredito": "Ayuntamiento de Alcalá de Guadaíra (archivo)",
   "claves": [
    "Ángel Martínez Colomo, Rey Baltasar de la Cabalgata de Reyes Magos de Alcalá de Guadaíra en 2003, ha fallecido.",
    "Fue uno de los fundadores del Club Baloncesto Qalat, lo presidió y tuvo responsabilidades provinciales y regionales en la Federación Andaluza de Baloncesto.",
    "En su reinado de 2003 salió por primera vez el cortejo de los Heraldos Reales y desfiló una carroza dedicada a la selección española de baloncesto."
   ],
   "body": [
    "Ángel Martínez Colomo, Rey Baltasar de la Cabalgata de Reyes Magos de Alcalá de Guadaíra en 2003 y uno de los fundadores del Club Baloncesto Qalat, ha fallecido. Lo ha comunicado este domingo 13 de diciembre la propia Cabalgata en su perfil de Facebook.",
    "Martínez Colomo estuvo muy ligado al baloncesto de la ciudad. Además de participar en la fundación del Qalat, presidió el club y tuvo responsabilidades en el ámbito provincial y regional de la Federación Andaluza de Baloncesto, según la Cabalgata, que no ha precisado qué cargos ocupó.",
    "El Club Baloncesto Qalat figura en los folletos municipales de escuelas deportivas entre los clubes que imparten baloncesto en los colegios de Alcalá. Su nombre aparece también como titular de los derechos de una fotografía de 1965 del repositorio de la Universidad Pablo de Olavide, que muestra a jóvenes jugando en una canasta al aire libre de la calle Nicolás Alpériz.",
    "## Un reinado con dos novedades",
    "La Cabalgata recuerda dos detalles de su año como Baltasar. En 2003 salió por primera vez el cortejo de los Heraldos Reales. Ese mismo año desfiló una carroza dedicada a la selección española de baloncesto, con los niños vestidos con la equipación oficial, algo que la entidad atribuye a las gestiones del propio Martínez Colomo.",
    "La Cabalgata ha agradecido su compromiso, su generosidad y su cariño hacia la entidad, que esta semana ha presentado <a href='#cabalgata-cuento-los-ninos-de-oro-30-edicion-4000-ejemplares'>«Los niños de oro», su cuento infantil número 30</a>, y prepara el desfile del 5 de enero de 2027.",
    "Sus restos están en el Tanatorio de Alcalá, donde la Cabalgata situó el responso a las 17.00 de este domingo 13 de diciembre."
   ],
   "seo": [
    "angel-martinez-colomo-fallece-rey-baltasar-qalat",
    "Fallece Ángel Martínez Colomo, Rey Baltasar de Alcalá",
    "Muere Ángel Martínez Colomo, Rey Baltasar de la Cabalgata de Alcalá de Guadaíra en 2003, fundador y presidente del Club Baloncesto Qalat local.",
    [
     "Ángel Martínez Colomo",
     "Cabalgata de Reyes Magos de Alcalá",
     "Rey Baltasar",
     "Club Baloncesto Qalat",
     "baloncesto",
     "obituario"
    ]
   ]
  },
  {
   "id": "luis-giraldez-xlii-pregon-navidad-ciudad-san-juan-de-dios",
   "sec": "hermandades",
   "kicker": "Navidad",
   "iso": "2026-12-13",
   "hora": "07:03",
   "src": "Consejo de Hermandades de Alcalá",
   "fuente_url": "https://www.consejohermandadesalcala.es/2026/12/12/el-tesorero-del-consejo-luis-giraldez-pregonero-de-la-navidad-2/",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "Luis Giráldez, tesorero del Consejo de Hermandades, pronuncia el XLII Pregón de Navidad de San Juan de Dios",
   "sub": "El acto empieza a las 12.00 de este domingo 13 de diciembre, tras una eucaristía a las 11.00, y lo presenta Lucía Rodríguez Fernández",
   "caption": "Luis Giráldez Sánchez, en una intervención anterior ante un atril.",
   "foto": "luis-giraldez-pregon-navidad-san-juan-de-dios-of.jpg",
   "fotocredito": "Consejo de Hermandades de Alcalá",
   "claves": [
    "Luis Giráldez Sánchez, tesorero del Consejo de Hermandades de Alcalá de Guadaíra, pronuncia el domingo 13 de diciembre de 2026 a las 12.00 el XLII Pregón de Navidad de la Ciudad San Juan de Dios.",
    "Lo presenta Lucía Rodríguez Fernández y va precedido de una eucaristía a las 11.00.",
    "Giráldez fue voluntario de «Jóvenes Hospitalarios» en la Ciudad San Juan de Dios y trabajó después allí como cuidador-educador."
   ],
   "body": [
    "Luis Giráldez Sánchez, tesorero del Consejo General de Hermandades y Cofradías de Alcalá de Guadaíra, pronuncia este domingo 13 de diciembre de 2026, a las 12.00, el XLII Pregón de Navidad de la Ciudad San Juan de Dios. Lo presenta Lucía Rodríguez Fernández y antes, a las 11.00, se celebra una eucaristía.",
    "La invitación la firman, en nombre del comité de dirección y de la familia hospitalaria del centro, el hermano superior y el director gerente de la Ciudad San Juan de Dios. El cartel no detalla en qué espacio del recinto se pronuncia el pregón.",
    "El Consejo de Hermandades dio a conocer la designación el sábado 12 en su web, donde felicita a Giráldez y le desea lo mejor en el encargo.",
    "## Un pregonero vinculado al centro",
    "Según el Consejo, la relación de Giráldez con la Ciudad San Juan de Dios viene de su juventud. Entró como voluntario en el grupo «Jóvenes Hospitalarios» y después compaginó la carrera universitaria con un trabajo de cuidador-educador en el propio centro. El Consejo destaca que esa etapa le hizo conocer de cerca los valores de servicio y atención a los demás que promueve la orden.",
    "No es su primera intervención como orador. Ha participado en varios actos del Consejo y fue el encargado de las meditaciones ante el Cristo del Amor en 2021 y de las Siete Palabras en la parroquia de San Sebastián en 2024.",
    "La Ciudad San Juan de Dios forma parte de la Mesa de las Capacidades, que reúne a las <a href='#dia-personas-discapacidad-encuentro-intergeneracional-mesa-capacidades'>entidades que trabajan con personas con discapacidad en Alcalá</a>. Su relación con las hermandades locales es estrecha: niños y jóvenes del centro acompañan desde hace más de cuatro décadas a la Hermandad del Rocío, que lo recordó en su <a href='#rocio-peregrinacion-extraordinaria-almonte-ano-jubilar-hermandades'>peregrinación extraordinaria a Almonte</a> del lunes 7, y la Orden de San Juan de Dios concedió a esa hermandad el título de Hospitalaria, que ya recogen sus <a href='#rocio-nuevas-reglas-junta-15-miembros-carretas-antiguedad-hermano'>nuevas reglas</a>.",
    "El pregón coincide con la programación navideña del propio Consejo, que ha abierto el <a href='#nacimiento-consejo-hermandades-sede-calle-aguila-horario'>Nacimiento de su sede en la calle Nuestra Señora del Águila</a>.",
    "<span class='howto'><b>XLII Pregón de Navidad de la Ciudad San Juan de Dios.</b> Domingo 13 de diciembre de 2026. Eucaristía a las 11.00 y pregón a las 12.00. Pregonero: Luis Giráldez Sánchez. Presentadora: Lucía Rodríguez Fernández. Lugar: Ciudad San Juan de Dios, Alcalá de Guadaíra.</span>"
   ],
   "seo": [
    "luis-giraldez-pregon-navidad-ciudad-san-juan-de-dios",
    "Luis Giráldez pregona la Navidad en San Juan de Dios",
    "Luis Giráldez, tesorero del Consejo de Hermandades de Alcalá, pronuncia el domingo 13 a las 12.00 el XLII Pregón de Navidad de la Ciudad San Juan de Dios.",
    [
     "Luis Giráldez",
     "Pregón de Navidad",
     "Ciudad San Juan de Dios",
     "Consejo de Hermandades de Alcalá",
     "Orden Hospitalaria",
     "Navidad 2026"
    ]
   ]
  },
  {
   "id": "copa-espana-mushing-pinar-boticaria-16-17-enero-2027",
   "sec": "deportes",
   "kicker": "Mushing",
   "iso": "2026-12-13",
   "hora": "07:03",
   "src": "Alcalá+Deporte",
   "fuente_url": "https://www.alcalamasdeporte.com/noticias/8463/alcala-de-guadaira-acogera-la-copa-de-espana-de-mushing-los-dias-16-y-17-de-enero-de-2027",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "El Pinar de la Boticaria acogerá la Copa de España de Mushing los días 16 y 17 de enero de 2027",
   "sub": "La prueba, puntuable para el circuito nacional de la Real Federación Española de Deportes de Invierno, la organiza el Club Deportivo Dunhuellas con el Ayuntamiento",
   "caption": "Cartel de la Copa de España de Mushing que se disputará en el Pinar de la Boticaria de Alcalá de Guadaíra.",
   "foto": "copa-espana-mushing-pinar-boticaria-cartel-of.jpg",
   "fotocredito": "Alcalá+Deporte",
   "claves": [
    "Alcalá de Guadaíra acogerá los días 16 y 17 de enero de 2027 la Copa de España de Mushing RFEDI – Trofeo Dunhuellas en el Pinar de la Boticaria.",
    "La organizan el Club Deportivo Dunhuellas y la Delegación de Deportes del Ayuntamiento, con la colaboración de la Federación Andaluza de Deportes de Invierno.",
    "Es una prueba del circuito nacional de la Real Federación Española de Deportes de Invierno (RFEDI)."
   ],
   "body": [
    "Alcalá de Guadaíra será sede de la Copa de España de Mushing RFEDI – Trofeo Dunhuellas los días 16 y 17 de enero de 2027. La competición se disputará en el Pinar de la Boticaria, según ha anunciado este sábado 12 de diciembre Alcalá+Deporte, el portal deportivo del Ayuntamiento.",
    "La organizan el Club Deportivo Dunhuellas y el Ayuntamiento, a través de la Delegación de Deportes, con la colaboración de la Federación Andaluza de Deportes de Invierno (FADI). La prueba forma parte del circuito nacional de la Real Federación Española de Deportes de Invierno (RFEDI), que regula esta disciplina en España.",
    "Según el portal municipal, la ciudad «volverá a convertirse» en escenario del mushing nacional, aunque la nota no precisa cuándo fue la cita anterior.",
    "## Deportistas y perros en el pinar",
    "El mushing nació de las carreras de trineos tirados por perros y tiene una versión sobre tierra que se practica sin nieve. El deportista compite unido a uno o varios perros con un arnés y una línea elástica: a pie en el canicross, en bicicleta o en patinete en otras modalidades. La coordinación con el animal y la resistencia de ambos deciden el resultado.",
    "La Delegación de Deportes presenta la cita como una forma de dar a conocer los espacios naturales del municipio y de atraer turismo deportivo, con atención al medio ambiente y al bienestar de los animales. Invita también a los vecinos a acudir al pinar durante el fin de semana de competición.",
    "Alcalá+Deporte no ha detallado aún el programa de horarios, las categorías en liza ni el número de inscritos. Tampoco ha informado de si habrá participación de deportistas locales.",
    "La ciudad tiene representación reciente en este deporte. A finales de noviembre, la alcalareña Belinda se proclamó <a href='#belinda-campeona-andalucia-canicross-samuel-bronce-mushing-lopera'>campeona de Andalucía de canicross en Lopera</a> y Samuel, también de Alcalá, logró el bronce en patinete con su perro Simba, en una prueba de la FADI que abría la Copa de Andalucía 2026/27.",
    "<span class='howto'><b>Copa de España de Mushing RFEDI – Trofeo Dunhuellas.</b> Sábado 16 y domingo 17 de enero de 2027. Pinar de la Boticaria, Alcalá de Guadaíra. Organizan: Club Deportivo Dunhuellas y Delegación de Deportes del Ayuntamiento. Colabora: Federación Andaluza de Deportes de Invierno.</span>"
   ],
   "seo": [
    "copa-espana-mushing-alcala-pinar-boticaria-2027",
    "Copa de España de Mushing en Alcalá, en enero de 2027",
    "El Pinar de la Boticaria de Alcalá de Guadaíra acogerá los días 16 y 17 de enero de 2027 la Copa de España de Mushing, organizada por el CD Dunhuellas.",
    [
     "mushing",
     "Copa de España",
     "Pinar de la Boticaria",
     "Club Deportivo Dunhuellas",
     "RFEDI",
     "canicross"
    ]
   ]
  },
  {
   "id": "cabildo-la-mina-uso-peatonal-navidad-23-diciembre",
   "sec": "alcala",
   "kicker": "Obras",
   "iso": "2026-12-12",
   "hora": "22:01",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "src": "Ayuntamiento de Alcalá de Guadaíra",
   "fuente_url": "https://www.alcaladeguadaira.es/noticias/10072/la-plaza-del-cabildo-y-la-calle-la-mina-estaran-disponibles--para-el-uso-peatonal-y-comercial-para-las-fiestas-de-navidad",
   "title": "La Plaza del Cabildo y la calle La Mina abrirán al paso peatonal antes de Nochebuena, aunque las obras seguirán hasta febrero",
   "sub": "El Ayuntamiento retirará las vallas el 24 de diciembre y dejará para después de Reyes las luminarias, el mobiliario, la fuente y las esculturas",
   "caption": "Calle Nuestra Señora del Águila, ya pavimentada, con operarios trabajando al fondo junto a las vallas de obra.",
   "foto": "cabildo-la-mina-obras-navidad-of.jpg",
   "fotocredito": "Ayuntamiento de Alcalá de Guadaíra",
   "claves": [
    "El Ayuntamiento de Alcalá de Guadaíra prevé abrir de forma provisional la Plaza del Cabildo y la calle Nuestra Señora del Águila (La Mina) al paso peatonal y al comercio antes de Nochebuena de 2026.",
    "La pavimentación de la calle La Mina terminará el 24 de diciembre y ese día se retirarán las vallas de obra, según la nota municipal del 12 de diciembre.",
    "Antes de las fiestas quedarán acabadas la rampa de acceso desde la calle Alcalá y Orti y la escalera desde la calle Nuestra Señora del Águila; el elevador seguirá en obras.",
    "Luminarias, cámaras, fuente, mobiliario y esculturas se instalarán después de Reyes; el Ayuntamiento prevé terminar todos los trabajos en febrero de 2027."
   ],
   "body": [
    "El Ayuntamiento de Alcalá de Guadaíra prevé abrir de forma provisional la nueva Plaza del Cabildo y la calle Nuestra Señora del Águila, conocida como La Mina, al paso de peatones y a la actividad comercial antes de Nochebuena. Así lo ha anunciado el sábado 12 de diciembre. Las obras de remodelación continuarán después de las fiestas y la previsión municipal es terminarlas en febrero de 2027.",
    "Según la nota del Ayuntamiento, el gobierno local, la dirección de obra y la empresa constructora trabajan para adelantar los plazos. La pavimentación de la calle La Mina quedará terminada el 24 de diciembre y ese día se retirarán las vallas. El subtítulo de la nota municipal sitúa el uso de estos espacios a partir del 23 de diciembre, durante Navidad, Fin de Año y Reyes.",
    "En los próximos días se plantarán los árboles y especies vegetales que recoge el proyecto. El Ayuntamiento sostiene que servirán para renaturalizar la calle y crear un eje verde entre el centro histórico y el Monumento Natural Riberas del Guadaíra.",
    "## Rampa, escalera y elevador en el Cabildo",
    "Antes de las fiestas estará acabada la rampa de acceso a la plaza desde la calle Alcalá y Orti, que permitirá el paso de personas con movilidad reducida y de carritos de bebé. También se terminará la escalera desde la calle Nuestra Señora del Águila. El elevador automático no estará listo: el Ayuntamiento solo dice que su instalación avanzará.",
    "La plaza tendrá barandillas de bronce y cobre y una pérgola en el acceso a la calle La Mina. Según la nota municipal, la pérgola reproduce la fachada del antiguo mercado de abastos que ocupaba el Cabildo y dará sombra con materiales naturales.",
    "## Lo que queda para después de Reyes",
    "Pasadas las fiestas se colocarán las luminarias definitivas, cámaras de vídeo y monolitos informativos. También se instalarán jardineras, una fuente, bancos y papeleras, y las figuras escultóricas que representan señas de identidad de Alcalá, en puntos que ya están señalizados. La nota no detalla el presupuesto de esta fase ni el nombre de la empresa constructora.",
    "La alcaldesa, Ana Isabel Jiménez, ha afirmado que el final de las obras «suponen un hito histórico para Alcalá de Guadaíra, ya que se culmina un eje peatonal y comercial desde la Plazuela hasta el Duque». Según Jiménez, el nuevo trazado une los molinos del Guadaíra con el molino de la Mina y el parque de la Ribera con la Plazuela.",
    "El Ayuntamiento anunció en verano que la segunda fase de la calle La Mina y la Plaza del Cabildo empezaría en la segunda quincena de agosto, con el tráfico rodado desviado por la calle Alcalá y Orti desde el 25 de agosto y cambios en el autobús urbano, la carga y descarga y la recogida de residuos.",
    "<span class='howto'>Calendario previsto: retirada de vallas y fin de la pavimentación de La Mina, 24 de diciembre. Rampa desde Alcalá y Orti y escalera desde Nuestra Señora del Águila, antes de Nochebuena. Elevador, alumbrado definitivo, fuente, mobiliario y esculturas, después de Reyes. Fin de las obras, febrero de 2027.</span>"
   ],
   "seo": [
    "plaza-cabildo-calle-la-mina-obras-navidad",
    "Plaza del Cabildo y calle La Mina abren antes de Navidad",
    "La Plaza del Cabildo y la calle La Mina de Alcalá abrirán al paso peatonal antes de Nochebuena; elevador, fuente y esculturas llegarán en febrero.",
    [
     "Plaza del Cabildo",
     "calle La Mina",
     "calle Nuestra Señora del Águila",
     "obras",
     "Ana Isabel Jiménez",
     "peatonalización",
     "centro de Alcalá"
    ]
   ]
  },
  {
   "id": "priscila-moreno-aira-devuelve-1200-euros-cartilla-pablo-vi",
   "sec": "alcala",
   "kicker": "Vecinos",
   "iso": "2026-12-12",
   "hora": "22:01",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "src": "Aira Gestión Ambiental (Facebook)",
   "fuente_url": "https://www.facebook.com/AiraGestionAmbiental/posts/pfbid0Tad6tUGPqhQyGquMU8vwaPFrEkmc7FitQSvtCbQAXzjbzc7JaXST6tcvmaMq5YAbl",
   "title": "Una operaria de limpieza de Aira encuentra 1.200 euros y una cartilla en Pablo VI y los devuelve a su dueño",
   "sub": "Priscila Moreno Saquero llevó el dinero al banco y no se separó de él hasta que localizaron al vecino que acababa de sacarlo",
   "caption": "Priscila Moreno Saquero, operaria de limpieza de Aira Gestión Ambiental, con su uniforme de trabajo en una calle de Alcalá.",
   "foto": "aira-priscila-moreno-honradez-of.jpg",
   "fotocredito": "Facebook de Aira Gestión Ambiental",
   "claves": [
    "Priscila Moreno Saquero, operaria de limpieza de Aira Gestión Ambiental, encontró una cartilla bancaria y 1.200 euros en efectivo mientras trabajaba en el barrio de Pablo VI de Alcalá de Guadaíra.",
    "Según Aira, el dinero lo acababa de retirar un vecino; la operaria lo llevó a la entidad bancaria y esperó hasta que su dueño fue a recogerlo.",
    "Aira, la empresa que presta la limpieza viaria y la recogida de residuos en Alcalá, lo contó el sábado 12 de diciembre de 2026 en Facebook, en una publicación compartida con la alcaldesa, Ana Isabel Jiménez."
   ],
   "body": [
    "Una operaria de limpieza de Aira Gestión Ambiental, Priscila Moreno Saquero, encontró la semana pasada una cartilla bancaria y 1.200 euros en efectivo en el barrio de Pablo VI de Alcalá de Guadaíra y los devolvió a su dueño. Así lo ha publicado la empresa en su perfil de Facebook el sábado 12 de diciembre.",
    "Según el relato de Aira, Moreno estaba haciendo sus tareas de limpieza en la calle cuando dio con la cartilla y el dinero, que un vecino acababa de sacar del banco. La operaria fue a la entidad bancaria y no se separó del dinero hasta que localizaron al propietario y este se presentó a recogerlo.",
    "La empresa no ha precisado el día exacto, la calle ni la entidad bancaria, y no ha identificado al vecino que perdió el dinero.",
    "La publicación de Aira, compartida con la alcaldesa, Ana Isabel Jiménez, describe el gesto como «una auténtica lección de honestidad, humanidad y compromiso con los demás» y termina con un agradecimiento a la trabajadora. En pocas horas sumó cerca de 200 reacciones y más de 60 comentarios de vecinos y compañeros.",
    "Aira Gestión Ambiental presta los servicios municipales de limpieza viaria y recogida de residuos en Alcalá. La empresa tiene abiertos procesos selectivos para 14 plazas de operario especialista y de oficial conductor, cuya <a href='#aira-segundo-ejercicio-practico-9-diciembre-14-plazas'>prueba práctica se celebró el 9 de diciembre</a>.",
    "<span class='howto'>Qué hacer si encuentra dinero u objetos perdidos: el artículo 615 del Código Civil obliga a quien encuentra una cosa mueble a devolverla a su dueño y, si no se le conoce, a entregarla de inmediato en el Ayuntamiento del lugar donde la encontró.</span>"
   ],
   "seo": [
    "operaria-aira-devuelve-1200-euros-pablo-vi",
    "Una operaria de Aira devuelve 1.200 euros en Alcalá",
    "Priscila Moreno, operaria de limpieza de Aira, halló una cartilla y 1.200 euros en el barrio de Pablo VI de Alcalá y los devolvió a su dueño en el banco.",
    [
     "Aira Gestión Ambiental",
     "Priscila Moreno Saquero",
     "Pablo VI",
     "limpieza viaria",
     "honradez",
     "objetos perdidos"
    ]
   ]
  },
  {
   "id": "premios-carmen-alcalarenos-nominados-rivera-la-casa-mejias-mantecon",
   "sec": "cultura",
   "kicker": "Cine",
   "iso": "2026-12-12",
   "hora": "22:01",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "src": "Alcaldesa de Alcalá de Guadaíra (Facebook)",
   "fuente_url": "https://www.facebook.com/anaisabeljimenezc/posts/pfbid0iitdQKqwnqRXh1y7hH7RXhaxupqzrq7kaKNmBf4zG8yMEP9nPtasDHNnyNSv8Xf6l",
   "title": "Cuatro alcalareños optan a los VI Premios Carmen del cine andaluz, que se entregarán en Sevilla el 30 de enero",
   "sub": "Nacho La Casa suma dos candidaturas por «Un hijo»; Miguel Rivera opta a mejor música, Antuán Mejías a mejor sonido y Juan Manuel Mantecón a mejor canción",
   "caption": "Tres de los profesionales alcalareños nominados a los VI Premios Carmen, en la imagen difundida por la alcaldesa de Alcalá de Guadaíra.",
   "foto": "premios-carmen-alcalarenos-nominados-of.jpg",
   "fotocredito": "Facebook de Ana Isabel Jiménez",
   "claves": [
    "La Academia de Cine de Andalucía anunció el viernes 11 de diciembre de 2026, en la sede de la Diputación de Sevilla, las nominaciones a los VI Premios Carmen del cine andaluz.",
    "El director alcalareño Nacho La Casa opta a mejor dirección novel y a mejor guion adaptado (con Juan R. Apolo) por la película «Un hijo».",
    "Miguel Rivera está nominado a mejor música original por «Anguita. El hombre de los tres siglos», y Antuán Mejías a mejor sonido por «La ventana abierta».",
    "Juan Manuel Mantecón, ganador del Premio Lorca en noviembre, opta a mejor canción original junto a Rocío Márquez por «Taranta». La gala será el sábado 30 de enero de 2027 en Sevilla."
   ],
   "body": [
    "Cuatro profesionales alcalareños del cine figuran entre los nominados a los VI Premios Carmen, los galardones de la Academia de Cine de Andalucía. Las candidaturas se anunciaron el viernes 11 de diciembre en la sede de la Diputación de Sevilla, y la gala de entrega será el sábado 30 de enero de 2027 en Sevilla.",
    "La alcaldesa, Ana Isabel Jiménez, destacó en su perfil de Facebook a tres de ellos: el director Nacho La Casa, el compositor Miguel Rivera y el técnico de sonido Antuán Mejías. A esa lista se suma el compositor alcalareño Juan Manuel Mantecón, que también aparece entre los nominados.",
    "## Nacho La Casa, dos candidaturas por «Un hijo»",
    "Nacho La Casa opta a mejor dirección novel por «Un hijo», un drama psicológico centrado en el mundo emocional de la infancia que se presentó en marzo, fuera de concurso, en el 29 Festival de Málaga. Compite con Ana Graciani («La ventana abierta»), Esteban Magaz («El pezón de Elena») e Ian de la Rosa («Iván & Hadoum»).",
    "El cineasta también está nominado a mejor guion adaptado, junto a Juan R. Apolo, por la misma película. En esa categoría figuran además Ana Graciani, Miguel Olid («Landa») y Paco León y Fer Pérez («Aida y vuelta»). «Un hijo» suma cuatro nominaciones en total.",
    "Miguel Rivera aspira a mejor música original por «Anguita. El hombre de los tres siglos», película que reúne siete candidaturas. Sus rivales son Francisco Cuadrado («El pezón de Elena»), Isabel Royán («Plus Ultra») y Paloma Peñarrubia («9 lunas»).",
    "Antuán Mejías opta a mejor sonido por «La ventana abierta», de Ana Graciani, que con nueve nominaciones es, junto a «La luz», una de las dos películas con más candidaturas de esta edición. Mejías compite con Coco Goyonet y Alonso Velasco («Acuérdate de mí»), Daniel de Zayas («El pezón de Elena») y Daniel de Zayas y Nacho Arenas («La luz»).",
    "## Mantecón, de nuevo en una gala",
    "Juan Manuel Mantecón está nominado a mejor canción original junto a la cantaora Rocío Márquez por «Taranta». El compositor <a href='#juan-manuel-mantecon-premio-lorca-banda-sonora-ganivet'>ganó el 28 de noviembre el Premio Lorca a la mejor banda sonora</a> por el documental «Ganivet» en el Festival Internacional de Cine de Granada.",
    "«Taranta», de Sarao Films, opta también a mejor largometraje documental. Esta sexta edición de los Premios Carmen reparte galardones en 26 categorías.",
    "<span class='howto'>VI Premios Carmen del cine andaluz. Gala de entrega: sábado 30 de enero de 2027, en Sevilla. Alcalareños nominados: Nacho La Casa (dirección novel y guion adaptado, «Un hijo»), Miguel Rivera (música original, «Anguita. El hombre de los tres siglos»), Antuán Mejías (sonido, «La ventana abierta») y Juan Manuel Mantecón (canción original, «Taranta», con Rocío Márquez).</span>"
   ],
   "seo": [
    "premios-carmen-2027-alcalarenos-nominados",
    "Premios Carmen 2027: cuatro alcalareños nominados",
    "Nacho La Casa, Miguel Rivera, Antuán Mejías y Juan Manuel Mantecón, de Alcalá de Guadaíra, optan a los VI Premios Carmen, que se entregan el 30 de enero.",
    [
     "Premios Carmen",
     "Academia de Cine de Andalucía",
     "Nacho La Casa",
     "Miguel Rivera",
     "Antuán Mejías",
     "Juan Manuel Mantecón",
     "cine andaluz"
    ]
   ]
  },
  {
   "id": "arte-ikigai-exposicion-casa-cultura-ocho-artistas-10-enero",
   "sec": "cultura",
   "kicker": "Exposiciones",
   "iso": "2026-12-12",
   "hora": "22:01",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "src": "Ayuntamiento de Alcalá de Guadaíra",
   "fuente_url": "https://www.alcaladeguadaira.es/noticias/10074/la-casa-de-la-cultura-acoge-la-exposicion-colectiva-arte-ikigai-con-obras-de-ocho-artistas",
   "title": "La Casa de la Cultura de Alcalá expone «Arte Ikigai», con obras de ocho artistas, hasta el 10 de enero",
   "sub": "La muestra colectiva abre todos los días en horario de mañana y tarde, con cambios en Nochebuena, Nochevieja, Navidad, Año Nuevo y Reyes",
   "caption": "Asistentes a la inauguración de «Arte Ikigai» observan las obras colgadas en la sala 1 de la Casa de la Cultura de Alcalá.",
   "foto": "arte-ikigai-casa-cultura-of.jpg",
   "fotocredito": "Ayuntamiento de Alcalá de Guadaíra",
   "claves": [
    "La Casa de la Cultura de Alcalá de Guadaíra acoge desde el viernes 11 de diciembre de 2026 la exposición colectiva «Arte Ikigai», en su sala 1.",
    "La muestra reúne obras de ocho artistas y podrá visitarse hasta el domingo 10 de enero de 2027, con entrada libre según el horario municipal.",
    "Abre de lunes a domingo de 11:00 a 14:00 y de 18:00 a 21:00; el 24 y el 31 de diciembre y el 5 de enero solo por la mañana, y cierra el 25 de diciembre y el 1 y el 6 de enero."
   ],
   "body": [
    "La Casa de la Cultura de Alcalá de Guadaíra acoge desde el viernes 11 de diciembre «Arte Ikigai», una exposición colectiva con obras de ocho artistas. La muestra está en la sala 1 y podrá visitarse hasta el domingo 10 de enero de 2027, según ha informado el Ayuntamiento.",
    "Los artistas que participan son Alfonso Baya, Ana Cantalapiedra, Chon Cespedosa, Pepe Chazeta, Anónimo de la Piedra, Cris Garmendia, Mariángeles Parrilla y Rosae Román. Baya es, además, uno de los promotores de la exposición.",
    "La inauguración fue el viernes a las 19:00. Asistieron el delegado de Cultura, Patrimonio y Museos, Christopher Rivas, y varios de los autores, y un músico acompañó el acto con música tradicional. El Ayuntamiento no ha detallado la técnica ni el número de piezas expuestas.",
    "Rivas defendió en la inauguración el papel de los espacios municipales para mostrar el trabajo de los creadores. «Queremos que nuestros espacios culturales estén vivos, que sean lugares abiertos a la participación y que permitan a los artistas mostrar su trabajo y conectar con el público», afirmó el delegado.",
    "«Arte Ikigai» toma el relevo en la Casa de la Cultura de <a href='#paseo-matematico-al-andalus-dia-bandera-alba-molina'>«Paseo matemático al-Ándalus»</a>, la muestra de la Fundación Descubre que se pudo ver hasta el 8 de diciembre. Llega en plena programación navideña de la Delegación de Cultura, que incluye <a href='#zambomba-flamenca-aguila-big-band-plazuela-ciudad-cuentos-harinera'>una jornada infantil con espectáculo de luces en la Harinera</a> el domingo 20 de diciembre.",
    "<span class='howto'>«Arte Ikigai». Casa de la Cultura de Alcalá de Guadaíra, sala 1. Hasta el 10 de enero de 2027. Horario: de lunes a domingo, de 11:00 a 14:00 y de 18:00 a 21:00. El 24 y el 31 de diciembre y el 5 de enero, solo de 11:00 a 14:00. Cerrada el 25 de diciembre y el 1 y el 6 de enero.</span>"
   ],
   "seo": [
    "arte-ikigai-exposicion-casa-cultura-alcala",
    "«Arte Ikigai»: exposición en la Casa de la Cultura de Alcalá",
    "La Casa de la Cultura de Alcalá de Guadaíra muestra «Arte Ikigai», con obras de ocho artistas, hasta el 10 de enero de 2027. Horarios y días de cierre.",
    [
     "Arte Ikigai",
     "Casa de la Cultura",
     "exposición colectiva",
     "Christopher Rivas",
     "Alfonso Baya",
     "Navidad en Alcalá"
    ]
   ]
  },
  {
   "id": "cabalgata-cuento-los-ninos-de-oro-30-edicion-4000-ejemplares",
   "sec": "cultura",
   "kicker": "Navidad",
   "iso": "2026-12-12",
   "hora": "07:15",
   "src": "Ayuntamiento de Alcalá de Guadaíra",
   "fuente_url": "https://www.alcaladeguadaira.es/noticias/10071/la-cabalgata-de-alcala-presenta-",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "La Cabalgata de Alcalá presenta «Los niños de oro», su cuento número 30, que llegará a más de 4.000 niños",
   "sub": "Las autoras, Aurora Boge Rojas y Dania García-Donas Márquez, firmaron ejemplares en la sede del Consejo de Hermandades al terminar el acto",
   "caption": "Autoridades, autoras, ilustradoras y miembros de la Cabalgata con ejemplares de «Los niños de oro» en el escenario del Teatro Gutiérrez de Alba.",
   "foto": "cuento-los-ninos-de-oro-presentacion-30-edicion-of.jpg",
   "fotocredito": "Ayuntamiento de Alcalá de Guadaíra",
   "claves": [
    "La Cabalgata de Reyes Magos de Alcalá de Guadaíra presentó el jueves 10 de diciembre de 2026 su cuento infantil «Los niños de oro» en el Teatro Gutiérrez de Alba.",
    "Es la 30.ª edición del cuento anual de la Cabalgata, que reparte más de 4.000 ejemplares entre los niños de Alcalá, según el Ayuntamiento.",
    "El texto es de Aurora Boge Rojas y Dania García-Donas Márquez, y las ilustraciones, de Macarena Boge Rojas y Lola García-Donas Márquez.",
    "Tras la presentación, las autoras firmaron ejemplares en la sede del Consejo de Hermandades y Cofradías, en la calle Nuestra Señora del Águila."
   ],
   "body": [
    "La Cabalgata de Reyes Magos de Alcalá de Guadaíra presentó el jueves 10 de diciembre en el Teatro Gutiérrez de Alba «Los niños de oro», el cuento infantil que publica cada Navidad. Es la trigésima edición de esta publicación, que reparte más de 4.000 ejemplares entre los niños de la ciudad, según ha informado el Ayuntamiento.",
    "El cuento lo han escrito Aurora Boge Rojas y Dania García-Donas Márquez, y lo han ilustrado Macarena Boge Rojas y Lola García-Donas Márquez. Las cuatro participaron en el acto junto al presidente de la Cabalgata, Carlos García Gandul, la portavoz del gobierno municipal, Ángeles Ballesteros, y varios concejales.",
    "La Escolanía de María Santísima de la Trinidad cantó villancicos durante la presentación, que <a href='#cuento-los-ninos-de-oro-cabalgata-presentacion-teatro-gutierrez-alba'>la Cabalgata había anunciado</a> con entrada libre hasta completar el aforo.",
    "## Más de 4.000 ejemplares para los niños de Alcalá",
    "Ballesteros destacó que la iniciativa acerca la lectura y la imaginación a los niños y les une a las tradiciones de la ciudad, según la nota municipal. La portavoz defendió también el papel de los cuentos frente a las pantallas para estimular el pensamiento crítico y transmitir valores.",
    "Al terminar el acto, las autoras firmaron ejemplares en la sede del Consejo de Hermandades y Cofradías, en la calle Nuestra Señora del Águila, 30, según ha publicado el Consejo en su web. El Ayuntamiento no ha detallado cómo se distribuye el cuento entre los niños ni si se puede adquirir.",
    "El cuento forma parte de la actividad de la Cabalgata fuera del desfile. La asociación construye en su taller <a href='#cabalgata-reyes-2027-construccion-carrozas-taller-grinch'>más de una docena de carrozas nuevas</a> para la tarde del 5 de enero de 2027, cuyo cartel firma <a href='#cartel-cabalgata-reyes-2027-mariano-fernandez-goncer'>Mariano Fernández Goncer</a>. Mantiene además abierto su Nacimiento en dos locales de la calle Mairena, uno tradicional en el número 27 y otro de Playmobil en el número 36.",
    "<span class='howto'>Cabalgata de Reyes Magos de Alcalá: salida el martes 5 de enero de 2027. Nacimiento de la Cabalgata: calle Mairena, 27 (tradicional) y 36 (Playmobil).</span>"
   ],
   "seo": [
    "cabalgata-alcala-cuento-los-ninos-de-oro-30-edicion",
    "«Los niños de oro», el cuento 30 de la Cabalgata de Alcalá",
    "La Cabalgata de Reyes de Alcalá de Guadaíra presentó en el Teatro Gutiérrez de Alba su cuento número 30, «Los niños de oro», con más de 4.000 ejemplares.",
    [
     "Cabalgata de Reyes Magos de Alcalá",
     "Los niños de oro",
     "Teatro Gutiérrez de Alba",
     "Consejo de Hermandades y Cofradías",
     "cuento infantil",
     "Navidad 2026"
    ]
   ]
  },
  {
   "id": "san-mateo-cartero-real-v-zambomba-navidena-12-diciembre",
   "sec": "hermandades",
   "kicker": "Navidad",
   "iso": "2026-12-12",
   "hora": "07:15",
   "src": "Hermandad de San Mateo (Facebook)",
   "fuente_url": "https://www.facebook.com/HdadSanMateo/posts/1629426649225029",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "La Hermandad de San Mateo saca hoy al Cartero Real por el barrio y celebra su V Zambomba Navideña",
   "sub": "El Cartero Real sale a las 11:30 y la zambomba, con ambigú y potaje, empieza a las 14:00 en la puerta de la casa de hermandad",
   "caption": "Cartel del Cartero Real y la V Zambomba Navideña de la Hermandad de San Mateo de Alcalá de Guadaíra.",
   "foto": "cartero-real-zambomba-san-mateo-cartel-of.jpg",
   "encuadre": "contain",
   "fotocredito": "Facebook de la Hermandad de San Mateo",
   "claves": [
    "La Hermandad de San Mateo de Alcalá de Guadaíra organiza el sábado 12 de diciembre de 2026 la visita del Cartero Real y su V Zambomba Navideña.",
    "El Cartero Real empieza a las 11:30 y recorre las calles del barrio desde las 11:45, según el cartel de la hermandad.",
    "La zambomba es en la puerta de la casa de hermandad desde las 14:00, con ambigú, potaje navideño y actuaciones de El nieto del piñonero, Los Romeritos y Puro Duende."
   ],
   "body": [
    "La Hermandad de San Mateo de Alcalá de Guadaíra celebra este sábado 12 de diciembre la visita del Cartero Real y su V Zambomba Navideña. El Cartero Real empieza a las 11:30 y recorrerá las calles del barrio a partir de las 11:45, según el cartel que ha difundido la hermandad en su perfil de Facebook. El texto de la publicación adelanta la salida a las 12:00.",
    "Al regreso del cortejo abrirá el ambigú, con guisos y tapas, en la puerta de la casa de hermandad. El cartel sitúa el inicio de la zambomba a las 14:00, con ambigú y potaje navideño. Un segundo cartel de la cofradía fija las actuaciones a partir de las 15:30.",
    "Actuarán El nieto del piñonero, Los Romeritos y Puro Duende, según la publicación de la hermandad. La cofradía, que tiene como titular a San Mateo Apóstol y Evangelista, patrón de Alcalá, invita a los vecinos a «disfrutar de la Navidad» con ella.",
    "## Un sábado de carteros reales",
    "La de San Mateo es una de las citas navideñas de hermandades y entidades del fin de semana. La Cabalgata ReyeSilos presenta el mismo sábado sus carrozas de 2027 desde las 13:30 en su sede, con visita del Cartero Real de 14:00 a 15:30, como recogió El Panadero en <a href='#belenes-zambombas-cartero-real-hermandades-entidades-8-15-diciembre'>su agenda de belenes y zambombas</a>.",
    "A las 12:00, la Cabalgata de Alcalá ofrece en la calle Antonio Guerra Ojeda la obra infantil «Cazadores de Tesoros», de Teatro Divertido, con entrada gratuita. Desde el viernes 11 se puede visitar también <a href='#nacimiento-consejo-hermandades-sede-calle-aguila-horario'>el Nacimiento del Consejo de Hermandades</a>, en la calle Nuestra Señora del Águila.",
    "<span class='howto'>Cartero Real de San Mateo: sábado 12 de diciembre, desde las 11:30; recorrido por el barrio desde las 11:45. V Zambomba Navideña: puerta de la casa de hermandad, desde las 14:00 (actuaciones desde las 15:30), con ambigú y potaje navideño.</span>"
   ],
   "seo": [
    "cartero-real-zambomba-navidena-hermandad-san-mateo-alcala",
    "Cartero Real y zambomba de San Mateo en Alcalá",
    "La Hermandad de San Mateo de Alcalá de Guadaíra saca el sábado 12 al Cartero Real desde las 11:30 y celebra su V Zambomba Navideña desde las 14:00.",
    [
     "Hermandad de San Mateo",
     "Cartero Real",
     "zambomba navideña",
     "Los Romeritos",
     "Puro Duende",
     "Navidad 2026"
    ]
   ]
  },
  {
   "id": "nacimiento-consejo-hermandades-sede-calle-aguila-horario",
   "sec": "hermandades",
   "kicker": "Belenes",
   "iso": "2026-12-12",
   "hora": "07:15",
   "src": "Consejo de Hermandades y Cofradías de Alcalá",
   "fuente_url": "https://www.consejohermandadesalcala.es/2026/12/11/abre-el-nacimiento-del-consejo/",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "El Consejo de Hermandades de Alcalá abre su Nacimiento en la calle Nuestra Señora del Águila",
   "sub": "Se puede visitar por las mañanas de 11:30 a 13:30 y por las tardes de 18:00 a 20:00, con cierres en varios días de diciembre y enero",
   "caption": "Nacimiento instalado en la sede del Consejo de Hermandades y Cofradías de Alcalá de Guadaíra, en la calle Nuestra Señora del Águila.",
   "foto": "nacimiento-consejo-hermandades-sede-aguila-of.jpg",
   "fotocredito": "Consejo de Hermandades y Cofradías de Alcalá de Guadaíra",
   "claves": [
    "El Consejo de Hermandades y Cofradías de Alcalá de Guadaíra abrió el viernes 11 de diciembre de 2026 el Nacimiento de su sede, en la calle Nuestra Señora del Águila, 30.",
    "El horario es de 11:30 a 13:30 por las mañanas y de 18:00 a 20:00 por las tardes.",
    "Cierra las mañanas del 14 al 18 y del 21 al 23 de diciembre, las tardes de los domingos, del 24 y del 31, y los días 25 de diciembre y 1 de enero."
   ],
   "body": [
    "El Consejo de Hermandades y Cofradías de Alcalá de Guadaíra abrió el viernes 11 de diciembre el Nacimiento instalado en su sede, en la calle Nuestra Señora del Águila, 30. Se podrá visitar durante las fiestas navideñas, según ha anunciado el Consejo en su web y en su perfil de Facebook.",
    "El horario de visita es de 11:30 a 13:30 por las mañanas y de 18:00 a 20:00 por las tardes. El Consejo no ha indicado la fecha de cierre del belén ni si la entrada tiene coste.",
    "Hay días sin visitas. El Nacimiento permanecerá cerrado por las mañanas del 14 al 18 de diciembre y del 21 al 23 de diciembre. Tampoco abrirá las tardes de los domingos ni las del 24 y el 31 de diciembre. Los días 25 de diciembre y 1 de enero estará cerrado todo el día.",
    "Las imágenes difundidas por el Consejo muestran un belén con construcciones de piedra, el Misterio y figuras de pastores y animales repartidas por la escena.",
    "## Otros belenes abiertos en Alcalá",
    "La sede del Consejo acogió el jueves 10 la firma de ejemplares de <a href='#cabalgata-cuento-los-ninos-de-oro-30-edicion-4000-ejemplares'>«Los niños de oro», el cuento de la Cabalgata</a>. El Consejo presentó además este mes su felicitación navideña, una pintura de <a href='#consejo-felicitacion-navidad-miguel-caiceo-tortas-foro-formacion'>Miguel Caiceo</a>.",
    "El del Consejo se suma a otros nacimientos ya abiertos en la ciudad. <a href='#belen-ayuntamiento-abierto-5-enero-certamen-nacimientos-cabalgata'>El belén del Ayuntamiento</a> se visita gratis de lunes a viernes, de 10:00 a 14:00, hasta el 5 de enero. La Cabalgata de Reyes tiene el suyo en la calle Mairena, y las hermandades del Rosario y del Dulce Nombre abrieron los suyos el 8 de diciembre, como recogió <a href='#belenes-zambombas-cartero-real-hermandades-entidades-8-15-diciembre'>la agenda de belenes de El Panadero</a>.",
    "<span class='howto'>Nacimiento del Consejo de Hermandades: calle Nuestra Señora del Águila, 30. Mañanas, de 11:30 a 13:30; tardes, de 18:00 a 20:00. Cerrado las mañanas del 14 al 18 y del 21 al 23 de diciembre, las tardes de los domingos, del 24 y del 31, y los días 25 de diciembre y 1 de enero.</span>"
   ],
   "seo": [
    "nacimiento-consejo-hermandades-alcala-horario",
    "Nacimiento del Consejo de Hermandades de Alcalá: horario",
    "El Consejo de Hermandades de Alcalá de Guadaíra abre su Nacimiento en la calle Nuestra Señora del Águila, 30: de 11:30 a 13:30 y de 18:00 a 20:00.",
    [
     "Consejo de Hermandades y Cofradías de Alcalá",
     "belenes",
     "Nacimiento",
     "calle Nuestra Señora del Águila",
     "Navidad 2026"
    ]
   ]
  },
  {
   "id": "aecc-alcala-mesa-informativa-calle-mairena-cancer",
   "sec": "alcala",
   "kicker": "Salud",
   "iso": "2026-12-12",
   "hora": "07:15",
   "src": "Ayuntamiento de Alcalá de Guadaíra (Facebook)",
   "fuente_url": "https://www.facebook.com/aytoguadaira/posts/pfbid022UXK3qr2cuaZYg7HRzxKQ7pdK68GkhcWcfRKPKjnh4znGTCpzaEVZwt1PgvgU3zJl",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "La Asociación Española Contra el Cáncer instala una mesa informativa en la calle Mairena de Alcalá",
   "sub": "Las delegadas de Salud, Lidia Ballesteros, y de Igualdad, Abril Castillo, acompañaron a las voluntarias de la junta local",
   "caption": "Voluntarias de la Asociación Española Contra el Cáncer de Alcalá de Guadaíra junto a su mesa informativa en la calle Mairena.",
   "foto": "aecc-mesa-informativa-calle-mairena-of.jpg",
   "fotocredito": "Facebook del Ayuntamiento de Alcalá de Guadaíra",
   "claves": [
    "La Asociación Española Contra el Cáncer (AECC) de Alcalá de Guadaíra instaló el viernes 11 de diciembre de 2026 una mesa informativa en la calle Mairena.",
    "La delegada de Salud, Lidia Ballesteros, y la de Igualdad, Abril Castillo, visitaron la mesa, según el Ayuntamiento.",
    "La AECC de Alcalá tiene su sede en el edificio de Servicios Sociales."
   ],
   "body": [
    "La Asociación Española Contra el Cáncer (AECC) de Alcalá de Guadaíra instaló el viernes 11 de diciembre una mesa informativa en la calle Mairena para dar a conocer su labor entre los vecinos. Lo ha informado el Ayuntamiento en sus redes sociales.",
    "La delegada municipal de Salud, Lidia Ballesteros, y la de Igualdad, Abril Castillo, acompañaron por la mañana a las voluntarias de la asociación. Según el Ayuntamiento, las dos delegadas destacaron la importancia de la investigación en la prevención del cáncer y en la lucha contra la enfermedad, y el valor del trabajo en común entre administración y asociaciones.",
    "Ballesteros animó a los vecinos a conocer la asociación y a colaborar en sus proyectos. La AECC de Alcalá tiene su sede en el edificio municipal de Servicios Sociales, según la publicación municipal.",
    "En las fotografías difundidas por el Ayuntamiento aparecen más de una decena de voluntarias con el chaleco verde de la AECC junto a una mesa con folletos y productos de la asociación. La publicación no detalla si la mesa tenía fines de recaudación ni el horario en que estuvo instalada.",
    "<span class='howto'>Asociación Española Contra el Cáncer en Alcalá de Guadaíra: sede en el edificio municipal de Servicios Sociales.</span>"
   ],
   "seo": [
    "aecc-alcala-mesa-informativa-calle-mairena",
    "La AECC informa en la calle Mairena de Alcalá",
    "La Asociación Española Contra el Cáncer de Alcalá de Guadaíra instaló el viernes 11 de diciembre una mesa informativa con voluntarias en la calle Mairena.",
    [
     "Asociación Española Contra el Cáncer",
     "AECC Alcalá",
     "calle Mairena",
     "Lidia Ballesteros",
     "Abril Castillo",
     "cáncer"
    ]
   ]
  },
  {
   "id": "bomberos-concentracion-patio-ayuntamiento-plantilla-pagos",
   "sec": "alcala",
   "kicker": "Bomberos",
   "iso": "2026-12-11",
   "hora": "22:10",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=OsDEzSsc1gg&t=630s",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "Los bomberos de Alcalá se concentran en el Ayuntamiento para pedir más plantilla y el pago de las horas extra",
   "sub": "Aseguran que han perdido entre 20 y 25 plazas en tres años y que el vehículo de altura que llegó hace un año sigue en el taller",
   "caption": "Bomberos de Alcalá de Guadaíra, con pancartas, durante la concentración en el patio del Ayuntamiento.",
   "foto": "bomberos-concentracion-patio-ayuntamiento-tv.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "Los bomberos de Alcalá de Guadaíra se han concentrado en el patio del Ayuntamiento para reclamar al gobierno municipal más efectivos y soluciones laborales.",
    "Según el colectivo, el servicio ha perdido entre 20 y 25 plazas en los últimos tres años y habrá nuevas jubilaciones en 2027 y 2028.",
    "Denuncian que el pago de los servicios extraordinarios ha pasado de cada tres meses a cada seis u ocho meses.",
    "Piden que la oferta de empleo público de 2027 incluya un aumento real de la plantilla."
   ],
   "body": [
    "Los bomberos de Alcalá de Guadaíra se han concentrado en el patio del Ayuntamiento, con pancartas y sus representantes al frente, para reclamar al gobierno municipal más efectivos, avances laborales y administrativos y un calendario para cobrar los servicios extraordinarios, que según denuncian se pagan con retraso.",
    "La principal petición es ampliar la plantilla. «El año que viene hay una serie de jubilaciones y el siguiente también», explicó uno de los portavoces en declaraciones a El Panadero. Según el colectivo, el servicio ha perdido entre 20 y 25 plazas en los últimos tres años y, si no se cubren, en dos años los efectivos serán insuficientes.",
    "Los bomberos sostienen que ya asumen un esfuerzo adicional para cubrir los turnos del parque. Por eso piden que la oferta de empleo público de 2027, que está en negociación, contemple un incremento real del personal. El colectivo ya había expuesto el 19 de noviembre <a href='#bomberos-alcala-denuncian-falta-plantilla-vehiculo-altura'>que pedía llegar al menos a 40 bomberos</a>.",
    "## Horas extra, segunda actividad y reclasificación",
    "Las reivindicaciones incluyen el pago de las horas extraordinarias. Según los portavoces, el acuerdo verbal inicial era abonarlas cada tres meses y ahora se cobran cada seis u ocho meses. Piden un plan de pago centralizado. Sostienen que hacen muchas horas extra precisamente por la falta de personal.",
    "También reclaman que se aplique su reglamento de segunda actividad, ya que consideran que la adaptación vigente no lo cumple, y la reclasificación al grupo C1. Afirman que llevan cuatro años pidiéndola y que el plazo para hacerla termina en abril, por lo que temen que no dé tiempo.",
    "El tercer punto es el vehículo de altura. Según el colectivo, el que recibieron en noviembre de 2025 tenía entre 17 y 18 años y apenas estuvo operativo. «Llegó hace exactamente un año, tuvo 15 días operativo y sigue en el taller», afirmó uno de los portavoces.",
    "Los bomberos defienden que sus demandas afectan también a la capacidad de respuesta de un servicio esencial y piden al gobierno municipal que se siente a negociar.",
    "La Junta de Gobierno Local aprobó en sus últimas sesiones <a href='#junta-gobierno-vial-intermedio-campo-beatas-jubilacion-parcial'>el suministro de herramientas, equipos de protección, comunicaciones y mobiliario para el Servicio de Extinción de Incendios</a>, cuatro contratos que, según el gobierno local, suman más de 200.000 euros."
   ],
   "seo": [
    "bomberos-alcala-concentracion-ayuntamiento-plantilla",
    "Bomberos de Alcalá se concentran en el Ayuntamiento",
    "Los bomberos de Alcalá de Guadaíra piden en el patio del Ayuntamiento más plantilla, el pago de las horas extra y un vehículo de altura que funcione.",
    [
     "Bomberos de Alcalá",
     "Servicio de Extinción de Incendios",
     "oferta de empleo público 2027",
     "horas extraordinarias",
     "vehículo de altura",
     "Ayuntamiento de Alcalá de Guadaíra"
    ]
   ]
  },
  {
   "id": "junta-gobierno-vial-intermedio-campo-beatas-jubilacion-parcial",
   "sec": "alcala",
   "kicker": "Junta de Gobierno",
   "iso": "2026-12-11",
   "hora": "22:10",
   "src": "Ayuntamiento de Alcalá de Guadaíra",
   "fuente_url": "https://www.alcaladeguadaira.es/noticias/10073/el-gobierno-municipal-da-luz-verde-al-proyecto-de-urbanizacion-entre-el-vial-intermedio-y-el-campo-de-las-beatas",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "Alcalá aprueba la urbanización entre el vial intermedio y el Campo de las Beatas, con viviendas y la prolongación hasta el Tierno Galván",
   "sub": "La Junta de Gobierno valida también el acuerdo de jubilación parcial con los sindicatos y las bases para contratar un guarda mantenedor, un psicólogo y personal de administración",
   "caption": "Sesión de trabajo en una sala del Ayuntamiento de Alcalá de Guadaíra.",
   "foto": "junta-gobierno-vial-intermedio-campo-beatas-of.jpg",
   "fotocredito": "Ayuntamiento de Alcalá de Guadaíra",
   "claves": [
    "La Junta de Gobierno de Alcalá de Guadaíra ha aprobado el proyecto de urbanización de la zona entre el vial intermedio y el Campo de las Beatas.",
    "El proyecto prevé parcelas para viviendas plurifamiliares y unifamiliares, usos terciarios, zonas verdes y la continuación del vial intermedio hasta el IES Tierno Galván.",
    "La Junta ha validado el acuerdo de jubilación parcial pactado por unanimidad con los sindicatos.",
    "También ha aprobado las bases para contratar personal laboral fijo: un guarda mantenedor, un psicólogo y un jefe de sección de nóminas y Seguridad Social."
   ],
   "body": [
    "La Junta de Gobierno de Alcalá de Guadaíra ha aprobado el proyecto de urbanización de la zona situada entre el vial intermedio y el Campo de las Beatas, que prevé nuevas parcelas residenciales y la prolongación del vial intermedio hasta el IES Tierno Galván. Lo anunció el viernes 11 de diciembre la teniente de alcaldesa y delegada portavoz, Ángeles Ballesteros.",
    "El proyecto contempla parcelas para viviendas plurifamiliares y unifamiliares y suelo para usos terciarios. Incluye también nuevos viales para conectar la A-392 con la urbanización Campo de las Beatas y El Balcón de los Pintores, además de espacios libres y zonas verdes. Según el Ayuntamiento, uno de sus objetivos es mejorar la conexión de los barrios de la zona sur con el resto de la ciudad.",
    "El Ayuntamiento no ha detallado el número de viviendas, el presupuesto de la urbanización ni el plazo de las obras.",
    "## Jubilación parcial y nuevas plazas",
    "En gestión interna, la Junta ha validado el acuerdo de jubilación parcial de los trabajadores municipales, pactado por unanimidad con los sindicatos. El gobierno local explicó en declaraciones a El Panadero que el acuerdo responde al decreto aprobado por el Gobierno central el 30 de junio, que facilita esta modalidad a quienes cumplen los requisitos de cotización, y que obliga a ampliar plazas en la relación de puestos de trabajo.",
    "La Junta ha aprobado además las bases para contratar personal laboral fijo: un guarda mantenedor, un psicólogo y un jefe de sección de nóminas y Seguridad Social.",
    "## Bomberos, alumbrado y premios",
    "Entre los asuntos de las dos últimas sesiones figuran el suministro de equipos para el Servicio de Extinción de Incendios, cuatro contratos que según el gobierno local suman más de 200.000 euros, y la acometida eléctrica que unificará en el transformador del Centro Deportivo Malasmañanas el suministro del colegio Antonio Machado, el centro de adultos Diamantino García Acosta y el nuevo alumbrado de las calles Malasmañanas y Francisco Calatrava Jurado. Parte de estos acuerdos <a href='#junta-gobierno-molinos-san-juan-realaje-colonias-felinas-merito-academico'>ya se conocieron el 9 de diciembre</a>, como la reparación de los molinos de San Juan y El Realaje.",
    "Según el gobierno local, la convocatoria de los premios al mérito académico reparte 121 premios. De ellos, 99 son de 700 euros para alumnado que pasa de Bachillerato o de un ciclo de grado superior a un grado universitario.",
    "La Junta ha aprobado también la renovación de los juegos infantiles de la calle Escultora La Roldana, una petición vecinal según el Ayuntamiento, y ha dado cuenta de sanciones por vandalismo, por incumplir las normas de limpieza y residuos y por infracciones de bienestar animal."
   ],
   "seo": [
    "urbanizacion-vial-intermedio-campo-beatas-alcala",
    "Vial intermedio y Campo de las Beatas: urbanización",
    "Alcalá aprueba la urbanización entre el vial intermedio y el Campo de las Beatas, con viviendas, y el acuerdo de jubilación parcial con los sindicatos.",
    [
     "Junta de Gobierno Local",
     "Campo de las Beatas",
     "vial intermedio",
     "IES Tierno Galván",
     "Ángeles Ballesteros",
     "jubilación parcial",
     "empleo público"
    ]
   ]
  },
  {
   "id": "plan-identidad-alcala-christopher-rivas-15367-euros",
   "sec": "cultura",
   "kicker": "Patrimonio",
   "iso": "2026-12-11",
   "hora": "22:10",
   "src": "Ayuntamiento de Alcalá de Guadaíra",
   "fuente_url": "https://www.alcaladeguadaira.es/noticias/10070/alcala-contara-con-un-plan-de-identidad-que-permitira-conocer-y-difundir-sus-valores-culturales-historicos-y-naturales",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "Alcalá redacta un Plan de Identidad de 15.367 euros para orientar su política de cultura y patrimonio",
   "sub": "La primera fase, una consulta sobre cómo perciben los vecinos su identidad y su patrimonio, ya está terminada",
   "caption": "El delegado del Área de Identidad, Christopher Rivas, junto a la presentación del Plan de Identidad de Alcalá de Guadaíra.",
   "foto": "plan-identidad-christopher-rivas-of.jpg",
   "fotocredito": "Ayuntamiento de Alcalá de Guadaíra",
   "claves": [
    "El Ayuntamiento de Alcalá de Guadaíra está elaborando un Plan de Identidad con una inversión de 15.367 euros, IVA incluido, y un plazo de cuatro meses.",
    "La primera fase, un estudio de cómo perciben los alcalareños su identidad cultural y su patrimonio, ya se ha completado.",
    "El plan se centrará en cuatro áreas: cultura, patrimonio, identidad y gestión municipal.",
    "Lo dirige el Área de Identidad, cuyo delegado es Christopher Rivas."
   ],
   "body": [
    "El Ayuntamiento de Alcalá de Guadaíra elabora un Plan de Identidad, con una inversión de 15.367 euros, IVA incluido, para orientar sus decisiones en cultura, patrimonio y turismo. Lo ha explicado el delegado del Área de Identidad, Christopher Rivas, que ha informado de que la primera fase del trabajo ya está terminada.",
    "Según Rivas, el plan se prepara desde 2025 y forma parte del acuerdo de gobierno municipal. Parte de un estudio sobre cómo perciben los alcalareños su identidad cultural, qué vínculo sienten con la ciudad, cómo valoran su patrimonio y qué demandan. Esas conclusiones, afirma el delegado, servirán para diseñar las políticas sobre historia local, patrimonio monumental y turístico y programación cultural.",
    "## Cuatro áreas de trabajo",
    "El documento se organizará en cuatro áreas. En cultura, servirá para orientar la programación y llegar a nuevos públicos. En patrimonio, para fijar prioridades de conservación, difusión y puesta en valor. En identidad, para reforzar el vínculo con la ciudad y transmitir su cultura a los nuevos vecinos. En gestión municipal, para definir actuaciones y prioridades según las necesidades detectadas.",
    "«Alcalá crece, cambia, incorpora nuevos vecinos y nuevas generaciones. Necesitamos saber qué elementos nos identifican, qué valoramos, qué debemos preservar y qué tenemos que mejorar», sostiene Rivas, que defiende que el plan permitirá orientar los recursos «hacia las necesidades reales de la ciudad».",
    "Completada la consulta, la siguiente fase es redactar el plan y definir las líneas estratégicas de las futuras actuaciones. El contrato completo tiene un plazo de ejecución de cuatro meses.",
    "El Ayuntamiento no ha informado de qué empresa realiza el trabajo, cuántas personas participaron en la consulta ni cuándo se presentará el documento final.",
    "El Área de Identidad agrupa cultura, patrimonio y museo. Entre sus proyectos pendientes está <a href='#museo-ampliacion-nueva-licitacion-1159331-euros'>la ampliación del Museo de Alcalá</a>, que el Ayuntamiento volvió a licitar este mes por 1,16 millones de euros."
   ],
   "seo": [
    "plan-identidad-alcala-cultura-patrimonio",
    "Plan de Identidad de Alcalá: 15.367 euros",
    "Alcalá de Guadaíra redacta un Plan de Identidad de 15.367 euros y cuatro meses para orientar sus políticas de cultura, patrimonio y turismo.",
    [
     "Plan de Identidad",
     "Christopher Rivas",
     "Área de Identidad",
     "patrimonio de Alcalá",
     "política cultural",
     "Ayuntamiento de Alcalá de Guadaíra"
    ]
   ]
  },
  {
   "id": "vox-pedro-navarro-endesa-poligono-la-red-57-millones",
   "sec": "politica",
   "kicker": "Polígonos",
   "iso": "2026-12-11",
   "hora": "22:10",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=OsDEzSsc1gg&t=840s",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "Vox critica que la mejora eléctrica de 5,7 millones en el polígono La Red se anunciara sin el Ayuntamiento",
   "sub": "Pedro Navarro sostiene que el anuncio de Endesa y la Confederación de Empresarios evidencia la falta de mantenimiento de las zonas industriales",
   "caption": "Naves y tendido eléctrico junto a una carretera en el entorno del polígono La Red.",
   "foto": "vox-poligono-la-red-endesa-tv.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "El portavoz de Vox en Alcalá de Guadaíra, Pedro Navarro, ha cuestionado al gobierno municipal tras el anuncio de una inversión de 5,7 millones de euros para modernizar la red eléctrica del polígono La Red.",
    "La actuación la impulsan la distribuidora de Endesa y la Confederación de Empresarios de Sevilla, y prevé estudios posteriores para los polígonos San Nicolás y Polysol.",
    "Vox sostiene que el proyecto se planteó sin contar con la alcaldesa ni con el Ayuntamiento.",
    "El partido reclama más implicación municipal en el mantenimiento y la seguridad de los polígonos."
   ],
   "body": [
    "El portavoz de Vox en Alcalá de Guadaíra, Pedro Navarro, ha cuestionado la actuación del gobierno municipal tras el anuncio de una inversión de 5,7 millones de euros para modernizar la red eléctrica del polígono industrial La Red, impulsada por la distribuidora de Endesa y la Confederación de Empresarios de Sevilla.",
    "Según la información difundida, el proyecto se centra en La Red y prevé estudios posteriores para los polígonos San Nicolás y Polysol. Navarro sostiene que las actuaciones se plantearon sin contar con la alcaldesa, Ana Isabel Jiménez, ni con el Ayuntamiento.",
    "Para Vox, el anuncio pone de manifiesto la falta de mantenimiento y de atención municipal que, a su juicio, sufren las zonas industriales de la ciudad. El portavoz criticó también los planes que el gobierno local anunció en su día para atajar los cortes de suministro eléctrico que afectan a vecinos y empresas.",
    "Navarro afirma que las reuniones y los planes municipales no se han traducido en soluciones suficientes y acusa a la alcaldesa de haber generado expectativas que, según su valoración, no se han cumplido.",
    "La formación reclama al Ayuntamiento una mayor implicación en el mantenimiento y la seguridad de los polígonos industriales y medidas para mejorar sus infraestructuras.",
    "Los cortes de luz han sido un asunto recurrente en el debate municipal este otoño. El PP también llevó a finales de noviembre <a href='#pp-tribuna-tranvia-vive-bomberos-apagones-san-rafael'>los apagones en San Rafael</a> entre sus críticas al gobierno local."
   ],
   "seo": [
    "vox-poligono-la-red-endesa-red-electrica",
    "Vox y la red eléctrica del polígono La Red",
    "Vox critica que la inversión de 5,7 millones de Endesa y la CES en la red eléctrica del polígono La Red de Alcalá se anunciara sin el Ayuntamiento.",
    [
     "Vox Alcalá",
     "Pedro Navarro",
     "polígono La Red",
     "Endesa",
     "Confederación de Empresarios de Sevilla",
     "cortes de luz"
    ]
   ]
  },
  {
   "id": "supersabado-vacunacion-gripe-covid-centro-comercial-los-alcores-12-diciembre",
   "sec": "alcala",
   "kicker": "Salud",
   "iso": "2026-12-11",
   "hora": "22:10",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=OsDEzSsc1gg&t=935s",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "El centro comercial Los Alcores abre el sábado 12 un punto de vacunación sin cita contra la gripe y la covid",
   "sub": "El dispositivo de la Junta funcionará de 11:00 a 19:00 dentro del segundo supersábado de vacunación de la campaña",
   "caption": "Viales de vacuna en una línea de envasado.",
   "foto": "vacunacion-supersabado-los-alcores-tv.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "El centro comercial Los Alcores, en Alcalá de Guadaíra, acoge el sábado 12 de diciembre un punto extraordinario de vacunación contra la gripe y la covid.",
    "Funcionará de 11:00 a 19:00 y no hace falta cita previa.",
    "Forma parte del segundo supersábado de vacunación de la campaña, impulsado por la Junta de Andalucía.",
    "Está dirigido a los grupos incluidos en las recomendaciones oficiales, como mayores, enfermos crónicos, embarazadas y profesionales sanitarios."
   ],
   "body": [
    "El centro comercial Los Alcores, en Alcalá de Guadaíra, acoge el sábado 12 de diciembre un punto extraordinario de vacunación contra la gripe y la covid-19. Funcionará de 11:00 a 19:00, sin cita previa, y permitirá también detectar otras vacunas pendientes entre quienes acudan.",
    "La iniciativa es de la Junta de Andalucía y forma parte del segundo supersábado de vacunación de la campaña de este invierno. El objetivo es facilitar la inmunización en los meses en que más circulan los virus respiratorios.",
    "La jornada está pensada sobre todo para los grupos incluidos en las recomendaciones oficiales de vacunación: personas mayores, pacientes con determinadas enfermedades crónicas, embarazadas y profesionales sanitarios y sociosanitarios.",
    "Además de la vacuna de la gripe y la de la covid, el personal revisará si las personas que se acerquen tienen alguna otra vacuna pendiente según su edad o su situación de salud.",
    "<span class='howto'>Cuándo: sábado 12 de diciembre, de 11:00 a 19:00. Dónde: centro comercial Los Alcores, Alcalá de Guadaíra. Cita: no es necesaria. Vacunas: gripe y covid-19; también se revisan otras vacunas pendientes. Para quién: mayores, enfermos crónicos, embarazadas, profesionales sanitarios y sociosanitarios y demás grupos recomendados.</span>"
   ],
   "seo": [
    "vacunacion-gripe-covid-los-alcores-sin-cita",
    "Vacunación sin cita en Los Alcores el sábado 12",
    "El centro comercial Los Alcores de Alcalá de Guadaíra vacuna sin cita contra la gripe y la covid el sábado 12 de diciembre, de 11:00 a 19:00.",
    [
     "vacunación",
     "gripe",
     "covid-19",
     "centro comercial Los Alcores",
     "Junta de Andalucía",
     "supersábado"
    ]
   ]
  },
  {
   "id": "club-natacion-alcala-cuatro-medallas-andalucia-infantil-junior-invierno",
   "sec": "deportes",
   "kicker": "Natación",
   "iso": "2026-12-11",
   "hora": "22:10",
   "src": "Alcalá+Deporte",
   "fuente_url": "https://www.alcalamasdeporte.com/noticias/8462/el-club-natacion-alcala-comienza-el-campeonato-de-andalucia-infantil-y-junior-de-invierno-con-cuatro-medallas",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "El Club Natación Alcalá suma ocho medallas en el Campeonato de Andalucía infantil y júnior de invierno",
   "sub": "Tras dos oros y dos platas en la primera jornada, el club añade un oro, una plata y dos bronces, uno de ellos en relevos",
   "caption": "Nadadores y técnicos del Club Natación Alcalá, con la pancarta del club, junto a la piscina del campeonato.",
   "foto": "club-natacion-alcala-campeonato-andalucia-invierno-of.jpg",
   "fotocredito": "Alcalá+Deporte",
   "claves": [
    "El Club Natación Alcalá ha ganado ocho medallas en el Campeonato de Andalucía Infantil y Júnior de Invierno: tres oros, tres platas y dos bronces.",
    "En la primera jornada, Alejandro fue oro en 50 metros mariposa infantil y Fernando, oro en 200 metros libres júnior; Paulina y el relevo infantil masculino lograron la plata.",
    "En la segunda, Alejandro ganó el 100 mariposa infantil, Paulina fue plata en 50 espalda júnior, Fernando bronce en 100 mariposa júnior y el relevo 4x200 libres júnior femenino, bronce."
   ],
   "body": [
    "El Club Natación Alcalá (CNA) de Alcalá de Guadaíra suma ocho medallas en el Campeonato de Andalucía Infantil y Júnior de Invierno: tres oros, tres platas y dos bronces, según ha informado Alcalá+Deporte, el portal deportivo del Ayuntamiento.",
    "Los oros fueron para Alejandro, en los 50 metros mariposa de categoría infantil, y para Fernando, en los 200 metros libres de categoría júnior. Paulina consiguió la plata en los 200 metros espalda júnior, y el equipo de relevos infantil masculino fue segundo en el 4x100 metros estilos.",
    "En la segunda jornada, Alejandro volvió a ganar, esta vez los 100 metros mariposa infantil. Paulina fue plata en los 50 metros espalda júnior y Fernando, bronce en los 100 metros mariposa júnior. El relevo 4x200 metros libres júnior femenino, con Paulina, Clara, Ana y Mari Luz, se colgó el bronce, <a href='https://www.alcalamasdeporte.com/noticias/8464/el-club-natacion-alcala-suma-cuatro-nuevas-medallas-en-el-campeonato-de-andalucia-infantil-y-junior-de-invierno'>según la nota de Alcalá+Deporte del 13 de diciembre</a>.",
    "El campeonato autonómico de invierno reúne a los nadadores de categorías infantil y júnior de los clubes andaluces.",
    "La Delegación de Deportes del Ayuntamiento ha felicitado al club y a sus nadadores por los resultados.",
    "El club presentó a comienzos de diciembre <a href='#club-natacion-alcala-nueva-equipacion-temporada-2026-2027'>su nueva equipación para la temporada 2026/2027</a>, en un acto en la Casa de la Juventud en el que reconoció los resultados de sus nadadores. Esta semana mantiene también <a href='#club-natacion-alcala-recogida-solidaria-ropero-socorro'>una recogida solidaria de productos infantiles para el Ropero del Socorro</a>.",
    "Alcalá+Deporte no ha detallado la sede del campeonato ni el número de nadadores del club inscritos."
   ],
   "seo": [
    "club-natacion-alcala-medallas-andaluz-invierno",
    "Club Natación Alcalá: ocho medallas en el Andaluz",
    "El Club Natación Alcalá suma ocho medallas, tres oros, tres platas y dos bronces, en el Campeonato de Andalucía Infantil y Júnior de Invierno de natación.",
    [
     "Club Natación Alcalá",
     "natación",
     "Campeonato de Andalucía Infantil y Júnior",
     "Alcalá+Deporte",
     "deporte base"
    ]
   ],
   "actualizada": "2026-12-13T22:15"
  },
  {
   "id": "centro-civico-medina-de-haro-inaugurado-distrito-este-juegos-tradicionales",
   "sec": "alcala",
   "kicker": "Distrito Este",
   "iso": "2026-12-11",
   "hora": "11:42",
   "src": "Ayuntamiento de Alcalá de Guadaíra",
   "fuente_url": "https://www.alcaladeguadaira.es/noticias/10069/el-centro-civico-medina-de-haro-abre-sus-puertas-tras-las-obras-de-reforma-integral-para-convertirse-en-el-eje-dinamizador-de-la-zona-este-de-la-ciudad",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "Abre el Centro Cívico Medina de Haro, con cinco aulas, oficina de registro y servicios sociales para el Distrito Este",
   "sub": "El antiguo colegio Reina Fabiola estrena ascensor, placas solares y una zona de juegos tradicionales en el solar contiguo a la plaza",
   "caption": "La alcaldesa, Ana Isabel Jiménez, junto a vecinos y miembros del gobierno municipal en la inauguración del Centro Cívico Medina de Haro.",
   "foto": "medina-de-haro-inauguracion-vecinos-of.jpg",
   "fotocredito": "Ayuntamiento de Alcalá de Guadaíra",
   "claves": [
    "El Ayuntamiento de Alcalá de Guadaíra inauguró el jueves 10 de diciembre de 2026 el Centro Cívico Medina de Haro, en la avenida Santa Lucía.",
    "El edificio tiene cinco aulas, un espacio de informática, salas de usos múltiples y de reuniones, despachos, cafetería y un ascensor que antes no existía.",
    "Según el Ayuntamiento, la reforma reduce más de un 30 % el consumo de energía primaria no renovable del edificio.",
    "Junto a la plaza se ha abierto una zona de juegos tradicionales pintados en el suelo, como el teje."
   ],
   "body": [
    "El Ayuntamiento de Alcalá de Guadaíra abrió el jueves 10 de diciembre el Centro Cívico Medina de Haro, en la avenida Santa Lucía, tras su reforma integral. El edificio, que fue el colegio Reina Fabiola y después sede de distrito, será el centro de servicios y actividades del Distrito Este.",
    "La reforma ha supuesto una inversión de 1,9 millones de euros, de los que más de 800.000 proceden de los fondos europeos Next Generation, según la información recogida por El Panadero en la inauguración. Las obras han modernizado el edificio, han mejorado su accesibilidad y han incorporado medidas de eficiencia energética.",
    "La alcaldesa, Ana Isabel Jiménez, presidió la inauguración junto a miembros del gobierno municipal, vecinos y representantes de asociaciones, en una tarde con talleres infantiles y música. Según Jiménez, «con esta apertura completamos la red de distritos de nuestra ciudad». La fecha se había anunciado a principios de mes, como <a href='#medina-de-haro-10-diciembre-malas-mananas-8-diciembre-ronda-sur'>contó El Panadero</a>.",
    "## Qué tiene el edificio",
    "El centro cuenta con cinco aulas, un espacio para equipos informáticos, salas de usos múltiples y de reuniones, recepción, despachos, aseos, almacenes y una zona de bar cafetería. Todo el edificio es accesible e incorpora un ascensor a la planta alta, que antes no tenía.",
    "La concejala de Participación Ciudadana y responsable del Distrito Este, Teresa García, explicó en declaraciones a El Panadero que el centro tendrá una oficina de atención a la ciudadanía en la que los vecinos podrán registrar documentación, y dos despachos de Servicios Sociales con trabajadores sociales para la población del distrito. El Ayuntamiento <a href='#medina-de-haro-mobiliario-equipamiento-adjudicado'>adjudicó en noviembre el mobiliario y el equipamiento</a>.",
    "Según la nota municipal, la reforma reduce más de un 30 % el consumo de energía primaria no renovable. Se han mejorado fachadas, carpinterías, cubierta y suelos, se han renovado la climatización y la iluminación y se ha instalado una batería de paneles fotovoltaicos. El Ayuntamiento no ha detallado en la nota el coste total de la obra.",
    "## Juegos tradicionales junto a la plaza",
    "La urbanización del entorno se completa con una zona de juegos en el solar que quedaba vacío entre la plaza, el distrito y la futura Jefatura de la Policía Local. Tiene tres espacios, con juegos tradicionales pintados en el suelo, como el teje, y una zona de césped y vegetación. Ya está en uso.",
    "La alcaldesa enmarcó la apertura en el objetivo de la «ciudad de los 15 minutos», en la que cada vecino encuentre los servicios básicos a ese tiempo de su casa. La plaza situada frente al edificio ya se había renovado antes de la apertura.",
    "<span class='howto'>Dónde: Centro Cívico Medina de Haro, avenida Santa Lucía (Distrito Este). Servicios: oficina de atención a la ciudadanía con registro, Servicios Sociales y aulas para actividades. La programación del centro la difundirá el Ayuntamiento en alcaladeguadaira.es.</span>"
   ],
   "seo": [
    "centro-civico-medina-de-haro-inauguracion-distrito-este",
    "Abre el Centro Cívico Medina de Haro en Alcalá",
    "Alcalá de Guadaíra abre el Centro Cívico Medina de Haro, antiguo colegio Reina Fabiola, con aulas, registro y Servicios Sociales para el Distrito Este.",
    [
     "Centro Cívico Medina de Haro",
     "Distrito Este",
     "Ana Isabel Jiménez",
     "Teresa García",
     "avenida Santa Lucía",
     "equipamientos municipales"
    ]
   ],
   "actualizada": "2026-12-11T22:10"
  },
  {
   "id": "criminalidad-alcala-tercer-trimestre-2026-interior",
   "sec": "sucesos",
   "kicker": "Criminalidad",
   "iso": "2026-12-11",
   "hora": "12:43",
   "src": "El Panadero",
   "fuente_url": "https://estadisticasdecriminalidad.ses.mir.es/publico/portalestadistico/balances.html",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "Las infracciones penales conocidas en Alcalá suben un 19,3 % hasta septiembre, con más estafas informáticas",
   "sub": "Las 3.264 infracciones de enero a septiembre de 2026 son la cifra más alta de ese periodo desde 2017, mientras Dos Hermanas, Utrera y la provincia se mantienen estables",
   "caption": "Gráfico con las infracciones penales conocidas en Alcalá de Guadaíra de enero a septiembre de cada año desde 2017, según el Ministerio del Interior.",
   "foto": "criminalidad-alcala-tercer-trimestre-2026-interior-gfx.jpg",
   "fotocredito": "Gráfico El Panadero",
   "encuadre": "contain",
   "claves": [
    "Alcalá de Guadaíra registró 3.264 infracciones penales conocidas entre enero y septiembre de 2026, 527 más que en el mismo periodo de 2025 (un 19,3 % más), según el Balance de Criminalidad del Ministerio del Interior.",
    "La cibercriminalidad sube un 35,3 %, hasta 851 casos, y las estafas informáticas pasan de 519 a 734.",
    "Los robos con fuerza en domicilios bajan de 96 a 83 y las sustracciones de vehículos suben de 79 a 113.",
    "En la provincia de Sevilla las infracciones suben un 0,6 % y en Dos Hermanas un 1,0 %; en Utrera bajan un 0,1 %."
   ],
   "body": [
    "Alcalá de Guadaíra registró 3.264 infracciones penales conocidas entre enero y septiembre de 2026, un 19,3 % más que en los mismos meses de 2025, cuando hubo 2.737, según el Balance de Criminalidad del tercer trimestre que ha publicado el Ministerio del Interior. Es la cifra más alta de ese periodo desde 2017.",
    "La cibercriminalidad, que agrupa los delitos cometidos a través de internet o de medios informáticos, explica 222 de las 527 infracciones de más. Pasó de 629 a 851 casos, un 35,3 % más. Dentro de ella, las estafas informáticas suben de 519 a 734, un 41,4 %, y son ya el 22,5 % de todas las infracciones conocidas en el municipio.",
    "La criminalidad convencional, la que no se comete por medios informáticos, suma 2.413 infracciones, un 14,5 % más que hace un año, cuando fueron 2.108. Suben los hurtos, de 440 a 512 (un 16,4 % más), y las sustracciones de vehículos, de 79 a 113 (un 43 % más). El tráfico de drogas pasa de seis a 12 casos.",
    "Otros delitos bajan. Los robos con fuerza en domicilios pasan de 96 a 83, un 13,5 % menos, y el conjunto de robos con fuerza en viviendas, establecimientos y otras instalaciones, de 150 a 127. Los robos con violencia o intimidación bajan de 48 a 45 y los delitos contra la libertad sexual, de 13 a nueve. No hubo ningún homicidio consumado; constan dos en grado de tentativa, por tres un año antes.",
    "## Alcalá sube más que su entorno",
    "En la provincia de Sevilla, las infracciones conocidas suben un 0,6 %, hasta 75.930. En Dos Hermanas suben un 1,0 %, hasta 5.074, y en Utrera bajan un 0,1 %, hasta 1.692. La cibercriminalidad baja en los tres casos: un 6,9 % en la provincia, un 1,8 % en Dos Hermanas y un 11,8 % en Utrera.",
    "En relación con la población, Alcalá suma 41,7 infracciones por cada 1.000 habitantes en esos nueve meses. La tasa es de 38,0 en la provincia, de 35,0 en Dos Hermanas y de 31,9 en Utrera. En hurtos, la de Alcalá, con 6,5 por cada 1.000 habitantes, queda por debajo de la provincial, de 7,8.",
    "Entre 2017 y 2025, las infracciones conocidas de enero a septiembre en Alcalá oscilaron entre las 2.403 de 2020, el año del confinamiento, y las 2.897 de 2023. Los robos con fuerza en domicilios se han reducido a la mitad en ese tiempo: 166 en 2017 y 83 en 2026.",
    "El balance recoge las infracciones que conocen la Policía Nacional, la Guardia Civil y las policías locales que aportan datos, por denuncia o por su propia actuación. No mide todos los delitos que se cometen, porque no todos se denuncian. La Policía Nacional ha reforzado este mes la vigilancia en las zonas comerciales con la <a href='#policia-nacional-operacion-navidad-alcala-hurtos-estafas-comercios'>Operación Navidad, centrada en hurtos y estafas</a>.",
    "<span class='howto'><b>De dónde salen los datos.</b> Ministerio del Interior, Balance de Criminalidad del tercer trimestre de 2026 (municipios de más de 20.000 habitantes y provincias), publicado en el <a href='https://estadisticasdecriminalidad.ses.mir.es/publico/portalestadistico/balances.html'>Portal Estadístico de Criminalidad</a>, y balances del tercer trimestre de 2017 a 2025. <b>Método:</b> se compara el periodo de enero a septiembre de cada año; para 2025 se usa la cifra que recoge el balance de 2026. Las tasas se calculan con el padrón del INE a 1 de enero de 2026 (Alcalá, 78.237 habitantes). El balance del año completo se publicará en marzo de 2027.</span>"
   ],
   "seo": [
    "criminalidad-alcala-guadaira-2026-tercer-trimestre-interior",
    "Criminalidad en Alcalá: +19,3 % hasta septiembre de 2026",
    "Alcalá de Guadaíra registró 3.264 infracciones penales de enero a septiembre de 2026, un 19,3 % más, con las estafas informáticas al alza, según Interior.",
    [
     "Balance de Criminalidad",
     "Ministerio del Interior",
     "cibercriminalidad",
     "estafas informáticas",
     "hurtos",
     "Dos Hermanas",
     "Utrera"
    ]
   ]
  },
  {
   "id": "adrian-perez-vikingo-campeon-espana-boxeo-elite-salto-profesional",
   "sec": "deportes",
   "kicker": "Boxeo",
   "iso": "2026-12-11",
   "hora": "11:42",
   "src": "Alcalá+Deporte",
   "fuente_url": "https://www.alcalamasdeporte.com/noticias/8461/el-alcalareno-adrian-perez-vikingo-se-proclama-campeon-de-espana-de-boxeo-en-categoria-elite",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "El alcalareño Adrián Pérez «Vikingo», campeón de España élite de boxeo sin perder un asalto",
   "sub": "Ganó sus cinco combates en Móstoles, suma su segundo título nacional seguido y pasará a profesional en febrero de 2027",
   "caption": "Adrián Pérez «Vikingo», en lo más alto del podio del Campeonato de España de Boxeo de Clubes en Móstoles.",
   "foto": "adrian-perez-vikingo-podio-campeonato-espana-of.jpg",
   "fotocredito": "Alcalá+Deporte",
   "claves": [
    "Adrián Pérez «Vikingo», boxeador de Alcalá de Guadaíra, es campeón de España de Boxeo de Clubes en la categoría élite de menos de 60 kilos.",
    "Ganó sus cinco combates del campeonato, celebrado en Móstoles (Madrid), sin perder un asalto, y la final por decisión unánime.",
    "Es su segundo título nacional seguido: la temporada pasada fue campeón de España en categoría joven.",
    "Debutará como profesional en febrero de 2027."
   ],
   "body": [
    "El boxeador de Alcalá de Guadaíra Adrián Pérez, conocido como «Vikingo», se ha proclamado campeón de España de Boxeo de Clubes en la categoría élite de menos de 60 kilos. El título se decidió en Móstoles (Madrid), donde ganó sus cinco combates sin ceder un asalto, según el portal municipal Alcalá+Deporte.",
    "En la final se impuso por decisión unánime de los jueces. Es su segundo título nacional consecutivo: la temporada pasada ya fue campeón de España en categoría joven, y este año lo ha repetido tras subir a élite, la categoría absoluta del boxeo amateur.",
    "Pérez compite con el Kaka Boxing Club de Sevilla, que en el mismo campeonato ha sido distinguido como mejor club de España.",
    "## Debut profesional en febrero",
    "El campeonato cierra su etapa amateur. Según Alcalá+Deporte, el alcalareño pasará al boxeo profesional en febrero de 2027. La Delegación de Deportes del Ayuntamiento le ha felicitado por el título.",
    "Es la segunda buena noticia del boxeo de Alcalá en pocos días. El también alcalareño Óscar Toro <a href='#oscar-toro-ko-carlos-molina-malaga-wbc-internacional-gold'>ganó por KO en Málaga al excampeón mundial Carlos Molina</a> en el cuarto asalto, una victoria que le acerca al título internacional WBC Gold.",
    "<span class='howto'>Campeonato de España de Boxeo de Clubes, Móstoles (Madrid). Adrián Pérez «Vikingo»: oro en élite, menos de 60 kilos; cinco victorias, final por decisión unánime. Club: Kaka Boxing Club (Sevilla), mejor club de España. Próximo paso: debut profesional en febrero de 2027.</span>"
   ],
   "seo": [
    "adrian-perez-vikingo-campeon-espana-boxeo-elite",
    "Adrián Pérez «Vikingo», campeón de España de boxeo",
    "El boxeador de Alcalá de Guadaíra Adrián Pérez «Vikingo» gana el Campeonato de España élite de menos de 60 kilos y será profesional en febrero.",
    [
     "Adrián Pérez Vikingo",
     "boxeo",
     "Campeonato de España",
     "Kaka Boxing Club",
     "Móstoles",
     "deportistas de Alcalá"
    ]
   ]
  },
  {
   "id": "vox-plan-turismo-oromana-museo-rivas-responde-cuestiones-tecnicas",
   "sec": "politica",
   "kicker": "Turismo",
   "iso": "2026-12-11",
   "hora": "11:42",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=fGbISPVEnuA&t=330s",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "Vox culpa al gobierno de los tropiezos del Hotel Oromana y el Museo y Rivas los atribuye a cuestiones técnicas",
   "sub": "Pedro Navarro promete un plan estratégico de turismo si gobierna; el delegado acusa a Vox y al PP de «mala fe» y confía en que los nuevos pliegos sean los definitivos",
   "caption": "El Hotel Oromana, cuya concesión está pendiente de una nueva licitación tras dos recursos contra sus pliegos.",
   "foto": "rivas-turismo-oromana-museo-tv.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "Vox responsabiliza a la alcaldesa, Ana Isabel Jiménez, y al teniente de alcaldesa Christopher Rivas de los problemas de la concesión del Hotel Oromana y de la ampliación del Museo.",
    "El portavoz de Vox, Pedro Navarro, anuncia un plan estratégico de turismo si su partido llega al gobierno municipal.",
    "Rivas sostiene que los recursos contra los pliegos del Hotel Oromana responden a cuestiones técnicas y que el nuevo plazo para las empresas ya está abierto.",
    "La nueva licitación de la ampliación del Museo admite ofertas hasta el 8 de enero."
   ],
   "body": [
    "Vox Alcalá de Guadaíra ha responsabilizado a la alcaldesa, Ana Isabel Jiménez, y al teniente de alcaldesa y delegado de Turismo, Christopher Rivas (Andalucía por Sí), de los problemas de la concesión del Hotel Oromana y de la ampliación del Museo de la Ciudad. Rivas responde que se trata de cuestiones técnicas y acusa a la oposición de «mala fe».",
    "El portavoz de Vox, Pedro Navarro, sostiene que ambos episodios reflejan falta de planificación, perjudican la imagen turística de Alcalá y pueden crear inseguridad entre las empresas interesadas en invertir. Su partido promete elaborar un plan estratégico de turismo, centrado en el empleo y la actividad económica, si llega al gobierno municipal.",
    "## Los dos expedientes",
    "En el caso del Hotel Oromana, el Tribunal Administrativo de Recursos Contractuales de Andalucía <a href='#hotel-oromana-tribunal-recursos-segundo-recurso-pliegos-concesion'>estimó en parte un segundo recurso contra los pliegos</a> de la concesión y obligó al Ayuntamiento a corregirlos y abrir otro plazo. La primera licitación de la ampliación del Museo quedó desierta, y el Ayuntamiento la <a href='#museo-ampliacion-nueva-licitacion-1159331-euros'>ha convocado de nuevo por 1,16 millones de euros</a>, unos 192.400 euros más que la anterior.",
    "## La respuesta del gobierno",
    "Rivas explicó en declaraciones a El Panadero que la reclamación del Hotel Oromana la presentó la misma empresa que la primera vez y que el tribunal pidió ahora con más claridad qué elementos cambiar. Los cambios se aprobaron la semana pasada en la Junta de Gobierno y el plazo para las empresas ya está abierto. «Confío en que sea el definitivo», afirmó.",
    "El delegado recordó que el tribunal es un órgano administrativo de la Junta, no un juzgado, y que los pliegos los redactaron los servicios municipales de Contratación y Vicesecretaría, con participación de otras áreas. «No somos los concejales los que nos ponemos a redactar los pliegos técnicos», sostuvo. Según Rivas, el proyecto prevé una inversión de unos 30 millones de euros y una concesión de cerca de 40 años; tras este plazo, el Ayuntamiento preseleccionará hasta cinco licitadores, que presentarán su proyecto.",
    "Sobre el Museo, el delegado detalló que la ampliación sumará más de 500 metros cuadrados expositivos, duplicará la superficie actual y tendrá cerca de un año de obra. Rivas citó también la reapertura de la Hacienda La Boticaria como hotel, prevista para marzo de 2027, y un plan de turismo sostenible para 2027-2030 con cinco líneas de actuación que, según dijo, se redacta con empresas y vecinos.",
    "<span class='howto'>Museo de la Ciudad: ofertas hasta el 8 de enero en la Plataforma de Contratación del Sector Público. Hotel Oromana: nuevo plazo de solicitudes abierto tras la modificación de los pliegos aprobada en Junta de Gobierno.</span>"
   ],
   "seo": [
    "vox-turismo-hotel-oromana-museo-rivas",
    "Vox y Rivas chocan por el Hotel Oromana y el Museo",
    "Vox culpa al gobierno de Alcalá de los recursos del Hotel Oromana y del Museo; Christopher Rivas responde que son cuestiones técnicas y abre nuevos plazos.",
    [
     "Vox Alcalá",
     "Pedro Navarro",
     "Christopher Rivas",
     "Hotel Oromana",
     "Museo de la Ciudad",
     "turismo"
    ]
   ]
  },
  {
   "id": "parques-ribera-1700-arboles-80-bancos-parque-cerro-de-la-jara",
   "sec": "alcala",
   "kicker": "Medio ambiente",
   "iso": "2026-12-11",
   "hora": "11:42",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=plni7lTkOc4&t=930s",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "El Ayuntamiento repondrá 1.700 árboles y 80 bancos en los parques de ribera del Guadaíra",
   "sub": "La delegada Luisa Campos avanza también que el nuevo parque del Cerro de la Jara, de casi 3.600 metros cuadrados, estará listo en primavera",
   "caption": "Patos en la ribera del Guadaíra, dentro del Monumento Natural.",
   "foto": "parques-ribera-arboles-bancos-tv.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "El Ayuntamiento de Alcalá de Guadaíra prepara un proyecto para los parques de ribera del Monumento Natural con unos 1.700 árboles, 80 bancos, papeleras, talanqueras y el arreglo de caminos.",
    "Según la delegada Luisa Campos, el plan Alcalá + Verde llevaba 4.300 árboles plantados en septiembre y superará los 5.000 en mayo de 2027.",
    "El nuevo parque del Cerro de la Jara, de casi 3.600 metros cuadrados, empezó sus obras a mediados de octubre y tiene cinco meses de plazo.",
    "El parque tendrá juegos infantiles, zona deportiva, espacio canino, toldos y riego con agua recogida."
   ],
   "body": [
    "El Ayuntamiento de Alcalá de Guadaíra prepara un proyecto para los parques de ribera del Monumento Natural que incluye unos 1.700 árboles, 80 bancos, papeleras, talanqueras y el arreglo de caminos y senderos. Lo ha avanzado la delegada de Monumento Natural, Medio Ambiente y Sostenibilidad, Luisa Campos (Andalucía por Sí), en declaraciones a El Panadero.",
    "Según Campos, las últimas danas se llevaron buena parte del albero de los caminos, que se repondrá y compactará. La delegada presentó la actuación como un plan integral para la zona, similar al que se hizo hace dos años en el Pinar de Oromana. No precisó el presupuesto ni la fecha de inicio. Este proyecto es distinto del de <a href='#monumento-natural-riberas-accesibilidad-12-accesos-47607-euros'>accesibilidad de 12 accesos</a> que el Ayuntamiento anunció esta semana.",
    "## El balance del plan de arbolado",
    "Campos cifró en 4.300 los árboles plantados en la ciudad y el Monumento Natural hasta septiembre, dentro del plan Alcalá + Verde que arrancó en 2024. A los de la ribera se sumarán unos 1.200 en el casco urbano, la reposición de los perdidos en las danas y los <a href='#arbolado-colegios-115-arboles-16-centros'>115 árboles de 16 colegios</a>, cuyo contrato ya está adjudicado. La delegada citó también los más de 300 árboles del aparcamiento de Pablo VI y el carril bici.",
    "Según sus cifras, en mayo de 2027 se superarán los 5.000 árboles y los 10.000 arbustos del acuerdo de gobierno, y la cifra rondará los 8.000 árboles y los 20.000 arbustos. Campos anunció además un plan director del arbolado, pendiente de adjudicar, para decidir dónde plantar en los próximos años.",
    "## Un parque en el Cerro de la Jara",
    "La otra obra en marcha es el nuevo parque del Cerro de la Jara, que empezó a mediados de octubre y tiene cinco meses de plazo. Ocupa casi 3.600 metros cuadrados de suelo público sin uso desde los años ochenta, según la delegada, y responde a una petición de la Asociación de Vecinos del Águila. El proyecto es del arquitecto alcalareño Juan Bosco.",
    "El parque tendrá arbolado, zona de descanso, zona deportiva, juegos infantiles y un espacio para perros con fuente. Llevará toldos para dar sombra hasta que crezcan los árboles, riego con agua recogida y alumbrado led. La obra incluye los acerados de las viviendas colindantes y reordena el aparcamiento sin perder plazas.",
    "<span class='howto'>Parque del Cerro de la Jara: obras desde mediados de octubre, cinco meses de plazo; apertura prevista entre abril y mayo de 2027. Parques de ribera: unos 1.700 árboles y 80 bancos; sin fecha ni presupuesto publicados.</span>"
   ],
   "seo": [
    "parques-ribera-1700-arboles-cerro-de-la-jara",
    "Alcalá repondrá 1.700 árboles en los parques de ribera",
    "El Ayuntamiento de Alcalá prepara 1.700 árboles y 80 bancos para los parques de ribera y abrirá en primavera el parque del Cerro de la Jara.",
    [
     "Luisa Campos",
     "Monumento Natural Riberas del Guadaíra",
     "Alcalá + Verde",
     "Cerro de la Jara",
     "arbolado",
     "parques"
    ]
   ]
  },
  {
   "id": "zambomba-flamenca-aguila-big-band-plazuela-ciudad-cuentos-harinera",
   "sec": "cultura",
   "kicker": "Navidad",
   "iso": "2026-12-11",
   "hora": "11:42",
   "src": "Ayuntamiento de Alcalá de Guadaíra",
   "fuente_url": "https://www.alcaladeguadaira.es/noticias/10068/flamenco-jazz-y-espectaculo-de-luces-entre-las-actividades-navidenas-organizadas-por-la-delegacion-de-cultura",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "Zambomba flamenca en el Águila y jazz en la Plazuela el sábado 12, y la Ciudad de los Cuentos el día 20",
   "sub": "Cultura organiza tres citas gratuitas; el domingo 13 hay además zambomba en el antiguo Bar Bueno",
   "caption": "Cartel de la zambomba flamenca del sábado 12 de diciembre en el entorno del Santuario del Águila.",
   "foto": "zambomba-flamenca-aguila-cartel-of.jpg",
   "fotocredito": "Ayuntamiento de Alcalá de Guadaíra",
   "encuadre": "contain",
   "claves": [
    "La explanada del Águila acoge el sábado 12 de diciembre, desde las 12.30, la zambomba flamenca de la Peña El Arrabal-Centro San Miguel, con entrada libre.",
    "La Guadaíra Big Band actúa ese sábado a las 20.00 en La Plazuela, dentro del ciclo Alcalá EnClave de Música.",
    "El domingo 20 de diciembre, de 12.00 a 20.00, el exterior de la Harinera del Guadaíra acoge «La ciudad de los cuentos de Navidad», con nevada y espectáculo de luces."
   ],
   "body": [
    "La Delegación de Cultura del Ayuntamiento de Alcalá de Guadaíra ha programado tres citas navideñas gratuitas: una zambomba flamenca en la explanada del Águila y un concierto de jazz en La Plazuela el sábado 12 de diciembre, y «La ciudad de los cuentos de Navidad» en la Harinera del Guadaíra el domingo 20.",
    "La zambomba empieza a las 12.30 en el entorno del Santuario del Águila y la Torre Mocha. La organiza la Peña Flamenca El Arrabal-Centro San Miguel, con el Grupo Flamenco Alcazaba, la Zambomba El Arrabal, el Coro de San Miguel y el Coro de La Cañá. La entrada es libre.",
    "Ese mismo sábado, a las 20.00, el ciclo Alcalá EnClave de Música vuelve a La Plazuela con la Guadaíra Big Band, formación de la Asociación Musical Nuestra Señora del Águila, la Banda de Alcalá.",
    "## Cuentos, nieve y luces en la Harinera",
    "El domingo 20 de diciembre, de 12.00 a 20.00, el exterior de la Harinera del Guadaíra se convierte en «La ciudad de los cuentos de Navidad». Habrá representaciones, talleres y juegos de ambientación navideña, un espectáculo de luces y nevada, un concurso de postales y proyecciones para el público infantil.",
    "El delegado de Cultura, Christopher Rivas, sostiene que la programación busca llevar la cultura a distintos puntos de la ciudad y dar espacio a las asociaciones y colectivos que mantienen las tradiciones. Las tres citas se suman al <a href='#navidad-2026-programa-medio-centenar-actividades-gratuitas'>programa municipal de Navidad</a>, con más de medio centenar de actividades.",
    "## Zambomba en el antiguo Bar Bueno",
    "El domingo 13 de diciembre, a las 14.00, Catering y Eventos Manuela organiza otra zambomba flamenca en el antiguo Bar Bueno, con el grupo Plazuela en la Navidad. El cartel reúne a una decena de artistas al cante, el baile, la guitarra y la zambomba, bajo la dirección de Manuela Carpio.",
    "<span class='howto'>Sábado 12: zambomba flamenca, explanada del Águila (entorno de la Torre Mocha), desde las 12.30, entrada libre; Guadaíra Big Band, La Plazuela, 20.00. Domingo 13: zambomba en el antiguo Bar Bueno, 14.00. Domingo 20: «La ciudad de los cuentos de Navidad», exterior de la Harinera del Guadaíra, de 12.00 a 20.00.</span>"
   ],
   "seo": [
    "zambomba-flamenca-aguila-big-band-ciudad-cuentos",
    "Zambomba, jazz y Ciudad de los Cuentos en Alcalá",
    "Alcalá de Guadaíra celebra el 12 de diciembre una zambomba flamenca en el Águila y jazz en La Plazuela, y el 20 la Ciudad de los Cuentos en la Harinera.",
    [
     "zambomba flamenca",
     "Peña Flamenca El Arrabal",
     "Guadaíra Big Band",
     "Harinera del Guadaíra",
     "Navidad 2026",
     "Christopher Rivas"
    ]
   ]
  },
  {
   "id": "pp-pide-cese-paula-fuster-vpo-mar-mediterraneo-renovacion-2025",
   "sec": "politica",
   "kicker": "Vivienda",
   "iso": "2026-12-11",
   "hora": "11:42",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=fGbISPVEnuA&t=270s",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "El PP pide a la alcaldesa que cese a Paula Fuster por su inscripción como demandante de VPO",
   "sub": "Sandra González sostiene que la delegada renovó la inscripción en septiembre de 2025, cuando ya era concejala; Fuster dice que se apuntó en 2022 y que ha pedido salir de todos los sorteos",
   "caption": "Un camión de servicios municipales frente a un edificio del centro de Alcalá de Guadaíra.",
   "foto": "pp-sandra-gonzalez-fuster-tv.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "La presidenta del PP de Alcalá de Guadaíra, Sandra González, exige la dimisión de la concejala socialista Paula Fuster y pide a la alcaldesa que la cese si no dimite.",
    "El PP sostiene que Fuster renovó en septiembre de 2025, ya como concejala, su inscripción en el registro de demandantes de vivienda protegida.",
    "Fuster explicó que se inscribió en septiembre de 2022, antes de entrar en la corporación, y que ha pedido salir del sorteo de Mar Mediterráneo y de los futuros."
   ],
   "body": [
    "El PP de Alcalá de Guadaíra ha pedido la dimisión de la concejala socialista Paula Fuster, delegada de Comercio, Juventud y Empleo, y reclama a la alcaldesa, Ana Isabel Jiménez, que la cese si no lo hace. El motivo es la aparición de Fuster en el listado provisional del sorteo de las 107 viviendas protegidas de la avenida Mar Mediterráneo.",
    "La presidenta local del PP, Sandra González, acusa a Fuster de haber mentido sobre su inscripción como demandante de vivienda y sostiene que debe asumir responsabilidades políticas. Según el PP, la inscripción se renovó en septiembre de 2025, cuando Fuster ya formaba parte del equipo de gobierno.",
    "## La versión de la concejala",
    "Fuster <a href='#paula-fuster-listado-vpo-mar-mediterraneo-pide-exclusion'>explicó en un comunicado</a> que se inscribió en el registro de demandantes el 5 de septiembre de 2022, antes de entrar en la corporación municipal y antes de que existiera la empresa municipal Vive Alcalá. La delegada afirmó que sus circunstancias han cambiado, que no piensa optar a ninguna vivienda protegida y que ha registrado un escrito para salir del sorteo de Mar Mediterráneo y de todas las promociones futuras.",
    "En ese comunicado recordó que figurar en un listado provisional no supone haber obtenido una vivienda. Ni la concejala ni el gobierno municipal se han pronunciado en público sobre la fecha de renovación que señala el PP.",
    "## Impugnación de los listados",
    "La polémica ha llegado también a los listados. El grupo municipal Alcalá Nos Importa <a href='#ani-impugna-listados-vpo-mar-mediterraneo-auditoria'>ha impugnado las listas provisionales</a> y pide suspender el sorteo y hacer una auditoría de todas las solicitudes, no solo de la de Fuster.",
    "El Ayuntamiento no ha informado de cuándo aprobará los listados definitivos de Mar Mediterráneo ni de la fecha del sorteo."
   ],
   "seo": [
    "pp-cese-paula-fuster-vpo-mar-mediterraneo",
    "El PP pide el cese de Paula Fuster por la VPO",
    "El PP de Alcalá pide a la alcaldesa que cese a la concejala Paula Fuster por su inscripción como demandante de VPO en el sorteo de Mar Mediterráneo.",
    [
     "Paula Fuster",
     "Sandra González",
     "PP Alcalá",
     "VPO Mar Mediterráneo",
     "Vive Alcalá",
     "vivienda protegida"
    ]
   ]
  },
  {
   "id": "policia-nacional-operacion-navidad-alcala-hurtos-estafas-comercios",
   "sec": "sucesos",
   "kicker": "Seguridad",
   "iso": "2026-12-11",
   "hora": "11:42",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=hwi_1DQfwW8&t=1200s",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "La Policía Nacional refuerza la vigilancia en las zonas comerciales de Alcalá con la Operación Navidad",
   "sub": "Más agentes de uniforme y de paisano contra hurtos, robos con fuerza y estafas en compras presenciales y por internet",
   "caption": "Puestos navideños y vecinos en una zona comercial de Alcalá de Guadaíra.",
   "foto": "policia-nacional-operacion-navidad-puestos-tv.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "La Policía Nacional ha puesto en marcha en Alcalá de Guadaíra la Operación Navidad, que refuerza la presencia de agentes uniformados y de paisano.",
    "El dispositivo se centra en ejes comerciales, grandes superficies, mercados, estaciones y zonas de ocio.",
    "Su objetivo es prevenir hurtos al descuido, robos con fuerza y estafas, también en las compras por internet."
   ],
   "body": [
    "La Policía Nacional ha activado en Alcalá de Guadaíra la Operación Navidad, un dispositivo que refuerza la presencia de agentes en las zonas comerciales durante las fiestas. La campaña busca prevenir los delitos más habituales de estas fechas, cuando aumentan las compras y la gente en la calle.",
    "El refuerzo incluye más agentes de uniforme y de paisano en los principales ejes comerciales y en las grandes superficies. La vigilancia se extiende a mercados, estaciones y espacios de ocio donde se esperan más aglomeraciones.",
    "## Hurtos, robos y estafas",
    "El dispositivo pone el foco en tres tipos de delito: los hurtos al descuido, los robos con fuerza y las estafas. Estas últimas incluyen tanto las de las compras en tienda como las de las compras por internet.",
    "La campaña prevé también más coordinación con las asociaciones de comerciantes y con los servicios de seguridad privada, para responder antes a cualquier incidencia. No se ha detallado el número de agentes que se suman en Alcalá.",
    "## Fraudes recientes",
    "Este periódico informó a principios de mes de una <a href='#estafa-correos-universidad-sevilla-350-euros-estudiantes'>campaña de correos falsos que suplantaban a la Universidad de Sevilla</a> para pedir 350 euros a sus estudiantes, uno de los fraudes por internet más repetidos de las últimas semanas.",
    "<span class='howto'>Para denunciar o pedir ayuda: Policía Nacional, 091; emergencias, 112. Las denuncias por estafas en internet se pueden presentar en la comisaría o iniciar en la web de la Policía Nacional.</span>"
   ],
   "seo": [
    "operacion-navidad-policia-nacional-alcala",
    "Operación Navidad de la Policía Nacional en Alcalá",
    "La Policía Nacional refuerza con la Operación Navidad la vigilancia de las zonas comerciales de Alcalá de Guadaíra contra hurtos, robos y estafas.",
    [
     "Policía Nacional",
     "Operación Navidad",
     "hurtos",
     "estafas en internet",
     "comercio local",
     "seguridad"
    ]
   ]
  },
  {
   "id": "mayores-residencias-centros-dia-espectaculos-magia-mes-mayores",
   "sec": "alcala",
   "kicker": "Mayores",
   "iso": "2026-12-11",
   "hora": "11:42",
   "src": "Ayuntamiento de Alcalá de Guadaíra",
   "fuente_url": "https://www.alcaladeguadaira.es/noticias/10066/los-mayores-de-las-residencias-disfrutan-de-espectaculos-ludicos-y-de-magia-organizados-por-el-ayuntamiento",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "El Ayuntamiento lleva espectáculos de magia a las residencias y centros de día de mayores de Alcalá",
   "sub": "Las actuaciones cierran el Mes de los Mayores para quienes no pueden desplazarse a las actividades municipales",
   "caption": "Personas mayores de un centro de Alcalá de Guadaíra durante uno de los espectáculos organizados por el Ayuntamiento.",
   "foto": "mayores-residencias-espectaculo-magia-of.jpg",
   "fotocredito": "Ayuntamiento de Alcalá de Guadaíra",
   "claves": [
    "El Ayuntamiento de Alcalá de Guadaíra organiza estos días espectáculos lúdicos y de magia en las residencias y centros de día de mayores.",
    "Las actuaciones forman parte de la programación del Mes de los Mayores, de Servicios Sociales con Salud y Participación Ciudadana.",
    "Según la delegada de Salud Pública, Lidia Ballesteros, el objetivo es llegar a los mayores con movilidad más reducida."
   ],
   "body": [
    "El Ayuntamiento de Alcalá de Guadaíra está llevando estos días espectáculos lúdicos y de magia a los centros de día y residencias de mayores de la ciudad. Las actuaciones forman parte de la programación del Mes de los Mayores que organiza la Delegación de Servicios Sociales con las de Salud y Participación Ciudadana.",
    "La idea es acercar el ocio a quienes no pueden ir a las actividades del programa por su edad o su movilidad. La delegada de Salud Pública, Lidia Ballesteros, explicó que el Ayuntamiento tiene «muy presentes a los mayores más vulnerables» y que por eso lleva las iniciativas a los centros.",
    "## El programa de mayores",
    "La delegada de Servicios Sociales, Rocío Bastida, defendió que la edad no sea un motivo de exclusión y que los mayores participen en la vida de la ciudad. Según Bastida, el Ayuntamiento quiere reforzar los programas de formación, cultura, ocio y salud para este colectivo. A lo largo del año, el Programa de Dinamización de Mayores organiza talleres, excursiones culturales y actividades formativas.",
    "Las dos delegadas han acompañado a los artistas en algunas de las visitas. La nota municipal no detalla cuántos centros participan, cuántas actuaciones hay ni su coste.",
    "<span class='howto'>Programa de Dinamización de Mayores: información en la Delegación de Servicios Sociales del Ayuntamiento de Alcalá de Guadaíra y en alcaladeguadaira.es.</span>"
   ],
   "seo": [
    "mayores-residencias-espectaculos-magia-alcala",
    "Magia para los mayores de las residencias de Alcalá",
    "El Ayuntamiento de Alcalá de Guadaíra lleva espectáculos de magia y ocio a las residencias y centros de día de mayores dentro del Mes de los Mayores.",
    [
     "personas mayores",
     "residencias",
     "Rocío Bastida",
     "Lidia Ballesteros",
     "Servicios Sociales",
     "Mes de los Mayores"
    ]
   ]
  },
  {
   "id": "rocio-nuevas-reglas-junta-15-miembros-carretas-antiguedad-hermano",
   "sec": "hermandades",
   "kicker": "Hermandad del Rocío",
   "iso": "2026-12-10",
   "hora": "07:09",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=0WIe16hWCDQ&t=630s",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "Las nuevas reglas del Rocío de Alcalá reducen a 15 los cargos de junta y ordenan las carretas por antigüedad",
   "sub": "El texto, aprobado en noviembre y pendiente del Arzobispado, incorpora el título de Hospitalaria y mantiene los mandatos de tres años",
   "caption": "Salvador Ramos, hermano mayor de la Hermandad del Rocío de Alcalá de Guadaíra, durante la entrevista.",
   "foto": "rocio-reglas-salvador-ramos-tv.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "Las nuevas reglas de la Hermandad del Rocío de Alcalá de Guadaíra reducen de 22 a 15 los miembros obligatorios de la Junta de Gobierno.",
    "El orden de las carretas en el camino pasará a depender de la antigüedad como hermano y no de la antigüedad de camino.",
    "Los mandatos siguen siendo de tres años y el texto incorpora el título de Hospitalaria.",
    "Las reglas, aprobadas en cabildo extraordinario el 7 de noviembre, esperan la aprobación del Arzobispado de Sevilla."
   ],
   "body": [
    "Las nuevas reglas de la Hermandad del Rocío de Alcalá de Guadaíra reducen de 22 a 15 los miembros obligatorios de su Junta de Gobierno y ordenan las carretas del camino por antigüedad de hermano. Así lo ha explicado su hermano mayor, Salvador Ramos, en declaraciones a El Panadero.",
    "Los hermanos aprobaron el texto por amplia mayoría en el <a href='#rocio-xliii-aniversario-pregonero-2027-nuevas-reglas'>cabildo general extraordinario del 7 de noviembre</a>, y la hermandad lo ha entregado al Arzobispado de Sevilla. Ramos no se atreve a dar plazos para la respuesta: «Lo mismo te puede tardar dos años que te puede tardar dos meses», afirmó.",
    "## Una junta más pequeña",
    "El cambio de más peso práctico es el tamaño de la junta. La regla anterior obligaba a cubrir 22 cargos y la nueva fija 15. Según Ramos, quien quería presentarse a hermano mayor tenía a menudo problemas para reunir a 22 personas. El hermano mayor podrá añadir después vocales y auxiliares que ayuden a esos 15 cargos.",
    "La hermandad estudió ampliar los mandatos a cuatro años, porque los proyectos cuestan sacarlos en tres, pero los mantiene en tres por la dureza del cargo, explicó Ramos.",
    "El orden de las carretas en el camino al Rocío dependerá a partir de ahora de la antigüedad como hermano, como ocurre con los puestos en las cofradías de Semana Santa, y no de los años de camino. Según el hermano mayor, era lo que pedía casi todo el mundo y aclara un asunto que preocupaba a muchos hermanos.",
    "## Hospitalaria y nuevas normas diocesanas",
    "El texto incorpora a la denominación el título de Hospitalaria, que la Orden de San Juan de Dios concedió a la hermandad hace dos años y que la regla anterior no permitía añadir. Ramos explicó también que la redacción anterior impedía pedir a la Casa Real el título de Real.",
    "La adaptación a la norma diocesana cambia el orden de los cargos: el diputado de formación pasa por delante del prioste y del alcalde de carretas. Las reglas recogen además que pueda pertenecer a la hermandad una persona catecúmena, aún sin bautizar, y adaptan el lenguaje a lo que exige la ley. Según Ramos, el trabajo empezó con la junta anterior y ha durado dos o tres años, con la ayuda de dos hermanos que no forman parte de la junta.",
    "La hermandad prepara a la vez un nuevo cajón para la carreta del Simpecado, para adaptarlo a las nuevas piezas que se están haciendo para ella, y el <a href='#rocio-cartel-evento-ecuestre-2027-sicab'>II Concurso de Doma Vaquera y Enganches</a>, del 5 al 7 de marzo de 2027. Ramos detalló que la prueba de enganche obliga a montar una tercera pista con las medidas que exige la Federación."
   ],
   "seo": [
    "hermandad-rocio-alcala-nuevas-reglas-junta-carretas",
    "Rocío de Alcalá: nuevas reglas, junta de 15 y carretas",
    "Las nuevas reglas de la Hermandad del Rocío de Alcalá de Guadaíra reducen la junta a 15 cargos y ordenan las carretas por antigüedad de hermano.",
    [
     "Hermandad del Rocío de Alcalá",
     "Salvador Ramos",
     "reglas",
     "Arzobispado de Sevilla",
     "carretas",
     "Hospitalaria"
    ]
   ]
  },
  {
   "id": "rosco-reyes-solidario-2026-tercera-palabra-plazuela-19-diciembre",
   "sec": "hermandades",
   "kicker": "Navidad",
   "iso": "2026-12-10",
   "hora": "07:09",
   "src": "Hermandad de la Tercera Palabra (Facebook)",
   "fuente_url": "https://www.facebook.com/stmocristo.sanmiguel/posts/pfbid0YqyQuRax3XTGpChfT8FJEd9JqnGerSzFPQL9bR8oscouyTWb4NuQESzWcbwKLPKDl",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "La Tercera Palabra reparte su Rosco de Reyes Solidario el sábado 19 de diciembre en La Plazuela",
   "sub": "La porción de rosco con café o chocolate cuesta 3 euros y la tarde incluye cuatro actuaciones musicales y de baile",
   "caption": "Cartel del Rosco de Reyes Solidario 2026, con la hermandad, Cáritas y el Ayuntamiento de Alcalá de Guadaíra.",
   "foto": "rosco-reyes-solidario-2026-tercera-palabra-cartel-of.jpg",
   "fotocredito": "Facebook de la Hermandad de la Tercera Palabra",
   "encuadre": "contain",
   "claves": [
    "La Hermandad de la Tercera Palabra celebra el Rosco de Reyes Solidario el sábado 19 de diciembre de 2026, desde las 16.30, en La Plazuela de Alcalá de Guadaíra.",
    "Una porción de rosco con café o chocolate cuesta 3 euros.",
    "Actúan la Academia Conchi Ávila, el Coro de Luis Velázquez Peña, la Zambomba Jerezana y Los Máquinas del Tiempo.",
    "El cartel incluye a Cáritas y al Ayuntamiento, que colabora, y a 29 comercios y empresas patrocinadores."
   ],
   "body": [
    "La Hermandad de la Tercera Palabra de Alcalá de Guadaíra celebra el sábado 19 de diciembre de 2026 una nueva edición del Rosco de Reyes Solidario. Será desde las 16.30 en La Plazuela, donde se venderán porciones de rosco con café o chocolate a 3 euros, según ha anunciado la hermandad en su perfil de Facebook.",
    "La hermandad ha difundido el cartel sin más texto que el anuncio de la nueva edición. En él aparecen su escudo, el logotipo de Cáritas y el del Ayuntamiento de Alcalá, que figura como colaborador.",
    "La tarde tendrá cuatro actuaciones: la Academia Conchi Ávila, el Coro de Luis Velázquez Peña, la Zambomba Jerezana y Los Máquinas del Tiempo. El cartel no detalla el orden ni la hora de cada una.",
    "La iniciativa cuenta con 29 patrocinadores, entre ellos panaderías, bares, imprentas y empresas de servicios de la ciudad, según los logotipos que recoge el cartel. La hermandad no ha precisado a qué se destinará lo recaudado ni cuántas porciones se repartirán.",
    "El Rosco de Reyes Solidario coincide con el <a href='#dulce-nombre-coro-recital-villancicos-pavo-turron-19-diciembre'>recital de villancicos del coro del Dulce Nombre</a>, también el 19 de diciembre, y se suma a las <a href='#belenes-zambombas-cartero-real-hermandades-entidades-8-15-diciembre'>zambombas, belenes y citas navideñas de hermandades y entidades</a> de estas semanas. El programa municipal de Navidad reúne cerca de medio centenar de actividades gratuitas, como contó El Panadero en <a href='#navidad-2026-programa-medio-centenar-actividades-gratuitas'>su presentación</a>.",
    "<span class='howto'>Rosco de Reyes Solidario 2026. Sábado 19 de diciembre, desde las 16.30. La Plazuela, Alcalá de Guadaíra. Porción de rosco con café o chocolate: 3 euros. Organiza la Hermandad de la Tercera Palabra.</span>"
   ],
   "seo": [
    "rosco-reyes-solidario-tercera-palabra-alcala-plazuela",
    "Rosco de Reyes Solidario en Alcalá: 19 de diciembre",
    "La Hermandad de la Tercera Palabra vende porciones de Rosco de Reyes con café o chocolate a 3 euros el 19 de diciembre en La Plazuela de Alcalá.",
    [
     "Hermandad de la Tercera Palabra",
     "Rosco de Reyes",
     "La Plazuela",
     "Cáritas",
     "Navidad en Alcalá",
     "solidaridad"
    ]
   ]
  },
  {
   "id": "ani-impugna-listados-vpo-mar-mediterraneo-auditoria",
   "sec": "politica",
   "kicker": "Vivienda",
   "iso": "2026-12-09",
   "hora": "22:06",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=hwi_1DQfwW8&t=170s",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "Alcalá Nos Importa impugna las listas de las 107 VPO de Mar Mediterráneo y pide parar el sorteo",
   "sub": "El grupo municipal reclama una auditoría de todas las solicitudes y un informe sobre el expediente de la concejala Paula Fuster",
   "caption": "Cartel con la recreación de la promoción de viviendas protegidas de la avenida Mar Mediterráneo, en Alcalá de Guadaíra.",
   "foto": "ani-impugnacion-vpo-mar-mediterraneo-tv.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "Alcalá Nos Importa registró el 7 de diciembre un escrito que impugna los listados provisionales del sorteo de las 107 viviendas protegidas de Mar Mediterráneo.",
    "El grupo pide suspender de forma cautelar el procedimiento y revisar todas las solicitudes admitidas y excluidas.",
    "Reclama una auditoría administrativa y técnica y un informe específico sobre el expediente de la concejala socialista Paula Fuster.",
    "El propio grupo reconoce que los testimonios de vecinos en los que se apoya están pendientes de comprobación documental."
   ],
   "body": [
    "El grupo municipal Alcalá Nos Importa ha impugnado los listados provisionales de participantes en el sorteo de las 107 viviendas protegidas de la avenida Mar Mediterráneo, en Alcalá de Guadaíra. En un escrito registrado el lunes 7 de diciembre de 2026, pide suspender de forma cautelar el procedimiento y revisar todas las solicitudes, según ha explicado su portavoz, José Luis Roldán.",
    "El escrito va dirigido al Ayuntamiento y a la presidencia del Consejo de Administración de VIVE Alcalá, la empresa municipal que promueve las viviendas. La formación no se limita al caso de la concejala socialista Paula Fuster, cuya presencia en el listado abrió la polémica, y plantea revisar el conjunto de solicitudes admitidas y excluidas.",
    "## Dudas sobre el registro de demandantes",
    "Alcalá Nos Importa cuestiona cómo se actualizaron las inscripciones en el Registro Municipal de Demandantes de Vivienda Protegida y cómo se comprobaron las circunstancias económicas, personales y patrimoniales de los solicitantes. El grupo asegura que varios vecinos le han trasladado que sus inscripciones no se renovaron, que algunas personas compraron una vivienda después de inscribirse o que otras quedaron fuera pese a cumplir, a su juicio, las condiciones.",
    "El propio grupo reconoce que esos testimonios están pendientes de comprobación documental. Por eso pide una auditoría administrativa y técnica del procedimiento que aclare cuántas inscripciones estaban caducadas, qué comprobaciones se hicieron y si hubo errores al elaborar las listas. También solicita un informe específico sobre el expediente de Paula Fuster y que no se aprueben las listas definitivas ni se celebre el sorteo hasta que se resuelvan sus alegaciones.",
    "## El caso de la concejala",
    "Fuster, delegada de Comercio, Juventud y Empleo, <a href='#paula-fuster-listado-vpo-mar-mediterraneo-pide-exclusion'>pidió por escrito salir del sorteo</a> después de que se conociera que figuraba en el listado provisional. Según su versión, se inscribió como demandante en septiembre de 2022, antes de formar parte de la corporación, y ya no tiene intención de optar a una vivienda protegida.",
    "El PP ha vuelto a cargar contra la concejala este miércoles 9 de diciembre en su perfil de Facebook. Sostiene que Fuster era demandante de vivienda protegida en 2025, cuando ya ocupaba su puesto en el gobierno municipal, y que cobra 45.500 euros al año. Ni el Ayuntamiento ni VIVE Alcalá se han pronunciado en público sobre el escrito de Alcalá Nos Importa.",
    "Las listas provisionales se publicaron el 1 de diciembre con <a href='#vpo-107-viviendas-mar-mediterraneo-listados-provisionales-alegaciones'>un plazo de cinco días para alegar</a>. Las viviendas, todas de dos dormitorios, cuestan 115.000 euros, más 15.000 por la plaza de garaje y el trastero. Tras resolver las alegaciones, el Consejo de Administración de VIVE Alcalá debe fijar la fecha, el lugar y la hora del sorteo, que se hará ante notario."
   ],
   "seo": [
    "alcala-nos-importa-impugna-listas-vpo-mar-mediterraneo",
    "VPO Mar Mediterráneo: Alcalá Nos Importa impugna las listas",
    "Alcalá Nos Importa impugna las listas provisionales de las 107 VPO de Mar Mediterráneo en Alcalá y pide auditar las solicitudes y suspender el sorteo.",
    [
     "Alcalá Nos Importa",
     "José Luis Roldán",
     "VIVE Alcalá",
     "Mar Mediterráneo",
     "vivienda protegida",
     "Paula Fuster"
    ]
   ]
  },
  {
   "id": "monumento-natural-riberas-accesibilidad-12-accesos-47607-euros",
   "sec": "alcala",
   "kicker": "Medio ambiente",
   "iso": "2026-12-09",
   "hora": "22:06",
   "src": "Ayuntamiento de Alcalá de Guadaíra",
   "fuente_url": "https://www.alcaladeguadaira.es/noticias/10064/la-delegacion-de-monumento-natural-medioambiente-y-sostenibilidad-impulsa-un-proyecto-de-accesibilidad-integral-en-la-ribera",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "Alcalá adaptará 12 accesos del Monumento Natural Riberas del Guadaíra por 47.607 euros",
   "sub": "El proyecto elimina barreras, crea pasos más anchos y añade pavimento podotáctil para personas con discapacidad visual en dos meses de obra",
   "caption": "La delegada de Monumento Natural, Medioambiente y Sostenibilidad, Luisa Campos, en la presentación del proyecto de accesibilidad en los accesos al Monumento Natural.",
   "foto": "monumento-natural-riberas-accesibilidad-luisa-campos-of.jpg",
   "fotocredito": "Ayuntamiento de Alcalá de Guadaíra",
   "claves": [
    "El Ayuntamiento de Alcalá de Guadaíra adaptará 12 accesos del Monumento Natural Riberas del Guadaíra para eliminar barreras arquitectónicas.",
    "El proyecto tiene un presupuesto de licitación de 47.607,09 euros, IVA incluido, y un plazo de ejecución previsto de dos meses.",
    "En el acceso al Parque de la Retama se proyecta un corredor peatonal protegido con un paso accesible de al menos 90 centímetros.",
    "Se instalará pavimento podotáctil donde sea necesario para orientar a las personas con discapacidad visual."
   ],
   "body": [
    "El Ayuntamiento de Alcalá de Guadaíra adaptará 12 accesos del Monumento Natural Riberas del Guadaíra para que personas con movilidad reducida, usuarios de silla de ruedas, mayores, familias con carritos y personas con discapacidad visual puedan entrar y recorrer el parque. El proyecto tiene un presupuesto de licitación de 47.607,09 euros, IVA incluido, y un plazo de ejecución previsto de dos meses.",
    "Lo ha anunciado este miércoles 9 de diciembre la delegada municipal de Monumento Natural, Medioambiente y Sostenibilidad, Luisa Campos. Según la nota del Ayuntamiento, las obras comenzarán «en breve», sin fecha concreta.",
    "## Qué obras se harán",
    "El proyecto ha detectado accesos con barreras arquitectónicas, desniveles, pasos peatonales demasiado estrechos y elementos deteriorados. Las actuaciones previstas son la adaptación de accesos peatonales, la apertura de pasos nuevos con espacio para maniobrar, vados y rebajes en los acerados, la mejora de algunos pavimentos y la renovación de elementos dañados en los accesos para vehículos.",
    "En el acceso al Parque de la Retama se proyecta un corredor peatonal protegido con elementos de madera, con un paso accesible de al menos 90 centímetros, para separar a peatones y vehículos. En los accesos que necesiten talanqueras nuevas o modificadas se dejará un espacio de giro mínimo de 1,20 metros. Donde haga falta se colocará pavimento podotáctil, que avisa y orienta a las personas ciegas o con baja visión.",
    "El plano municipal del proyecto sitúa los puntos de actuación en el Mirador de Oromana, el Parque de San Francisco, el Molino de la Tapada, las zonas este y oeste del Parque de la Retama, el Antiguo Manantial de la Fuensanta, el Camino de la Fuensanta y las zonas sur y norte del Parque Puente del Dragón.",
    "«Son cuestiones que pueden parecer pequeñas sobre el plano, pero que en la práctica condicionan la autonomía de muchas personas», afirmó Campos. La delegada defendió que proteger el entorno natural también supone «garantizar que la ciudadanía pueda disfrutar de ese patrimonio en condiciones de seguridad, autonomía e igualdad».",
    "El Ayuntamiento no ha detallado si la obra ya está adjudicada ni qué empresa la ejecutará. El Monumento Natural Riberas del Guadaíra recorre el río a su paso por la ciudad y reúne los pinares de Oromana, los molinos harineros y varios parques urbanos."
   ],
   "seo": [
    "accesibilidad-monumento-natural-riberas-guadaira-12-accesos",
    "Accesibilidad en Riberas del Guadaíra: 12 accesos en Alcalá",
    "Alcalá de Guadaíra adaptará 12 accesos del Monumento Natural Riberas del Guadaíra por 47.607 euros, con pasos más anchos y pavimento podotáctil.",
    [
     "Monumento Natural Riberas del Guadaíra",
     "Luisa Campos",
     "accesibilidad",
     "Parque de la Retama",
     "Oromana",
     "discapacidad visual"
    ]
   ]
  },
  {
   "id": "junta-gobierno-molinos-san-juan-realaje-colonias-felinas-merito-academico",
   "sec": "alcala",
   "kicker": "Junta de Gobierno",
   "iso": "2026-12-09",
   "hora": "22:06",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=hwi_1DQfwW8&t=290s",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "La Junta de Gobierno de Alcalá aprueba reparar los molinos de San Juan y el Realaje",
   "sub": "Los acuerdos incluyen ayudas de transporte para personas en inserción laboral, los premios al mérito académico y el servicio de recogida de animales",
   "caption": "Fachada del Centro Cívico Medina de Haro, en la avenida Santa Lucía de Alcalá de Guadaíra.",
   "foto": "junta-gobierno-molinos-colonias-felinas-medina-haro-tv.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "La Junta de Gobierno Local de Alcalá de Guadaíra ha aprobado la reparación y consolidación de los molinos de San Juan y el Realaje.",
    "También ha aprobado ayudas para los desplazamientos de las personas que participan en itinerarios de inserción laboral.",
    "Los acuerdos incluyen la concesión de los premios al mérito académico y el suministro de mobiliario para el Centro Cívico Medina de Haro.",
    "Se ha aprobado el servicio de recogida, albergue y adopción de animales abandonados y la gestión de las colonias felinas."
   ],
   "body": [
    "La Junta de Gobierno Local de Alcalá de Guadaíra ha aprobado en su última sesión la reparación y consolidación de los molinos de San Juan y el Realaje, dos elementos del patrimonio histórico de la ciudad, junto con un paquete de acuerdos sobre empleo, educación, espacios públicos y bienestar animal.",
    "El Ayuntamiento no ha detallado el importe de cada acuerdo, la empresa adjudicataria ni el plazo de ejecución de las obras en los molinos.",
    "## Empleo y educación",
    "En materia de empleo, la Junta ha aprobado ayudas para los desplazamientos de las personas que siguen itinerarios de inserción laboral. El objetivo es facilitar que asistan a las actividades de esos procesos. En educación, ha concedido los premios al mérito académico, que reconocen el rendimiento del alumnado.",
    "Otro acuerdo contempla el suministro de mobiliario y equipamiento para el Centro Cívico Medina de Haro, en el Distrito Este. El Ayuntamiento <a href='#medina-de-haro-mobiliario-equipamiento-adjudicado'>adjudicó ese contrato en noviembre</a> y el edificio de la avenida Santa Lucía se inaugura el jueves 10 de diciembre a las 17:00.",
    "## Alumbrado, juegos infantiles y bomberos",
    "La Junta ha aprobado la acometida eléctrica para el alumbrado de las calles Malas Mañanas y Francisco Calatrava Jurado, del colegio Antonio Machado y del centro de adultos Diamantino García Acosta. La calle Malas Mañanas <a href='#calle-malas-mananas-estreno-8-diciembre-encendido-navideno'>se estrenó reformada el martes 8</a>. También ha dado luz verde a los juegos infantiles de la avenida Escultor La Roldana y al suministro de materiales para el mantenimiento de edificios municipales, señalización vial, parques, vías públicas y alumbrado.",
    "En bienestar animal, se ha aprobado el servicio de recogida, albergue y adopción de animales de compañía abandonados, perdidos o muertos en espacios públicos, junto con la gestión integral de las colonias felinas. Para el servicio de extinción de incendios se ha aprobado el suministro de herramientas, equipos de protección, comunicaciones y mobiliario.",
    "Los molinos de San Juan y el Realaje forman parte del conjunto de molinos harineros del río Guadaíra, ligado a la historia del pan de Alcalá."
   ],
   "seo": [
    "junta-gobierno-alcala-molinos-san-juan-realaje-colonias-felinas",
    "Junta de Gobierno de Alcalá: molinos y colonias felinas",
    "La Junta de Gobierno de Alcalá de Guadaíra aprueba reparar los molinos de San Juan y el Realaje, ayudas de transporte y el servicio de colonias felinas.",
    [
     "Junta de Gobierno Local",
     "Molino de San Juan",
     "Molino del Realaje",
     "colonias felinas",
     "premios al mérito académico",
     "Centro Cívico Medina de Haro"
    ]
   ]
  },
  {
   "id": "perdon-angustias-40-aniversario-ajuar-amargura-exaltacion-navidad",
   "sec": "hermandades",
   "kicker": "Inmaculada",
   "iso": "2026-12-09",
   "hora": "22:06",
   "src": "Hermandad del Perdón (Facebook)",
   "fuente_url": "https://www.facebook.com/perdondealcala/posts/pfbid031q4YyQ9sEmTprHf2e2b3jEQzaRHnQax7yCriSsyfbJqNUYX6gY5aRyu3Q4YGqQJAl",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "Más de 80 devotos regalan blondas y encajes a la Virgen de las Angustias del Perdón por sus 40 años",
   "sub": "La Amargura celebró el mismo día de la Inmaculada su función, la bendición de su belén y la exaltación de la Navidad de Adrián García Pérez",
   "caption": "Blonda de encaje regalada a la Virgen de las Angustias de la Hermandad del Perdón por el 40 aniversario de su bendición.",
   "foto": "perdon-angustias-40-aniversario-blondas-of.jpg",
   "fotocredito": "Facebook de la Hermandad del Perdón",
   "claves": [
    "Más de 80 hermanos y devotos costearon varias piezas de encaje para la Virgen de las Angustias de la Hermandad del Perdón de Alcalá de Guadaíra.",
    "El regalo conmemora el 40 aniversario de la bendición de la imagen, que la hermandad celebrará hasta octubre de 2027.",
    "Las piezas se bendijeron el martes 8 de diciembre al final de la Función a la Inmaculada Concepción.",
    "La Hermandad de la Amargura celebró ese día su función, bendijo su belén y escuchó la exaltación de la Navidad de Adrián García Pérez."
   ],
   "body": [
    "Más de 80 hermanos, fieles y devotos de la Hermandad del Perdón de Alcalá de Guadaíra han regalado a la Virgen de las Angustias varias piezas de encaje por el 40 aniversario de su bendición. Las prendas se bendijeron el martes 8 de diciembre, al terminar la Función Solemne a la Inmaculada Concepción, según ha publicado la hermandad en su perfil de Facebook.",
    "La Inmaculada es titular de la parroquia y de la propia hermandad. La Virgen de las Angustias estaba expuesta ese día en su tradicional besamanos. El Perdón celebrará el aniversario de la bendición de la imagen hasta octubre de 2027.",
    "## Qué se ha regalado",
    "Según la hermandad, los donativos han pagado una blonda de punto de aguja, un pañuelo de la misma técnica, un chal de tul de algodón egipcio bordado con hojilla de plata y una blonda de encaje de oro francés. La corporación destaca la antigüedad y la calidad de las piezas.",
    "A ese ajuar se suman un pañuelo de encaje de Limerick donado por una familia de hermanos y el tocado y el pañuelo de encaje de Tambour que la Virgen estrenó en este besamanos, regalo de un hermano que ha pedido mantener el anonimato. La hermandad explica que la imagen irá estrenando estas prendas en las fechas señaladas del próximo año. El Perdón ya ha fijado para enero <a href='#perdon-iguala-cristo-angustias-enero-2027'>las igualás del Cristo y de la Virgen de las Angustias</a>.",
    "## La Amargura y su exaltación de la Navidad",
    "La Hermandad de la Amargura, que también tiene a la Inmaculada como titular, celebró el mismo martes su Función Solemne a las 11:00. Según ha contado en Facebook, la Banda de Música de Alcalá de Guadaíra ofreció un bando en los alrededores de la parroquia antes y después de la misa.",
    "Después, en la casa de hermandad, se bendijo el belén tradicional, montado por Javier y Álvaro Becerra, y Adrián García Pérez pronunció la exaltación de la Navidad. Lo presentó María Portillo. García Pérez es hermano de la Amargura y <a href='#pregonero-juvenil-semana-santa-2027-adrian-garcia-perez'>pronunciará el pregón juvenil de la Semana Santa de 2027</a>.",
    "En el acto, la hermandad entregó un recuerdo a Óscar Mejías, autor de su felicitación de Navidad de este año. Asistieron los Reyes Magos, el Gran Visir y la Estrella de la Ilusión de la Cabalgata de Alcalá. El Consejo General de Hermandades estuvo representado en la función de la Amargura."
   ],
   "seo": [
    "perdon-virgen-angustias-40-aniversario-encajes-amargura",
    "Virgen de las Angustias del Perdón: 40 años y nuevo ajuar",
    "Más de 80 devotos regalan blondas y encajes a la Virgen de las Angustias del Perdón de Alcalá por sus 40 años; la Amargura celebró su exaltación.",
    [
     "Hermandad del Perdón",
     "Virgen de las Angustias",
     "Hermandad de la Amargura",
     "Inmaculada Concepción",
     "Adrián García Pérez",
     "exaltación de la Navidad"
    ]
   ]
  },
  {
   "id": "belen-ayuntamiento-abierto-5-enero-certamen-nacimientos-cabalgata",
   "sec": "cultura",
   "kicker": "Navidad",
   "iso": "2026-12-09",
   "hora": "22:06",
   "src": "Ayuntamiento de Alcalá de Guadaíra",
   "fuente_url": "https://www.alcaladeguadaira.es/noticias/10061/abierto-el-belen-del-ayuntamiento",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "El Ayuntamiento de Alcalá abre su belén, con tortas y pan de Alcalá, hasta el 5 de enero",
   "sub": "La Cabalgata abre hasta el 23 de diciembre la inscripción del XIII Certamen de Nacimientos para los belenes de los vecinos",
   "caption": "Nacimiento tradicional instalado en la antesala del Salón de Plenos del Ayuntamiento de Alcalá de Guadaíra.",
   "foto": "belen-ayuntamiento-nacimiento-2026-of.jpg",
   "fotocredito": "Ayuntamiento de Alcalá de Guadaíra",
   "claves": [
    "El Ayuntamiento de Alcalá de Guadaíra abrió el miércoles 9 de diciembre su belén tradicional, que puede visitarse gratis hasta el 5 de enero.",
    "El horario es de lunes a viernes, de 10:00 a 14:00, excepto festivos.",
    "El nacimiento tiene 11 figuras de unos 90 centímetros e incluye tortas y pan de Alcalá entre sus elementos.",
    "La Cabalgata de Reyes abre hasta el 23 de diciembre la inscripción en el XIII Certamen de Nacimientos de Alcalá."
   ],
   "body": [
    "El Ayuntamiento de Alcalá de Guadaíra abrió el miércoles 9 de diciembre de 2026 su belén tradicional, que puede visitarse gratis hasta el 5 de enero, de lunes a viernes, de 10:00 a 14:00, excepto los festivos. Está en el hueco de la escalera de la zona noble de la casa consistorial, en la antesala de la Alcaldía y del Salón de Plenos.",
    "El nacimiento tiene 11 figuras de estilo tradicional de unos 90 centímetros de altura. Representa el Misterio, con San José, la Virgen y el Niño, además de los Reyes Magos, un pastor y los animales. Según el Ayuntamiento, se ha montado al modo andaluz, con plantas naturales de interior, cañizo, arpillera y paja.",
    "El toque local lo ponen los productos típicos de la ciudad: entre las figuras aparecen tortas y pan de Alcalá. La casa consistorial es una parada habitual de quienes hacen la ruta de belenes en estas fechas.",
    "## Certamen de Nacimientos de la Cabalgata",
    "La Asociación de Amigos de los Reyes Magos-Cabalgata de Alcalá ha abierto además la inscripción en el XIII Certamen de Nacimientos de Alcalá, según ha publicado en su perfil de Facebook. Pueden participar los vecinos con los belenes que monten en casa. El plazo termina el miércoles 23 de diciembre y las bases están en la web de la Cabalgata.",
    "La propia Cabalgata inauguró y bendijo el martes 8 sus dos nacimientos: el tradicional, en el número 27 de la calle Mairena, y uno de Playmobil, en el número 36 de la misma calle. En la bendición cantó la Escolanía de Santo Domingo Savio. Son dos de los <a href='#belenes-zambombas-cartero-real-hermandades-entidades-8-15-diciembre'>belenes que abrieron el 8 de diciembre en Alcalá</a>.",
    "<span class='howto'><b>Belén del Ayuntamiento.</b> Dónde: antesala del Salón de Plenos, Ayuntamiento de Alcalá de Guadaíra. Cuándo: del 9 de diciembre al 5 de enero, de lunes a viernes, de 10:00 a 14:00, excepto festivos. Entrada gratuita. <b>XIII Certamen de Nacimientos:</b> inscripción hasta el 23 de diciembre en cabalgatalcala.es.</span>"
   ],
   "seo": [
    "belen-ayuntamiento-alcala-certamen-nacimientos-2026",
    "Belén del Ayuntamiento de Alcalá: hasta el 5 de enero",
    "El belén del Ayuntamiento de Alcalá de Guadaíra se visita gratis hasta el 5 de enero de 10:00 a 14:00; el Certamen de Nacimientos admite inscripciones.",
    [
     "belén del Ayuntamiento",
     "Certamen de Nacimientos",
     "Cabalgata de Alcalá",
     "Navidad 2026",
     "pan de Alcalá",
     "calle Mairena"
    ]
   ]
  },
  {
   "id": "oscar-toro-ko-carlos-molina-malaga-wbc-internacional-gold",
   "sec": "deportes",
   "kicker": "Boxeo",
   "iso": "2026-12-09",
   "hora": "22:06",
   "src": "Alcalá+Deporte",
   "fuente_url": "https://www.alcalamasdeporte.com/noticias/8460/oscar-toro-diaz-derrota-por-ko-al-excampeon-mundial-carlos-molina-y-se-acerca-al-titulo-internacional-wbc-gold",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "El alcalareño Óscar Toro gana por KO al excampeón mundial Carlos Molina en el cuarto asalto",
   "sub": "La victoria en Málaga lo sitúa, según su equipo, entre los aspirantes al título WBC Internacional Gold",
   "caption": "Óscar Toro Díaz, con el brazo en alto junto al árbitro y a Carlos Molina tras el combate en Málaga.",
   "foto": "oscar-toro-ko-carlos-molina-malaga-of.jpg",
   "fotocredito": "Alcalá+Deporte",
   "claves": [
    "El boxeador de Alcalá de Guadaíra Óscar Toro Díaz ganó por KO en el cuarto asalto al excampeón mundial Carlos Molina.",
    "El combate se disputó en las instalaciones del Club Saga Heredia, en Málaga.",
    "Según su equipo, la victoria lo coloca entre los aspirantes al título WBC Internacional Gold del Consejo Mundial de Boxeo.",
    "La Delegación de Deportes del Ayuntamiento de Alcalá ha felicitado al púgil."
   ],
   "body": [
    "El boxeador de Alcalá de Guadaíra Óscar Toro Díaz ha ganado por KO en el cuarto asalto al excampeón mundial Carlos Molina, en un combate profesional disputado en las instalaciones del Club Saga Heredia, en Málaga, según ha informado Alcalá+Deporte, el portal deportivo del Ayuntamiento, el miércoles 9 de diciembre de 2026.",
    "Alcalá+Deporte considera la victoria un salto en la carrera profesional del púgil alcalareño por la experiencia y el palmarés de su rival, que fue campeón del mundo, y por su efecto en la clasificación internacional.",
    "## Aspirante al WBC Internacional Gold",
    "Tras el combate, Toro Díaz mejora su posición en la clasificación internacional. Según informa su equipo, el alcalareño se sitúa ahora entre los aspirantes a disputar el título WBC Internacional Gold del Consejo Mundial de Boxeo (WBC, por sus siglas en inglés).",
    "Ni el boxeador ni el Ayuntamiento han dado por ahora fecha, rival ni sede para una posible pelea por ese título.",
    "La información municipal no detalla la categoría de peso del combate ni la fecha exacta en que se celebró.",
    "## Felicitación municipal",
    "La Delegación de Deportes del Ayuntamiento de Alcalá de Guadaíra ha felicitado a Óscar Toro Díaz por la victoria y atribuye el resultado al trabajo del boxeador y de su equipo técnico.",
    "El boxeo alcalareño suma así otro resultado destacado en las últimas semanas, después de que la boxeadora María Pavón <a href='#maria-pavon-oro-mejor-boxeadora-antequera'>ganara un nuevo oro y el trofeo a la mejor boxeadora en Antequera</a>."
   ],
   "seo": [
    "oscar-toro-ko-carlos-molina-boxeo-alcala",
    "Boxeo: Óscar Toro tumba a Carlos Molina en Málaga",
    "El boxeador de Alcalá de Guadaíra Óscar Toro gana por KO en el cuarto asalto al excampeón mundial Carlos Molina y opta al WBC Internacional Gold.",
    [
     "Óscar Toro Díaz",
     "Carlos Molina",
     "boxeo",
     "WBC Internacional Gold",
     "Alcalá+Deporte",
     "Málaga"
    ]
   ]
  },
  {
   "id": "empleo-publico-asesor-juridico-cmim-plazo-8-enero",
   "sec": "economia",
   "kicker": "Empleo público",
   "iso": "2026-12-09",
   "hora": "22:06",
   "src": "Ayuntamiento de Alcalá de Guadaíra",
   "fuente_url": "https://www.alcaladeguadaira.es/noticias/10062/atencion-convocatorias-de-empleo-publico-recientes-del-ayuntamiento-de-alcala",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "El Ayuntamiento de Alcalá convoca una plaza fija de asesor jurídico para el Centro de Información a la Mujer",
   "sub": "El plazo de solicitud está abierto hasta el 8 de enero de 2027; la plaza de oficial de primera de mantenimiento cierra el 24 de diciembre",
   "caption": "Cartel del Ayuntamiento de Alcalá de Guadaíra que anuncia nuevas convocatorias de empleo público.",
   "foto": "empleo-publico-asesor-juridico-cmim-of.jpg",
   "fotocredito": "Ayuntamiento de Alcalá de Guadaíra",
   "claves": [
    "El Ayuntamiento de Alcalá de Guadaíra convoca una plaza de asesor o asesora jurídica para el Centro Municipal de Información a la Mujer.",
    "Es una plaza en propiedad de personal laboral, por turno libre.",
    "Las solicitudes se pueden presentar del 9 de diciembre de 2026 al 8 de enero de 2027.",
    "Sigue abierta hasta el 24 de diciembre la convocatoria de una plaza de oficial de primera de mantenimiento."
   ],
   "body": [
    "El Ayuntamiento de Alcalá de Guadaíra ha abierto la convocatoria de una plaza de asesor o asesora jurídica para el Centro Municipal de Información a la Mujer (CMIM). Es una plaza en propiedad de personal laboral, por turno libre, y las solicitudes pueden presentarse del miércoles 9 de diciembre de 2026 al viernes 8 de enero de 2027, según ha informado el Ayuntamiento.",
    "La convocatoria, las bases generales y las específicas y el formulario de inscripción están en la plataforma municipal de convocatorias, alcalaguadaira.convoca.online. Allí figuran los requisitos de titulación, el sistema de selección, las pruebas y la tasa de examen, que la nota municipal no detalla.",
    "Al ser turno libre, puede optar cualquier persona que cumpla los requisitos de las bases, no solo quien ya trabaje en el Ayuntamiento.",
    "## Qué es el CMIM",
    "El Centro Municipal de Información a la Mujer es el servicio del Ayuntamiento que informa y asesora a las mujeres sobre sus derechos y atiende a víctimas de violencia de género. Estos centros, que existen en muchos municipios andaluces, suelen contar con asesoría jurídica, atención psicológica e información sobre empleo y recursos sociales.",
    "## Otra plaza abierta",
    "El Ayuntamiento recuerda que sigue abierto hasta el jueves 24 de diciembre el plazo de la <a href='#convocatoria-plaza-oficial-primera-mantenimiento-24-diciembre'>plaza de oficial de primera de mantenimiento</a>, también de personal laboral fijo por turno libre. Sus bases y su formulario están en la misma plataforma.",
    "Las dos plazas se suman a otros procesos de empleo público en marcha en la ciudad, como la oposición a cinco plazas de bombero, que <a href='#bomberos-oposicion-cinco-plazas-primera-prueba-2-diciembre'>celebró su primera prueba el 2 de diciembre</a>.",
    "<span class='howto'><b>Asesor/a jurídico/a del CMIM (una plaza).</b> Tipo: personal laboral en propiedad, turno libre. Plazo: del 9 de diciembre de 2026 al 8 de enero de 2027. <b>Oficial de primera de mantenimiento (una plaza):</b> plazo hasta el 24 de diciembre de 2026. Bases y formulario: alcalaguadaira.convoca.online.</span>"
   ],
   "seo": [
    "plaza-asesor-juridico-centro-informacion-mujer-alcala",
    "Empleo público en Alcalá: plaza de asesor jurídico del CMIM",
    "El Ayuntamiento de Alcalá de Guadaíra convoca una plaza fija de asesor jurídico para el Centro de Información a la Mujer, con plazo hasta el 8 de enero.",
    [
     "empleo público",
     "Ayuntamiento de Alcalá de Guadaíra",
     "Centro Municipal de Información a la Mujer",
     "asesor jurídico",
     "oficial de mantenimiento",
     "oposiciones"
    ]
   ]
  },
  {
   "id": "ruta-blas-infante-recorrido-centro-cierre-dia-bandera-2026",
   "sec": "cultura",
   "kicker": "Memoria e identidad",
   "iso": "2026-12-09",
   "hora": "07:01",
   "src": "Ayuntamiento de Alcalá de Guadaíra",
   "fuente_url": "https://www.alcaladeguadaira.es/noticias/10060/la-ruta-de-blas-infante-pone-el-broche-final-a-la-programacion-municipal-del-dia-de-la-bandera",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "La Ruta de Blas Infante recorre el centro de Alcalá y cierra la programación del Día de la Bandera",
   "sub": "El itinerario une el regionalismo de Juan Talavera, la figura de Méndez Bejarano y lugares ligados a la historia republicana de la ciudad",
   "caption": "Participantes en la Ruta de Blas Infante junto al busto dedicado al político andalucista en el parque que lleva su nombre, en Alcalá de Guadaíra.",
   "foto": "ruta-blas-infante-recorrido-busto-parque-of.jpg",
   "fotocredito": "Ayuntamiento de Alcalá de Guadaíra",
   "claves": [
    "La Ruta de Blas Infante cerró el sábado 5 de diciembre la programación municipal de Alcalá de Guadaíra por el Día de la Bandera de Andalucía.",
    "Alcalá se adhirió hace un año a la Ruta de Blas Infante, un itinerario que reúne a 10 municipios andaluces.",
    "El recorrido pasó por la Cuesta de Santa María, la Plaza del Derribo, el Teatro Gutiérrez de Alba, La Plazuela y el Parque de Blas Infante.",
    "La visita recordó al último alcalde republicano, Juan Clemente Trujillo, al doctor Pedro Vallina y al intelectual Mario Méndez Bejarano."
   ],
   "body": [
    "La Ruta de Blas Infante cerró el sábado 5 de diciembre la programación que el Área de Identidad del Ayuntamiento de Alcalá de Guadaíra organizó por el 4 de Diciembre, Día de la Bandera de Andalucía. El recorrido, a pie y con reserva previa, llevó a los participantes por el casco histórico y terminó junto al busto de Blas Infante.",
    "Alcalá se adhirió hace un año a la Ruta de Blas Infante, un itinerario que reúne a 10 municipios andaluces y señala los lugares vinculados a la historia del andalucismo. La versión alcalareña relaciona la ciudad con la arquitectura regionalista de Juan Talavera y Aníbal González, con el andalucismo cultural de Mario Méndez Bejarano y con la propia figura de Infante.",
    "## Un recorrido por el casco histórico",
    "La visita subió por la calle José Lafita hasta la Plaza del Derribo, donde se explicaron la Cuesta de Santa María, la iglesia de Santiago y la antigua casa cuartel. En ese tramo se recordó al doctor Pedro Vallina y al último alcalde republicano de Alcalá, Juan Clemente Trujillo, según la nota municipal.",
    "Después, el grupo bajó por las calles Herreros y Nuestra Señora del Águila hasta el Teatro Gutiérrez de Alba. Allí se detuvo en la calle Méndez Bejarano, dedicada al intelectual relacionado con Blas Infante, cuyos restos están en el cementerio de Alcalá.",
    "La ruta siguió por La Plazuela, una de las plazas de estilo regionalista de la ciudad, y terminó en el Parque Centro, junto al Museo y la Casa de la Cultura, y en el Parque de Blas Infante, donde está el busto del político andalucista.",
    "## Valoración municipal",
    "El delegado del Área de Identidad, Christopher Rivas, sostiene que la ruta «favorece la recuperación y puesta en valor de elementos patrimoniales e históricos que han pasado inadvertidos con el paso del tiempo». Según Rivas, el itinerario «ha rescatado a personas y realidades de la ciudad que habían quedado en el olvido».",
    "La ruta fue la última cita de un programa que incluyó la proyección del documental «Ellas en la ciudad», el concierto de Alba Molina y Álvaro Gandul y el reconocimiento a la comparsa que llevó a Blas Infante al Carnaval, recogido en <a href='#comparsa-el-patriota-reconocimiento-identidad-andaluza-ruta-blas-infante'>el homenaje a «El Patriota»</a>. El programa completo se detalló en <a href='#dia-bandera-andalucia-2026-documental-ellas-en-la-ciudad-ruta-blas-infante'>la previa del Día de la Bandera</a>.",
    "El Ayuntamiento no ha informado de cuántas personas participaron ni de si habrá nuevas visitas guiadas. Las reservas para esta edición se hicieron en la web municipal de entradas, entradas.alcaladeguadaira.es."
   ],
   "seo": [
    "ruta-blas-infante-alcala-guadaira-dia-bandera",
    "Ruta de Blas Infante en Alcalá: cierre del 4 de Diciembre",
    "La Ruta de Blas Infante cerró el 5 de diciembre el programa del Día de la Bandera en Alcalá de Guadaíra, con paradas en el casco histórico y La Plazuela.",
    [
     "Ruta de Blas Infante",
     "Día de la Bandera",
     "Christopher Rivas",
     "Juan Talavera",
     "Méndez Bejarano",
     "patrimonio regionalista"
    ]
   ]
  },
  {
   "id": "centro-civico-cultural-sur-tres-anos-merienda-vecinos",
   "sec": "alcala",
   "kicker": "Barrios",
   "iso": "2026-12-09",
   "hora": "07:01",
   "src": "Ayuntamiento de Alcalá de Guadaíra",
   "fuente_url": "https://www.alcaladeguadaira.es/noticias/10056/el-centro-civico-cultural-sur-cumple-tres-anos-desde-su-inauguracion",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "El Centro Cívico Cultural Sur de Alcalá celebra sus tres años con una merienda con usuarios y vecinos",
   "sub": "El edificio del Campo de las Beatas, de casi 1.000 metros cuadrados, costó 1,3 millones de euros al Ayuntamiento",
   "caption": "Asistentes a la celebración del tercer aniversario del Centro Cívico Cultural Sur, en Alcalá de Guadaíra.",
   "foto": "centro-civico-cultural-sur-tres-anos-of.jpg",
   "fotocredito": "Ayuntamiento de Alcalá de Guadaíra",
   "claves": [
    "El Centro Cívico Cultural Sur de Alcalá de Guadaíra ha cumplido tres años desde su inauguración y lo ha celebrado con una merienda para usuarios y vecinos.",
    "La alcaldesa, Ana Isabel Jiménez, asistió al acto, según informó el Ayuntamiento el 4 de diciembre.",
    "El edificio tiene casi 1.000 metros cuadrados en tres plantas y el Ayuntamiento invirtió en él 1,3 millones de euros."
   ],
   "body": [
    "El Centro Cívico Cultural Sur de Alcalá de Guadaíra ha cumplido tres años desde su inauguración. El Ayuntamiento lo celebró con un acto y una merienda para usuarios y vecinos del barrio, al que asistió la alcaldesa, Ana Isabel Jiménez, según informó el propio Ayuntamiento el viernes 4 de diciembre.",
    "En su intervención, la alcaldesa recordó el reto que planteó a los vecinos cuando se abrió el centro: «llenar de vida este edificio». «Asumisteis el compromiso y lo habéis conseguido con creces», afirmó Jiménez, según la nota municipal, que define el centro como un punto de referencia para la zona.",
    "## Casi 1.000 metros cuadrados en el Campo de las Beatas",
    "El edificio está en el Campo de las Beatas y da servicio a los barrios del Distrito Sur. Tiene casi 1.000 metros cuadrados construidos repartidos en tres plantas, con aulas, salones comunes, cafetería y una terraza con vistas a los pinares de Oromana. Se entra por la zona de aparcamiento, frente al centro de salud del Campo de las Beatas y el campo de fútbol, y por la avenida Reyes Católicos.",
    "El Ayuntamiento invirtió 1,3 millones de euros en la obra, según los datos que dio en octubre de 2023, cuando la alcaldesa visitó el edificio en construcción junto a los entonces delegados de Urbanismo, Jesús Mora, y de Hábitat Urbano, David Delgado.",
    "El proyecto preveía reunir en el centro actividades sociales, culturales, formativas y de ocio, y acercar a la zona sur algunos trámites municipales para evitar desplazamientos al centro de la ciudad. La nota del aniversario no detalla cuántas personas usan el centro ni qué actividades o servicios administrativos ofrece hoy."
   ],
   "seo": [
    "centro-civico-cultural-sur-alcala-tres-anos",
    "Centro Cívico Sur de Alcalá cumple tres años",
    "El Centro Cívico Cultural Sur de Alcalá de Guadaíra celebra su tercer aniversario con usuarios y vecinos; el edificio costó 1,3 millones de euros.",
    [
     "Centro Cívico Cultural Sur",
     "Campo de las Beatas",
     "Distrito Sur",
     "Ana Isabel Jiménez",
     "participación vecinal"
    ]
   ]
  },
  {
   "id": "rafa-reyes-alvaro-abad-campeones-fip-promises-alemania-master-oeiras",
   "sec": "deportes",
   "kicker": "Pádel",
   "iso": "2026-12-09",
   "hora": "07:01",
   "src": "Alcalá+Deporte",
   "fuente_url": "https://www.alcalamasdeporte.com/noticias/8459/rafa-reyes-moreno-y-alvaro-abad-diaz-campeones-del-fip-promises-de-alemania-y-clasificados-para-el-master-europeo",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "Rafa Reyes y Álvaro Abad ganan el FIP Promises de Alemania y se clasifican para el Máster europeo de pádel",
   "sub": "La pareja suma su segundo título internacional de la temporada y jugará la próxima semana en Oeiras (Portugal) con las ocho mejores parejas de Europa",
   "caption": "Rafa Reyes Moreno y Álvaro Abad Díaz, en lo más alto del podio del FIP Promises de Tönisvorst (Alemania).",
   "foto": "rafa-reyes-alvaro-abad-fip-promises-tonisvorst-of.jpg",
   "fotocredito": "Alcalá+Deporte",
   "claves": [
    "Rafa Reyes Moreno y Álvaro Abad Díaz han ganado el FIP Promises de Tönisvorst (Alemania), prueba del circuito de la Federación Internacional de Pádel.",
    "En la final vencieron al neerlandés Darán Jans y al británico Junior Brydolf.",
    "Es su segundo título internacional de la temporada, en la que suman además cuatro finales y cuatro semifinales.",
    "El triunfo les clasifica para el Máster europeo de Oeiras (Portugal), que se juega la próxima semana con las ocho mejores parejas de Europa."
   ],
   "body": [
    "Los jugadores de pádel Rafa Reyes Moreno y Álvaro Abad Díaz han ganado el FIP Promises de Tönisvorst (Alemania), una prueba del circuito anual de la Federación Internacional de Pádel (FIP), según ha informado Alcalá+Deporte, el portal deportivo del Ayuntamiento de Alcalá de Guadaíra, el martes 8 de diciembre.",
    "El torneo se jugó en las pistas de Peakz Padel Tönisvorst. En la final, la pareja española se impuso al neerlandés Darán Jans y al británico Junior Brydolf. El portal municipal no ha publicado el resultado de los sets.",
    "## Segundo título de la temporada",
    "Con este triunfo, Reyes y Abad suman dos títulos internacionales en la temporada, además de cuatro finales y otras cuatro semifinales en el circuito.",
    "La victoria en Alemania les da plaza en el Máster europeo, que se disputará la próxima semana en Oeiras (Portugal) y reunirá a las ocho mejores parejas de Europa del circuito.",
    "La Delegación de Deportes del Ayuntamiento de Alcalá ha felicitado a los dos jugadores por sus resultados."
   ],
   "seo": [
    "rafa-reyes-alvaro-abad-fip-promises-alemania",
    "Rafa Reyes y Álvaro Abad ganan el FIP Promises",
    "Rafa Reyes Moreno y Álvaro Abad Díaz ganan el FIP Promises de Tönisvorst (Alemania) y jugarán el Máster europeo de pádel en Oeiras (Portugal).",
    [
     "pádel",
     "FIP Promises",
     "Rafa Reyes Moreno",
     "Álvaro Abad Díaz",
     "Máster europeo",
     "Alcalá+Deporte"
    ]
   ]
  },
  {
   "id": "contratos-alcala-2026-indefinidos-sepe",
   "sec": "economia",
   "kicker": "Contratos",
   "iso": "2026-12-09",
   "hora": "04:23",
   "src": "El Panadero",
   "fuente_url": "https://sede.sepe.gob.es/es/portaltrabaja/resources/sede/datos_abiertos/datos/Contratos_por_municipios_2026_csv.csv",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "El 37,3 % de los contratos firmados en Alcalá en 2026 son indefinidos, frente al 3,6 % de 2019",
   "sub": "De enero a octubre se registraron 20.375 contratos, un 0,8 % más que en el mismo periodo de 2025 y un 37,8 % menos que antes de la pandemia",
   "caption": "Gráfico con los contratos registrados en Alcalá de Guadaíra de enero a octubre de cada año desde 2016, por tipo de contrato, según el SEPE.",
   "foto": "contratos-alcala-2026-indefinidos-sepe-gfx.jpg",
   "fotocredito": "Gráfico El Panadero",
   "encuadre": "contain",
   "claves": [
    "De enero a octubre de 2026 se registraron 20.375 contratos de trabajo en Alcalá de Guadaíra, según el Servicio Público de Empleo Estatal (SEPE).",
    "De ellos, 7.606 fueron indefinidos desde el inicio, el 37,3 %; en el mismo periodo de 2019 eran 1.178 de 32.767, el 3,6 %.",
    "El número de contratos sube un 0,8 % respecto a enero-octubre de 2025, pero es un 37,8 % menor que en 2019.",
    "La proporción de indefinidos de Alcalá supera a la de Dos Hermanas (36,2 %), Utrera (28,6 %) y la provincia de Sevilla (34,7 %)."
   ],
   "body": [
    "De enero a octubre de 2026 se registraron en Alcalá de Guadaíra 20.375 contratos de trabajo, y 7.606 de ellos fueron indefinidos desde el primer día, el 37,3 %, según los datos abiertos de contratos por municipios del Servicio Público de Empleo Estatal (SEPE). En el mismo periodo de 2019, los indefinidos iniciales eran 1.178 de 32.767, el 3,6 %.",
    "Los contratos temporales fueron 11.849, el 58,2 % del total. Otros 920 fueron temporales convertidos en indefinidos. Con esas conversiones, el 41,8 % de los contratos registrados en Alcalá este año son indefinidos. La proporción de indefinidos iniciales es la más alta de la serie, que empieza en 2016.",
    "## Contratos en Alcalá: leve subida tras la caída de 2025",
    "Los 20.375 contratos de 2026 son 167 más que de enero a octubre de 2025, cuando hubo 20.208, un 0,8 % más. El año pasado el número había bajado un 11,9 %. La cifra de 2026 es la segunda más baja de los 11 años analizados. Frente a 2019, último año antes de la pandemia, Alcalá registra 12.392 contratos menos, un 37,8 % menos.",
    "La caída desde 2019 se concentra en los temporales, que han pasado de 30.224 a 11.849, un 60,8 % menos. Los indefinidos iniciales se han multiplicado por más de seis. El cambio empieza en 2022, el año en que se aplicó la reforma laboral del Real Decreto-ley 32/2021, que limitó los contratos temporales y extendió el contrato fijo discontinuo. Ese año, los indefinidos iniciales pasaron del 3,6 % al 24,5 % del total.",
    "Menos contratos no significa necesariamente menos empleo. Quien tiene un contrato indefinido o fijo discontinuo no firma uno nuevo cada vez que vuelve a trabajar, mientras que antes de la reforma era frecuente encadenar contratos temporales de días o semanas. Los ficheros del SEPE cuentan contratos, no personas ni puestos de trabajo. En noviembre, Alcalá tenía <a href='#paro-noviembre-2026-alcala-5768'>5.768 parados registrados, 861 menos que un año antes</a>.",
    "## La industria sube y la agricultura baja",
    "Los servicios suman 13.232 contratos en 2026, el 64,9 % del total y casi los mismos que en 2025. La industria registró 4.093, el 20,1 %, con 377 más que el año pasado, un 10,1 % más. La construcción bajó un 2,4 %, hasta 2.294, y la agricultura un 14,9 %, hasta 756; en 2016 la agricultura sumó 1.999 contratos en esos mismos meses. Por sexo, las mujeres firmaron 7.610 contratos, el 37,4 %, y 2.519 de los 7.606 indefinidos iniciales.",
    "## Dos Hermanas, Utrera y la provincia",
    "La proporción de indefinidos de Alcalá es mayor que la de su entorno. En Dos Hermanas, 12.213 de los 33.727 contratos de enero a octubre fueron indefinidos iniciales, el 36,2 %. En Utrera fueron 3.545 de 12.410, el 28,6 %. En la provincia de Sevilla, la suma de los 106 municipios da 213.044 indefinidos de 614.683 contratos, el 34,7 %.",
    "En volumen, Dos Hermanas sumó un 13,3 % más de contratos que en 2025; Utrera, un 0,8 % más, y la provincia, un 1 % más. Desde 2019, la caída de Alcalá (37,8 %) es mayor que la de la provincia (35,9 %) y Dos Hermanas (24,4 %), y menor que la de Utrera (45,5 %). Los datos de contratos de noviembre por municipios aún no están publicados.",
    "<span class='howto'><b>De dónde salen los datos.</b> SEPE, datos abiertos de contratos registrados por municipios, de enero de 2016 a octubre de 2026 (<a href='https://sede.sepe.gob.es/es/portaltrabaja/resources/sede/datos_abiertos/datos/Contratos_por_municipios_2026_csv.csv'>fichero de 2026</a>). Se comparan los meses de enero a octubre de cada año porque 2026 llega hasta octubre y el fichero de 2020 no trae diciembre. Los convertidos en indefinidos se calculan como la diferencia entre el total y los contratos iniciales, porque el SEPE oculta las cifras menores de cinco. La provincia es la suma de sus 106 municipios.</span>"
   ],
   "seo": [
    "contratos-indefinidos-alcala-guadaira-2026-sepe",
    "Contratos en Alcalá: 37,3 % indefinidos en 2026",
    "De enero a octubre de 2026 se firmaron 20.375 contratos en Alcalá de Guadaíra, el 37,3 % indefinidos desde el inicio, frente al 3,6 % de 2019, según SEPE.",
    [
     "contratos de trabajo",
     "SEPE",
     "reforma laboral",
     "contrato indefinido",
     "Dos Hermanas",
     "Utrera",
     "empleo"
    ]
   ]
  },
  {
   "id": "pregonero-juvenil-semana-santa-2027-adrian-garcia-perez",
   "sec": "hermandades",
   "kicker": "Semana Santa",
   "iso": "2026-12-08",
   "hora": "21:58",
   "src": "Hermandad del Perdón (Facebook)",
   "fuente_url": "https://www.facebook.com/perdondealcala/posts/pfbid0skLEaJT8RmjGrqNjtMCDjpC4qxQYdBS6hGuaHaByVZdWnHGMunYPr2jg7Aor7jRbl",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "Adrián García Pérez, de 24 años, será el pregonero juvenil de la Semana Santa 2027 de Alcalá",
   "sub": "El nuevo pregonero, criado en Pablo VI, es hermano de la Amargura y secretario tercero de la junta de gobierno del Águila",
   "caption": "Adrián García Pérez, pregonero juvenil de la Semana Santa 2027 de Alcalá de Guadaíra, ante el azulejo del Cristo del Amor.",
   "foto": "pregonero-juvenil-2027-adrian-garcia-perez-of.jpg",
   "fotocredito": "Facebook de la Hermandad del Perdón",
   "claves": [
    "Adrián García Pérez, de 24 años, ha sido nombrado pregonero juvenil de la Semana Santa 2027 de Alcalá de Guadaíra.",
    "El pregón juvenil lo organiza la juventud de la Hermandad del Perdón, que ha dado a conocer el nombramiento en su perfil de Facebook.",
    "García es graduado en Ciencias Políticas por la Universidad Complutense y ha estudiado las hermandades desde la sociología y la ciencia política.",
    "Es hermano de la Amargura desde niño y secretario tercero de la junta de gobierno de la Hermandad del Águila."
   ],
   "body": [
    "Adrián García Pérez, vecino de Alcalá de Guadaíra de 24 años, pronunciará el pregón juvenil de la Semana Santa de 2027. Lo ha anunciado la Hermandad del Perdón en su perfil de Facebook. Su grupo joven es el que organiza cada año este pregón, dedicado a la forma de vivir la Semana Santa de los cofrades más jóvenes de la ciudad.",
    "Según la semblanza que ha difundido el Perdón, García nació y pasó su infancia en el barrio de Pablo VI. Al cumplir los 18 años se marchó a Madrid, donde vivió cuatro años y se graduó en Ciencias Políticas por la Universidad Complutense. Después hizo un máster en Consultoría Económica en la Universidad de Sevilla y ahora sigue formándose en Comunicación Política.",
    "## Las hermandades, también como objeto de estudio",
    "La hermandad destaca que parte de su trabajo académico ha tratado el fenómeno de las cofradías desde la sociología y la ciencia política. Según el Perdón, esa investigación aporta claves para entender cómo viven hoy los jóvenes la religiosidad y qué papel tienen las hermandades en la sociedad actual.",
    "Su vida parroquial está ligada a San Mateo, donde recibió su formación cristiana y donde hoy es catequista. Pertenece desde niño a la Hermandad de la Amargura y colabora en su equipo de comunicación. También es hermano de la Hermandad de Santa María del Águila, en cuya junta de gobierno ocupa el cargo de secretario tercero.",
    "La Hermandad de la Amargura, que este mes prepara la <a href='#amargura-procesion-nino-dios-2-enero-cartel-adviento-hermandades'>procesión del Niño Dios del 2 de enero</a>, ha felicitado en sus redes a su hermano. La corporación considera el nombramiento un reconocimiento a su compromiso y a su vínculo con las tradiciones cofrades de Alcalá, y confía en que sabrá transmitir lo que significa vivir la Semana Santa siendo joven.",
    "Ni el Perdón ni la Amargura han detallado todavía la fecha ni el lugar del pregón juvenil de 2027."
   ],
   "seo": [
    "pregonero-juvenil-semana-santa-2027-alcala-adrian-garcia",
    "Pregonero juvenil Semana Santa 2027 Alcalá: Adrián García",
    "Adrián García Pérez, de 24 años y hermano de la Amargura y del Águila, dará el pregón juvenil de la Semana Santa 2027 de Alcalá de Guadaíra.",
    [
     "pregón juvenil",
     "Semana Santa 2027",
     "Hermandad del Perdón",
     "Hermandad de la Amargura",
     "Hermandad del Águila",
     "Pablo VI"
    ]
   ]
  },
  {
   "id": "rocio-peregrinacion-extraordinaria-almonte-ano-jubilar-hermandades",
   "sec": "hermandades",
   "kicker": "Rocío",
   "iso": "2026-12-08",
   "hora": "12:36",
   "src": "Hermandad del Rocío de Alcalá de Guadaíra (Facebook)",
   "fuente_url": "https://www.facebook.com/permalink.php?story_fbid=pfbid02SBNG141JfVYt8RWJq7vKQwJLVQsE9hF3iCG3WXVEW1XXA8wWMpH8hVPhyVuZEuEtl&id=61567806238125",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "La Hermandad del Rocío de Alcalá peregrina a Almonte con más de una decena de hermandades en el Año Jubilar",
   "sub": "La misa de su peregrinación extraordinaria anual se celebró el lunes 7 en la parroquia de la Asunción, con los estandartes de las cofradías alcalareñas",
   "caption": "Altar con el Simpecado de la Hermandad del Rocío de Alcalá de Guadaíra, preparado para la misa de la peregrinación extraordinaria en Almonte.",
   "foto": "rocio-peregrinacion-almonte-altar-simpecado-of.jpg",
   "fotocredito": "Facebook de la Hermandad del Rocío de Alcalá de Guadaíra",
   "claves": [
    "La Hermandad de Nuestra Señora del Rocío de Alcalá de Guadaíra celebró el lunes 7 de diciembre de 2026 su peregrinación extraordinaria anual a Almonte.",
    "La misa fue a las 11:00 en la parroquia de Nuestra Señora de la Asunción de Almonte, donde está la Virgen del Rocío durante su estancia en el pueblo.",
    "Más de una decena de hermandades de Alcalá acompañaron a la del Rocío con sus estandartes, según la propia hermandad.",
    "Al ser Año Jubilar del Rocío, concedido por la Santa Sede, los peregrinos podían ganar la indulgencia plenaria cumpliendo las condiciones de la Iglesia."
   ],
   "body": [
    "La Hermandad de Nuestra Señora del Rocío de Alcalá de Guadaíra celebró el lunes 7 de diciembre su peregrinación extraordinaria anual a Almonte, acompañada por más de una decena de hermandades alcalareñas con sus estandartes. La misa fue a las 11:00 en la parroquia de Nuestra Señora de la Asunción, según ha informado la hermandad en su perfil de Facebook.",
    "La peregrinación tuvo este año un escenario distinto. La Virgen del Rocío se encuentra en Almonte, y con motivo de esa venida la Santa Sede ha concedido un Año Jubilar. Por eso la hermandad alcalareña llevó su peregrinación a la parroquia de la Asunción, donde se venera a la Virgen durante su estancia en el pueblo.",
    "La eucaristía la presidió el director espiritual de la hermandad, José Antonio Martínez Jiménez. El acompañamiento musical corrió a cargo del coro de la propia corporación, como es habitual en esta cita. Según la hermandad, los asistentes podían ganar la indulgencia plenaria del Año Jubilar si cumplían las condiciones que establece la Iglesia.",
    "## Las hermandades de Alcalá, con sus estandartes",
    "La presencia del resto de cofradías de la ciudad fue la novedad de esta edición. El Consejo General de Hermandades y Cofradías de Alcalá de Guadaíra anunció en sus redes que las hermandades alcalareñas participarían con sus estandartes. La del Rocío habló de «más de una decena» y agradeció el gesto a todas ellas.",
    "En la peregrinación participaron también, como cada año, niños y jóvenes de San Juan de Dios. La hermandad recuerda que los acompañan desde hace más de cuatro décadas.",
    "Antes de la misa, la hermandad compartió una imagen del altar preparado para su Simpecado en Almonte. Agradeció el trabajo al equipo de Priostía y a las personas que colaboraron en el montaje.",
    "La hermandad, con sede en la parroquia de San Agustín, celebró en noviembre <a href='#rocio-xliii-aniversario-pregonero-2027-nuevas-reglas'>su 43 aniversario</a>, después de aprobar en cabildo sus nuevas Reglas. Su siguiente cita fuera de Alcalá ya tiene fecha: una representación de la hermandad asistió el 26 de noviembre a la reunión de la Asociación Camino del Rocío Sin Barreras, que prepara su sexta edición para los días 2, 3 y 4 de abril de 2027. Esta iniciativa organiza la peregrinación para personas con discapacidad o con dificultades para hacer el camino.",
    "<span class='howto'>Próxima cita: VI Camino del Rocío Sin Barreras, del 2 al 4 de abril de 2027, organizado por la asociación del mismo nombre con la colaboración de las hermandades rocieras.</span>"
   ],
   "seo": [
    "hermandad-rocio-alcala-peregrinacion-extraordinaria-almonte-ano-jubilar",
    "Rocío de Alcalá: peregrinación a Almonte en el Año Jubilar",
    "La Hermandad del Rocío de Alcalá de Guadaíra peregrinó el 7 de diciembre a Almonte con más de una decena de hermandades locales y sus estandartes.",
    [
     "Hermandad del Rocío de Alcalá",
     "Almonte",
     "Año Jubilar del Rocío",
     "Consejo de Hermandades de Alcalá",
     "Simpecado",
     "Camino del Rocío Sin Barreras"
    ]
   ]
  },
  {
   "id": "cuento-los-ninos-de-oro-cabalgata-presentacion-teatro-gutierrez-alba",
   "sec": "cultura",
   "kicker": "Navidad",
   "iso": "2026-12-08",
   "hora": "12:36",
   "src": "Cabalgata de Reyes Magos de Alcalá de Guadaíra (Facebook)",
   "fuente_url": "https://www.facebook.com/cabalgatadealcala/posts/pfbid02Y8gvzeqaL3MAzLxrXaSECGkK3Px7pjJtihAYzBko9oKnokDTwp2X7PJdWi8KToEql",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "La Cabalgata de Alcalá presenta el jueves 10 el cuento «Los niños de oro» en el Teatro Gutiérrez de Alba",
   "sub": "El acto, a las 20:00 y con entrada libre hasta completar aforo, contará con la Escolanía de María Santísima de la Trinidad",
   "caption": "Invitación de la Asociación de Amigos de los Reyes Magos-Cabalgata de Alcalá a la presentación del cuento «Los niños de oro».",
   "foto": "cuento-los-ninos-de-oro-cabalgata-invitacion-of.jpg",
   "encuadre": "contain",
   "fotocredito": "Facebook de la Cabalgata de Reyes Magos de Alcalá de Guadaíra",
   "claves": [
    "La Asociación de Amigos de los Reyes Magos-Cabalgata de Alcalá de Guadaíra presenta el cuento «Los niños de oro» el jueves 10 de diciembre de 2026 a las 20:00.",
    "El acto será en el Teatro Gutiérrez de Alba, en la calle Nuestra Señora del Águila, 49, con entrada libre hasta completar aforo.",
    "El cuento lo han escrito Aurora Boge Rojas y Dania García-Donas Márquez, y lo han ilustrado Macarena Boge Rojas y Lola García-Donas Márquez."
   ],
   "body": [
    "La Asociación de Amigos de los Reyes Magos-Cabalgata de Alcalá de Guadaíra presenta el jueves 10 de diciembre, a las 20:00, el cuento «Los niños de oro» en el Teatro Gutiérrez de Alba. La entrada es libre hasta completar el aforo, según ha anunciado la asociación en su perfil de Facebook.",
    "El libro lo firman como autoras Aurora Boge Rojas y Dania García-Donas Márquez. Las ilustraciones son de Macarena Boge Rojas y Lola García-Donas Márquez. La Cabalgata no ha adelantado el argumento del cuento ni si se pondrá a la venta ni a qué precio.",
    "La presentación tendrá música. Intervendrá la Escolanía de María Santísima de la Trinidad, según la invitación que ha difundido la asociación. El teatro está en la calle Nuestra Señora del Águila, número 49.",
    "## Una semana cargada para la Cabalgata",
    "La presentación llega en plena cuenta atrás hacia el 5 de enero de 2027. Este martes 8 de diciembre, a las 13:00, la Cabalgata inaugura y bendice su Nacimiento, repartido en dos locales de la calle Mairena: uno tradicional en el número 27 y otro de Playmobil en el número 36, como recogió El Panadero en <a href='#belenes-zambombas-cartero-real-hermandades-entidades-8-15-diciembre'>su agenda de belenes y zambombas</a>.",
    "La asociación mantiene además su IX Ciclo de Teatro Infantil. El sábado 12 de diciembre, a las 12:00, la compañía Teatro Divertido representará «Cazadores de tesoros» en la calle Antonio Guerra Ojeda. En su taller siguen los trabajos de <a href='#cabalgata-reyes-2027-construccion-carrozas-taller-grinch'>las más de doce carrozas nuevas</a> que saldrán a la calle la tarde del 5 de enero. El cartel de esa salida lo firma <a href='#cartel-cabalgata-reyes-2027-mariano-fernandez-goncer'>Mariano Fernández Goncer</a>.",
    "<span class='howto'>Presentación de «Los niños de oro»: jueves 10 de diciembre, 20:00. Teatro Gutiérrez de Alba, calle Nuestra Señora del Águila, 49. Entrada libre hasta completar aforo.</span>"
   ],
   "seo": [
    "cuento-los-ninos-de-oro-cabalgata-alcala-teatro-gutierrez-alba",
    "«Los niños de oro»: cuento de la Cabalgata de Alcalá",
    "La Cabalgata de Reyes de Alcalá de Guadaíra presenta el cuento «Los niños de oro» el jueves 10 de diciembre a las 20:00 en el Teatro Gutiérrez de Alba.",
    [
     "Cabalgata de Reyes Magos de Alcalá",
     "Los niños de oro",
     "Teatro Gutiérrez de Alba",
     "Escolanía de María Santísima de la Trinidad",
     "Navidad 2026",
     "cuento infantil"
    ]
   ]
  },
  {
   "id": "calle-malas-mananas-estreno-8-diciembre-encendido-navideno",
   "sec": "alcala",
   "kicker": "Obras",
   "iso": "2026-12-07",
   "hora": "21:53",
   "src": "Ayuntamiento de Alcalá de Guadaíra (Facebook)",
   "fuente_url": "https://www.facebook.com/aytoguadaira/posts/pfbid02QeuZvtfrgnx3AKWVjiNmts6achpsQpKXxjoCGhYTUbkE559WJUzkLJnpJXGPD1SKl",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "Alcalá estrena la calle Malas Mañanas reformada con encendido navideño y merienda para los vecinos",
   "sub": "La alcaldesa, Ana Isabel Jiménez, sostiene que la reforma convierte Malas Mañanas en «una de las mejores calles de Alcalá para vivir»",
   "caption": "Vecinos en la calle Malas Mañanas durante el estreno de la reforma y el encendido del alumbrado navideño, el 8 de diciembre de 2026.",
   "foto": "calle-malas-mananas-inauguracion-vecinos-alumbrado-of.jpg",
   "fotocredito": "Facebook del Ayuntamiento de Alcalá de Guadaíra",
   "claves": [
    "El Ayuntamiento de Alcalá de Guadaíra estrenó el martes 8 de diciembre de 2026 la calle Malas Mañanas tras su rehabilitación integral.",
    "Según el Ayuntamiento, la calle tiene ahora arbolado, alumbrado nuevo y mobiliario urbano, y la reordenación del tráfico no ha eliminado ninguna plaza de aparcamiento.",
    "El acto incluyó el encendido del alumbrado navideño, un paseo por la calle, una proyección audiovisual y chocolate con churros.",
    "El Ayuntamiento no ha detallado el coste de la obra ni qué parte han asumido la Diputación de Sevilla y Emasesa."
   ],
   "body": [
    "El Ayuntamiento de Alcalá de Guadaíra estrenó en la tarde del martes 8 de diciembre de 2026 la calle Malas Mañanas, tras las obras de rehabilitación integral. La alcaldesa, Ana Isabel Jiménez, y miembros del equipo de gobierno compartieron con los vecinos un paseo por la calle, la proyección de un audiovisual, el encendido del alumbrado navideño y una merienda con chocolate y churros, según ha informado el Ayuntamiento en sus redes sociales.",
    "Según la nota municipal, la calle es ahora más cómoda para el peatón, tiene arbolado nuevo que dará sombra, alumbrado de bajo consumo y mobiliario urbano renovado. El Ayuntamiento afirma que la reordenación del tráfico y de los aparcamientos se ha hecho sin perder ninguna plaza.",
    "«Es un día que me llena de ilusión porque es el principio de algo muy hermoso y porque supone un reconocimiento para todos los vecinos de esta calle», dijo la alcaldesa, según el Ayuntamiento. Jiménez añadió que la reforma era «uno de nuestros compromisos» y que el objetivo era hacer de Malas Mañanas «una de las mejores calles de Alcalá para vivir».",
    "## Lo que anunciaba el cartel",
    "El cartel con el que el Ayuntamiento convocó el acto presentaba la reforma con el lema «Una calle pensada para las personas» y enumeraba seis cambios: aparcamiento ordenado, telegestión del alumbrado, detectores de presencia, una estación meteorológica, pasos de peatones y lo que llamaba paisaje urbano sostenible. El Ayuntamiento no ha detallado cuánto ha costado la obra.",
    "Junto al escudo municipal, el cartel lleva los logotipos de la Diputación de Sevilla y de Emasesa, la empresa metropolitana de aguas de Sevilla. La publicación no aclara qué parte de los trabajos ha asumido cada una.",
    "La calle se ha reformado en tres tramos para no cortar todo el acceso a la vez, según explicó la concejala de Participación Ciudadana, Teresa García, en el programa La Tribuna, cuando el gobierno municipal <a href='#medina-de-haro-10-diciembre-malas-mananas-8-diciembre-ronda-sur'>anunció las próximas inauguraciones</a>. Con la apertura del martes, la calle queda abierta entera a vehículos, peatones y comercios.",
    "El estreno forma parte de una semana de inauguraciones. El sábado 5 se abrió el <a href='#tunel-tren-panaderos-inaugurado-paso-peatonal-ciclista-carril-bici-upo'>túnel del tren de los panaderos</a> como paso para peatones y bicicletas, y el jueves 10 a las 17:00 está prevista la inauguración del Centro Cívico Medina de Haro, en la avenida Santa Lucía.",
    "<span class='howto'>Calle Malas Mañanas: abierta entera al tráfico, a los peatones y a los comercios desde el martes 8 de diciembre de 2026, tras las obras de reforma en tres tramos.</span>"
   ],
   "seo": [
    "calle-malas-mananas-estreno-reforma-alcala",
    "Calle Malas Mañanas: Alcalá estrena la reforma",
    "Alcalá de Guadaíra estrenó el 8 de diciembre la calle Malas Mañanas reformada, con arbolado, alumbrado nuevo, encendido navideño y merienda vecinal.",
    [
     "calle Malas Mañanas",
     "obras municipales",
     "Navidad 2026",
     "Diputación de Sevilla",
     "Emasesa",
     "Ayuntamiento de Alcalá de Guadaíra"
    ]
   ],
   "actualizada": "2026-12-08T21:58"
  },
  {
   "id": "retablo-virgen-fatima-bendicion-iglesia-inmaculada-alcarazo",
   "sec": "hermandades",
   "kicker": "Patrimonio religioso",
   "iso": "2026-12-07",
   "hora": "21:53",
   "src": "Ayuntamiento de Alcalá de Guadaíra (Facebook)",
   "fuente_url": "https://www.facebook.com/aytoguadaira/posts/pfbid02V6CtP9Bn5sPg6ydnaL6koEo9YaBVtRnwYbCfMa3dZXkaxHRuLPh6sQtjLtn3NfR9l",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "La iglesia de la Inmaculada de Alcalá bendice su nuevo retablo de la Virgen de Fátima, obra de Jesús Alcarazo",
   "sub": "El párroco, Óscar Uwitonze, presidió el acto el lunes 7 de diciembre, víspera de la solemnidad de la Inmaculada",
   "caption": "Asistentes a la bendición, ante el nuevo retablo de azulejo de la Virgen de Fátima en la iglesia de la Inmaculada de Alcalá de Guadaíra.",
   "foto": "retablo-virgen-fatima-iglesia-inmaculada-bendicion-of.jpg",
   "fotocredito": "Facebook del Ayuntamiento de Alcalá de Guadaíra",
   "claves": [
    "La iglesia de la Inmaculada de Alcalá de Guadaíra bendijo el lunes 7 de diciembre de 2026 un nuevo retablo dedicado a la Virgen de Fátima.",
    "El retablo es obra del artista Jesús Alcarazo y lo bendijo el párroco, Óscar Uwitonze.",
    "Según el Ayuntamiento, la idea partió de Javier Criado y la apoyó la delegada de Fiestas Mayores, Rocío Bastida.",
    "El Ayuntamiento no ha informado del coste de la obra ni de cómo se ha pagado."
   ],
   "body": [
    "La iglesia de la Inmaculada de Alcalá de Guadaíra bendijo el lunes 7 de diciembre de 2026 un nuevo retablo dedicado a la Virgen de Fátima, obra del artista Jesús Alcarazo. El acto se celebró en la víspera de la solemnidad de la Inmaculada, según ha informado el Ayuntamiento en su perfil de Facebook.",
    "La bendición corrió a cargo del párroco, Óscar Uwitonze. Asistieron el autor del retablo; Javier Criado, a quien el Ayuntamiento presenta como impulsor de la idea; la delegada de Fiestas Mayores, Rocío Bastida, que según la nota municipal también apoyó la iniciativa, y Ernesto Ollero, que siguió el desarrollo y la ejecución de la obra.",
    "Según el Ayuntamiento, el retablo pasa a formar parte del patrimonio artístico y devocional del templo. Las fotografías difundidas por el Consistorio muestran una obra de azulejo pintado, en tonos azules, amarillos y ocres, con columnas a ambos lados de un panel central. Durante el acto se retiró el paño granate que la cubría.",
    "## Sin datos sobre el coste",
    "La nota municipal destaca la colaboración de las personas que han hecho posible el retablo, pero no detalla cuánto ha costado ni quién lo ha pagado, ni cuánto tiempo ha llevado su realización. Tampoco precisa en qué consistió el apoyo de la Delegación de Fiestas Mayores.",
    "La bendición abrió las celebraciones de la Inmaculada en Alcalá. Ese mismo lunes, a las 19:00, las hermandades de la ciudad tenían convocada su <a href='#ofrenda-inmaculada-2026-capilla-santo-entierro'>ofrenda floral a la Inmaculada</a> en la capilla del Santo Entierro, según el Consejo General de Hermandades y Cofradías.",
    "El martes 8 de diciembre, festivo por la solemnidad, la ciudad empieza además su programa de Navidad con la apertura de <a href='#belenes-zambombas-cartero-real-hermandades-entidades-8-15-diciembre'>tres belenes de hermandades y entidades</a>."
   ],
   "seo": [
    "retablo-virgen-fatima-iglesia-inmaculada-alcala",
    "Retablo de la Virgen de Fátima bendecido en Alcalá",
    "La iglesia de la Inmaculada de Alcalá de Guadaíra bendice un retablo de azulejo de la Virgen de Fátima, obra de Jesús Alcarazo, la víspera del día 8.",
    [
     "Virgen de Fátima",
     "iglesia de la Inmaculada",
     "Jesús Alcarazo",
     "retablo de azulejo",
     "Rocío Bastida",
     "Inmaculada 2026"
    ]
   ]
  },
  {
   "id": "belenes-zambombas-cartero-real-hermandades-entidades-8-15-diciembre",
   "sec": "hermandades",
   "kicker": "Agenda cofrade y navideña",
   "iso": "2026-12-07",
   "hora": "07:13",
   "src": "Asociación de Amigos de los Reyes Magos-Cabalgata de Alcalá (Facebook)",
   "fuente_url": "https://www.facebook.com/cabalgatadealcala/posts/pfbid0Trg2gP6TbVzThEsWjbc924Ttg4NmDFpwJiJjaWuQBRhHV6vz2TGSdnGMVKKhe47vl",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "Tres belenes abren el martes 8 en Alcalá y el sábado 12 llega el Cartero Real con zambombas y carrozas",
   "sub": "La Cabalgata de Alcalá abre dos nacimientos en la calle Mairena, el Rosario bendice el suyo y Reyesilos presenta sus carrozas de 2027",
   "caption": "Cartel de la inauguración y bendición del Nacimiento de la Cabalgata de Reyes Magos de Alcalá, en la calle Mairena.",
   "foto": "belen-cabalgata-alcala-calle-mairena-cartel-of.jpg",
   "fotocredito": "Facebook de la Cabalgata de Reyes Magos de Alcalá",
   "encuadre": "contain",
   "claves": [
    "La Asociación de Amigos de los Reyes Magos-Cabalgata de Alcalá inaugura y bendice el martes 8 de diciembre a las 13.00 dos nacimientos en la calle Mairena: uno tradicional en el número 27 y otro de Playmobil en el 36.",
    "La Hermandad del Rosario bendice su Nacimiento el martes 8 a las 13.15 en su casa de hermandad; se podrá visitar del 9 de diciembre al 4 de enero por las tardes, de 18.00 a 20.30.",
    "La Cabalgata ReyeSilos presenta sus carrozas de 2027 el sábado 12 desde las 13.30 en su sede, con visita del Cartero Real de 14.00 a 15.30 y actuación del grupo D'Dulce.",
    "La Hermandad del Dulce Nombre cita a sus costaleros para la igualá general del martes 15 de diciembre a las 21.00 en la sede del Consejo de Hermandades."
   ],
   "body": [
    "La Asociación de Amigos de los Reyes Magos-Cabalgata de Alcalá de Guadaíra inaugura y bendice el martes 8 de diciembre, a las 13.00, el Nacimiento que ha instalado en dos locales de la calle Mairena. El mismo día, a las 13.15, la Hermandad del Rosario bendice el suyo. Las dos entidades lo han anunciado en sus perfiles de Facebook.",
    "La Cabalgata reparte su belén en dos espacios. En el número 27 de la calle Mairena, la antigua Óptica Alcalá, monta un nacimiento tradicional; en el número 36, junto al colegio Salesiano, otro hecho con figuras de Playmobil. El acto de bendición será en el local del número 27 y contará con la Escolanía de Santo Domingo Savio.",
    "El Nacimiento del Rosario está en su casa de hermandad y podrá visitarse del miércoles 9 de diciembre al lunes 4 de enero, de 18.00 a 20.30. Desde el lunes 21 de diciembre abrirá también por las mañanas, de 11.00 a 13.00. No habrá visitas los días 8, 13, 20 y 27 de diciembre ni el 1 y el 5 de enero.",
    "La tarde del martes 8 sigue con la inauguración del Belén del Dulce Nombre, a las 17.30, con una exaltación de la Navidad, como <a href='#dulce-nombre-zambomba-antonio-canales-20-diciembre-belen'>anunció la hermandad en noviembre</a>.",
    "## El Cartero Real, el sábado 12",
    "La Cabalgata ReyeSilos presenta sus carrozas de 2027 el sábado 12 de diciembre a partir de las 13.30 en su sede, en la calle Cabalgata ReySilos. El programa incluye la presentación e iluminación del Cortejo Real, la visita del Cartero Real de 14.00 a 15.30, un DJ, ambigú a precios populares y la actuación del grupo D'Dulce. El cartel de este año, obra de Eliseo León Rodríguez, ya <a href='#cartel-reyesilos-2027-eliseo-leon-rodriguez'>se presentó en noviembre</a>.",
    "Ese mismo sábado, la Hermandad de San Mateo celebra su V Zambomba Navideña, después de acompañar al Cartero Real. La cofradía invita a los niños a pedir su carta para entregarla, según su publicación en Facebook. A las 12.00, la Cabalgata de Alcalá ofrece en la calle Antonio Guerra Ojeda la obra infantil «Cazadores de Tesoros», de Teatro Divertido, con entrada gratuita.",
    "## Igualá del Dulce Nombre y recogidas solidarias",
    "La Hermandad del Dulce Nombre ha convocado a los costaleros y aspirantes del paso de Nuestra Señora del Dulce Nombre de María a la igualá general del martes 15 de diciembre, a las 21.00, en la sede del Consejo de Hermandades y Cofradías, en la calle Nuestra Señora del Águila, 30.",
    "La Hermandad del Soberano Poder ha difundido en sus redes la campaña de la taberna cofrade sevillana Matacandela, que este año recoge juguetes nuevos con el grupo Personajes Solidarios de la hermandad alcalareña. Los juguetes irán a los niños hospitalizados en el Hospital Universitario Virgen Macarena de Sevilla. La recogida dura hasta el 31 de diciembre y Personajes Solidarios hará una primera entrega en el hospital el 28 de diciembre.",
    "La Hermandad de la Virgen del Águila, por su parte, ha puesto a la venta las colgaduras con la imagen del Niño Jesús de la Virgen del Águila para adornar los balcones. Se compran en el Santuario o por WhatsApp, con entrega a domicilio.",
    "<span class='howto'>Martes 8, 13.00: bendición del Nacimiento de la Cabalgata de Alcalá, calle Mairena, 27 (Playmobil en el número 36). Martes 8, 13.15: bendición del Nacimiento del Rosario, en su casa de hermandad (visitas del 9 de diciembre al 4 de enero, de 18.00 a 20.30). Martes 8, 17.30: Belén del Dulce Nombre. Sábado 12, 12.00: teatro infantil «Cazadores de Tesoros», calle Antonio Guerra Ojeda (gratis). Sábado 12, desde 13.30: presentación de carrozas de ReyeSilos y Cartero Real (14.00-15.30), sede de la Cabalgata ReyeSilos. Sábado 12: V Zambomba de San Mateo. Martes 15, 21.00: igualá general del Dulce Nombre, sede del Consejo de Hermandades. Juguetes para el Virgen Macarena: en Matacandela, calle Gamazo, 16 (Sevilla), hasta el 31 de diciembre.</span>"
   ],
   "seo": [
    "belenes-zambombas-cartero-real-alcala-8-12-15-diciembre",
    "Belenes y Cartero Real: agenda navideña en Alcalá",
    "La Cabalgata y el Rosario bendicen sus belenes el 8 de diciembre en Alcalá; el sábado 12 llegan el Cartero Real, la zambomba de San Mateo y ReyeSilos.",
    [
     "Cabalgata de Alcalá",
     "Hermandad del Rosario",
     "Cabalgata ReyeSilos",
     "Cartero Real",
     "Hermandad del Dulce Nombre",
     "Hermandad del Soberano Poder",
     "belenes"
    ]
   ]
  },
  {
   "id": "tardes-con-plan-ayudas-fse-ayuntamientos-ocio-saludable-patios-colegios",
   "sec": "alcala",
   "kicker": "Ayudas",
   "iso": "2026-12-07",
   "hora": "07:13",
   "src": "Boletín Oficial del Estado",
   "fuente_url": "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-25626",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "Sanidad abre «Tardes con Plan» a los ayuntamientos, con un 85 % de fondos europeos en Andalucía",
   "sub": "La convocatoria reparte 37,5 millones del Fondo Social Europeo Plus para actividades de ocio saludable con niños fuera del horario lectivo",
   "caption": "Datos principales de la convocatoria «Tardes con Plan» para entidades locales, publicada en el BOE del 5 de diciembre de 2026.",
   "foto": "tardes-con-plan-ayudas-fse-entidades-locales-gfx.jpg",
   "fotocredito": "El Panadero con datos del BOE",
   "claves": [
    "El Ministerio de Sanidad convoca el programa «Tardes con Plan» para entidades locales, con un presupuesto total de 53.894.499 euros, de los que 37.531.752 euros son ayuda del Fondo Social Europeo Plus.",
    "En Andalucía la ayuda europea cubre el 85 % del coste de cada proyecto y el ayuntamiento aporta el resto.",
    "Los ayuntamientos tienen dos meses desde el 6 de diciembre de 2026 para presentar su solicitud por la sede electrónica del Ministerio de Sanidad.",
    "Las actividades se desarrollan fuera del horario lectivo, preferentemente en patios de colegios públicos, entre el 1 de diciembre de 2026 y el 30 de septiembre de 2029."
   ],
   "body": [
    "El Ministerio de Sanidad ha abierto a los ayuntamientos la convocatoria del programa «Tardes con Plan», que financia actividades gratuitas de ocio saludable para niños, niñas y adolescentes fuera del horario lectivo, preferentemente en los patios de los colegios públicos. La orden se publicó en el Boletín Oficial del Estado (BOE) del sábado 5 de diciembre de 2026 y el Ayuntamiento de Alcalá de Guadaíra puede presentarse.",
    "El presupuesto total de los proyectos que se seleccionen es de 53.894.499 euros. De esa cantidad, 37.531.752 euros son ayuda del Fondo Social Europeo Plus (FSE+) y el resto lo pagan las entidades locales beneficiarias.",
    "La parte europea depende de la región. Andalucía figura entre las regiones menos desarrolladas, junto a Castilla-La Mancha, Extremadura, Ceuta y Melilla: en ellas el FSE+ cubre el 85 % del coste, frente al 60 % de las regiones en transición y el 40 % de las más desarrolladas. Ese grupo concentra el 58,66 % de la ayuda total de la medida.",
    "## Qué financia «Tardes con Plan»",
    "El programa abre y dinamiza espacios seguros fuera del horario escolar: las tardes de los días lectivos, los fines de semana y las vacaciones. Combina actividades planificadas sobre actividad física, alimentación, descanso y bienestar emocional con espacios más libres supervisados por profesionales. Según la orden, el objetivo es reducir la obesidad infantil y las desigualdades en salud en los barrios con menos renta.",
    "Hasta ahora, la convocatoria estaba dirigida a entidades del tercer sector. Esta es la primera en la que pueden pedir la ayuda directamente los municipios, las mancomunidades y las diputaciones; estas últimas, para municipios de menos de 20.000 habitantes. Alcalá supera esa cifra, por lo que tendría que presentar su propia solicitud. Los proyectos se ejecutarán entre el 1 de diciembre de 2026 y el 30 de septiembre de 2029.",
    "El Ayuntamiento no ha informado de si concurrirá a la convocatoria.",
    "<span class='howto'>Quién puede pedirla: ayuntamientos, mancomunidades y diputaciones. Plazo: dos meses desde el 6 de diciembre de 2026. Cómo: solo por la sede electrónica del Ministerio de Sanidad, firmada por la Alcaldía o por quien tenga delegada la firma. Espacio: patios de centros educativos públicos con autorización de la Administración educativa o, si no es posible, otros espacios comunitarios. Las actividades son gratuitas para los participantes.</span>"
   ],
   "seo": [
    "tardes-con-plan-ayudas-ayuntamientos-patios-escolares-fse",
    "Tardes con Plan: ayudas para abrir patios escolares",
    "Sanidad convoca «Tardes con Plan» para ayuntamientos: 37,5 millones del FSE+, con un 85 % de cofinanciación en Andalucía, y dos meses para solicitarlo.",
    [
     "Tardes con Plan",
     "Ministerio de Sanidad",
     "Fondo Social Europeo Plus",
     "patios escolares",
     "obesidad infantil",
     "Ayuntamiento de Alcalá de Guadaíra"
    ]
   ]
  },
  {
   "id": "tunel-tren-panaderos-inaugurado-paso-peatonal-ciclista-carril-bici-upo",
   "sec": "alcala",
   "kicker": "Patrimonio",
   "iso": "2026-12-06",
   "hora": "21:54",
   "src": "Ayuntamiento de Alcalá de Guadaíra",
   "fuente_url": "https://www.alcaladeguadaira.es/noticias/10058/alcala-recupera-el-antiguo-tunel-del-tren-de-los-panaderos-como-via-peatonal-y-ciclista",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "Alcalá abre el túnel del tren de los panaderos como paso para peatones y bicicletas",
   "sub": "La galería de 1873 es el inicio del carril bici de nueve kilómetros hasta la Universidad Pablo de Olavide, cuyas obras suman 5,3 millones de euros en cinco lotes",
   "caption": "Dos vecinos descubren la placa conmemorativa del túnel del tren de los panaderos durante la inauguración del sábado 5 de diciembre en Alcalá de Guadaíra.",
   "foto": "tunel-tren-panaderos-inauguracion-placa-of.jpg",
   "fotocredito": "Ayuntamiento de Alcalá de Guadaíra",
   "claves": [
    "El antiguo túnel del tren de los panaderos de Alcalá de Guadaíra se inauguró el sábado 5 de diciembre de 2026 como paso para peatones y ciclistas.",
    "El túnel mide 370 metros y une la zona del Auditorio Riberas del Guadaíra con la plaza del Perejil, donde se ha creado un espacio ajardinado con sombra.",
    "Es el punto de partida del carril bici del Guadaíra, de nueve kilómetros hasta la Universidad Pablo de Olavide, dividido en cinco lotes que suman 5,3 millones de euros.",
    "Las adjudicatarias de los lotes son Martín Casillas, Azvi, Majoi y Grupo Sice, según el Ayuntamiento."
   ],
   "body": [
    "El Ayuntamiento de Alcalá de Guadaíra inauguró el sábado 5 de diciembre de 2026 el antiguo túnel del tren de los panaderos, rehabilitado como paso para peatones y bicicletas. Según el Ayuntamiento, varios cientos de vecinos asistieron al acto, que incluyó una recreación teatral dentro de la galería y música en directo a la salida.",
    "El túnel se construyó en 1873 para el ferrocarril que unía Alcalá con Sevilla. En su discurso, la alcaldesa, Ana Isabel Jiménez, recordó que el 31 de julio de 1962 fue el último día en que los panaderos viajaron en ese tren con su carga hacia la capital y que la línea dejó de funcionar en 1975. Jiménez describió la galería como «una monumental obra de ingeniería» que habla «del trabajo diario de los panaderos» y de la vocación de Alcalá de abrirse a su entorno.",
    "## Una recreación por dentro del túnel",
    "Tras el acto institucional, los asistentes recorrieron la galería con la recreación «El Latido de la Harina: Un Viaje a los Orígenes», ambientada a principios del siglo XX, que contaba la historia de la industria panadera y del ferrocarril entre Alcalá y Sevilla. La jornada terminó en el aparcamiento del auditorio con música en directo.",
    "El túnel mide 370 metros y va desde la zona del Auditorio Riberas del Guadaíra hasta la plaza del Perejil, donde la obra ha creado un espacio público ajardinado y con elementos de sombra. El paso tiene carril bici y zonas para peatones, y se ilumina con 90 proyectores colocados en la clave de la bóveda a 4,5 metros de altura, cada ocho metros, además de luces de emergencia con señalización.",
    "La gestión se integrará en la plataforma ADG Smart City del Ayuntamiento. El sistema incluye cámaras, megafonía, sensores ópticos para detectar situaciones anómalas, paneles de información en los accesos, pilonas y barreras que se manejan a distancia para dejar pasar a vehículos de emergencia o cerrar el paso a los peatones, y un punto SOS para pedir ayuda.",
    "## El inicio del carril bici hasta la UPO",
    "El túnel es el primer tramo del carril bici del Guadaíra, que está en obras y llegará hasta la Universidad Pablo de Olavide (UPO). Tendrá nueve kilómetros e incluye una pasarela metálica nueva sobre el río, de 48 metros de largo y cinco de ancho, a la altura del canal del Bajo Guadalquivir. El proyecto prevé 2.700 arbustos, 600 puntos de luz y cuatro áreas de descanso, entre ellas la del Realaje, con pérgolas y placas solares que alimentarán el alumbrado y permitirán recargar bicicletas eléctricas.",
    "La obra se ha dividido en cinco lotes con un importe total de 5,3 millones de euros, cofinanciados por el Gobierno de España, con fondos europeos a través del Ministerio de Transportes y Movilidad Sostenible, y el Ayuntamiento. Las empresas adjudicatarias son Martín Casillas, Azvi, Majoi y Grupo Sice. El Ayuntamiento calcula que la vía evitará la emisión de 1.564 toneladas de CO2 al año y no ha dado fecha para el final de los trabajos del carril bici.",
    "El Panadero <a href='#tunel-tren-panaderos-reapertura-5-diciembre-via-ciclista'>adelantó la apertura del túnel y los detalles de la obra</a> el 2 de diciembre.",
    "<span class='howto'>Dónde: el túnel une la zona del Auditorio Riberas del Guadaíra con la plaza del Perejil. Uso: paso para peatones y carril bici. Longitud: 370 metros. Ayuda: punto SOS en el interior.</span>"
   ],
   "seo": [
    "tunel-tren-panaderos-inauguracion-carril-bici-upo",
    "Túnel del tren de los panaderos abre en Alcalá",
    "El túnel de 1873 del tren de los panaderos de Alcalá de Guadaíra abre como paso peatonal y ciclista, inicio del carril bici de 9 km hasta la UPO.",
    [
     "Tren de los Panaderos",
     "carril bici",
     "Universidad Pablo de Olavide",
     "patrimonio",
     "Ana Isabel Jiménez",
     "plaza del Perejil",
     "fondos europeos"
    ]
   ]
  },
  {
   "id": "comparsa-el-patriota-reconocimiento-identidad-andaluza-ruta-blas-infante",
   "sec": "cultura",
   "kicker": "4 de diciembre",
   "iso": "2026-12-06",
   "hora": "21:54",
   "src": "Ayuntamiento de Alcalá de Guadaíra",
   "fuente_url": "https://www.alcaladeguadaira.es/noticias/10059/alcala-reconoce-por-el-4-de-diciembre-a-la-comparsa-de-alcala-por-su-defensa-de-la-identidad-andaluza-con-%E2%80%98el-patriota%E2%80%99",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "El Ayuntamiento reconoce a la comparsa de «El Patriota» por llevar a Blas Infante al Carnaval",
   "sub": "La agrupación alcalareña recibió una réplica del busto de Blas Infante el día 4, y la ruta por los lugares del andalucismo en la ciudad cerró el sábado los actos del Día de la Bandera",
   "caption": "Componentes de la comparsa alcalareña de «El Patriota», con la réplica del busto de Blas Infante, en el escenario del acto de reconocimiento del 4 de diciembre.",
   "foto": "comparsa-el-patriota-reconocimiento-4-diciembre-of.jpg",
   "fotocredito": "Ayuntamiento de Alcalá de Guadaíra",
   "claves": [
    "El Ayuntamiento de Alcalá de Guadaíra entregó el 4 de diciembre de 2026 su reconocimiento a la Promoción de la Identidad Andaluza a la comparsa alcalareña que cantó «El Patriota» en el Carnaval de 2026.",
    "Según el Ayuntamiento, la comparsa ganó ese año el primer premio en Alcalá y en Carmona y el tercero en Cádiz con un repertorio sobre Blas Infante.",
    "El premio es una réplica del busto de Blas Infante hecha por la escultora alcalareña Mercedes Casado.",
    "La ruta de Blas Infante cerró el sábado 5 la programación municipal del Día de la Bandera; Alcalá se sumó hace un año a ese itinerario, que comparten 10 municipios andaluces."
   ],
   "body": [
    "El Ayuntamiento de Alcalá de Guadaíra entregó el viernes 4 de diciembre de 2026, Día de la Bandera de Andalucía, su reconocimiento a la Promoción de la Identidad Andaluza a la comparsa alcalareña que llevó al Carnaval de 2026 el repertorio «El Patriota», dedicado a Blas Infante. El acto precedió al concierto de Alba Molina y Álvaro Gandul en el Auditorio Riberas del Guadaíra.",
    "Según el Ayuntamiento, la comparsa consiguió con ese repertorio el primer premio en los concursos de Alcalá de Guadaíra y de Carmona y el tercer premio en Cádiz, entre otros. El reconocimiento consiste en una réplica del busto de Blas Infante realizada por la escultora alcalareña Mercedes Casado. Lo recogió Jesús Díaz en nombre de un grupo numeroso de componentes, que agradecieron la distinción.",
    "El delegado responsable del Área de Identidad, Christopher Rivas, justificó la elección porque la agrupación ha hecho que Blas Infante «llegue a nuevas generaciones a través del arte y la emoción». «Han sabido contarnos la historia de Blas Infante haciéndonos sentir la lucha por nuestra tierra en escenarios de toda Andalucía», añadió.",
    "El acto terminó con el Himno de Andalucía al piano, interpretado por Álvaro Gandul, que abrió el concierto de Alba Molina. El Panadero publicó el <a href='#dia-bandera-andalucia-2026-documental-ellas-en-la-ciudad-ruta-blas-infante'>programa completo del 4 de diciembre</a>, que incluía también la proyección del documental «Ellas en la ciudad» el jueves 3.",
    "## La ruta de Blas Infante cierra los actos",
    "La programación municipal terminó el sábado 5 con la ruta de Blas Infante, abierta al público. Alcalá se adhirió hace un año a esta ruta, que reúne a 10 municipios andaluces y señala lugares relacionados con la historia del andalucismo. En Alcalá, el itinerario relaciona la ciudad con la arquitectura regionalista de Juan Talavera y Aníbal González, con el escritor Mario Méndez Bejarano y con Blas Infante.",
    "El recorrido subió por la calle José Lafita hasta la plaza del Derribo, con paradas ante la cuesta de Santa María, la iglesia de Santiago y la antigua Casa Cuartel, y un recuerdo al médico Pedro Vallina. Siguió por las calles Herreros y Nuestra Señora del Águila hasta el Teatro Gutiérrez de Alba y la calle Méndez Bejarano, intelectual vinculado a Blas Infante cuyos restos están en el cementerio de Alcalá.",
    "La ruta pasó después por La Plazuela, por su arquitectura regionalista, y terminó en el Parque Centro, junto al Museo y la Casa de la Cultura, ante el busto de Blas Infante del parque que lleva su nombre. Durante el paseo se recordó también al último alcalde republicano de Alcalá, Juan Clemente Trujillo.",
    "Rivas afirmó que la ruta «ha rescatado a personas y realidades de la ciudad que habían quedado en el olvido». El Ayuntamiento no ha informado de cuántas personas participaron ni de si habrá nuevas salidas guiadas."
   ],
   "seo": [
    "comparsa-el-patriota-reconocimiento-identidad-andaluza-blas-infante",
    "Alcalá premia a la comparsa de «El Patriota»",
    "El Ayuntamiento de Alcalá de Guadaíra reconoce a la comparsa de «El Patriota» por difundir a Blas Infante, y la ruta andalucista cierra el 4 de diciembre.",
    [
     "Blas Infante",
     "Carnaval de Alcalá",
     "comparsa",
     "Día de la Bandera",
     "Christopher Rivas",
     "identidad andaluza",
     "Mercedes Casado"
    ]
   ]
  },
  {
   "id": "taxis-alcala-28-de-46-licencias-operativas-fica-hosteleros",
   "sec": "economia",
   "kicker": "Movilidad",
   "iso": "2026-12-05",
   "hora": "09:15",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=ECaY1fbfNEo&t=320s",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "FICA y los hosteleros denuncian que solo 28 de las 46 licencias de taxi de Alcalá están en servicio",
   "sub": "Las dos entidades piden al Ayuntamiento medidas urgentes porque la falta de coches perjudica a los vecinos y a la hostelería",
   "caption": "Vecinos junto a una parada del autobús urbano en una calle de Alcalá de Guadaíra.",
   "foto": "taxis-falta-licencias-fica-hosteleros-tv.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "La Federación de Industriales y Comerciantes de Alcalá (FICA) y la Asociación de Hosteleros han pedido al Ayuntamiento soluciones urgentes para el servicio de taxi.",
    "Según las dos entidades, de las 46 licencias de taxi concedidas en Alcalá de Guadaíra solo 28 están operativas.",
    "La diferencia, 18 licencias sin servicio, afecta según ellas a los desplazamientos de los vecinos y a la actividad de bares y restaurantes.",
    "Las asociaciones recuerdan que la concesión de licencias es competencia municipal."
   ],
   "body": [
    "La Federación de Industriales y Comerciantes de Alcalá (FICA) y la Asociación de Hosteleros han trasladado al Ayuntamiento de Alcalá de Guadaíra una reclamación por la falta de taxis en la ciudad. Según sus datos, de las 46 licencias concedidas en el municipio solo 28 están operativas, y piden medidas urgentes.",
    "La diferencia entre las licencias concedidas y las que prestan servicio es de 18. Las dos entidades sostienen que ese hueco se nota en los desplazamientos de los vecinos y en la actividad económica de la ciudad.",
    "## La hostelería, el sector que más lo nota",
    "Las asociaciones señalan sobre todo a la hostelería. Según su planteamiento, cuando clientes y visitantes no encuentran un taxi para volver a casa o para llegar a un establecimiento, el negocio se resiente, en especial en los momentos de más actividad, como los fines de semana y las fechas festivas.",
    "La reclamación llega al inicio del puente de la Constitución y la Inmaculada y de la programación de Navidad, con más de medio centenar de actividades en la calle, como recoge <a href='#navidad-2026-programa-medio-centenar-actividades-gratuitas'>el programa municipal de estas fiestas</a>.",
    "FICA y los hosteleros recuerdan que la concesión de las licencias de taxi corresponde a la administración municipal. Por eso piden al Ayuntamiento que adopte las medidas necesarias para adecuar el servicio a las necesidades actuales de Alcalá y garantizar una movilidad acorde con su actividad social y económica.",
    "## Qué piden y qué falta por saber",
    "Las entidades no han detallado públicamente qué medidas concretas proponen, más allá de reclamar que el servicio se ajuste al tamaño y a la actividad de la ciudad.",
    "El Ayuntamiento no ha respondido todavía en público a la reclamación ni ha explicado por qué 18 de las licencias concedidas no están en servicio.",
    "<span class='howto'>Las licencias de taxi de Alcalá de Guadaíra las concede el Ayuntamiento. Según FICA y la Asociación de Hosteleros, hay 46 licencias concedidas y 28 en servicio. Los vecinos pueden trasladar quejas o sugerencias sobre el servicio a través del Buzón ciudadano de la web municipal o en la Oficina de Atención Ciudadana (centralita 955 796 000).</span>"
   ],
   "seo": [
    "taxis-alcala-licencias-fica-hosteleros",
    "Taxis en Alcalá: solo 28 de 46 licencias en servicio",
    "FICA y la Asociación de Hosteleros de Alcalá de Guadaíra piden al Ayuntamiento medidas urgentes: de las 46 licencias de taxi solo 28 están operativas.",
    [
     "taxi",
     "FICA",
     "Asociación de Hosteleros",
     "movilidad",
     "licencias de taxi",
     "Ayuntamiento de Alcalá"
    ]
   ]
  },
  {
   "id": "hacienda-la-boticaria-reabre-17-marzo-2027-azz-hoteles",
   "sec": "economia",
   "kicker": "Turismo",
   "iso": "2026-12-05",
   "hora": "09:15",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=ECaY1fbfNEo&t=776s",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "La Hacienda La Boticaria reabrirá como hotel el 17 de marzo de 2027 tras catorce años cerrada",
   "sub": "La cadena andaluza AZZ Hoteles ya admite reservas para sus 130 habitaciones y suites, con capacidad para 267 huéspedes",
   "caption": "Patio con palmeras de la Hacienda La Boticaria, en Alcalá de Guadaíra, en una imagen de archivo.",
   "foto": "hacienda-boticaria-reapertura-azz-tv.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "La Hacienda La Boticaria, en Alcalá de Guadaíra, volverá a funcionar como hotel el 17 de marzo de 2027.",
    "La gestionará la cadena andaluza AZZ Hoteles, que ya ha abierto las reservas.",
    "El complejo tiene 130 habitaciones y suites con capacidad para 267 huéspedes y está cerrado desde enero de 2012.",
    "La finca, junto al río Guadaíra, ocupa 100 hectáreas e incluye spa, piscinas, instalaciones ecuestres, jardines botánicos y un museo de carruajes."
   ],
   "body": [
    "La Hacienda La Boticaria, el complejo hotelero situado junto al río Guadaíra en Alcalá de Guadaíra, reabrirá sus puertas el 17 de marzo de 2027 de la mano de la cadena andaluza AZZ Hoteles. El establecimiento lleva cerrado desde enero de 2012.",
    "La cadena ha anunciado la fecha de apertura y ya ha habilitado las reservas. El hotel contará con 130 habitaciones y suites, con capacidad para 267 huéspedes, y se orientará tanto al alojamiento como a la celebración de eventos.",
    "## Una finca de 100 hectáreas",
    "El complejo ocupa una finca de 100 hectáreas junto al Guadaíra. Entre sus instalaciones figuran un spa, piscinas, espacios ecuestres, jardines botánicos y un museo de carruajes y patios porticados.",
    "La reapertura llega catorce años después del cierre, en enero de 2012. Durante ese tiempo el complejo ha permanecido sin actividad hotelera.",
    "## Turismo y empleo",
    "Con 267 plazas, La Boticaria suma capacidad de alojamiento y de celebración de eventos a la oferta turística de Alcalá. AZZ Hoteles no ha detallado por ahora cuántos empleos generará la reapertura ni la inversión realizada para poner el edificio de nuevo en marcha.",
    "La noticia coincide con otros movimientos en el sector hotelero de la ciudad, como el procedimiento abierto para el <a href='#hotel-oromana-tribunal-recursos-segundo-recurso-pliegos-concesion'>Hotel Oromana</a>, de titularidad municipal, cuyos pliegos de concesión ha vuelto a anular en parte el tribunal de contratos de la Junta.",
    "<span class='howto'>Hacienda La Boticaria: reapertura prevista el 17 de marzo de 2027, gestionada por AZZ Hoteles. 130 habitaciones y suites, capacidad para 267 huéspedes. Las reservas ya están abiertas a través de la cadena hotelera.</span>"
   ],
   "seo": [
    "hacienda-la-boticaria-reapertura-azz-hoteles",
    "Hacienda La Boticaria reabre en marzo de 2027",
    "La Hacienda La Boticaria de Alcalá de Guadaíra reabrirá como hotel el 17 de marzo de 2027 con AZZ Hoteles, tras catorce años cerrada, con 130 habitaciones.",
    [
     "Hacienda La Boticaria",
     "AZZ Hoteles",
     "turismo",
     "hoteles",
     "río Guadaíra",
     "economía local"
    ]
   ]
  },
  {
   "id": "alcala-nos-importa-presupuesto-alternativo-2027-145-millones",
   "sec": "politica",
   "kicker": "Presupuestos",
   "iso": "2026-12-05",
   "hora": "09:15",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=ECaY1fbfNEo&t=504s",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "Alcalá Nos Importa presenta un presupuesto alternativo para 2027 de 145 millones de euros",
   "sub": "El grupo municipal plantea 950 líneas de gasto, 192 compromisos y cero préstamos nuevos, y anuncia que lo llevará al Pleno del 15 de diciembre",
   "caption": "Cartel del presupuesto alternativo para 2027 presentado por Alcalá Nos Importa.",
   "foto": "alcala-nos-importa-presupuesto-alternativo-tv.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "Alcalá Nos Importa ha presentado un presupuesto general alternativo para 2027 con un gasto consolidado de 145 millones de euros.",
    "El documento tiene 122 páginas, 950 líneas de gasto, 192 compromisos, 24 ejes estratégicos y ocho grandes proyectos, y se registró el 1 de diciembre.",
    "Según el grupo, prevé 117 millones de gasto municipal, 9 millones para Aira y 34 millones para Vive, sin préstamos nuevos ni uso del remanente.",
    "Su portavoz, José Luis Roldán, anuncia que lo llevará al Pleno del 15 de diciembre."
   ],
   "body": [
    "El grupo municipal Alcalá Nos Importa ha presentado un presupuesto general alternativo para el Ayuntamiento de Alcalá de Guadaíra en 2027, con un gasto consolidado de 145 millones de euros. El documento, de 122 páginas, se registró el 1 de diciembre y el grupo anuncia que lo llevará al Pleno del 15 de diciembre.",
    "La propuesta, que el grupo titula «Cada euro cuenta», recoge 950 líneas de gasto, 192 compromisos, 24 ejes estratégicos y ocho grandes proyectos. Según su portavoz, José Luis Roldán, es fruto de varias semanas de trabajo y del análisis de la documentación económica municipal.",
    "## Las cifras del documento",
    "Según explicó Roldán en declaraciones a El Panadero, el presupuesto prevé unos ingresos de 145,9 millones de euros, una inversión real de casi 31 millones y un saldo positivo de casi 900.000 euros. El gasto se reparte en 117 millones para el Ayuntamiento, 9 millones para la empresa municipal Aira y 34 millones para la sociedad municipal de vivienda Vive.",
    "El grupo plantea cero euros de préstamos nuevos y no utilizar el remanente de tesorería. También reserva 2 millones para el fondo de contingencia, que según el portavoz no se destinaría a pagar horas extraordinarias ni subidas de sueldo, un uso que atribuye al actual equipo de gobierno.",
    "Roldán recordó que, si se aprueba un presupuesto en 2027, el gobierno actual, formado por PSOE y Andalucía por Sí, gestionará los primeros seis meses del año, hasta las elecciones municipales de mayo. «Hasta el último céntimo está controlado», afirmó sobre el documento.",
    "## El presupuesto del gobierno",
    "El gobierno municipal tiene previsto presentar su propio proyecto de presupuestos para 2027 este mes de diciembre, como <a href='#presupuestos-2027-psoe-ballesteros-presentacion-diciembre'>anunció el PSOE</a>. El documento de Alcalá Nos Importa es una propuesta de un grupo de la oposición y no tiene validez si no la aprueba el Pleno.",
    "El grupo ha habilitado un código QR para que cualquier vecino pueda consultar el documento completo.",
    "<span class='howto'>El presupuesto alternativo de Alcalá Nos Importa para 2027 se registró el 1 de diciembre de 2026 y el grupo anuncia que lo defenderá en el Pleno del 15 de diciembre. El documento completo se puede consultar mediante el código QR que ha difundido la formación.</span>"
   ],
   "seo": [
    "alcala-nos-importa-presupuesto-alternativo-2027",
    "Alcalá Nos Importa: presupuesto alternativo de 145 M€",
    "Alcalá Nos Importa presenta un presupuesto alternativo de 145 millones para el Ayuntamiento de Alcalá de Guadaíra en 2027, con 950 líneas de gasto.",
    [
     "Alcalá Nos Importa",
     "José Luis Roldán",
     "presupuestos 2027",
     "Pleno municipal",
     "Aira",
     "Vive Alcalá"
    ]
   ]
  },
  {
   "id": "encendido-alumbrado-navidad-2026-almazara-prolaya",
   "sec": "cultura",
   "kicker": "Navidad",
   "iso": "2026-12-05",
   "hora": "09:15",
   "src": "Ayuntamiento de Alcalá de Guadaíra",
   "fuente_url": "https://www.alcaladeguadaira.es/noticias/10057/alcala-da-la-bienvenida-a-la-navidad-con-una-gran-fiesta-familiar-y-el-encendido-de-su-alumbrado",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "Los jóvenes de Prolaya encienden el árbol de 16 metros que abre la Navidad en Alcalá",
   "sub": "La fiesta familiar de la plaza de la Almazara reunió a cientos de personas y dio paso al alumbrado de 900.000 lámparas LED en más de 40 calles",
   "caption": "Usuarios de la Asociación Prolaya, en el escenario de la plaza de la Almazara durante el encendido del alumbrado navideño.",
   "foto": "encendido-alumbrado-navidad-2026-almazara-of.jpg",
   "fotocredito": "Ayuntamiento de Alcalá de Guadaíra",
   "claves": [
    "Alcalá de Guadaíra encendió el viernes 4 de diciembre su alumbrado navideño con una fiesta familiar en la plaza de la Almazara.",
    "Los encargados de encender el árbol de 16 metros y 40.000 lámparas fueron los chicos y chicas de la Asociación Prolaya.",
    "Según el Ayuntamiento, la ciudad luce esta Navidad 900.000 lámparas LED en más de 40 calles y 345 motivos ornamentales.",
    "Con el encendido comienza la programación navideña municipal."
   ],
   "body": [
    "Alcalá de Guadaíra encendió el viernes 4 de diciembre su alumbrado de Navidad con una fiesta familiar en la plaza de la Almazara que, según el Ayuntamiento, reunió a cientos de personas. Los chicos y chicas de la Asociación Prolaya fueron los encargados de encender el gran árbol de 16 metros.",
    "La fiesta empezó a las 16.30 con talleres infantiles, personajes y regalos. Actuaron en directo el Grupo R que R y Hits Kids, hubo lluvia de confeti y la Banda de Música del Cristo de la Bondad recorrió las calles en pasacalles antes del encendido.",
    "## Prolaya, protagonista de la cuenta atrás",
    "La alcaldesa, Ana Isabel Jiménez, presidió con miembros del equipo de gobierno la cuenta atrás. El encendido coincidió con la semana del Día Internacional de las Personas con Discapacidad, y el Ayuntamiento <a href='#navidad-2026-programa-medio-centenar-actividades-gratuitas'>había anunciado</a> que esta vez el protagonismo sería para los usuarios de Prolaya.",
    "El árbol, de 16 metros de altura, tiene 40.000 lámparas. Con él se encendieron también los arcos y motivos instalados en calles, paseos y rotondas de los cuatro distritos, con especial presencia en las zonas comerciales de los barrios.",
    "## 900.000 lámparas LED",
    "Según los datos municipales, Alcalá luce esta Navidad 900.000 lámparas LED repartidas por más de 40 calles, además de 345 motivos ornamentales y árboles iluminados en distintos puntos del municipio. En la presentación del programa se había hablado de más de 30 calles; la cifra que da ahora el Ayuntamiento es de más de 40.",
    "«Queremos que Alcalá se llene de luz, alegría y actividades para todos, y que estas fiestas se vivan en nuestras calles y espacios públicos», afirmó la alcaldesa, que animó a participar en la programación navideña.",
    "El alumbrado se completa con el exorno floral de más de 8.000 plantas que el Ayuntamiento ha colocado en plazas y avenidas, como recoge <a href='#exorno-floral-navidad-8100-plantas-alcala'>la información sobre la decoración vegetal</a>.",
    "<span class='howto'>Con el encendido comienza la programación de Navidad, que incluye conciertos, zambombas, musicales, talleres y espectáculos infantiles. El programa completo está en el tríptico municipal, en la Agenda de Alcalá y en alcaladeguadaira.es. Este fin de semana hay zambomba de la Asociación de Hosteleros en la plaza del Duque (sábado 5, 16.00) y concierto de la Banda de Música en La Plazuela (domingo 6, 12.30).</span>"
   ],
   "seo": [
    "encendido-alumbrado-navidad-alcala-almazara-prolaya",
    "Encendido de la Navidad en Alcalá con Prolaya",
    "Los jóvenes de Prolaya encendieron el árbol de 16 metros de la plaza de la Almazara, que abre la Navidad en Alcalá de Guadaíra con 900.000 lámparas LED.",
    [
     "Navidad 2026",
     "alumbrado navideño",
     "Prolaya",
     "plaza de la Almazara",
     "Ana Isabel Jiménez",
     "Grupo R que R"
    ]
   ]
  },
  {
   "id": "exorno-floral-navidad-8100-plantas-alcala",
   "sec": "alcala",
   "kicker": "Medio ambiente",
   "iso": "2026-12-05",
   "hora": "09:15",
   "src": "Ayuntamiento de Alcalá de Guadaíra",
   "fuente_url": "https://www.alcaladeguadaira.es/noticias/10055/alcala-se-engalana-con-mas-de-8000-plantas-para-la-navidad",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "El Ayuntamiento de Alcalá planta más de 8.100 flores y arbustos para decorar la ciudad en Navidad",
   "sub": "El exorno incluye 6.453 ciclámenes y 817 flores de Pascua repartidos por plazas, avenidas y edificios públicos",
   "caption": "Parterre con ciclámenes rojos en una plaza del centro de Alcalá de Guadaíra, decorada para la Navidad.",
   "foto": "exorno-floral-navidad-8000-plantas-of.jpg",
   "fotocredito": "Ayuntamiento de Alcalá de Guadaíra",
   "claves": [
    "El Ayuntamiento de Alcalá de Guadaíra ha colocado más de 8.100 plantas para decorar la ciudad en Navidad.",
    "Entre ellas hay 6.453 ciclámenes rojos y blancos y 817 flores de Pascua.",
    "Las actuaciones alcanzan plazas como La Plazuela, El Duque o El Derribo y avenidas como 28 de Febrero, Utrera, La Constitución y Santa Lucía."
   ],
   "body": [
    "El Ayuntamiento de Alcalá de Guadaíra ha colocado más de 8.100 plantas en calles, plazas y edificios públicos para decorar la ciudad durante la Navidad y Reyes. Entre ellas destacan 6.453 ciclámenes rojos y blancos y 817 flores de Pascua, según ha detallado la delegada de Monumento Natural, Medio Ambiente y Sostenibilidad, Luisa Campos.",
    "El suministro incluye además una amplia variedad de plantas ornamentales y arbustivas: lavandas, romeros, tomillos, santolinas, esparragueras, euonymus, tuyas, laureles piramidales, viburnos, kalanchoes y rosales, entre otras especies, y ejemplares de mayor porte como cedros y jacarandas.",
    "## Dónde se ha plantado",
    "Las actuaciones se han hecho en las plazas de La Plazuela, El Paraíso, El Duque, El Derribo, El Barrero y Cervantes, y en las avenidas 28 de Febrero, Utrera, La Constitución y Santa Lucía. También se han decorado edificios públicos como el Ayuntamiento, el Centro de la Igualdad y el Auditorio Riberas del Guadaíra.",
    "Los trabajos incluyen la plantación de especies de temporada en parterres, alcorques y jardineras, y la adecuación del mobiliario urbano y de las zonas verdes de esos espacios.",
    "Campos ha explicado que el objetivo es «engalanar la ciudad para la Navidad y Reyes» y complementar la iluminación extraordinaria que ya luce en numerosas calles. Según la delegada, el cuidado de las zonas verdes contribuye también a dinamizar los espacios comerciales.",
    "El exorno floral acompaña al alumbrado navideño, que se encendió el viernes 4 de diciembre, como cuenta <a href='#encendido-alumbrado-navidad-2026-almazara-prolaya'>la crónica del encendido en la plaza de la Almazara</a>. Es una actuación que el Ayuntamiento repite cada año por estas fechas. La nota municipal no detalla el coste del suministro de las plantas.",
    "<span class='howto'>Plazas con exorno navideño: La Plazuela, El Paraíso, El Duque, El Derribo, El Barrero y Cervantes. Avenidas: 28 de Febrero, Utrera, La Constitución y Santa Lucía. Edificios: Ayuntamiento, Centro de la Igualdad y Auditorio Riberas del Guadaíra.</span>"
   ],
   "seo": [
    "plantas-navidad-alcala-ciclamenes-flores-pascua",
    "Alcalá planta 8.100 flores para la Navidad",
    "El Ayuntamiento de Alcalá de Guadaíra coloca más de 8.100 plantas por Navidad, con 6.453 ciclámenes y 817 flores de Pascua en plazas y avenidas.",
    [
     "Navidad 2026",
     "Luisa Campos",
     "jardinería",
     "flores de Pascua",
     "La Plazuela",
     "medio ambiente"
    ]
   ]
  },
  {
   "id": "foro-8000-dias-gutierrez-de-alba-carmena-piqueras",
   "sec": "alcala",
   "kicker": "Mayores",
   "iso": "2026-12-05",
   "hora": "09:15",
   "src": "Ayuntamiento de Alcalá de Guadaíra",
   "fuente_url": "https://www.alcaladeguadaira.es/noticias/10052/la-alcaldesa-de-la-ciudad-ana-isabel-jimenez-participa-en-el-foro-8000-dias--para-reflexionar-sobre-la-vida-despues-de-los-60",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "Manuela Carmena y Pedro Piqueras debaten en Alcalá sobre la vida después de los 60 en el foro «8.000 días»",
   "sub": "El Teatro Gutiérrez de Alba acogió el encuentro de la Cadena SER, con la colaboración del Ayuntamiento y el patrocinio de la Diputación y la Fundación Unicaja",
   "caption": "Participantes en el foro «8.000 días», entre ellos Manuela Carmena, Pedro Piqueras y la alcaldesa, Ana Isabel Jiménez, en el Teatro Gutiérrez de Alba.",
   "foto": "foro-8000-dias-alcaldesa-carmena-piqueras-of.jpg",
   "fotocredito": "Ayuntamiento de Alcalá de Guadaíra",
   "encuadre": "center 22%",
   "claves": [
    "El Teatro Gutiérrez de Alba de Alcalá de Guadaíra acogió el jueves 3 de diciembre el foro «8.000 días», de la Cadena SER, sobre la madurez y el envejecimiento activo.",
    "Participaron la exalcaldesa de Madrid Manuela Carmena, el médico Fernando Fabiani y el periodista Pedro Piqueras, con la catedrática Yolanda de la Fuente como coordinadora.",
    "La alcaldesa, Ana Isabel Jiménez, citó el programa municipal «Vida activa», en el que participan 500 personas.",
    "Según Jiménez, la provincia de Sevilla tiene unos 371.000 mayores de 65 años."
   ],
   "body": [
    "El Teatro Gutiérrez de Alba de Alcalá de Guadaíra acogió el jueves 3 de diciembre el foro «8.000 días», un encuentro de la Cadena SER sobre la madurez y el envejecimiento activo. Participaron la exalcaldesa de Madrid Manuela Carmena, el médico y divulgador Fernando Fabiani y el periodista Pedro Piqueras.",
    "La catedrática de Trabajo Social y Servicios Sociales de la Universidad de Jaén Yolanda de la Fuente coordinó los diálogos. El foro se organizó con la colaboración del Ayuntamiento de Alcalá y el patrocinio de la Diputación de Sevilla y la Fundación Unicaja.",
    "## Los programas de Alcalá",
    "La alcaldesa, Ana Isabel Jiménez, que es también vicepresidenta segunda de la Diputación, intervino en el acto. Como ejemplo de políticas municipales de envejecimiento activo citó el programa «Vida activa», en el que participan 500 personas, el Mes del Mayor, la Universidad Popular, el programa «En verano sigue activo» y la actividad del Centro de Mayores Luis Velázquez Peña.",
    "Jiménez dio también datos de la Diputación: según explicó, la institución destina en 2026 un total de 92,2 millones de euros a cuidados y Ayuda a Domicilio, 10,4 millones más que el año anterior, y atiende a 13.624 personas con ese servicio. La Diputación desarrolla además programas de envejecimiento activo en 57 municipios y apoya 98 proyectos contra la soledad no deseada en 79 localidades.",
    "## Una provincia que envejece",
    "Según los datos que expuso la alcaldesa, en la provincia de Sevilla viven unas 371.000 personas mayores de 65 años y más de 400.000 mayores de 60, casi 10.000 más que hace un año. Las proyecciones para Andalucía apuntan a que los mayores de 65 pasarán del 19,1 % al 30,2 % de la población entre 2025 y 2050.",
    "«Está llegando una generación de transición que sigue trabajando, aportando y con planes propios», afirmó Jiménez, que defendió que las administraciones planifiquen ese cambio.",
    "En el debate se habló también de la llamada economía plateada: según los datos presentados, las personas mayores de 55 años concentran el 39,3 % del consumo en España, con un gasto medio anual de 16.406 euros por persona.",
    "<span class='howto'>El foro «8.000 días» de la Cadena SER se celebró el jueves 3 de diciembre de 2026 en el Teatro Gutiérrez de Alba. Los mayores de Alcalá pueden informarse sobre el programa «Vida activa» y el resto de actividades en el Centro de Mayores Luis Velázquez Peña.</span>"
   ],
   "seo": [
    "foro-8000-dias-alcala-carmena-piqueras-mayores",
    "Foro «8.000 días» en Alcalá con Carmena y Piqueras",
    "Manuela Carmena, Pedro Piqueras y Fernando Fabiani debatieron en el Teatro Gutiérrez de Alba de Alcalá de Guadaíra sobre la vida después de los 60 años.",
    [
     "8.000 días",
     "Manuela Carmena",
     "Pedro Piqueras",
     "envejecimiento activo",
     "Teatro Gutiérrez de Alba",
     "Ana Isabel Jiménez"
    ]
   ]
  },
  {
   "id": "club-natacion-alcala-nueva-equipacion-temporada-2026-2027",
   "sec": "deportes",
   "kicker": "Natación",
   "iso": "2026-12-05",
   "hora": "09:15",
   "src": "Alcalá+Deporte",
   "fuente_url": "https://www.alcalamasdeporte.com/noticias/8457/el-club-natacion-alcala-presenta-su-nueva-equipacion-deportiva-para-la-temporada-20262027",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "El Club Natación Alcalá presenta su equipación para la temporada 2026/2027 y reconoce a sus nadadores",
   "sub": "La Casa de la Juventud acogió el acto, con entrega de camisetas a todas las categorías y un homenaje a los deportistas con resultados en Andalucía y España",
   "caption": "Trofeos de agradecimiento del Club Natación Alcalá para la temporada 2026/27, en la Casa de la Juventud.",
   "foto": "club-natacion-alcala-equipacion-2026-2027-of.jpg",
   "fotocredito": "Alcalá+Deporte",
   "claves": [
    "El Club Natación Alcalá presentó el jueves 3 de diciembre su nueva equipación para la temporada 2026/2027 en la Casa de la Juventud.",
    "El club entregó las nuevas camisetas a los nadadores de todas las categorías.",
    "Hubo un reconocimiento a los deportistas con resultados destacados en campeonatos de Andalucía y de España."
   ],
   "body": [
    "El Club Natación Alcalá presentó el jueves 3 de diciembre en la Casa de la Juventud de Alcalá de Guadaíra su nueva equipación para la temporada 2026/2027. En el acto entregó las nuevas camisetas a los nadadores de las distintas categorías y dio a conocer su imagen y su proyecto deportivo para el curso.",
    "## Reconocimiento a los nadadores",
    "La cita incluyó un reconocimiento especial a los deportistas del club que han logrado resultados destacados en campeonatos de Andalucía y de España. El acto sirvió también para destacar la colaboración de los patrocinadores, a los que el club atribuye parte de su crecimiento.",
    "Según Alcalá+Deporte, el portal deportivo municipal, estaba prevista la presencia de representantes del Ayuntamiento de Alcalá de Guadaíra, de la Federación Andaluza de Natación y del club portugués Louletano DC.",
    "El club, que <a href='#club-natacion-alcala-recogida-solidaria-ropero-socorro'>recoge hasta el 18 de diciembre productos infantiles para el Ropero del Socorro</a>, planteó el acto como una jornada de convivencia entre nadadores, equipo técnico y familias.",
    "<span class='howto'>El Club Natación Alcalá entrena en las instalaciones deportivas municipales. La información sobre clubes y escuelas deportivas de la ciudad está en alcalamasdeporte.com.</span>"
   ],
   "seo": [
    "club-natacion-alcala-equipacion-2026-2027",
    "Club Natación Alcalá estrena equipación 2026/27",
    "El Club Natación Alcalá presentó en la Casa de la Juventud su equipación para la temporada 2026/2027 y reconoció a sus nadadores con resultados destacados.",
    [
     "Club Natación Alcalá",
     "natación",
     "Casa de la Juventud",
     "Federación Andaluza de Natación",
     "deporte base"
    ]
   ]
  },
  {
   "id": "consejo-felicitacion-navidad-miguel-caiceo-tortas-foro-formacion",
   "sec": "hermandades",
   "kicker": "Consejo de Hermandades",
   "iso": "2026-12-04",
   "hora": "06:57",
   "src": "Consejo de Hermandades de Alcalá",
   "fuente_url": "https://www.consejohermandadesalcala.es/2026/12/03/miguel-caiceo-presento-la-felicitacion-de-navidad/",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "Miguel Caiceo firma la felicitación navideña del Consejo de Hermandades: niños que ofrecen tortas de Alcalá",
   "sub": "El artista sevillano presentó la obra, de pintura y collage, el 1 de diciembre, el mismo día en que el arcipreste abrió el Foro de Formación",
   "caption": "Miguel Caiceo, junto a la obra de la felicitación de Navidad del Consejo de Hermandades, en la sede de la institución.",
   "foto": "consejo-felicitacion-navidad-caiceo-of.jpg",
   "fotocredito": "Consejo de Hermandades de Alcalá",
   "claves": [
    "El artista sevillano Miguel Caiceo presentó el 1 de diciembre la felicitación de Navidad del Consejo General de Hermandades y Cofradías de Alcalá de Guadaíra.",
    "La obra se titula «Los niños ofrecen tortas de Alcalá al Niño Dios» y combina pintura y collage.",
    "El Consejo la está editando y la enviará en las próximas semanas a personas e instituciones con las que mantiene una relación especial.",
    "Ese mismo día, el arcipreste José Antonio Martínez Jiménez abrió la nueva sesión del Foro de Formación del Consejo."
   ],
   "body": [
    "El artista sevillano Miguel Caiceo presentó el martes 1 de diciembre, en la sede del Consejo General de Hermandades y Cofradías de Alcalá de Guadaíra, la felicitación navideña de la institución: una obra que combina pintura y collage y que lleva por título «Los niños ofrecen tortas de Alcalá al Niño Dios».",
    "El Consejo lo ha contado el jueves 3 de diciembre en su web. Según su nota, la obra se encuentra ahora en fase de edición y llegará en las próximas semanas a los domicilios de las personas e instituciones con las que el Consejo mantiene una relación especial.",
    "En la imagen difundida por el Consejo, Caiceo posa junto a la obra enmarcada y colocada en un caballete. La composición reúne a un grupo de niños en torno a una escena del Niño Dios, con una fuente de tortas en primer plano, sobre un fondo de piezas de colores y triángulos rojos recortados.",
    "El motivo une la Navidad con las tortas de Alcalá, uno de los dulces tradicionales de la ciudad. La nota del Consejo no detalla la técnica de cada parte de la obra ni el número de ejemplares que se editarán.",
    "## Arranca el Foro de Formación",
    "El mismo martes 1 de diciembre, el Consejo celebró una nueva sesión de su Foro de Formación, que <a href='#agenda-cofrade-triduo-angeles-zambomba-rosario-foro-consejo'>había anunciado a finales de noviembre</a>. La abrió José Antonio Martínez Jiménez, arcipreste de la ciudad y director espiritual del Consejo, con la ponencia «El desafío de evangelizar hoy desde nuestras Hermandades a la luz de la visita del Papa a España».",
    "Según la crónica publicada por el Consejo en su web el miércoles 2 de diciembre, el ponente centró su reflexión en la misión evangelizadora e invitó a las hermandades a profundizar en su compromiso eclesial y en el testimonio de sus hermanos.",
    "La próxima cita del Consejo con todas las hermandades es la <a href='#ofrenda-inmaculada-2026-capilla-santo-entierro'>ofrenda floral a la Inmaculada</a>, que este año se celebra en la capilla del Santo Entierro.",
    "<span class='howto'><b>Agenda del Consejo.</b> Ofrenda floral de las hermandades a la Inmaculada: lunes 7 de diciembre, 19.00, capilla del Santo Entierro. La felicitación de Navidad se envía por correo a las personas e instituciones que elige el Consejo; no se ha anunciado su venta ni su exposición pública.</span>"
   ],
   "seo": [
    "felicitacion-navidad-consejo-hermandades-alcala-miguel-caiceo",
    "Miguel Caiceo firma la felicitación del Consejo de Alcalá",
    "El artista Miguel Caiceo presentó la felicitación de Navidad del Consejo de Hermandades de Alcalá de Guadaíra, con niños que ofrecen tortas al Niño Dios.",
    [
     "Consejo de Hermandades de Alcalá",
     "Miguel Caiceo",
     "Navidad",
     "tortas de Alcalá",
     "Foro de Formación",
     "José Antonio Martínez Jiménez"
    ]
   ]
  },
  {
   "id": "navidad-2026-programa-medio-centenar-actividades-gratuitas",
   "sec": "cultura",
   "kicker": "Navidad",
   "iso": "2026-12-03",
   "hora": "22:03",
   "src": "Ayuntamiento de Alcalá de Guadaíra",
   "fuente_url": "https://www.alcaladeguadaira.es/noticias/10050/alcala-vivira-la-navidad-con-mas-de-medio-centenar-de-actividades-gratuitas-para-todos-los-publicos",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "Alcalá prepara más de 50 actividades gratuitas de Navidad que arrancan el día 4 con el árbol de la Almazara",
   "sub": "La agenda municipal sigue hasta Reyes con las Precampanadas del 30 de diciembre, el concierto de Cantores de Híspalis el día 18 y zambombas en los barrios",
   "caption": "El gran árbol de Navidad de la plaza de la Almazara, encendido ante el público, en una imagen de archivo.",
   "foto": "navidad-2026-programa-arbol-almazara-of.jpg",
   "fotocredito": "Ayuntamiento de Alcalá de Guadaíra",
   "claves": [
    "El Ayuntamiento de Alcalá de Guadaíra ha programado más de medio centenar de actividades gratuitas para la Navidad de 2026.",
    "La programación empieza el viernes 4 de diciembre con la fiesta del encendido del árbol de la plaza de la Almazara, a las 19.00.",
    "Las Precampanadas serán el 30 de diciembre en la plaza del Duque y Cantores de Híspalis actuará el 18 de diciembre en el Auditorio.",
    "El alumbrado suma 900.000 lámparas led en más de 30 calles, 345 motivos y 194 árboles iluminados, según el Ayuntamiento."
   ],
   "body": [
    "El Ayuntamiento de Alcalá de Guadaíra ha preparado más de medio centenar de actividades gratuitas para la Navidad de 2026. La agenda arranca el viernes 4 de diciembre con la fiesta del encendido del gran árbol de la plaza de la Almazara y se alarga hasta los desfiles de Reyes del 4, 5 y 6 de enero.",
    "La alcaldesa, Ana Isabel Jiménez, presentó el programa este jueves 3 de diciembre. Según explicó, el encendido coincide con la semana del Día Internacional de las Personas con Discapacidad y por eso los usuarios de la Asociación Prolaya serán los protagonistas del acto.",
    "## El encendido del viernes",
    "La fiesta de la Almazara empieza a las 16.30 con talleres familiares, música de animación y un pasacalles de la Banda del Cristo de la Bondad. A las 19.00 se encenderá el árbol, de 16 metros de altura y 40.000 lámparas, y después habrá actuaciones en directo y sorteos.",
    "Según los datos municipales, el alumbrado de este año reparte 900.000 lámparas de tecnología led por más de 30 calles, con 345 motivos ornamentales y 194 árboles iluminados. El Ayuntamiento ya había avanzado <a href='#alumbrado-navidad-4-diciembre-plaza-almazara-r-que-r'>la fecha del encendido</a> a finales de noviembre.",
    "## Las citas del mes",
    "La delegada de Fiestas Mayores, Rocío Bastida, destacó entre las citas la fiesta de las Precampanadas del 30 de diciembre en la plaza del Duque y el Concierto de Navidad del 18 de diciembre en el Auditorio Riberas del Guadaíra, este año con Cantores de Híspalis. Las invitaciones para el concierto se podrán recoger en los próximos días, según el Ayuntamiento, que no ha dado aún la fecha.",
    "El programa incluye también conciertos en la Casa de la Juventud y en la calle, el Roscón de Reyes Solidario en la Plazuela, el recital de villancicos «Pavo, turrón y a cantar», el Belén Viviente del Santuario del Águila, los conciertos de la Banda de Música y las zambombas y fiestas infantiles de asociaciones, cabalgatas y hermandades.",
    "Bastida añadió que en estas fiestas se estrenarán dos espacios: el nuevo Centro Cívico Medina de Haro, en el Distrito Este, y la calle Malasmañanas renovada, cuyas <a href='#medina-de-haro-10-diciembre-malas-mananas-8-diciembre-ronda-sur'>fechas de apertura</a> ya se conocen. El sábado 5 de diciembre reabre además el <a href='#tunel-tren-panaderos-reapertura-5-diciembre-via-ciclista'>túnel del tren de los panaderos</a>.",
    "<span class='howto'>Encendido del árbol: viernes 4 de diciembre, plaza de la Almazara; actividades desde las 16.30 y encendido a las 19.00. Todas las actividades del programa son gratuitas. El Ayuntamiento ha editado un folleto con el programa completo, que difunde en sus redes sociales y en alcaladeguadaira.es.</span>"
   ],
   "seo": [
    "navidad-alcala-guadaira-programa-actividades-gratuitas",
    "Navidad en Alcalá: más de 50 actividades gratuitas",
    "Alcalá de Guadaíra enciende su árbol de la Almazara el 4 de diciembre y suma más de 50 actividades gratuitas de Navidad hasta los desfiles de Reyes.",
    [
     "Navidad",
     "alumbrado navideño",
     "plaza de la Almazara",
     "Precampanadas",
     "Cantores de Híspalis",
     "Rocío Bastida"
    ]
   ]
  },
  {
   "id": "paula-fuster-listado-vpo-mar-mediterraneo-pide-exclusion",
   "sec": "politica",
   "kicker": "Vivienda",
   "iso": "2026-12-03",
   "hora": "22:03",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=ECaY1fbfNEo&t=163s",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "La delegada Paula Fuster pide salir del sorteo de las 107 VPO de Mar Mediterráneo tras aparecer en el listado",
   "sub": "La concejala socialista sostiene que se inscribió como demandante en 2022, antes de entrar en el Ayuntamiento; PP y Vox piden explicaciones a la alcaldesa",
   "caption": "Paula Fuster, delegada de Comercio, Juventud y Empleo, en una imagen de archivo.",
   "foto": "paula-fuster-vpo-mar-mediterraneo-tv.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "Paula Fuster, concejala del PSOE y delegada de Comercio, Juventud y Empleo, figura en el listado provisional del sorteo de las 107 viviendas protegidas de la avenida Mar Mediterráneo.",
    "Fuster afirma que se inscribió en el registro de demandantes el 5 de septiembre de 2022, antes de formar parte de la corporación.",
    "La concejala ha presentado un escrito para que la excluyan de este sorteo y de las promociones futuras.",
    "El PP y Vox han pedido explicaciones a la alcaldesa, Ana Isabel Jiménez; el PP afirma que la inscripción se renovó en septiembre de 2025, con Fuster ya en el gobierno."
   ],
   "body": [
    "Paula Fuster, concejala del PSOE en el Ayuntamiento de Alcalá de Guadaíra y delegada de Comercio, Juventud y Empleo, ha pedido por escrito que la excluyan del sorteo de las 107 viviendas protegidas de la avenida Mar Mediterráneo, después de que se conociera que su nombre figura en el listado provisional de participantes.",
    "Los listados provisionales de esta promoción de la empresa municipal Vive Alcalá se publicaron el martes 1 de diciembre, como <a href='#vpo-107-viviendas-mar-mediterraneo-listados-provisionales-alegaciones'>informó El Panadero</a>, con un plazo de cinco días para presentar alegaciones antes del sorteo.",
    "## La explicación de la concejala",
    "Fuster ha difundido un comunicado para explicar su situación. Según su versión, se inscribió en el registro de demandantes de vivienda protegida el 5 de septiembre de 2022, cuando todavía no pertenecía a la corporación municipal y antes de que se creara Vive Alcalá.",
    "La delegada sostiene que sus circunstancias personales han cambiado desde entonces y que no tiene intención de participar en ningún procedimiento de adjudicación de vivienda protegida. Por ese motivo, afirma, ha registrado un escrito en el que pide salir del listado provisional de Mar Mediterráneo y de todas las promociones futuras.",
    "En el comunicado recuerda que aparecer en una relación provisional no significa haber obtenido una vivienda ni haber firmado un contrato. La concejala también rechaza lo que considera un señalamiento personal y político, y critica las informaciones que, a su juicio, presentan los hechos de forma interesada para cuestionar su trabajo como cargo público.",
    "## PP y Vox piden explicaciones",
    "El Partido Popular y Vox han reclamado explicaciones a la alcaldesa, Ana Isabel Jiménez. La presidenta local del PP y candidata a la alcaldía, Sandra González, ha exigido una explicación urgente. Los populares cuestionan que una integrante del gobierno municipal participe en un procedimiento de este tipo y sostienen que la concejala percibe cerca de 3.800 euros al mes.",
    "El PP añade otro dato: según su comunicado, la inscripción de Fuster como demandante se renovó el 2 de septiembre de 2025, cuando ya formaba parte del gobierno municipal, y esa renovación la firmó y aprobó el primer teniente de alcaldesa, Jesús Mora. Ni el Ayuntamiento ni la concejala se han pronunciado en público sobre esa fecha.",
    "Vox, a través de su portavoz municipal, Pedro Navarro, también ha pedido la intervención de la alcaldesa. Navarro califica la situación de «escándalo», cuestiona que una concejala con un sueldo público de más de 45.000 euros anuales figure entre los aspirantes y sostiene que Fuster formó parte del gobierno que impulsó la sociedad municipal promotora.",
    "## Una promoción de 107 viviendas",
    "La promoción de Mar Mediterráneo es una de las dos que tiene en marcha Vive Alcalá, junto a las 84 viviendas en alquiler. La presencia de una integrante del gobierno municipal en el listado ha abierto la polémica en la ciudad.",
    "La exclusión que solicita Fuster tendrá que resolverse dentro del procedimiento de la promoción, antes de que se aprueben los listados definitivos y se celebre el sorteo. Vive Alcalá no ha informado todavía de la fecha del sorteo.",
    "<span class='howto'>Los listados provisionales de las 107 viviendas protegidas de Mar Mediterráneo se publicaron el 1 de diciembre de 2026, con cinco días para presentar alegaciones. El detalle está en <a href='#vpo-107-viviendas-mar-mediterraneo-listados-provisionales-alegaciones'>la información sobre los listados</a>.</span>"
   ],
   "seo": [
    "paula-fuster-sorteo-vpo-mar-mediterraneo-exclusion",
    "Paula Fuster pide salir del sorteo de VPO en Alcalá",
    "La delegada Paula Fuster pide su exclusión del sorteo de 107 viviendas protegidas de Mar Mediterráneo en Alcalá tras aparecer en el listado provisional.",
    [
     "Paula Fuster",
     "Vive Alcalá",
     "vivienda protegida",
     "Mar Mediterráneo",
     "PSOE de Alcalá",
     "sorteo VPO"
    ]
   ],
   "actualizada": "2026-12-05T09:15"
  },
  {
   "id": "museo-ampliacion-nueva-licitacion-1159331-euros",
   "sec": "cultura",
   "kicker": "Patrimonio",
   "iso": "2026-12-03",
   "hora": "22:03",
   "src": "Ayuntamiento de Alcalá de Guadaíra",
   "fuente_url": "https://www.alcaladeguadaira.es/noticias/10049/publicada-la-nueva-licitacion-para-de-las-obras-de-ampliacion-del-museo",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "El Ayuntamiento licita de nuevo por 1,16 millones la ampliación del Museo, que duplicará su superficie",
   "sub": "Las empresas tienen hasta el 8 de enero para presentar ofertas y la obra durará 12 meses desde la adjudicación",
   "caption": "Recreación del proyecto de ampliación del Museo de la Ciudad con la nueva fachada a la plaza de la Almazara.",
   "foto": "museo-ampliacion-nueva-licitacion-of.jpg",
   "fotocredito": "Ayuntamiento de Alcalá de Guadaíra",
   "claves": [
    "El Ayuntamiento de Alcalá de Guadaíra ha publicado una nueva licitación de las obras de ampliación del Museo de la Ciudad por 1.159.331,31 euros.",
    "Las empresas pueden presentar ofertas hasta el 8 de enero en la Plataforma de Contratación del Sector Público.",
    "La obra tiene un plazo de ejecución de 12 meses y el Museo superará los 1.000 metros cuadrados de espacio expositivo.",
    "El proyecto recupera la nave de la plaza de la Almazara y la une al edificio actual con una construcción nueva."
   ],
   "body": [
    "El Ayuntamiento de Alcalá de Guadaíra ha publicado una nueva licitación de las obras de ampliación del Museo de la Ciudad, con un presupuesto de 1.159.331,31 euros. Las empresas interesadas tienen hasta el 8 de enero para presentar sus ofertas y la obra durará 12 meses desde la adjudicación.",
    "El procedimiento está abierto en la <a href='https://contrataciondelestado.es' target='_blank' rel='noopener'>Plataforma de Contratación del Sector Público</a>, donde se puede consultar toda la documentación. El Ayuntamiento presenta esta convocatoria como una nueva licitación con un presupuesto ampliado, pero no ha detallado qué ocurrió con el procedimiento anterior ni cuál era su importe.",
    "## El doble de superficie",
    "Según el delegado de Cultura, Patrimonio y Museos, Christopher Rivas, la ampliación permitirá que el Museo duplique su superficie actual hasta superar los 1.000 metros cuadrados de espacio expositivo. El recorrido nuevo tendrá como eje la historia de Alcalá y dará espacio a las Bellas Artes y a las colecciones de arqueología y paleontología.",
    "Rivas explicó que, al terminar, el Museo «habrá multiplicado por dos su superficie» y tendrá nuevos accesos desde La Almazara y el Parque Centro. El delegado vinculó la obra a la remodelación del Parque Centro, con una nueva plaza del Museo que servirá de espacio expositivo al aire libre y de unión con la Casa de la Cultura.",
    "## Dos edificios unidos",
    "El proyecto recupera la nave industrial que ya existe en la plaza de la Almazara, que tendrá una fachada y un acceso nuevos al Museo. Dentro se crearán tres niveles: dos para la exposición de pintura y uno para exposiciones temporales.",
    "Una construcción nueva unirá esa nave con el edificio actual. En ella irán la recepción, el núcleo de comunicaciones que conecta todas las plantas de los dos edificios, los aseos y la zona de administración.",
    "El Museo de la Ciudad cumple este año dos décadas de vida. Su programación del 20.º aniversario cierra con la exposición dedicada a los paisajes de Ramón Gaya, abierta hasta el 17 de enero de 2027.",
    "<span class='howto'>Licitación: obras de ampliación del Museo de Alcalá de Guadaíra. Presupuesto: 1.159.331,31 euros. Plazo de ofertas: hasta el 8 de enero. Ejecución: 12 meses desde la adjudicación. Documentación en la Plataforma de Contratación del Sector Público.</span>"
   ],
   "seo": [
    "ampliacion-museo-alcala-licitacion-obras",
    "Ampliación del Museo de Alcalá: nueva licitación",
    "El Ayuntamiento de Alcalá de Guadaíra licita por 1.159.331 euros la ampliación del Museo, con ofertas hasta el 8 de enero y doce meses de obra.",
    [
     "Museo de Alcalá",
     "Christopher Rivas",
     "plaza de la Almazara",
     "Parque Centro",
     "licitación",
     "patrimonio"
    ]
   ]
  },
  {
   "id": "presupuestos-2027-psoe-ballesteros-presentacion-diciembre",
   "sec": "politica",
   "kicker": "Presupuestos",
   "iso": "2026-12-03",
   "hora": "22:03",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=8khfCruIUH0&t=112s",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "El gobierno de Alcalá presentará en diciembre los presupuestos de 2027, con pocos cambios sobre los de 2026",
   "sub": "La portavoz socialista, Ángeles Ballesteros, defiende el uso de préstamos para invertir y asegura que las ordenanzas fiscales de 2027 no suben impuestos",
   "caption": "Sesión plenaria del Ayuntamiento de Alcalá de Guadaíra, en una imagen de archivo.",
   "foto": "presupuestos-2027-pleno-tv.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "El gobierno municipal de Alcalá de Guadaíra ultima los presupuestos de 2027 y prevé presentarlos antes de que acabe diciembre.",
    "La portavoz del PSOE, Ángeles Ballesteros, los define como un presupuesto de culminación de mandato, con pocas variaciones respecto a los de 2026.",
    "Ballesteros defiende el uso de préstamos para financiar inversiones como la vivienda protegida, que critica la oposición.",
    "Según la portavoz, las ordenanzas fiscales de 2027 no contemplan subidas de impuestos."
   ],
   "body": [
    "El gobierno municipal de Alcalá de Guadaíra ultima los presupuestos de 2027 y prevé presentarlos antes de que termine diciembre. Así lo explicó la portavoz del grupo socialista, Ángeles Ballesteros, en el programa La Tribuna, donde los definió como unas cuentas de «culminación de mandato», a pocos meses de las municipales de 2027.",
    "Según Ballesteros, el documento está en la fase final de elaboración y tendrá pocas variaciones respecto a los presupuestos de 2026. La portavoz explicó a El Panadero que su objetivo es garantizar que se terminan los proyectos que ya están en marcha y que se cumplen los compromisos con los que el PSOE concurrió a las últimas elecciones municipales.",
    "«Más importante es un presupuesto de culminación de mandato, porque tiene que contemplar no ya cosas nuevas, sino que da garantía de que vamos a poder terminar y concluir todo aquello que tenemos en marcha», afirmó.",
    "## Préstamos e impuestos",
    "Frente a las críticas de la oposición al endeudamiento, Ballesteros defendió el uso de préstamos para financiar inversiones, entre ellas la construcción de viviendas protegidas, y sostuvo que el Ayuntamiento mantiene margen para seguir invirtiendo. También aseguró que las ordenanzas fiscales de 2027 no contemplan una subida de impuestos.",
    "En el mismo programa, la portavoz avanzó la adjudicación del último tramo de la Ronda Sur por unos 2,1 millones de euros y con cuatro meses de obra, un anuncio que el gobierno municipal hizo junto a las <a href='#medina-de-haro-10-diciembre-malas-mananas-8-diciembre-ronda-sur'>fechas de apertura del Centro Cívico Medina de Haro y de la calle Malasmañanas</a>.",
    "## Lo que queda",
    "Los presupuestos tienen que pasar por el Pleno para su aprobación inicial. Después se publican en el Boletín Oficial de la Provincia de Sevilla y se abre un plazo de 15 días hábiles para que vecinos y entidades presenten reclamaciones antes de la aprobación definitiva.",
    "El gobierno municipal no ha dado todavía la cifra total de ingresos y gastos que tendrán las cuentas de 2027 ni la fecha del Pleno en el que se debatirán.",
    "<span class='howto'>Los presupuestos municipales, una vez aprobados inicialmente, se exponen al público durante 15 días hábiles desde su anuncio en el BOP de Sevilla. Las reclamaciones se presentan en el registro del Ayuntamiento o en su sede electrónica.</span>"
   ],
   "seo": [
    "presupuestos-2027-alcala-guadaira-diciembre",
    "Presupuestos 2027 de Alcalá: se presentarán en diciembre",
    "El gobierno de Alcalá de Guadaíra presentará en diciembre los presupuestos de 2027, con pocos cambios, según la portavoz socialista Ángeles Ballesteros.",
    [
     "presupuestos municipales",
     "Ángeles Ballesteros",
     "PSOE de Alcalá",
     "ordenanzas fiscales",
     "La Tribuna",
     "Ronda Sur"
    ]
   ]
  },
  {
   "id": "policia-local-patinete-electrico-sesiones-institutos-cristobal-monroy",
   "sec": "alcala",
   "kicker": "Seguridad vial",
   "iso": "2026-12-03",
   "hora": "22:03",
   "src": "Ayuntamiento de Alcalá de Guadaíra",
   "fuente_url": "https://www.alcaladeguadaira.es/noticias/10051/la-policia-local-de-alcala-comienza-las-sesiones-informativas-para-el-uso-del-patinete-electrico",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "La Policía Local lleva a los institutos de Alcalá las clases sobre el uso del patinete eléctrico",
   "sub": "Los agentes explican la normativa en vigor desde octubre, con casco y seguro de responsabilidad civil obligatorios, y la campaña llegará a los seis institutos",
   "caption": "Agentes de la Policía Local durante una sesión sobre el patinete eléctrico en el IES Cristóbal de Monroy.",
   "foto": "patinete-institutos-cristobal-monroy-tv.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "La Policía Local de Alcalá de Guadaíra ha empezado a dar sesiones sobre el uso seguro del patinete eléctrico en el IES Cristóbal de Monroy.",
    "La formación llegará a los cinco institutos públicos de la ciudad y al concertado, según el delegado de Educación, Pablo Chain.",
    "La normativa en vigor desde octubre obliga a llevar casco homologado y a tener seguro de responsabilidad civil.",
    "Los patinetes deben inscribirse en el registro de la DGT y llevar la etiqueta identificativa."
   ],
   "body": [
    "La Policía Local de Alcalá de Guadaíra ha empezado a dar clases sobre el uso responsable del patinete eléctrico en los institutos. El primero ha sido el IES Cristóbal de Monroy, donde agentes municipales explicaron este jueves 3 de diciembre a alumnos de secundaria la normativa que rige desde octubre para estos vehículos de movilidad personal (VMP).",
    "Las sesiones duran alrededor de una hora. Los agentes muestran gráficos, datos y casos reales de accidentes y repasan las obligaciones: casco homologado, seguro de responsabilidad civil e inscripción del vehículo en el registro de la Dirección General de Tráfico (DGT).",
    "El delegado de Educación, Pablo Chain, anunció que la campaña llegará a los cinco institutos públicos de la ciudad y al concertado. «Queremos que tanto ellos como sus padres tomen conciencia de la necesidad de hacer un uso responsable de estos vehículos», afirmó.",
    "## Aviso a las familias antes de Reyes",
    "Uno de los agentes que dio la charla explicó a El Panadero que la Policía Local ha aplicado un periodo transitorio para dar a conocer la norma antes de sancionar, y que ese plazo está terminando. También pidió a los padres que se informen antes de regalar un patinete en Reyes, porque los menores de 15 años no pueden conducirlo y el vehículo necesita seguro.",
    "El delegado de Gobernación, Pedro Gracia, asistió al inicio de la jornada y agradeció a la Policía Local el trabajo de identificación de patinetes que no cumplen la normativa. La campaña empezó en otoño con la formación de los propios agentes y siguió con anuncios en medios y autobuses.",
    "## Qué dice la norma",
    "Los patinetes eléctricos no pueden circular por aceras ni zonas peatonales, ni llevar a más de una persona. Está prohibido usar el móvil o auriculares y conducir bajo los efectos del alcohol u otras drogas. Deben llevar luz delantera y trasera, timbre, catadióptricos y matrícula, y el conductor, chaleco reflectante con poca visibilidad. No pueden circular por travesías, vías interurbanas, autovías ni túneles urbanos.",
    "<span class='howto'>El registro del patinete se hace en la sede electrónica de la DGT, que genera la etiqueta identificativa. Dudas: DGT, teléfono 060; Policía Local de Alcalá, 092.</span>"
   ],
   "seo": [
    "patinete-electrico-policia-local-institutos-alcala",
    "Patinete eléctrico: la Policía Local va a los institutos",
    "La Policía Local de Alcalá de Guadaíra explica en los institutos la norma del patinete eléctrico: casco, seguro y registro en la DGT obligatorios.",
    [
     "patinete eléctrico",
     "Policía Local",
     "IES Cristóbal de Monroy",
     "Pablo Chain",
     "Pedro Gracia",
     "seguridad vial"
    ]
   ]
  },
  {
   "id": "juan-manuel-mantecon-premio-lorca-banda-sonora-ganivet",
   "sec": "cultura",
   "kicker": "Música",
   "iso": "2026-12-03",
   "hora": "22:03",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=8khfCruIUH0&t=883s",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "El alcalareño Juan Manuel Mantecón gana el Premio Lorca a la mejor banda sonora por «Ganivet»",
   "sub": "El galardón se entregó el 28 de noviembre en el Festival Internacional de Cine de Granada y la misma música opta a los Premios Carmen",
   "caption": "Entrega del Premio Lorca a la mejor banda sonora original en la gala de clausura del Festival Internacional de Cine de Granada.",
   "foto": "mantecon-premio-lorca-ganivet-tv.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "Juan Manuel Mantecón, compositor y productor musical de Alcalá de Guadaíra, ha ganado el Premio Lorca a la mejor banda sonora original.",
    "El premio reconoce su música para «Ganivet», documental de José Luis Hernández Arango sobre el escritor granadino Ángel Ganivet.",
    "Se entregó el 28 de noviembre en la gala de clausura de la séptima edición del Festival Internacional de Cine de Granada.",
    "La banda sonora opta también al premio a la mejor música original de los Premios Carmen de la Academia de Cine de Andalucía."
   ],
   "body": [
    "El compositor y productor musical alcalareño Juan Manuel Mantecón ha ganado el Premio Lorca a la mejor banda sonora original por su trabajo en «Ganivet», el documental dirigido por José Luis Hernández Arango. El galardón se entregó el sábado 28 de noviembre en la gala de clausura del Festival Internacional de Cine de Granada.",
    "En esta séptima edición del festival compitieron 89 producciones audiovisuales de 14 países. Los Premios Lorca son los galardones del certamen granadino.",
    "## Un documental sobre Ángel Ganivet",
    "«Ganivet» recupera la figura de Ángel Ganivet, escritor, pensador y diplomático granadino del siglo XIX. Para componer la música, Mantecón dedicó unos dos meses a investigar sobre el escritor y sobre la identidad musical que debía tener la película.",
    "De ese trabajo salieron tres sesiones de improvisación compositiva, de las que surgieron alrededor de 80 minutos de música. La partitura combina la música de cine con raíces andaluzas y del norte de Europa, y cuenta con clarinete, violín y guitarra flamenca.",
    "## Más de 30 años de oficio",
    "Mantecón, natural de Alcalá de Guadaíra, suma más de tres décadas de trayectoria como compositor, productor musical y orquestador. La banda sonora de «Ganivet» opta además al premio a la mejor música original en los Premios Carmen, que concede la Academia de Cine de Andalucía.",
    "La Academia de Cine de Andalucía no ha anunciado todavía los ganadores de los Premios Carmen, en los que se decidirá si la música de Mantecón suma un segundo galardón.",
    "<span class='howto'>Premio: Premio Lorca a la mejor banda sonora original. Obra: documental «Ganivet», de José Luis Hernández Arango. Festival: VII Festival Internacional de Cine de Granada, gala de clausura del 28 de noviembre de 2026.</span>"
   ],
   "seo": [
    "juan-manuel-mantecon-premio-lorca-banda-sonora",
    "Mantecón gana el Premio Lorca a la mejor banda sonora",
    "El compositor de Alcalá de Guadaíra Juan Manuel Mantecón gana el Premio Lorca a la mejor banda sonora por el documental «Ganivet» en Granada.",
    [
     "Juan Manuel Mantecón",
     "Premio Lorca",
     "Ganivet",
     "Festival de Cine de Granada",
     "Premios Carmen",
     "banda sonora"
    ]
   ]
  },
  {
   "id": "dulce-nombre-coro-recital-villancicos-pavo-turron-19-diciembre",
   "sec": "hermandades",
   "kicker": "Navidad",
   "iso": "2026-12-03",
   "hora": "22:03",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=8khfCruIUH0&t=1140s",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "El coro del Dulce Nombre celebra el 19 de diciembre su 39.º recital de villancicos en San Sebastián",
   "sub": "«Pavo, turrón y a cantar» será a las 21.00 en la parroquia, con entrada libre hasta completar el aforo",
   "caption": "Cartel del XXXIX recital de villancicos «Pavo, turrón y a cantar» del coro de la Hermandad del Dulce Nombre.",
   "foto": "dulce-nombre-villancicos-pavo-turron-cartel-of.jpg",
   "fotocredito": "Facebook de la Hermandad del Dulce Nombre",
   "encuadre": "contain",
   "claves": [
    "El coro de la Hermandad del Dulce Nombre de Alcalá de Guadaíra celebra la 39.ª edición de su recital de villancicos.",
    "El recital, titulado «Pavo, turrón y a cantar», será el sábado 19 de diciembre a las 21.00 en la parroquia de San Sebastián.",
    "La entrada es libre hasta completar el aforo.",
    "La cita forma parte de la programación de Navidad que recoge el folleto municipal."
   ],
   "body": [
    "El coro de la Hermandad del Dulce Nombre de Alcalá de Guadaíra celebra el sábado 19 de diciembre la 39.ª edición de su recital de villancicos, «Pavo, turrón y a cantar». Será a las 21.00 en la parroquia de San Sebastián, con entrada libre hasta completar el aforo.",
    "El recital es una de las citas fijas de la Navidad alcalareña y el Ayuntamiento lo ha incluido en el <a href='#navidad-2026-programa-medio-centenar-actividades-gratuitas'>programa municipal de Navidad</a>, que suma más de medio centenar de actividades gratuitas. El coro de la hermandad ofrecerá un repertorio de villancicos y canciones propias de estas fechas.",
    "La organización invita a vecinos y visitantes a sumarse a la noche de música. Como la entrada es libre y el aforo del templo es limitado, conviene llegar con antelación.",
    "## Un diciembre cargado en la hermandad",
    "El recital se suma a otras citas navideñas del Dulce Nombre. La hermandad ha organizado una <a href='#dulce-nombre-zambomba-antonio-canales-20-diciembre-belen'>zambomba el 20 de diciembre</a>, un día después del recital, y la exaltación de la Navidad del 8 de diciembre, que este año pronuncia <a href='#dulce-nombre-santiago-cano-exaltador-navidad-igualas-soledad-nino-dios'>Santiago Cano González</a>, seguida de la bendición del belén artístico de la Casa de la Virgen.",
    "La hermandad mantiene también abierta una campaña de Navidad para colaborar con los Reyes Magos, con el lema «Ningún niño sin ilusión», según ha difundido en sus redes sociales.",
    "El Dulce Nombre prepara además el <a href='#dulce-nombre-75-aniversario-programa-2027'>programa de su 75.º aniversario</a>, que celebrará en 2027.",
    "<span class='howto'>XXXIX recital de villancicos «Pavo, turrón y a cantar». Coro de la Hermandad del Dulce Nombre. Sábado 19 de diciembre, 21.00. Parroquia de San Sebastián, Alcalá de Guadaíra. Entrada libre hasta completar el aforo.</span>"
   ],
   "seo": [
    "dulce-nombre-recital-villancicos-pavo-turron",
    "Villancicos del Dulce Nombre: 19 de diciembre en Alcalá",
    "El coro del Dulce Nombre de Alcalá de Guadaíra celebra el 19 de diciembre su 39.º recital de villancicos en San Sebastián, con entrada libre.",
    [
     "Hermandad del Dulce Nombre",
     "villancicos",
     "parroquia de San Sebastián",
     "Pavo, turrón y a cantar",
     "Navidad",
     "coro"
    ]
   ]
  },
  {
   "id": "club-natacion-alcala-recogida-solidaria-ropero-socorro",
   "sec": "deportes",
   "kicker": "Natación",
   "iso": "2026-12-03",
   "hora": "22:03",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=8khfCruIUH0&t=1188s",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "El Club Natación Alcalá recoge productos infantiles para el Ropero del Socorro hasta el 18 de diciembre",
   "sub": "La campaña de Navidad del club ayuda a familias con niños de hasta cinco años a través de la obra social de la Hermandad de Jesús",
   "caption": "Cartel de la campaña de recogida solidaria del Club Natación Alcalá para el Ropero del Socorro.",
   "foto": "club-natacion-recogida-ropero-cartel-of.jpg",
   "fotocredito": "Facebook del Club Natación Alcalá",
   "encuadre": "contain",
   "claves": [
    "El Club Natación Alcalá ha puesto en marcha una campaña solidaria de Navidad para el Ropero del Socorro de la Hermandad de Jesús.",
    "La recogida es para familias con niños de cero a cinco años y estará abierta del 1 al 18 de diciembre.",
    "Se piden pañales, toallitas, leche, cereales, potitos, biberones y productos de higiene infantil.",
    "Las donaciones se entregan de lunes a viernes a los monitores o entrenadores del club."
   ],
   "body": [
    "El Club Natación Alcalá ha puesto en marcha una campaña especial de Navidad para recoger productos infantiles destinados al Ropero del Socorro, el centro de recursos infantiles de la Hermandad de Jesús de Alcalá de Guadaíra. La recogida estará abierta hasta el viernes 18 de diciembre.",
    "La campaña, que el club ha difundido en sus redes sociales, está pensada para familias con niños de hasta cinco años. Lo recaudado se entregará al Ropero del Socorro, la obra social infantil de la archicofradía, que atiende a familias con menos recursos.",
    "## Qué se puede donar",
    "El club pide productos de primera necesidad para bebés y niños pequeños: pañales y toallitas; leche y leche en polvo; cereales, galletas y potitos; biberones y chupetes, y productos de higiene como gel, champú o crema hidratante.",
    "Las donaciones se pueden entregar de lunes a viernes a los monitores o entrenadores del club. El cartel de la campaña agradece la ayuda de quienes colaboren y resume la lista de productos y el calendario de entrega.",
    "## Deporte y obra social",
    "No es la única iniciativa solidaria de estas fechas en la ciudad. El <a href='#navidad-2026-programa-medio-centenar-actividades-gratuitas'>programa de Navidad del Ayuntamiento</a> incluye el Roscón de Reyes Solidario en la Plazuela, y la Hermandad del Dulce Nombre ha abierto su campaña «Ningún niño sin ilusión» para colaborar con los Reyes Magos.",
    "Según el club, la campaña busca contribuir a la labor social del Ropero del Socorro y ayudar a las familias que más lo necesitan en estas fechas, en las que se concentra buena parte de la recogida de productos infantiles.",
    "<span class='howto'>Recogida solidaria del Club Natación Alcalá para el Ropero del Socorro de la Hermandad de Jesús. Del 1 al 18 de diciembre, de lunes a viernes. Entrega: a los monitores o entrenadores del club. Productos: pañales, toallitas, leche, cereales, potitos, biberones, chupetes e higiene infantil.</span>"
   ],
   "seo": [
    "club-natacion-alcala-recogida-solidaria-ropero",
    "Club Natación Alcalá: recogida para el Ropero del Socorro",
    "El Club Natación Alcalá recoge hasta el 18 de diciembre pañales, leche y productos infantiles para el Ropero del Socorro de la Hermandad de Jesús.",
    [
     "Club Natación Alcalá",
     "Ropero del Socorro",
     "Hermandad de Jesús",
     "recogida solidaria",
     "Navidad",
     "natación"
    ]
   ]
  },
  {
   "id": "andalucia-por-si-plazuela-christopher-en-tu-barrio-peatonal",
   "sec": "politica",
   "kicker": "Partidos",
   "iso": "2026-12-03",
   "hora": "22:03",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=8khfCruIUH0&t=740s",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "Andalucía por Sí lleva a La Plazuela su campaña de barrios y pide menos coches en el centro",
   "sub": "La formación recoge demandas vecinales dentro de su iniciativa «Christopher, en tu barrio», de cara a las municipales de 2027",
   "caption": "Carpa de Andalucía por Sí en La Plazuela durante su campaña de encuentros con vecinos.",
   "foto": "axsi-plazuela-christopher-en-tu-barrio-tv.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "Andalucía por Sí ha instalado esta semana su carpa en La Plazuela dentro de la campaña «Christopher, en tu barrio».",
    "La formación defiende reducir los coches y ampliar las zonas peatonales del centro de Alcalá de Guadaíra.",
    "Los andalucistas recuerdan que las ayudas municipales a comercios contemplan las dificultades causadas por las obras.",
    "La campaña forma parte de la preparación de su programa para las elecciones municipales de 2027."
   ],
   "body": [
    "Andalucía por Sí ha llevado esta semana a La Plazuela, en el centro de Alcalá de Guadaíra, su campaña «Christopher, en tu barrio», con la que recorre distintas zonas de la ciudad para recoger demandas vecinales. La movilidad, las calles peatonales y la situación del comercio durante las obras centraron los encuentros.",
    "La campaña lleva el nombre de Christopher Rivas, teniente de alcaldesa y delegado de Cultura, Patrimonio y Museos en el gobierno municipal. La formación instaló una carpa en la plaza y repartió entre los vecinos unas fichas para que anotaran qué problemas encuentran en su barrio y qué le falta.",
    "## Movilidad en el centro",
    "En materia de tráfico, Andalucía por Sí defiende una planificación que tenga en cuenta tanto a los vecinos del centro como a quienes llegan a él desde otros barrios. La formación mantiene su propuesta de reducir la presencia de coches y seguir ampliando las zonas peatonales, frente a medidas que, según sostiene, meterían más vehículos en el corazón de la ciudad.",
    "## Comercio y obras",
    "Los andalucistas pusieron también el foco en el efecto de las obras sobre los negocios del centro, por la caída del paso de clientes y los problemas de acceso a los locales. Recordaron que las ayudas municipales para pymes, comercios y autónomos tienen en cuenta esas dificultades.",
    "La formación enmarca esta campaña en el trabajo para su proyecto de ciudad de cara a las elecciones municipales de 2027 y asegura que seguirá recorriendo los barrios en las próximas semanas. En la campaña de las generales del 29 de noviembre, <a href='#campana-29n-adelante-tranvia-pp-moreno-vox-plazuela'>La Plazuela fue también escenario de actos de otros partidos</a>.",
    "Andalucía por Sí no ha detallado todavía el calendario de las próximas paradas de la campaña ni los barrios que visitará.",
    "<span class='howto'>Las ayudas municipales para pymes, comercios y autónomos afectados por obras se tramitan en el Ayuntamiento de Alcalá de Guadaíra y su sede electrónica.</span>"
   ],
   "seo": [
    "andalucia-por-si-plazuela-christopher-en-tu-barrio",
    "Andalucía por Sí pide más calles peatonales en el centro",
    "Andalucía por Sí lleva a La Plazuela de Alcalá de Guadaíra su campaña «Christopher, en tu barrio» y defiende menos coches y más zonas peatonales.",
    [
     "Andalucía por Sí",
     "Christopher Rivas",
     "La Plazuela",
     "peatonalización",
     "comercio local",
     "municipales 2027"
    ]
   ]
  },
  {
   "id": "medina-de-haro-10-diciembre-malas-mananas-8-diciembre-ronda-sur",
   "sec": "alcala",
   "kicker": "Obras",
   "iso": "2026-12-03",
   "hora": "07:05",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=nCGgh5n2YWs&t=620s",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "El Centro Cívico Medina de Haro se inaugura el 10 de diciembre y la calle Malas Mañanas abre entera el día 8",
   "sub": "El gobierno municipal da por adjudicado, por unos 2,1 millones de euros, el último tramo de la Ronda Sur, con cuatro meses de obra",
   "caption": "Fachada del Centro Cívico Medina de Haro, en la avenida Santa Lucía de Alcalá de Guadaíra.",
   "foto": "medina-de-haro-malas-mananas-inauguraciones-tv.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "El Ayuntamiento de Alcalá de Guadaíra inaugurará el Centro Cívico Medina de Haro, en la avenida Santa Lucía, el jueves 10 de diciembre de 2026 a las 17:00.",
    "El edificio, antiguo colegio Reina Fabiola, tendrá una oficina de registro y atención a la ciudadanía y dos puestos de trabajadores sociales.",
    "La calle Malas Mañanas se abrirá completa al tráfico y a los peatones el martes 8 de diciembre, tras unas obras hechas en tres tramos.",
    "Según el gobierno municipal, el último tramo de la Ronda Sur está adjudicado por unos 2,1 millones de euros y tiene un plazo de ejecución de cuatro meses."
   ],
   "body": [
    "El Ayuntamiento de Alcalá de Guadaíra inaugurará el jueves 10 de diciembre de 2026 el Centro Cívico Medina de Haro y abrirá entera la calle Malas Mañanas el martes 8. Lo anunciaron en el programa La Tribuna la concejala de Recursos Humanos y Participación Ciudadana, Teresa García (PSOE), y la segunda teniente de alcaldesa y delegada de Hacienda, Ángeles Ballesteros (PSOE).",
    "Las dos citas se suman a la apertura del <a href='#tunel-tren-panaderos-reapertura-5-diciembre-via-ciclista'>túnel del tren de los panaderos</a>, prevista para el sábado 5. Según explicaron en el programa, el gobierno municipal retoma ahora las inauguraciones que había dejado para después de las elecciones generales.",
    "## Un centro cívico para el Distrito Este",
    "El Centro Cívico Medina de Haro ocupa el edificio del antiguo colegio Reina Fabiola, que después se usó como sede de distrito. García, que es también responsable del Distrito Este, contó que los vecinos llevaban tiempo pidiendo su rehabilitación. El Ayuntamiento <a href='#medina-de-haro-mobiliario-equipamiento-adjudicado'>adjudicó en noviembre el mobiliario y el equipamiento</a>, el último trámite que faltaba para abrirlo.",
    "El edificio está en la avenida Santa Lucía. El acto será a las 17:00 en la plaza que hay frente a él, ya renovada. Según la concejala, el centro tendrá una oficina de atención a la ciudadanía en la que se podrá registrar documentación dirigida al Ayuntamiento o a otras administraciones, y dos puestos de trabajadores sociales para atender a la zona. Ese día se pondrá en uso también un parque infantil junto al edificio. En el mismo entorno se construye la nueva Jefatura de la Policía Local.",
    "## Malas Mañanas y Nuestra Señora del Águila",
    "La calle Malas Mañanas se ha reformado en tres tramos para no cortar todo el acceso a la vez, según García. Ahora se termina el tercero, y a partir del martes 8 la calle quedará abierta entera a vehículos, peatones y comercios.",
    "En la calle Nuestra Señora del Águila los trabajos se han intensificado para acabar el solado y los accesos antes de Navidad. Ballesteros explicó que la calle y su plaza se abrirán al paso aunque queden pendientes el mobiliario, la vegetación y otros remates, que se completarán más adelante.",
    "## El último tramo de la Ronda Sur",
    "Ballesteros dio por adjudicadas las obras del último tramo de la Ronda Sur, que estaban paralizadas, por unos 2.147.000 euros y con un plazo de ejecución de cuatro meses. No detalló la empresa adjudicataria ni la fecha de inicio. Según la teniente de alcaldesa, la vía permitirá sacar tráfico del centro y mejorar las salidas del Distrito Sur, la zona donde más crece la ciudad. Lo presentó como «otra cuestión que quedará zanjada en este mandato».",
    "<span class='howto'>Inauguraciones anunciadas: túnel del tren de los panaderos, sábado 5 de diciembre desde las 13:30; calle Malas Mañanas, abierta entera desde el martes 8; Centro Cívico Medina de Haro (avenida Santa Lucía), jueves 10 a las 17:00, con acto abierto en la plaza del edificio.</span>"
   ],
   "seo": [
    "centro-civico-medina-de-haro-malas-mananas-ronda-sur",
    "Medina de Haro abre el 10 y Malas Mañanas el 8 en Alcalá",
    "Alcalá inaugura el Centro Cívico Medina de Haro el 10 de diciembre y abre la calle Malas Mañanas el 8; la Ronda Sur, adjudicada por unos 2,1 millones.",
    [
     "Centro Cívico Medina de Haro",
     "calle Malas Mañanas",
     "Ronda Sur",
     "Distrito Este",
     "obras municipales",
     "Teresa García",
     "Ángeles Ballesteros"
    ]
   ]
  },
  {
   "id": "estafa-correos-universidad-sevilla-350-euros-estudiantes",
   "sec": "sucesos",
   "kicker": "Fraude",
   "iso": "2026-12-03",
   "hora": "07:05",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=p2twoJyTPU8&t=940s",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "Alerta por correos falsos que suplantan a la Universidad de Sevilla y piden 350 euros a sus estudiantes",
   "sub": "Se han enviado al menos 20.000 mensajes a cuentas institucionales del alumnado; la universidad ha denunciado ante la Policía Nacional",
   "caption": "Edificio del Rectorado de la Universidad de Sevilla, en una imagen de archivo.",
   "foto": "estafa-universidad-sevilla-correos-350-euros-tv.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "Una campaña de correos fraudulentos suplanta a la Universidad de Sevilla y exige a sus estudiantes una transferencia urgente de 350 euros a una cuenta extranjera.",
    "Se han enviado al menos 20.000 mensajes a las direcciones institucionales que la universidad da al alumnado al matricularse.",
    "La Universidad de Sevilla ha denunciado los hechos ante la Policía Nacional y pide no pagar, no responder y no abrir enlaces ni adjuntos.",
    "Los pagos académicos solo se gestionan a través de la sede electrónica de la universidad, nunca por correos que pidan transferencias."
   ],
   "body": [
    "Una campaña masiva de correos electrónicos fraudulentos suplanta a la Universidad de Sevilla y reclama 350 euros a sus estudiantes. Se han enviado al menos 20.000 mensajes. El aviso afecta también a los jóvenes de Alcalá de Guadaíra que estudian en la universidad hispalense, que pueden estar entre los destinatarios.",
    "Los correos llegan con el asunto «Pago pendiente de tarifa administrativa obligatoria» e incluyen una factura falsa en PDF con el logotipo de la universidad. En ella se exige una transferencia urgente de 350 euros a una cuenta bancaria en el extranjero.",
    "Los mensajes se han enviado a las direcciones institucionales que la Universidad de Sevilla asigna a sus estudiantes cuando formalizan la matrícula. La institución tiene alrededor de 65.000 alumnos.",
    "## Denuncia ante la Policía Nacional",
    "La universidad ha presentado una denuncia ante la Policía Nacional por suplantación de identidad y comunicará lo ocurrido a los organismos de protección de datos. La investigación preliminar no ha detectado por ahora que los datos se obtuvieran directamente de los sistemas informáticos de la institución.",
    "La Universidad de Sevilla insiste en que no se debe hacer ningún pago ni responder a estos mensajes, y en que no hay que abrir sus enlaces ni sus archivos adjuntos. Recomienda ignorarlos y borrarlos.",
    "También recuerda que cualquier comunicación sobre pagos académicos pendientes se hace solo a través de su sede electrónica, nunca mediante correos que pidan transferencias.",
    "<span class='howto'>Qué hacer si recibe el correo: no pague, no responda y no abra enlaces ni adjuntos. Bórrelo. Para comprobar si tiene algún pago pendiente con la Universidad de Sevilla, entre directamente en la sede electrónica de la universidad, sin usar enlaces del mensaje. Si ya ha pagado, guarde el justificante, avise a su banco y denuncie ante la Policía Nacional.</span>"
   ],
   "seo": [
    "estafa-correo-universidad-sevilla-350-euros",
    "Estafa por correo a estudiantes de la Universidad de Sevilla",
    "Correos falsos que suplantan a la Universidad de Sevilla piden 350 euros a sus estudiantes, también de Alcalá: ya hay al menos 20.000 mensajes enviados.",
    [
     "Universidad de Sevilla",
     "estafa",
     "phishing",
     "suplantación de identidad",
     "Policía Nacional",
     "estudiantes"
    ]
   ]
  },
  {
   "id": "ies-hienipa-seis-grupos-finalistas-concurso-videos-igualdad",
   "sec": "alcala",
   "kicker": "Educación",
   "iso": "2026-12-03",
   "hora": "07:05",
   "src": "Ayuntamiento de Alcalá de Guadaíra (Facebook)",
   "fuente_url": "https://www.facebook.com/aytoguadaira/posts/pfbid0DPB1tJFQ2Ae8Sqwn9bT1jifrhHzpaZaUKfPdLwpYEMQ5M11oVWW1HUbbdBPaUAPHl",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "Seis grupos del IES Hienipa, entre los doce finalistas del concurso de vídeos contra la violencia machista",
   "sub": "El certamen «Y tú, ¿cómo lo ves?», en su tercera edición, invita a estudiantes de Secundaria y universitarios de Sevilla a contar en vídeo su mirada sobre la violencia machista",
   "caption": "Estudiantes finalistas del concurso audiovisual «Y tú, ¿cómo lo ves?» posan con sus diplomas.",
   "foto": "ies-hienipa-finalistas-concurso-videos-igualdad-of.jpg",
   "fotocredito": "Facebook del Ayuntamiento de Alcalá de Guadaíra",
   "claves": [
    "Seis grupos de estudiantes del IES Hienipa de Alcalá de Guadaíra han quedado entre los doce finalistas de la tercera edición del concurso de vídeos «Y tú, ¿cómo lo ves?».",
    "El concurso lo impulsa la Subdelegación del Gobierno en Sevilla y se dirige al alumnado de Secundaria de la provincia y de las universidades de Sevilla y Pablo de Olavide.",
    "Los delegados municipales de Igualdad, Abril Castillo, y de Educación, Pablo Chain, han felicitado a los estudiantes."
   ],
   "body": [
    "Seis grupos de estudiantes del IES Hienipa de Alcalá de Guadaíra han quedado entre los doce finalistas de la tercera edición del concurso de vídeos por la Igualdad «Y tú, ¿cómo lo ves?», que impulsa la Subdelegación del Gobierno en Sevilla. Lo ha informado el Ayuntamiento en su perfil de Facebook.",
    "El instituto alcalareño copa así la mitad de los puestos de la final. Los delegados municipales de Igualdad, Abril Castillo Sarmiento (PSOE), y de Educación y Formación Profesional, Pablo Chain (PSOE), han trasladado su felicitación a los alumnos, según la publicación municipal.",
    "## Vídeos contra la violencia machista",
    "El concurso audiovisual invita a los jóvenes de la provincia a contar con vídeos creativos cómo ven las violencias machistas y cómo se pueden combatir. Está dirigido al alumnado de Educación Secundaria de la provincia de Sevilla y a los estudiantes de la Universidad de Sevilla y de la Universidad Pablo de Olavide.",
    "Según el Ayuntamiento, la iniciativa busca que los participantes reflexionen sobre las distintas formas de violencia contra las mujeres: en la pareja, sexual, económica, la trata con fines de explotación sexual y la violencia vicaria.",
    "La publicación municipal no detalla los títulos de los trabajos del Hienipa ni si alguno de ellos ha obtenido premio. La foto difundida muestra a los finalistas con sus diplomas.",
    "El IES Hienipa es uno de los institutos públicos de Alcalá. La Junta adjudicó a finales de noviembre <a href='#ies-hienipa-bioclimatizacion-fotovoltaica-adjudicacion-392341-euros'>la refrigeración y la ampliación solar del centro</a> por 392.341 euros.",
    "<span class='howto'>Concurso «Y tú, ¿cómo lo ves?»: tercera edición, organizada por la Subdelegación del Gobierno en Sevilla. Participantes: alumnado de Secundaria de la provincia y estudiantes de las universidades de Sevilla y Pablo de Olavide. Finalistas: 12 trabajos, seis de ellos del IES Hienipa de Alcalá de Guadaíra.</span>"
   ],
   "seo": [
    "ies-hienipa-finalistas-concurso-videos-igualdad",
    "IES Hienipa, finalista en el concurso de vídeos de Igualdad",
    "Seis grupos del IES Hienipa de Alcalá están entre los doce finalistas del concurso «Y tú, ¿cómo lo ves?» de la Subdelegación del Gobierno en Sevilla.",
    [
     "IES Hienipa",
     "igualdad",
     "violencia de género",
     "Subdelegación del Gobierno en Sevilla",
     "concurso audiovisual",
     "educación"
    ]
   ]
  },
  {
   "id": "incendio-puente-grua-nave-hacienda-dolores-bomberos",
   "sec": "sucesos",
   "kicker": "Incendio",
   "iso": "2026-12-03",
   "hora": "07:05",
   "src": "El Panadero",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "Los bomberos de Alcalá apagan un incendio en un puente grúa de una nave de la calle Hacienda Dolores Dos",
   "sub": "El fuego afectó a los cuadros eléctricos de la parte superior de la grúa; el aviso lo dio el servicio de vigilancia de la instalación",
   "caption": "Dos bomberos de Alcalá de Guadaíra ante el parque de bomberos, en una imagen de archivo.",
   "foto": "bomberos-alcala-parque-plantilla-tv.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "Los bomberos del parque de Alcalá de Guadaíra intervinieron la tarde del miércoles 2 de diciembre de 2026 en un incendio en un puente grúa de una instalación industrial.",
    "La instalación está en la calle Hacienda Dolores Dos. El fuego afectó a los cuadros eléctricos de la parte superior de la grúa.",
    "El aviso lo dio el servicio de vigilancia y la emergencia se gestionó desde el Centro de Coordinación Operativa (Cecop)."
   ],
   "body": [
    "Los bomberos del parque de Alcalá de Guadaíra intervinieron la tarde del miércoles 2 de diciembre de 2026 en un incendio declarado en un puente grúa de una instalación industrial de la calle Hacienda Dolores Dos. El fuego afectó a los cuadros eléctricos situados en la parte superior de la grúa.",
    "El aviso lo dio el servicio de vigilancia de la propia instalación. La emergencia se gestionó desde la sala del Centro de Coordinación Operativa (Cecop), que movilizó a los efectivos del parque de bomberos de la localidad.",
    "## Revisión de la instalación",
    "Al llegar, los bomberos comprobaron que el incendio estaba en los cuadros eléctricos del puente grúa, la estructura elevada que mueve cargas pesadas dentro de las naves. Hicieron las labores necesarias para controlar la situación y revisaron después que la instalación quedaba en condiciones de seguridad.",
    "La intervención terminó esa misma tarde. No se han dado a conocer las causas del fuego ni el alcance de los daños en la nave.",
    "El parque de Alcalá atiende las emergencias del municipio. Su plantilla está en proceso de ampliación: el Ayuntamiento convocó cinco plazas de bombero, cuya <a href='#bomberos-oposicion-cinco-plazas-primera-prueba-2-diciembre'>primera prueba estaba fijada para el mismo 2 de diciembre</a>, y los propios bomberos <a href='#bomberos-alcala-denuncian-falta-plantilla-vehiculo-altura'>habían pedido en noviembre más efectivos</a> y un vehículo de altura.",
    "<span class='howto'>En caso de incendio o de cualquier emergencia, llame al 112. El teléfono funciona las 24 horas y coordina a bomberos, sanitarios y policía.</span>"
   ],
   "seo": [
    "incendio-puente-grua-hacienda-dolores-alcala",
    "Incendio en un puente grúa en Hacienda Dolores, Alcalá",
    "Los bomberos de Alcalá de Guadaíra apagaron el 2 de diciembre un incendio en los cuadros eléctricos de un puente grúa de una nave de Hacienda Dolores Dos.",
    [
     "incendio",
     "bomberos de Alcalá",
     "Hacienda Dolores",
     "Cecop",
     "polígono industrial",
     "sucesos"
    ]
   ]
  },
  {
   "id": "tunel-tren-panaderos-reapertura-5-diciembre-via-ciclista",
   "sec": "alcala",
   "kicker": "Patrimonio",
   "iso": "2026-12-02",
   "hora": "22:01",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=p2twoJyTPU8&t=442s",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "El túnel del tren de los panaderos reabre el sábado 5 de diciembre como paso para peatones y bicicletas",
   "sub": "La galería de 1873, de unos 370 metros bajo el cerro de San Miguel, une el entorno del Auditorio Riberas del Guadaíra con la plaza del Perejil",
   "caption": "Boca del túnel del antiguo tren de los panaderos, con el carril bici ya pintado, en Alcalá de Guadaíra.",
   "foto": "tunel-tren-panaderos-reapertura-tv.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "El antiguo túnel ferroviario del tren de los panaderos, construido en 1873 bajo el cerro de San Miguel y el recinto fortificado, se abre al público el sábado 5 de diciembre de 2026.",
    "La galería, de unos 370 metros, conecta el entorno del Auditorio Riberas del Guadaíra con la plaza del Perejil y tendrá espacios separados para peatones y ciclistas.",
    "La rehabilitación incluye 90 proyectores, alumbrado de emergencia, cámaras, megafonía, sensores, un punto SOS y control remoto de los accesos.",
    "El túnel forma parte de la vía ciclista del Guadaíra, de unos nueve kilómetros, que unirá Alcalá con la Universidad Pablo de Olavide y la red ciclista metropolitana."
   ],
   "body": [
    "El antiguo túnel del tren de los panaderos de Alcalá de Guadaíra se abrirá al público el sábado 5 de diciembre de 2026, convertido en un paso para peatones y bicicletas. La galería, de 1873, llevaba décadas sin uso y se ha rehabilitado dentro del proyecto de la vía ciclista del Guadaíra.",
    "Construido bajo el cerro de San Miguel y el recinto fortificado, el túnel formaba parte del trazado ferroviario que unía Alcalá con Sevilla. Por esa línea viajaban mercancías y, entre ellas, el pan alcalareño que se vendía en la capital, de ahí el nombre con el que se conoce el tren.",
    "## Qué se ha hecho",
    "Los trabajos han consistido en una rehabilitación integral del paso subterráneo: adecuación de la estructura, urbanización y mejoras de accesibilidad y seguridad. Sus aproximadamente 370 metros conectan la zona del Auditorio Riberas del Guadaíra con la plaza del Perejil, y el recorrido tendrá un espacio diferenciado para bicicletas y otro para peatones.",
    "En el interior se han instalado 90 proyectores de iluminación, alumbrado autónomo de emergencia, cámaras de vigilancia, megafonía y sensores para detectar incidencias. Hay también un punto SOS para pedir asistencia y un sistema de control remoto de los accesos. La obra incluye además una nueva plaza de entrada desde el Perejil, con zonas ajardinadas y elementos de sombra.",
    "## Parte de una vía de nueve kilómetros",
    "La recuperación del túnel es una pieza de la vía ciclista del Guadaíra, un itinerario de unos nueve kilómetros que conectará Alcalá con la Universidad Pablo de Olavide y con la red ciclista metropolitana de Sevilla. El proyecto contempla también una pasarela nueva sobre el río Guadaíra, de 48 metros de longitud y cinco de anchura, y cuatro áreas de descanso con refugios climáticos, pérgolas y placas fotovoltaicas.",
    "La apertura oficial será el sábado 5 a partir de las 13:30, en un acto público con representantes municipales, entidades ciudadanas y del deporte local. Tras el corte de cinta habrá un recorrido por el interior con puntos informativos sobre la historia del túnel y del tren que llevaba el pan de Alcalá a Sevilla.",
    "<span class='howto'>Apertura: sábado 5 de diciembre de 2026, desde las 13:30. Recorrido: unos 370 metros entre el entorno del Auditorio Riberas del Guadaíra y la plaza del Perejil. Uso: peatones y ciclistas, con espacios separados. El acto incluye un recorrido con puntos informativos sobre la historia del túnel.</span>"
   ],
   "seo": [
    "tunel-tren-panaderos-alcala-reapertura-via-ciclista-guadaira",
    "Túnel del tren de los panaderos: reabre el 5 de diciembre",
    "El túnel de 1873 del tren de los panaderos de Alcalá de Guadaíra abre el sábado 5 de diciembre como paso de 370 metros para peatones y bicicletas.",
    [
     "tren de los panaderos",
     "túnel ferroviario",
     "vía ciclista del Guadaíra",
     "cerro de San Miguel",
     "plaza del Perejil",
     "patrimonio"
    ]
   ]
  },
  {
   "id": "paro-noviembre-2026-alcala-5768",
   "sec": "economia",
   "kicker": "Empleo",
   "iso": "2026-12-02",
   "hora": "22:01",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=p2twoJyTPU8&t=156s",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "El paro baja en Alcalá a 5.768 personas en noviembre, 861 menos que hace un año",
   "sub": "La ciudad suma 173 parados menos que en octubre; las mujeres concentran el 63 % del desempleo registrado",
   "caption": "Evolución del paro registrado en Alcalá de Guadaíra: noviembre de 2025, octubre de 2026 y noviembre de 2026.",
   "foto": "paro-noviembre-2026-alcala-5768-gfx.jpg",
   "fotocredito": "Gráfico El Panadero",
   "encuadre": "contain",
   "claves": [
    "Alcalá de Guadaíra cerró noviembre de 2026 con 5.768 personas paradas registradas, 173 menos que en octubre (5.941), un descenso del 2,9 %.",
    "Frente a noviembre de 2025, cuando había 6.629 parados, el paro ha bajado en 861 personas, casi un 13 %.",
    "Hay 3.667 mujeres y 2.101 hombres en paro: ellas suman alrededor del 63 % del total.",
    "La provincia de Sevilla bajó en el mes a 129.207 parados (−1,9 %) y Andalucía a 530.849 (−1,5 %)."
   ],
   "body": [
    "Alcalá de Guadaíra terminó noviembre de 2026 con 5.768 personas paradas registradas, 173 menos que en octubre, cuando eran 5.941. Es un descenso mensual del 2,9 %. En comparación con noviembre de 2025, la ciudad tiene 861 parados menos, una reducción interanual de casi el 13 %.",
    "La bajada de noviembre es mayor que la de octubre, cuando el paro apenas se redujo en cinco personas, según publicó El Panadero con los datos de ese mes.",
    "## Las mujeres, casi dos de cada tres parados",
    "Por sexos, hay 3.667 mujeres y 2.101 hombres en paro. El descenso del mes se ha concentrado sobre todo entre ellas: 152 mujeres han salido de las listas del paro, frente a 21 hombres. A pesar de esa evolución, las mujeres siguen representando alrededor del 63 % del desempleo registrado en la ciudad.",
    "En el último año la reducción también ha sido mayor entre las mujeres. De las 861 personas paradas menos que en noviembre de 2025, 670 son mujeres y 191 son hombres.",
    "## Demandantes que ya trabajan",
    "Las estadísticas de noviembre recogen además 9.126 demandantes de empleo en Alcalá. De ellos, 2.712 ya tienen trabajo, pero buscan otro empleo o mejorar sus condiciones: 1.164 hombres y 1.548 mujeres. Los demandantes ocupados no cuentan como parados registrados.",
    "## Sevilla y Andalucía",
    "El paro también bajó en noviembre en el conjunto de la provincia y de la comunidad. La provincia de Sevilla cerró el mes con 129.207 personas desempleadas, 2.538 menos que en octubre, un 1,9 % menos. En Andalucía la cifra se situó en 530.849 personas, tras un descenso de 8.192, equivalente al 1,5 %. En términos mensuales, Alcalá bajó más que la provincia y que la comunidad.",
    "El paro registrado cuenta a las personas inscritas como demandantes de empleo sin trabajo en las oficinas públicas de empleo. No es la tasa de paro de la Encuesta de Población Activa, que se calcula con una encuesta trimestral.",
    "<span class='howto'>Noviembre de 2026 en Alcalá: 5.768 parados (octubre: 5.941; noviembre de 2025: 6.629). Mujeres: 3.667. Hombres: 2.101. Demandantes de empleo: 9.126, de ellos 2.712 con trabajo. Provincia de Sevilla: 129.207 parados. Andalucía: 530.849.</span>"
   ],
   "seo": [
    "paro-noviembre-2026-alcala-de-guadaira",
    "Paro en Alcalá: 5.768 personas en noviembre de 2026",
    "El paro baja en Alcalá de Guadaíra a 5.768 personas en noviembre de 2026, 173 menos que en octubre y 861 menos que hace un año, casi un 13 % menos.",
    [
     "paro registrado",
     "empleo",
     "noviembre 2026",
     "paro femenino",
     "provincia de Sevilla",
     "demandantes de empleo"
    ]
   ]
  },
  {
   "id": "dia-personas-discapacidad-encuentro-intergeneracional-mesa-capacidades",
   "sec": "alcala",
   "kicker": "Inclusión",
   "iso": "2026-12-02",
   "hora": "22:01",
   "src": "Ayuntamiento de Alcalá de Guadaíra",
   "fuente_url": "https://www.alcaladeguadaira.es/noticias/10048/alcala-conmemora-el-dia-internacional-de-las-personas-con-discapacidad-bajo-el-lema-%E2%80%9Cla-diversidad-nos-une%E2%80%9D",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "Mayores y niños se reúnen en el Luis Velázquez Peña por el Día de las Personas con Discapacidad",
   "sub": "Las once entidades de la Mesa de las Capacidades organizan un encuentro intergeneracional bajo el lema «La diversidad nos une»",
   "caption": "Asistentes al encuentro intergeneracional de la Mesa de las Capacidades en el Centro de Mayores Luis Velázquez Peña.",
   "foto": "dia-discapacidad-encuentro-intergeneracional-of.jpg",
   "fotocredito": "Ayuntamiento de Alcalá de Guadaíra",
   "claves": [
    "Alcalá de Guadaíra adelantó al miércoles 2 de diciembre de 2026 la conmemoración del Día Internacional de las Personas con Discapacidad, que se celebra el 3 de diciembre.",
    "El acto fue un encuentro intergeneracional en el Centro de Mayores Luis Velázquez Peña, organizado por las entidades de la Mesa de las Capacidades con el lema «La diversidad nos une».",
    "Mayores, niños y niñas compartieron juegos y actividades de sensibilización sobre la discapacidad.",
    "Participaron la alcaldesa, Ana Isabel Jiménez, y la delegada de Servicios Sociales, Rocío Bastida."
   ],
   "body": [
    "Alcalá de Guadaíra conmemoró este miércoles 2 de diciembre de 2026, un día antes de la fecha, el Día Internacional de las Personas con Discapacidad con un encuentro intergeneracional en el Centro de Mayores Luis Velázquez Peña. Lo organizaron las entidades de la Mesa de las Capacidades bajo el lema «La diversidad nos une».",
    "Durante la jornada, personas mayores y niños y niñas compartieron juegos y actividades de sensibilización. Según el Ayuntamiento, el objetivo era educar en igualdad y por una sociedad inclusiva, con el diálogo entre generaciones en torno a la discapacidad como eje de la propuesta.",
    "## Once entidades",
    "La Mesa de las Capacidades reúne a once entidades que trabajan con personas con discapacidad en Alcalá: Paz y Bien, Asaenes, San Juan de Dios, Molinos del Guadaíra, Prolaya-Los Pinares, Autismo Sevilla, Planeta Propio, Te Naces, Fundación Centro Girasol, Asociación Zalo y la Asociación Alcalareña de Educación Especial. La Mesa <a href='#mesa-capacidades-diez-anos-gala'>cumplió diez años de trabajo en noviembre</a>.",
    "Al encuentro asistieron la alcaldesa, Ana Isabel Jiménez, y la delegada de Servicios Sociales, Rocío Bastida. Jiménez defendió «la educación inclusiva, en el respeto y reconocimiento a necesidades particulares» y pidió poner el énfasis «no en los déficits, sino en las proyecciones de cada persona». «Con estas actividades pretendemos dar a conocer su realidad y favorecer su inclusión social», añadió, según la nota municipal.",
    "El Ayuntamiento enmarca la jornada en su programa de participación activa en la ciudad. No ha detallado otras actividades para el propio 3 de diciembre.",
    "## Entidades con actividad propia",
    "Varias de las entidades de la Mesa mantienen proyectos en la ciudad durante todo el año. La Asociación Zalo ha puesto en marcha <a href='#zalo-formacion-sublimacion-transicion-vida-adulta-guadaprint'>un taller de sublimación para la transición a la vida adulta</a> y Te Naces organiza <a href='#zambomba-solidaria-te-naces-caseta-municipal-navidad-inclusiva'>una zambomba solidaria en la caseta municipal</a> estas navidades.",
    "<span class='howto'>Qué: encuentro intergeneracional por el Día Internacional de las Personas con Discapacidad (3 de diciembre). Cuándo: miércoles 2 de diciembre de 2026. Dónde: Centro de Mayores Luis Velázquez Peña. Organiza: Mesa de las Capacidades, con el Ayuntamiento de Alcalá de Guadaíra.</span>"
   ],
   "seo": [
    "dia-personas-discapacidad-alcala-mesa-capacidades-encuentro",
    "Alcalá celebra el Día de la Discapacidad con mayores y niños",
    "La Mesa de las Capacidades reúne a mayores y niños en el Centro Luis Velázquez Peña de Alcalá de Guadaíra por el Día de las Personas con Discapacidad.",
    [
     "Mesa de las Capacidades",
     "discapacidad",
     "inclusión",
     "Centro de Mayores Luis Velázquez Peña",
     "Servicios Sociales",
     "intergeneracional"
    ]
   ]
  },
  {
   "id": "dia-bandera-andalucia-2026-documental-ellas-en-la-ciudad-ruta-blas-infante",
   "sec": "cultura",
   "kicker": "4 de diciembre",
   "iso": "2026-12-02",
   "hora": "22:01",
   "src": "Ayuntamiento de Alcalá de Guadaíra",
   "fuente_url": "https://www.alcaladeguadaira.es/noticias/10047/alcala-celebra-el-4-de-diciembre-con-un-programa-de-actividades-que-reafirman-su-compromiso-con-andalucia",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "Alcalá celebra el 4 de diciembre con un documental, un concierto de Alba Molina y la ruta de Blas Infante",
   "sub": "El programa empieza el jueves 3 con «Ellas en la ciudad», de Reyes Gallegos, y termina el sábado 5 con una ruta con reserva previa",
   "caption": "Cartel del programa municipal del Día de la Bandera de Andalucía en Alcalá de Guadaíra.",
   "foto": "dia-bandera-andalucia-2026-programa-cartel-of.jpg",
   "fotocredito": "Ayuntamiento de Alcalá de Guadaíra",
   "encuadre": "contain",
   "claves": [
    "El jueves 3 de diciembre de 2026, a las 18:00, la Casa de la Cultura de Alcalá proyecta el documental «Ellas en la ciudad», de la arquitecta y urbanista Reyes Gallegos.",
    "El viernes 4, Día de la Bandera de Andalucía, a las 20:30, el Ayuntamiento entrega sus reconocimientos a la promoción de la identidad andaluza y después actúan Alba Molina y Álvaro Gandul, con entradas a 5 euros.",
    "El sábado 5, a las 11:00, sale la ruta de Blas Infante, con reserva en entradas.alcaladeguadaira.es.",
    "La exposición «Paseo Matemático Al-Ándalus» sigue en el Salón Talavera de la Casa de la Cultura hasta el martes 8."
   ],
   "body": [
    "El Ayuntamiento de Alcalá de Guadaíra ha cerrado el programa con el que celebrará el 4 de diciembre, Día de la Bandera de Andalucía. Incluye un documental el jueves 3, un acto de reconocimientos y un concierto de Alba Molina y Álvaro Gandul el viernes 4 y la ruta de Blas Infante el sábado 5.",
    "El delegado responsable del Área de Identidad, Christopher Rivas, ha explicado que la fecha «no debe quedarse en un acto institucional o en una conmemoración simbólica» y que el programa busca «acercar nuestra historia, nuestra cultura y nuestra identidad a la ciudadanía».",
    "## Un documental sobre las vecinas de los barrios",
    "El jueves 3 de diciembre, a las 18:00, la Casa de la Cultura proyecta «Ellas en la ciudad», dirigido por la arquitecta y urbanista sevillana Reyes Gallegos. La película recupera la historia de las mujeres que llegaron en los años setenta a los barrios populares de Sevilla y se organizaron para reclamar colegios, centros de salud, parques y servicios públicos.",
    "## Reconocimientos y concierto el día 4",
    "El viernes 4, a las 20:30, el Ayuntamiento celebrará el acto de reconocimiento a la «Promoción de la Identidad Andaluza». Después actuarán la cantante Alba Molina y el músico alcalareño Álvaro Gandul. Las entradas cuestan 5 euros y se venden en la web municipal de entradas. El concierto ya figuraba en la programación que <a href='#paseo-matematico-al-andalus-dia-bandera-alba-molina'>avanzó El Panadero en noviembre</a>.",
    "El sábado 5, a las 11:00, saldrá la ruta de Blas Infante, abierta al público general. Para participar hay que reservar plaza en entradas.alcaladeguadaira.es. El Ayuntamiento no ha detallado el recorrido ni el punto de salida en su nota.",
    "La programación se completa con la exposición «Paseo Matemático Al-Ándalus», de la Fundación Descubre, que puede verse hasta el martes 8 de diciembre en el Salón Talavera de la Casa de la Cultura. Sus 24 paneles explican cómo la geometría y la proporción están presentes en la Alhambra de Granada, la Mezquita de Córdoba o el Real Alcázar de Sevilla.",
    "<span class='howto'>Jueves 3, 18:00: documental «Ellas en la ciudad», Casa de la Cultura. Viernes 4, 20:30: acto de reconocimientos y concierto de Alba Molina y Álvaro Gandul (5 euros, web municipal de entradas). Sábado 5, 11:00: ruta de Blas Infante (reserva en entradas.alcaladeguadaira.es). Hasta el martes 8: exposición «Paseo Matemático Al-Ándalus», Salón Talavera de la Casa de la Cultura.</span>"
   ],
   "seo": [
    "dia-bandera-andalucia-alcala-2026-programa-alba-molina-blas-infante",
    "4 de diciembre en Alcalá: Alba Molina y ruta de Blas Infante",
    "Alcalá de Guadaíra celebra el Día de la Bandera de Andalucía con el documental «Ellas en la ciudad», un concierto de Alba Molina y la ruta de Blas Infante.",
    [
     "Día de la Bandera de Andalucía",
     "4 de diciembre",
     "Alba Molina",
     "Álvaro Gandul",
     "Blas Infante",
     "Casa de la Cultura"
    ]
   ]
  },
  {
   "id": "enfermeras-alcala-premio-pulseras-vacunacion-escolar",
   "sec": "alcala",
   "kicker": "Salud",
   "iso": "2026-12-02",
   "hora": "22:01",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=p2twoJyTPU8&t=715s",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "Cuatro enfermeras de Alcalá, premiadas por un sistema de pulseras que eleva un 60 % la vacunación escolar",
   "sub": "El área sanitaria sur de Sevilla reconoce como mejor buena práctica un procedimiento de triple verificación aplicado en 20 colegios",
   "caption": "Entrega del premio a la mejor iniciativa de buenas prácticas del área sanitaria sur de Sevilla.",
   "foto": "enfermeras-premio-pulseras-vacunacion-escolar-tv.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "Cuatro enfermeras de Alcalá de Guadaíra han recibido el premio a la mejor iniciativa de buenas prácticas del área sanitaria sur de Sevilla.",
    "Su proyecto usa pulseras identificativas y una triple verificación de familias, profesorado y personal sanitario antes de vacunar a los escolares.",
    "El sistema se ha implantado en 20 colegios de Alcalá y ha elevado de 405 a 648 los escolares vacunados, un 60 % más, sin errores de identificación."
   ],
   "body": [
    "Cuatro enfermeras de Alcalá de Guadaíra han recibido el premio a la mejor iniciativa de buenas prácticas del área sanitaria sur de Sevilla por un proyecto que mejora la seguridad de la vacunación infantil en los colegios. El sistema, basado en pulseras identificativas, se aplica en 20 centros educativos de la ciudad.",
    "Su propuesta consiste en un sistema de triple verificación para evitar errores cuando se vacuna a los escolares en el propio centro.",
    "## Tres comprobaciones antes de vacunar",
    "El procedimiento implica a tres partes: las familias, el profesorado y el personal sanitario. Cada una comprueba la identidad del menor y que cuenta con la autorización correspondiente antes de que se le administre la vacuna. La pulsera identificativa permite hacer esa comprobación en el momento de la vacunación.",
    "Según los datos del proyecto, el número de escolares vacunados ha pasado de 405 a 648 desde que se aplica el sistema, un aumento del 60 %. En ese tiempo no se ha registrado ninguna incidencia de identificación.",
    "## La campaña de gripe infantil",
    "El reconocimiento coincide con la campaña de vacunación contra la gripe 2026-2027. El Servicio Andaluz de Salud habilitó este miércoles 2 de diciembre una jornada sin cita previa para niños de entre seis meses y cinco años que aún no se habían vacunado. En Alcalá, el punto fue el centro de salud Nuestra Señora de la Oliva, de 11:00 a 19:00, uno de los 11 municipios de la provincia con esa jornada y uno de los 85 puntos de toda Andalucía.",
    "Una de las novedades de esta campaña es la vacuna en pulverizador nasal para niños de determinadas edades, que evita el pinchazo. El plan de vacunación de Andalucía recuerda que la gripe suele alcanzar sus niveles más altos entre diciembre y enero.",
    "<span class='howto'>Premio: mejor iniciativa de buenas prácticas del área sanitaria sur de Sevilla. Proyecto: pulseras identificativas y triple verificación (familia, profesorado y personal sanitario) en la vacunación escolar. Alcance: 20 colegios de Alcalá. Resultado: de 405 a 648 escolares vacunados, sin incidencias de identificación.</span>"
   ],
   "seo": [
    "enfermeras-alcala-premio-pulseras-vacunacion-escolar",
    "Premio a enfermeras de Alcalá por la vacunación escolar",
    "Cuatro enfermeras de Alcalá de Guadaíra, premiadas por un sistema de pulseras y triple verificación que eleva de 405 a 648 los escolares vacunados.",
    [
     "vacunación escolar",
     "enfermería",
     "área sanitaria sur de Sevilla",
     "buenas prácticas",
     "gripe",
     "colegios"
    ]
   ]
  },
  {
   "id": "aira-segundo-ejercicio-practico-9-diciembre-14-plazas",
   "sec": "economia",
   "kicker": "Empleo público",
   "iso": "2026-12-02",
   "hora": "22:01",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=p2twoJyTPU8&t=776s",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "Aira fija para el miércoles 9 de diciembre la prueba práctica de sus 14 plazas de limpieza y recogida",
   "sub": "La empresa municipal publicará en su sede electrónica la hora y el lugar junto a las notas definitivas del primer ejercicio",
   "caption": "Un operario limpia con agua a presión una calle de Alcalá de Guadaíra.",
   "foto": "aira-pruebas-practicas-9-diciembre-tv.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "Aira Gestión Ambiental, la empresa que presta los servicios municipales de limpieza viaria y recogida de residuos en Alcalá de Guadaíra, celebrará el miércoles 9 de diciembre de 2026 el segundo ejercicio, de carácter práctico, de sus procesos selectivos.",
    "La convocatoria ofrece 14 plazas fijas discontinuas de acceso libre: ocho de oficial conductor y seis de operario especialista.",
    "Los horarios y el lugar se publicarán en el tablón de la sede electrónica de Aira con las calificaciones definitivas del primer ejercicio."
   ],
   "body": [
    "Aira Gestión Ambiental, la empresa que presta los servicios municipales de limpieza viaria y recogida de residuos en Alcalá de Guadaíra, celebrará el miércoles 9 de diciembre de 2026 el segundo ejercicio de sus procesos selectivos para cubrir plazas de operario especialista y de oficial conductor. Es una prueba práctica.",
    "La empresa ha adelantado la fecha para que las personas aspirantes puedan organizarse ante los festivos de diciembre. Todavía quedan detalles por concretar: en los próximos días, junto con las calificaciones definitivas del primer ejercicio, Aira publicará la convocatoria oficial con los horarios y el lugar de la prueba.",
    "Esa información se colgará en el tablón de anuncios de la sede electrónica de Aira, que conviene consultar en los días previos porque el lugar de la prueba no se conoce todavía. La empresa advierte de que el anuncio de la fecha tiene carácter informativo y que será la publicación oficial la que confirme todos los detalles de esta segunda fase.",
    "## Catorce plazas fijas discontinuas",
    "La convocatoria ofrece 14 plazas de acceso libre para reforzar los servicios de limpieza viaria y recogida de residuos: ocho de oficial conductor y seis de operario especialista. Todas son fijas discontinuas.",
    "Los operarios tendrán un periodo de trabajo previsto de 150 días al año. En el caso de los oficiales, ese periodo oscilará entre 58 y 150 días según la categoría.",
    "## Dos ejercicios",
    "El proceso se resuelve por oposición libre y tiene dos ejercicios. El primero, de carácter teórico, ya se ha celebrado. El segundo es esta prueba práctica del día 9, que cerrará la fase de exámenes.",
    "<span class='howto'>Prueba: segundo ejercicio (práctico) de los procesos selectivos de Aira Gestión Ambiental. Fecha: miércoles 9 de diciembre de 2026. Horario y lugar: se publicarán en el tablón de la sede electrónica de Aira junto a las notas definitivas del primer ejercicio. Plazas: 8 de oficial conductor y 6 de operario especialista, fijas discontinuas.</span>"
   ],
   "seo": [
    "aira-gestion-ambiental-prueba-practica-9-diciembre-plazas",
    "Aira: prueba práctica de sus 14 plazas el 9 de diciembre",
    "Aira Gestión Ambiental fija el 9 de diciembre la prueba práctica de 14 plazas fijas discontinuas de limpieza y recogida de residuos en Alcalá de Guadaíra.",
    [
     "Aira Gestión Ambiental",
     "oposiciones",
     "empleo público",
     "limpieza viaria",
     "recogida de residuos",
     "oficial conductor"
    ]
   ]
  },
  {
   "id": "cartel-navidad-compra-local-sofia-martin-tierno-galvan",
   "sec": "economia",
   "kicker": "Comercio local",
   "iso": "2026-12-02",
   "hora": "08:03",
   "src": "Ayuntamiento de Alcalá de Guadaíra (Facebook)",
   "fuente_url": "https://www.facebook.com/aytoguadaira/posts/pfbid025xECzstMZezUNBNBPoF31rhV4bdB8v8TNH74c7kFuExnutjYZ5CZpNfH2AAF8bjGl",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "Una alumna del Tierno Galván firma el cartel de la campaña de Navidad para comprar en el comercio de Alcalá",
   "sub": "Sofía Martín Bono, de 2.º de Bachillerato de Artes, ilustra el Castillo bajo el lema «Si quieres una Navidad especial, compra en comercio local»",
   "caption": "Cartel de la campaña navideña de apoyo al comercio local de Alcalá de Guadaíra, obra de la alumna Sofía Martín Bono.",
   "foto": "compra-local-navidad-cartel-sofia-martin-of.jpg",
   "fotocredito": "Facebook del Ayuntamiento de Alcalá de Guadaíra",
   "encuadre": "contain",
   "claves": [
    "Sofía Martín Bono, alumna de 2.º de Bachillerato de Artes del IES Profesor Tierno Galván, ha diseñado el cartel de la campaña navideña de comercio local.",
    "El lema es «Si quieres una Navidad especial, compra en comercio local» y el cartel ilustra el Castillo de Alcalá.",
    "Apoyan la campaña FICA, la Asociación de Hosteleros y las marcas Pan de Alcalá y Tortas de Alcalá, según los logotipos del cartel.",
    "El alumbrado navideño se enciende el viernes 4 de diciembre a las 19.00 en la plaza de la Almazara."
   ],
   "body": [
    "La alumna Sofía Martín Bono, de 2.º de Bachillerato de Artes del IES Profesor Tierno Galván, es la autora del cartel con el que el Ayuntamiento de Alcalá de Guadaíra pide a los vecinos que hagan sus compras de Navidad en el comercio de la ciudad. El Ayuntamiento lo ha presentado en su perfil de Facebook.",
    "El cartel lleva el lema «Si quieres una Navidad especial, compra en comercio local». Ilustra el Castillo de Alcalá con su caserío blanco, entre pinos con luces de colores, y una guirnalda navideña que cuelga sobre las letras. El Ayuntamiento ha felicitado a la estudiante por su trabajo.",
    "## Comercio, hostelería y productos de Alcalá",
    "Junto al escudo municipal, el cartel reúne los logotipos de la Federación de Industriales y Comerciantes de Alcalá (FICA), la Asociación de Hosteleros de Alcalá de Guadaíra, las marcas Pan de Alcalá y Tortas de Alcalá y el propio instituto de la autora.",
    "Según el texto con el que el Ayuntamiento acompaña el cartel, comprar en los establecimientos de Alcalá ayuda a generar empleo, a mantener vivas las calles y a sostener la economía de la ciudad. La campaña se difunde con el lema «Esta Navidad, compra en Alcalá».",
    "La campaña llega días después de la que FICA lanzó para el Black Friday, con la que la federación pidió <a href='#fica-black-friday-campana-comercio-local'>comprar en las tiendas de Alcalá</a> durante las semanas de descuentos. El Ayuntamiento no ha detallado si la campaña de Navidad incluye sorteos, descuentos u otras acciones además del cartel.",
    "## El alumbrado, el viernes 4",
    "La temporada de compras navideñas arranca oficialmente en Alcalá con el <a href='#alumbrado-navidad-4-diciembre-plaza-almazara-r-que-r'>encendido del alumbrado del viernes 4 de diciembre</a> en la plaza de la Almazara. Según el Ayuntamiento, 900.000 lámparas led y 345 motivos navideños decorarán calles y zonas comerciales, edificios públicos y rotondas.",
    "<span class='howto'>Campaña «Esta Navidad, compra en Alcalá». Promueve: Ayuntamiento de Alcalá de Guadaíra. Cartel: Sofía Martín Bono, alumna de 2.º de Bachillerato de Artes del IES Profesor Tierno Galván. Encendido del alumbrado: viernes 4 de diciembre, 19.00, plaza de la Almazara (fiesta desde las 16.30).</span>"
   ],
   "seo": [
    "cartel-navidad-compra-local-alcala-tierno-galvan",
    "Cartel de Navidad del comercio local de Alcalá",
    "Sofía Martín Bono, alumna del IES Tierno Galván, firma el cartel de la campaña del Ayuntamiento para comprar en el comercio de Alcalá esta Navidad.",
    [
     "comercio local",
     "Navidad 2026",
     "IES Profesor Tierno Galván",
     "FICA",
     "Ayuntamiento de Alcalá de Guadaíra",
     "campaña de Navidad"
    ]
   ]
  },
  {
   "id": "vpo-107-viviendas-mar-mediterraneo-listados-provisionales-alegaciones",
   "sec": "alcala",
   "kicker": "Vivienda",
   "iso": "2026-12-01",
   "hora": "22:08",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=ztOnBdKdqD8&t=134s",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "Salen las listas provisionales de las 107 viviendas protegidas de Mar Mediterráneo: cinco días para alegar",
   "sub": "Las viviendas de dos dormitorios costarán 115.000 euros más 15.000 de garaje y trastero; el sorteo será ante notario cuando haya lista definitiva",
   "caption": "La alcaldesa, Ana Isabel Jiménez, en la presentación de una promoción de VIVE Alcalá, en una imagen de archivo.",
   "foto": "vpo-107-viviendas-listados-provisionales-of.jpg",
   "fotocredito": "Ayuntamiento de Alcalá de Guadaíra",
   "claves": [
    "VIVE Alcalá publicó el martes 1 de diciembre de 2026 las listas provisionales de participantes en el sorteo de las 107 viviendas protegidas de la avenida Mar Mediterráneo.",
    "Los interesados tienen cinco días desde el 1 de diciembre para presentar alegaciones en la sede electrónica de VIVE Alcalá.",
    "Cada vivienda, de dos dormitorios, cuesta 115.000 euros, más 15.000 euros por el garaje y el trastero.",
    "La fecha, el lugar y la hora del sorteo ante notario los fijará el Consejo de Administración de VIVE Alcalá tras aprobar la lista definitiva."
   ],
   "body": [
    "La empresa municipal de vivienda de Alcalá de Guadaíra, VIVE Alcalá, publicó el martes 1 de diciembre de 2026 las listas provisionales de las personas que pueden participar en el sorteo de las 107 viviendas protegidas en compraventa de la avenida Mar Mediterráneo. Desde ese día hay cinco días para presentar alegaciones.",
    "Las listas se pueden consultar en la web municipal y en el <a href='https://vivealcaladeguadaira.sedelectronica.es/transparency/73c56382-e827-42fd-adc8-bdf410b6f0ce/' target='_blank' rel='noopener'>portal de transparencia de VIVE Alcalá</a>. Quien detecte un error, por ejemplo que no aparece pese a haber presentado la solicitud, debe registrar la reclamación en la sede electrónica de la empresa pública. Hay además una lista específica para las personas con movilidad reducida que optan al cupo de viviendas adaptadas.",
    "## Quién figura en las listas",
    "Según la <a href='https://www.alcaladeguadaira.es/noticias/10045/publicados-los-listados-provisionales-de-participantes-en-el-proceso-de-seleccion-de-las-107-viviendas-protegidas-promovidas-por-vive-alcala' target='_blank' rel='noopener'>nota del Ayuntamiento</a>, en las listas aparecen quienes cumplen los requisitos de la convocatoria: estar empadronados en Alcalá, no tener una vivienda en propiedad y haber pedido la inscripción en el Registro de Demandantes de Vivienda antes del 31 de julio de 2026.",
    "Todas las viviendas de la promoción tienen dos dormitorios. Su precio es de 115.000 euros, a los que se suman 15.000 euros por la plaza de garaje y el trastero, 130.000 euros en total.",
    "Cuando termine el plazo de alegaciones, VIVE Alcalá emitirá un certificado con la lista definitiva. Después, su Consejo de Administración aprobará la fecha, el lugar y la hora del sorteo, que se hará en un espacio público con aforo suficiente y ante notario. El Ayuntamiento habla de «las próximas semanas», sin fecha concreta.",
    "## Préstamo de 11 millones",
    "La promoción se financia con el préstamo de 11 millones de euros que <a href='#pleno-noviembre-led-vive-piscina-cabeza-hermosa'>el Pleno aprobó el 17 de noviembre</a> para VIVE Alcalá. Según explicó entonces el gobierno municipal, el crédito hipotecario se subrogará a los compradores cuando firmen sus hipotecas.",
    "La alcaldesa, Ana Isabel Jiménez, sostiene en la nota municipal que el objetivo es ofrecer viviendas protegidas «con precios realmente asequibles, por debajo de los valores del mercado, que estén al alcance de la mayoría de las familias alcalareñas». El precio de la vivienda en Alcalá subió un 18,5 % en un año en el tercer trimestre, según <a href='#precio-vivienda-alcala-sube-18-5-por-ciento-tercer-trimestre'>los datos que publicó El Panadero</a>.",
    "<span class='howto'>Qué: listas provisionales del sorteo de 107 viviendas protegidas en compraventa en la avenida Mar Mediterráneo. Plazo de alegaciones: cinco días desde el martes 1 de diciembre de 2026. Dónde reclamar: sede electrónica de VIVE Alcalá (vivealcaladeguadaira.sedelectronica.es). Precio: 115.000 euros más 15.000 euros de garaje y trastero. Sorteo: ante notario, en fecha por anunciar.</span>"
   ],
   "seo": [
    "listas-provisionales-107-viviendas-protegidas-mar-mediterraneo",
    "107 viviendas protegidas en Alcalá: listas y alegaciones",
    "VIVE Alcalá publica las listas provisionales del sorteo de 107 viviendas protegidas en Mar Mediterráneo, a 115.000 euros: cinco días para alegar.",
    [
     "VIVE Alcalá",
     "vivienda protegida",
     "avenida Mar Mediterráneo",
     "sorteo de viviendas",
     "Ana Isabel Jiménez",
     "Registro de Demandantes"
    ]
   ]
  },
  {
   "id": "hotel-oromana-tribunal-recursos-segundo-recurso-pliegos-concesion",
   "sec": "economia",
   "kicker": "Contratos",
   "iso": "2026-12-01",
   "hora": "22:08",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=ztOnBdKdqD8&t=357s",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "El tribunal de contratos de la Junta anula otra vez parte de los pliegos del Hotel Oromana",
   "sub": "Es la segunda resolución contra la concesión de 40 años y casi 30 millones: el Ayuntamiento tendrá que corregir los criterios y abrir otro plazo",
   "caption": "Entrada del Hotel Oromana, en el pinar de Oromana.",
   "foto": "hotel-oromana-tarcja-segundo-recurso-pliegos-tv.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "El Tribunal Administrativo de Recursos Contractuales de Andalucía estimó en parte, en una resolución del 18 de noviembre de 2026, un segundo recurso contra los pliegos de la concesión del Hotel Oromana.",
    "El tribunal anula dos apartados sobre la puntuación de las inversiones adicionales, ordena eliminar las mejoras libres y adaptar el pliego técnico al administrativo.",
    "El procedimiento vuelve al momento anterior a la aprobación de los pliegos: el Ayuntamiento debe corregirlos, publicarlos de nuevo y abrir un plazo completo de solicitudes.",
    "La concesión es por 40 años, con un valor estimado de casi 30 millones de euros, para rehabilitar el hotel y convertirlo en un cuatro estrellas."
   ],
   "body": [
    "El Tribunal Administrativo de Recursos Contractuales de Andalucía ha estimado en parte un segundo recurso contra los pliegos de la concesión del Hotel Oromana, en Alcalá de Guadaíra. La resolución, del 18 de noviembre de 2026, obliga al Ayuntamiento a corregir de nuevo las condiciones y a abrir otro plazo para que las empresas presenten sus ofertas.",
    "Es la segunda vez que el órgano de la Junta de Andalucía corrige esta licitación. El Ayuntamiento aprobó en octubre una nueva convocatoria para subsanar los defectos que el mismo tribunal había señalado al resolver un primer recurso. Con la nueva resolución, el procedimiento vuelve al punto anterior a la aprobación de los pliegos.",
    "Vox ha criticado al gobierno municipal tras esta segunda anulación. Su portavoz en el Ayuntamiento, Pedro Navarro, ha calificado de «indecente» la gestión turística de la alcaldesa, Ana Isabel Jiménez, y del teniente de alcaldesa Christopher Rivas, responsable del expediente. Navarro sostiene que el nuevo revés perjudica la imagen de Alcalá como destino turístico y que la incertidumbre jurídica puede alejar a las empresas interesadas en invertir. También acusa al pacto de gobierno entre el PSOE y Andalucía por Sí de anteponer sus intereses políticos al desarrollo económico, y reclama responsabilidades.",
    "## Qué anula el tribunal",
    "El tribunal anula dos apartados de los criterios de valoración, los que puntuaban las inversiones adicionales que pudieran comprometer los licitadores. Considera que no fijaban un método suficientemente claro para convertir esas cantidades de dinero en puntos.",
    "La resolución ordena también eliminar las mejoras libres que las empresas podían proponer y adaptar el pliego de condiciones técnicas para que coincida con los criterios del pliego administrativo. No consta qué empresa o entidad presentó el recurso.",
    "El Ayuntamiento tendrá que rehacer la documentación, publicarla otra vez y conceder un plazo íntegro para presentar candidaturas.",
    "## Una concesión de 40 años",
    "La concesión prevé la rehabilitación, la modernización y la posible ampliación del establecimiento, con el objetivo de convertirlo en un hotel de cuatro estrellas. El contrato tendría una duración de 40 años y un valor estimado de casi 30 millones de euros.",
    "La licitación ya salió en el debate político de noviembre. Tras el Pleno, la concejala de Vox Carmen Loscertales dudó de que hubiera empresas interesadas por el coste de las reformas exigidas, y el delegado de Turismo, Christopher Rivas, defendió que los cambios en los pliegos habían sido técnicos, según <a href='#vox-tribuna-bomberos-san-rafael-autobus-hotel-oromana'>recogió El Panadero</a>. El plazo de candidaturas de la convocatoria de octubre terminaba el 27 de noviembre.",
    "<span class='howto'>Qué ha pasado: segunda resolución del Tribunal Administrativo de Recursos Contractuales de Andalucía contra los pliegos de la concesión del Hotel Oromana (18 de noviembre de 2026). Consecuencia: el procedimiento se retrotrae a antes de la aprobación de los pliegos. Próximo paso: el Ayuntamiento debe publicar pliegos corregidos y un nuevo plazo de presentación de candidaturas, sin fecha anunciada.</span>"
   ],
   "seo": [
    "hotel-oromana-tribunal-recursos-contractuales-pliegos-licitacion",
    "Hotel Oromana: el tribunal anula otra vez parte del pliego",
    "Un segundo recurso obliga al Ayuntamiento de Alcalá a corregir los pliegos de la concesión del Hotel Oromana, de 40 años y casi 30 millones de euros.",
    [
     "Hotel Oromana",
     "Tribunal Administrativo de Recursos Contractuales de Andalucía",
     "concesión",
     "licitación",
     "pinar de Oromana",
     "turismo"
    ]
   ],
   "actualizada": "2026-12-02T22:01"
  },
  {
   "id": "parque-cerro-de-la-era-obras-muros-rampas-abril-2027",
   "sec": "alcala",
   "kicker": "Medio ambiente",
   "iso": "2026-12-01",
   "hora": "22:08",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=ztOnBdKdqD8&t=759s",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "Las obras del nuevo parque del Cerro de la Era levantan ya los muros de las rampas y acabarán en abril",
   "sub": "El Ayuntamiento invierte más de 600.000 euros en convertir un solar municipal sin uso junto al centro en una zona verde de 3.000 metros cuadrados",
   "caption": "Máquinas y operarios en las obras del parque entre la calle Profesor Esteban Palacios y la plaza Maestro Francisco Rodríguez Cordero.",
   "foto": "parque-cerro-era-obras-muros-rampas-tv.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "Las obras del parque del Cerro de la Era, entre la calle Profesor Esteban Palacios y la plaza Maestro Francisco Rodríguez Cordero, empezaron el 13 de octubre de 2026.",
    "Estos días se levantan los muros interiores de hormigón de las rampas y los de contención junto a las escaleras laterales.",
    "El proyecto supera los 600.000 euros y prevé terminar en abril de 2027, según el Ayuntamiento.",
    "El parque tendrá unos 3.000 metros cuadrados, medio centenar de árboles, juegos infantiles, calistenia, zona canina y riego inteligente."
   ],
   "body": [
    "Las obras del nuevo parque del Cerro de la Era, en Alcalá de Guadaíra, han llegado a la fase de muros. Los operarios levantan estos días los muros interiores de hormigón de las rampas de acceso y los de contención junto a las escaleras laterales. El Ayuntamiento prevé terminar en abril de 2027 una actuación de más de 600.000 euros.",
    "El parque ocupa un solar municipal entre la calle Profesor Esteban Palacios y la plaza Maestro Francisco Rodríguez Cordero, junto al centro urbano. Según la <a href='https://www.alcaladeguadaira.es/noticias/10043/%E2%80%8Bavanzan-a-buen-ritmo-las-obras-del-nuevo-parque-junto-al-centro-de-alcala--%E2%80%8B' target='_blank' rel='noopener'>nota municipal</a>, el solar tiene 3.600 metros cuadrados y el parque, unos 3.000. Los trabajos empezaron el 13 de octubre.",
    "La delegada de Monumento Natural, Medioambiente y Sostenibilidad, Luisa Campos, y el responsable del área de Identidad, Christopher Rivas, visitaron la obra el martes 1 de diciembre. Campos explicó a El Panadero que el terreno estaba abandonado desde los años 80 y que el proyecto responde a peticiones de los vecinos del barrio a su delegación.",
    "## Qué tendrá el parque",
    "El proyecto incluye itinerarios peatonales adaptados a la pendiente, zonas de descanso, superficies ajardinadas con alrededor de medio centenar de árboles, arbustos y parterres, y pérgolas para dar sombra. Habrá juegos infantiles, aparatos biosaludables y de calistenia y un espacio para perros.",
    "El alumbrado será LED. El riego será inteligente y se instalará un sistema urbano de drenaje sostenible (SUDS) para recoger el agua de lluvia, que según la delegada servirá después para regar el propio parque. También se reordenará el aparcamiento de la calle, sin perder las plazas que había, según Campos.",
    "## Sombra en verano",
    "Rivas defendió que este tipo de parques sirven de «refugios climáticos» en los meses de calor. El Ayuntamiento sostiene que la plantación aumentará la masa forestal y reducirá el efecto isla de calor en la zona. El Cerro de la Era figura entre los puntos de <a href='#temporada-plantaciones-1200-arboles-plaza-lima'>la temporada de plantaciones de más de 1.200 árboles</a> que el Ayuntamiento anunció en noviembre.",
    "El Ayuntamiento no ha detallado qué empresa ejecuta la obra ni el importe exacto de adjudicación.",
    "<span class='howto'>Dónde: solar municipal entre la calle Profesor Esteban Palacios y la plaza Maestro Francisco Rodríguez Cordero (Cerro de la Era). Superficie: unos 3.000 metros cuadrados de parque. Inversión: más de 600.000 euros. Inicio: 13 de octubre de 2026. Final previsto: abril de 2027.</span>"
   ],
   "seo": [
    "parque-cerro-de-la-era-obras-alcala",
    "Parque del Cerro de la Era: obras hasta abril de 2027",
    "El nuevo parque del Cerro de la Era, junto al centro de Alcalá, levanta sus muros: 3.000 m², 50 árboles y más de 600.000 euros, con final previsto en abril",
    [
     "Cerro de la Era",
     "parques",
     "zonas verdes",
     "Luisa Campos",
     "Christopher Rivas",
     "refugios climáticos"
    ]
   ]
  },
  {
   "id": "eracis-zona-norte-72-inserciones-laborales-217-participantes",
   "sec": "economia",
   "kicker": "Empleo",
   "iso": "2026-12-01",
   "hora": "22:08",
   "src": "Ayuntamiento de Alcalá de Guadaíra",
   "fuente_url": "https://www.alcaladeguadaira.es/noticias/10046/eracis-alcala-ha-propiciado-la-insercion-laboral-de-72-personas-con-especial-dificultad-de-acceso-al-mercado-de-trabajo",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "El programa Eracis+ de la zona norte de Alcalá suma 72 inserciones laborales y 217 participantes desde 2024",
   "sub": "La comisión de seguimiento repasa un plan financiado en un 85 % por el Fondo Social Europeo que en 2026 ha abierto 86 itinerarios de formación",
   "caption": "Participantes en la tercera Comisión Local de Impulso Comunitario de Eracis+ en Alcalá de Guadaíra.",
   "foto": "eracis-72-inserciones-laborales-of.jpg",
   "fotocredito": "Ayuntamiento de Alcalá de Guadaíra",
   "claves": [
    "La Estrategia Regional Andaluza para la Cohesión e Inclusión Social (Eracis+) ha logrado 72 inserciones laborales en la zona norte de Alcalá de Guadaíra, según el Ayuntamiento.",
    "Desde 2024 han participado 217 personas, 152 mujeres y 65 hombres.",
    "En 2026 se han hecho 86 itinerarios personalizados de formación; el objetivo del programa es llegar a 280.",
    "El programa lo financian el Fondo Social Europeo Plus (85 %) y la Junta de Andalucía (15 %) y tiene como horizonte 2028."
   ],
   "body": [
    "El programa Eracis+ de la zona norte de Alcalá de Guadaíra ha conseguido que 72 personas con especial dificultad para encontrar trabajo hayan sido contratadas, según los datos presentados en la tercera Comisión Local de Impulso Comunitario del programa. Desde 2024 han pasado por él 217 participantes.",
    "Eracis+ es la Estrategia Regional Andaluza para la Cohesión e Inclusión Social. En Alcalá se aplica en la zona norte del municipio y la coordina la Delegación de Servicios Sociales. Trabaja con itinerarios personalizados de formación y empleo, y también con actuaciones de educación, familia, convivencia vecinal y salud.",
    "## Más mujeres que hombres",
    "De los 217 participantes registrados desde 2024, 152 son mujeres y 65, hombres, según la <a href='https://www.alcaladeguadaira.es/noticias/10046/eracis-alcala-ha-propiciado-la-insercion-laboral-de-72-personas-con-especial-dificultad-de-acceso-al-mercado-de-trabajo' target='_blank' rel='noopener'>nota del Ayuntamiento</a>. En 2026 se han desarrollado 86 itinerarios personalizados de formación. El objetivo del programa es alcanzar los 280 itinerarios. El Ayuntamiento sostiene que el ritmo supera las exigencias del programa. ",
    "La comisión es un órgano de seguimiento que se reúne una vez al año. Participan responsables municipales y de la Junta de Andalucía, el Servicio Andaluz de Empleo (SAE), los técnicos del programa y entidades como Cruz Roja, El Salto Adelante, CODENAF y la Federación de Asociaciones de Vecinos Alguadaíra.",
    "## Talleres y mesas de empleo",
    "Entre las actuaciones, el Ayuntamiento cita mesas de empleo, talleres de competencias profesionales en logística, atención domiciliaria, búsqueda de empleo y competencias digitales, y la coordinación con otros programas municipales como Relanza-T, Vives Emplea y GPS. También ha habido escuelas de familias, escuelas de verano, talleres de salud mental y gestión emocional y atención psicológica gratuita.",
    "La delegada de Servicios Sociales, Rocío Bastida, destacó en la nota «la implicación activa de los agentes sociales de la zona» y el seguimiento coordinado de las actuaciones.",
    "El programa tiene como horizonte 2028. Lo financian el Fondo Social Europeo Plus (FSE+), con el 85 %, y la Junta de Andalucía, con el 15 %. El Ayuntamiento no ha dado el presupuesto total.",
    "<span class='howto'>Qué es: Eracis+, programa de inclusión social y empleo para vecinos de la zona norte de Alcalá de Guadaíra. Datos: 217 participantes desde 2024, 72 inserciones laborales y 86 itinerarios en 2026. Quién lo coordina: Delegación de Servicios Sociales del Ayuntamiento. Financiación: FSE+ (85 %) y Junta de Andalucía (15 %).</span>"
   ],
   "seo": [
    "eracis-zona-norte-alcala-inserciones-laborales",
    "Eracis+ en Alcalá: 72 inserciones laborales en la zona norte",
    "El programa Eracis+ de la zona norte de Alcalá de Guadaíra suma 72 personas contratadas y 217 participantes desde 2024, con 86 itinerarios en 2026.",
    [
     "Eracis+",
     "zona norte",
     "empleo",
     "inclusión social",
     "Rocío Bastida",
     "Fondo Social Europeo"
    ]
   ]
  },
  {
   "id": "escuela-carnaval-cantera-ensayos-comparsa-colegio-san-mateo",
   "sec": "cultura",
   "kicker": "Carnaval",
   "iso": "2026-12-01",
   "hora": "22:08",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=ztOnBdKdqD8&t=1050s",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "La cantera del Carnaval de Alcalá ensaya ya: la agrupación del colegio San Mateo pasa de chirigota a comparsa",
   "sub": "Los monitores de la Escuela de Carnaval preparan a las agrupaciones infantiles y juveniles, que este año cantan todo el repertorio a dos voces",
   "caption": "Ensayo de una agrupación infantil de la Escuela de Carnaval en el colegio San Mateo.",
   "foto": "escuela-carnaval-cantera-ensayos-san-mateo-tv.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "Las agrupaciones infantiles de la Escuela de Carnaval de Alcalá de Guadaíra ensayan cada semana para el Carnaval de 2027.",
    "La agrupación que ensaya en el colegio San Mateo, con componentes de 14 y 15 años, cambia este año la chirigota por la comparsa.",
    "Los monitores, entre ellos Francisco Piña, destacan que el grupo canta este año todo el repertorio a dos voces.",
    "El Carnaval de Alcalá 2027 empieza el 8 de enero y su gala infantil será el 22 de enero."
   ],
   "body": [
    "La Escuela de Carnaval de Alcalá de Guadaíra prepara ya a sus agrupaciones infantiles para el Carnaval de 2027. En el colegio San Mateo ensaya cada semana una agrupación de chicos y chicas de 14 y 15 años que este año cambia de modalidad: deja la chirigota y sale como comparsa.",
    "Muchos de sus componentes empezaron en la escuela con 7 u 8 años y llevan cinco temporadas en el mismo grupo. Los monitores cuentan que al principio hubo hasta 25 o 26 niños, que el grupo llegó a ser solo de chicas y que después dejó de tener esa etiqueta.",
    "## A dos voces",
    "Los monitores, entre ellos Francisco Piña, explicaron a El Panadero que el cambio a comparsa lo pidieron los propios componentes, porque se sienten «más comparsistas». Según los monitores, la principal novedad de este año es que todo el repertorio se canta a dos voces, algo que atribuye a la evolución de los chavales: el equipo los separa por voces según quién llega más bajo y quién más alto.",
    "Ese cambio ha obligado también a los monitores a modificar la forma de ensayar y de escribir las letras. Insisten en que la mejora del grupo no viene de fichajes, sino del trabajo de los mismos componentes año tras año.",
    "## La referencia de la comparsa juvenil",
    "Los monitores ponen como modelo a la comparsa juvenil de Alcalá, que ya ha cantado en el Gran Teatro Falla de Cádiz. Reconocen que les queda mucho trabajo, pero dicen que de momento el grupo va bien. Detrás de cada actuación hay semanas para aprender letras, familiarizarse con las músicas y coordinarse en el escenario.",
    "Las agrupaciones de la cantera tendrán su cita en la gala infantil del 22 de enero, dentro del <a href='#calendario-carnaval-alcala-2027-pregon-moreno-gandul-concurso-agrupaciones'>calendario del Carnaval de Alcalá 2027</a>, que arranca el 8 de enero con la merienda de la cantera. La Máscara de Oro de esta edición será para <a href='#mascara-oro-carnaval-2027-carlos-javier-garcia-pichon'>Carlos Javier García «Pichón»</a>.",
    "<span class='howto'>Qué: ensayos de las agrupaciones infantiles de la Escuela de Carnaval de Alcalá de Guadaíra. Próximas citas de la cantera: merienda el 8 de enero y gala infantil con el concurso del cartel y el pregón infantil el 22 de enero de 2027. Información: Asociación Alcalareña de Carnaval.</span>"
   ],
   "seo": [
    "escuela-carnaval-alcala-cantera-comparsa-san-mateo",
    "Escuela de Carnaval de Alcalá: la cantera ensaya para 2027",
    "Las agrupaciones infantiles de la Escuela de Carnaval de Alcalá ensayan para 2027: la del colegio San Mateo pasa de chirigota a comparsa a dos voces.",
    [
     "Carnaval de Alcalá",
     "Escuela de Carnaval",
     "comparsa",
     "colegio San Mateo",
     "cantera",
     "Asociación Alcalareña de Carnaval"
    ]
   ]
  },
  {
   "id": "vox-alcala-9079-votos-generales-objetivo-municipales-2027",
   "sec": "politica",
   "kicker": "Partidos",
   "iso": "2026-12-01",
   "hora": "22:08",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=ztOnBdKdqD8&t=257s",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "Vox agradece sus 9.079 votos en Alcalá en las generales y fija como próximo objetivo las municipales",
   "sub": "El partido, tercera fuerza en el municipio el 29N, sumó 3.084 votos más que en 2023 y señala la seguridad, los impuestos y los barrios como prioridades",
   "caption": "Material electoral de Vox en una mesa informativa durante la campaña del 29N.",
   "foto": "vox-9079-votos-alcala-municipales-tv.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "Vox obtuvo 9.079 votos (18,84 %) en Alcalá de Guadaíra en las generales del 29 de noviembre de 2026, 3.084 más que en julio de 2023.",
    "Su portavoz en Alcalá, Pedro Navarro, ha agradecido el apoyo en un comunicado y sitúa como próximo objetivo las elecciones municipales.",
    "Vox señala la seguridad, los impuestos y la situación de los barrios como sus prioridades para Alcalá."
   ],
   "body": [
    "Vox ha hecho balance de su resultado en Alcalá de Guadaíra en las elecciones generales del domingo 29 de noviembre de 2026 y mira ya a las municipales. Su portavoz en la ciudad, Pedro Navarro, ha agradecido en un comunicado los 9.079 votos obtenidos, 3.084 más que en las generales de julio de 2023.",
    "Según el escrutinio provisional del Ministerio del Interior, Vox fue la tercera candidatura más votada en Alcalá, con el 18,84 % de los votos válidos. En 2023 obtuvo 5.995 votos, el 15,48 %. Sube 3,36 puntos y aumenta un 51 % su número de papeletas. Mantiene la tercera posición, por detrás del PP y del PSOE, como recoge <a href='#29n-resultados-alcala'>la pieza de resultados de Alcalá</a>.",
    "## «Ahora a por Alcalá»",
    "En el comunicado, Navarro da las gracias a los votantes y al trabajo de afiliados, apoderados, simpatizantes y colaboradores durante la campaña. El partido sostiene que ahora su objetivo es el Ayuntamiento y plantea «una nueva etapa» en la ciudad. Entre sus prioridades cita la seguridad, los impuestos y la situación de los barrios. El texto termina con el lema «Andalucía, España y ahora a por Alcalá».",
    "Las próximas elecciones municipales están previstas para mayo de 2027. Vox tiene representación en el Pleno de Alcalá, donde su portavoz es Pedro Navarro.",
    "## El resto de partidos",
    "El PP fue la candidatura más votada en Alcalá en unas generales por primera vez, con 14.199 votos (29,47 %), por delante del PSOE, con 12.488 (25,92 %). Adelante Andalucía fue cuarta, con 8.169 votos (16,95 %). El reparto de escaños en la provincia está en <a href='#29n-resultados-provincia-sevilla'>la pieza de la circunscripción de Sevilla</a>, y el análisis de los municipios donde el PP relevó al PSOE, en <a href='#alcala-29n-pp-primera-fuerza-municipios-sevilla'>esta otra</a>.",
    "<span class='howto'>Datos: resultados provisionales del Ministerio del Interior para el Congreso en Alcalá de Guadaíra (29 de noviembre de 2026) y de las generales del 23 de julio de 2023. Vox: 9.079 votos (18,84 %) en 2026 frente a 5.995 (15,48 %) en 2023. Próximas municipales: previstas para mayo de 2027.</span>"
   ],
   "seo": [
    "vox-alcala-votos-generales-29n-municipales",
    "Vox suma 9.079 votos en Alcalá y apunta a las municipales",
    "Vox agradece los 9.079 votos logrados en Alcalá de Guadaíra el 29N, 3.084 más que en 2023, y fija como próximo objetivo las elecciones municipales.",
    [
     "Vox",
     "Pedro Navarro",
     "elecciones generales 29N",
     "elecciones municipales 2027",
     "resultados electorales",
     "Pleno de Alcalá"
    ]
   ]
  },
  {
   "id": "espacios-municipales-ordenanza-anexos-29-edificios-aforos",
   "sec": "alcala",
   "kicker": "Equipamientos",
   "iso": "2026-12-01",
   "hora": "07:10",
   "src": "BOP de Sevilla",
   "fuente_url": "https://bopsevilla.dipusevilla.es/export/sites/bop/.galleries/Documentos-Anuncios-en-PDF/firmado-1796083217891-final-293170df.pdf",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "Alcalá actualiza la lista de 29 edificios municipales que entidades y vecinos pueden pedir prestados",
   "sub": "El BOP publica los aforos de cada sala, del Auditorio Riberas del Guadaíra a los molinos del río, y el nuevo modelo de solicitud",
   "caption": "Fachada del Teatro Auditorio Riberas del Guadaíra, a los pies del castillo de Alcalá de Guadaíra, uno de los espacios del catálogo municipal.",
   "foto": "espacios-municipales-ordenanza-anexos-riberas-of.jpg",
   "fotocredito": "Zarateman / Wikimedia Commons (CC0)",
   "claves": [
    "El Ayuntamiento de Alcalá de Guadaíra ha publicado en el BOP de Sevilla del 1 de diciembre de 2026 los nuevos anexos I y II de la ordenanza sobre el uso de edificios, locales e instalaciones municipales.",
    "El anexo I enumera 29 edificios e instalaciones, con el aforo máximo de cada sala según su disposición.",
    "El Auditorio Riberas del Guadaíra figura con 634 plazas en el patio de butacas y 250 en el anfiteatro; el Teatro Gutiérrez de Alba, con 263 y 120.",
    "El anexo II es el modelo de solicitud, en el que la persona o entidad declara que ni ella ni la actividad tienen ánimo de lucro."
   ],
   "body": [
    "El Ayuntamiento de Alcalá de Guadaíra ha actualizado la relación de 29 edificios, locales e instalaciones municipales que pueden solicitar entidades y vecinos para sus actividades, con el aforo máximo de cada sala. El Boletín Oficial de la Provincia (BOP) de Sevilla lo publica este martes 1 de diciembre.",
    "La actualización afecta a los anexos I y II de la ordenanza reguladora de la autorización del uso de edificios, locales e instalaciones municipales. La aprobó la concejala delegada de Modernización Administrativa y Servicio a la Ciudadanía, Mª de los Ángeles Ballesteros Núñez (PSOE), mediante la resolución 2026-6010, del 18 de noviembre. El <a href='https://bopsevilla.dipusevilla.es/export/sites/bop/.galleries/Documentos-Anuncios-en-PDF/firmado-1796083217891-final-293170df.pdf'>anuncio del BOP</a> ocupa 21 páginas.",
    "## Del Auditorio a los molinos",
    "El anexo I recorre los centros cívicos y sociales de los distritos, la Casa de la Cultura y la Universidad Popular, la Biblioteca Pública Municipal Editor José Manuel Lara, el Centro de la Igualdad, el Centro de Servicios Sociales, el Centro de Turismo, el Parque Centro, el edificio El Madroño, La Procesadora, el Museo de la Ciudad y la Casa de la Juventud.",
    "La lista incluye también el Castillo de Alcalá y su centro de interpretación, y seis molinos del Guadaíra: La Mina, La Tapada, El Algarrobo, San Juan, Benarrosa y La Aceña. De cada espacio se indica la sala, la forma de disponer al público (auditorio, escuela, en «U», de pie o cóctel) y el aforo máximo en cada caso.",
    "Entre los espacios grandes, el Teatro Auditorio Riberas del Guadaíra tiene 634 plazas en el patio de butacas y 250 en el anfiteatro, y el Teatro Gutiérrez de Alba, 263 en el patio de butacas y 120 en el anfiteatro. La Caseta Municipal, pabellón multiusos del recinto ferial, figura con 846 plazas en disposición de auditorio en su sala principal.",
    "En el edificio La Procesadora, la relación separa un apartado de alquiler para eventos empresariales, con salas como la multiusos del edificio A, de 100 plazas. El Auditorio Riberas del Guadaíra ha acogido este mes actos como el <a href='#concierto-santa-cecilia-auditorio-riberas-29-noviembre'>concierto de Santa Cecilia de la Asociación Musical del Águila</a>.",
    "## Cómo se piden",
    "El anexo II es el modelo de solicitud. En él se indican el espacio, el número de asistentes previsto, las fechas y las horas de inicio y fin, contando el montaje y el desmontaje. Quien firma declara que ni la persona o entidad solicitante ni la actividad tienen ánimo de lucro, y autoriza al Ayuntamiento a comprobar de oficio los datos.",
    "El formulario pide adjuntar, si procede, el justificante de pago de los precios públicos vigentes. El anuncio no recoge las tarifas ni detalla qué cambia respecto a la versión anterior de los anexos.",
    "<span class='howto'>Qué es: actualización de los anexos I (relación de edificios y aforos) y II (modelo de solicitud) de la ordenanza de uso de edificios, locales e instalaciones municipales. Dónde se publica: BOP de Sevilla número 232, del martes 1 de diciembre de 2026 (CVE BOP-SE-2026-232003). Quién la firma: resolución 2026-6010, del 18 de noviembre. Verificación del documento: sede electrónica del Ayuntamiento, ciudadalcala.sedelectronica.es.</span>"
   ],
   "seo": [
    "espacios-municipales-alcala-aforos-ordenanza-solicitud",
    "Espacios municipales de Alcalá: 29 edificios y sus aforos",
    "El BOP publica la lista actualizada de 29 edificios municipales de Alcalá de Guadaíra que se pueden pedir, con aforos y el nuevo modelo de solicitud.",
    [
     "espacios municipales",
     "Auditorio Riberas del Guadaíra",
     "Teatro Gutiérrez de Alba",
     "molinos del Guadaíra",
     "La Procesadora",
     "BOP de Sevilla"
    ]
   ]
  },
  {
   "id": "cordel-gandul-via-pecuaria-acceso-se-208-induplaver",
   "sec": "alcala",
   "kicker": "Medio ambiente",
   "iso": "2026-12-01",
   "hora": "07:10",
   "src": "Junta de Andalucía",
   "fuente_url": "https://bopsevilla.dipusevilla.es/export/sites/bop/.galleries/Documentos-Anuncios-en-PDF/firmado-1796083281534-final-258e02d3.pdf",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "Una empresa pide ocupar 200 m² del Cordel del Gandul para abrir un acceso desde una finca a la SE-208",
   "sub": "La Junta somete a información pública durante un mes la solicitud de Induplaver Trading en el término de Alcalá de Guadaíra",
   "caption": "El núcleo de Gandul, en el término de Alcalá de Guadaíra, visto desde el campo. Imagen de archivo.",
   "foto": "cordel-gandul-via-pecuaria-acceso-se-208-of.jpg",
   "fotocredito": "Javitour / Wikimedia Commons (CC0)",
   "claves": [
    "La Delegación Territorial en Sevilla de la Consejería de Sostenibilidad abre información pública sobre la ocupación de 200 metros cuadrados de la vía pecuaria Cordel del Gandul, en Alcalá de Guadaíra.",
    "La ocupación es para ejecutar el acceso desde una finca a la carretera SE-208, ramal de la A-92 a El Gandul, en el punto kilométrico 0,100.",
    "La promueve la empresa Induplaver Trading, S.L., según el anuncio publicado en el BOP de Sevilla del 1 de diciembre de 2026.",
    "El expediente, VP/1515/2026, puede consultarse y recibir alegaciones durante un mes desde el día siguiente a la publicación."
   ],
   "body": [
    "La Junta de Andalucía ha abierto un periodo de información pública de un mes sobre la petición de la empresa Induplaver Trading para ocupar 200 metros cuadrados de la vía pecuaria Cordel del Gandul, en Alcalá de Guadaíra, y construir un acceso desde una finca a la carretera provincial SE-208.",
    "El anuncio se publica en el BOP de Sevilla del martes 1 de diciembre. El acuerdo lo firma la delegada territorial en Sevilla de la Consejería de Sostenibilidad, Inmaculada Gallardo Pinto. El expediente lleva el número VP/1515/2026 y su denominación es «ocupación para la ejecución del proyecto de acceso desde finca a la carretera de la Diputación Provincial de Sevilla», en el ramal de la A-92 a El Gandul, en el punto kilométrico 0,100.",
    "Las vías pecuarias son caminos de titularidad pública de la Junta, destinados en origen al tránsito del ganado. La Delegación abre esta información pública conforme al artículo 48.1 del Reglamento de Vías Pecuarias de Andalucía, de 1998, dentro del procedimiento para autorizar la ocupación.",
    "El anuncio no detalla el tipo de actividad de la finca ni la duración de la ocupación solicitada. Tampoco precisa si la carretera tendrá un nuevo cruce o solo un acceso directo desde la parcela.",
    "## Cómo presentar alegaciones",
    "El plazo de exposición pública es de un mes a contar desde el día siguiente a la publicación en el BOP. A las personas que reciban notificación directa se les da además un plazo de 15 días desde que la reciban. Las alegaciones se dirigen a la delegada territorial y se presentan por escrito en cualquier registro público, incluido el Registro Electrónico General de la Junta.",
    "La documentación se puede consultar en la web de participación de la Consejería y en la Delegación Territorial, en la avenida de Grecia, 17 (edificio administrativo Los Bermejales, Sevilla), de 9.00 a 14.00 horas, de lunes a viernes y con cita previa.",
    "<span class='howto'>Expediente: VP/1515/2026, ocupación de 200 m² del Cordel del Gandul (Alcalá de Guadaíra). Promotor: Induplaver Trading, S.L. Plazo: un mes desde el 2 de diciembre de 2026. Dónde consultar: juntadeandalucia.es/organismos/sostenibilidadymedioambiente/servicios/participacion/todos-documentos.html o en la Delegación Territorial (avenida de Grecia, 17, Sevilla; teléfono 955 121 144). Anuncio: <a href='https://bopsevilla.dipusevilla.es/export/sites/bop/.galleries/Documentos-Anuncios-en-PDF/firmado-1796083281534-final-258e02d3.pdf'>BOP de Sevilla, CVE BOP-SE-2026-232040</a>.</span>"
   ],
   "seo": [
    "cordel-gandul-via-pecuaria-ocupacion-acceso-se-208",
    "Cordel del Gandul: piden ocupar 200 m² para un acceso",
    "La Junta abre un mes de información pública sobre la ocupación de 200 m² del Cordel del Gandul, en Alcalá de Guadaíra, para un acceso a la SE-208.",
    [
     "Cordel del Gandul",
     "vías pecuarias",
     "Gandul",
     "SE-208",
     "Junta de Andalucía",
     "información pública"
    ]
   ]
  },
  {
   "id": "distrito-sur-adjudicacion-servicios-888870-euros",
   "sec": "deportes",
   "kicker": "Instalaciones deportivas",
   "iso": "2026-11-30",
   "hora": "21:58",
   "src": "Ayuntamiento de Alcalá de Guadaíra",
   "fuente_url": "https://www.alcaladeguadaira.es/noticias/10040/el-complejo-deportivo-distrito-sur-refuerza-su-oferta-de-deporte-y-ocio-saludable",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "Alcalá adjudica por 888.870 euros al año los servicios del Complejo Deportivo Distrito Sur",
   "sub": "El contrato incluye mantenimiento, socorrismo, monitores y control de acceso, y prevé nuevos espacios deportivos y más de 60 horas de formación al año",
   "caption": "Responsables municipales, durante una visita al pabellón polideportivo del Complejo Deportivo Distrito Sur.",
   "foto": "distrito-sur-servicios-888870-of.jpg",
   "fotocredito": "Ayuntamiento de Alcalá de Guadaíra",
   "claves": [
    "El Ayuntamiento de Alcalá de Guadaíra ha adjudicado todos los servicios del Complejo Deportivo Urbano Distrito Sur con una inversión anual de 888.870 euros.",
    "El contrato cubre el mantenimiento, el socorrismo, los monitores de actividades dirigidas, el control de acceso y los servicios auxiliares.",
    "Según el delegado de Deportes, Pedro Gracia, la nueva prestación incorporará espacios deportivos interiores y al aire libre y el acondicionamiento de la sala de transferencia.",
    "El Ayuntamiento no ha detallado qué empresa presta el servicio ni la duración del contrato."
   ],
   "body": [
    "El Ayuntamiento de Alcalá de Guadaíra ha adjudicado todos los servicios necesarios para el funcionamiento del Complejo Deportivo Urbano Distrito Sur, una de las mayores instalaciones deportivas municipales, con una inversión anual de 888.870 euros, según ha informado el propio Ayuntamiento. El contrato incluye el mantenimiento, el socorrismo, los monitores de actividades dirigidas, el control de acceso y los servicios auxiliares.",
    "El delegado municipal de Deportes, Pedro Gracia, ha explicado que con la nueva prestación de servicios se incorporarán nuevos espacios deportivos, tanto al aire libre como en el interior del complejo. El contrato prevé además el acondicionamiento de la sala de transferencia, uno de los espacios del centro, y más de 60 horas anuales de formación para personal municipal y para agentes deportivos locales.",
    "La nota municipal no detalla qué empresa o empresas prestarán los servicios, cuánto dura el contrato ni qué nuevos espacios deportivos se construirán o habilitarán, ni en qué plazo.",
    "## Un complejo abierto todo el año",
    "El Distrito Sur abre durante todo el año. Cuenta con piscinas cubiertas, pabellón polideportivo, campo de fútbol, pistas de pádel, pista de vóley playa y salas de entrenamiento. Su oferta incluye cursos de natación para todas las edades, natación terapéutica y para embarazadas, aquagym, programas de ejercicio saludable, acondicionamiento físico, fisioterapia y readaptación deportiva, además del alquiler de pistas de pádel, del campo de fútbol y del pabellón.",
    "El complejo alberga también una Unidad Activa de Ejercicio Físico (UAEF), que funciona en colaboración con los centros de salud de Alcalá para promover la actividad física como forma de mejorar la calidad de vida.",
    "Gracia sostiene que la instalación da servicio a toda la ciudad, pero en especial a los vecinos de su entorno, una zona que, según el delegado, está creciendo con la construcción de cientos de viviendas en las proximidades del complejo. «Es una pieza fundamental para dar servicio de proximidad a todas las personas que las habitarán», afirmó.",
    "## Sede de campus y competiciones",
    "El Distrito Sur es una de las dos sedes, junto al complejo de Malasmañanas, del <a href='#campus-navidad-multideportivas-malasmananas-distrito-sur'>campus deportivo de Navidad que organiza el Ayuntamiento</a> para niños de 4 a 14 años, y su pabellón acoge los partidos del CB Alcalá, que ganó allí 76-70 al CB San Fernando. La ciudad tiene en obras otra gran instalación, el <a href='#cercadillos-centro-deportivo-obras-50-por-ciento'>Centro Deportivo Los Cercadillos</a>, que alcanzó el 50 % de ejecución en noviembre.",
    "<span class='howto'><b>Complejo Deportivo Urbano Distrito Sur.</b> Gestión: Delegación de Deportes del Ayuntamiento de Alcalá de Guadaíra. Servicios adjudicados: mantenimiento, socorrismo, monitores, control de acceso y servicios auxiliares, por 888.870 euros al año. Instalaciones: piscinas cubiertas, pabellón, campo de fútbol, pádel, vóley playa y salas de entrenamiento. Abierto todo el año.</span>"
   ],
   "seo": [
    "complejo-deportivo-distrito-sur-adjudicacion-servicios",
    "Distrito Sur: servicios adjudicados por 888.870 € al año",
    "El Ayuntamiento de Alcalá de Guadaíra adjudica mantenimiento, socorrismo y monitores del Complejo Deportivo Distrito Sur por 888.870 euros anuales.",
    [
     "Complejo Deportivo Distrito Sur",
     "Pedro Gracia",
     "Delegación de Deportes",
     "instalaciones deportivas",
     "contratos municipales",
     "natación"
    ]
   ]
  },
  {
   "id": "pena-ajedrecistica-oromana-subcampeona-espana-division-honor",
   "sec": "deportes",
   "kicker": "Ajedrez",
   "iso": "2026-11-30",
   "hora": "21:58",
   "src": "Alcalá+Deporte",
   "fuente_url": "https://www.alcalamasdeporte.com/noticias/8456/la-pena-ajedrecistica-oromana-se-proclama-subcampeona-de-espana-por-equipos-en-division-de-honor",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "La Peña Ajedrecística Oromana, subcampeona de España por equipos en División de Honor",
   "sub": "El equipo alcalareño, que compite como Oromana CEN Solutions, terminó segundo en Marbella por detrás del aragonés Jaime Casas de Monzón",
   "caption": "Jugadores y directivos del Oromana CEN Solutions, con la bandera de la Peña Ajedrecística Oromana, en el Campeonato de España de División de Honor en Marbella.",
   "foto": "oromana-subcampeona-espana-division-honor-of.jpg",
   "fotocredito": "Alcalá+Deporte",
   "claves": [
    "La Peña Ajedrecística Oromana, de Alcalá de Guadaíra, terminó segunda en el Campeonato de España por equipos de División de Honor, la máxima categoría del ajedrez nacional.",
    "El torneo se jugó del 20 al 26 de noviembre de 2026 en Marbella (Málaga) con los ocho mejores clubes del país.",
    "El campeón fue el equipo aragonés Jaime Casas de Monzón; el alcalareño mantuvo opciones de título hasta la última ronda."
   ],
   "body": [
    "La Peña Ajedrecística Oromana, de Alcalá de Guadaíra, se ha proclamado subcampeona de España por equipos en la División de Honor, la máxima categoría del ajedrez nacional, en el campeonato disputado del 20 al 26 de noviembre en Marbella (Málaga), según ha informado Alcalá+Deporte, el portal deportivo del Ayuntamiento.",
    "El equipo alcalareño, que compite con el nombre de Oromana CEN Solutions por su patrocinador principal, lideró la clasificación en distintos momentos del torneo y llegó a la última ronda con opciones de ganar el título. Terminó en segunda posición, solo por detrás del equipo aragonés Jaime Casas de Monzón, campeón de esta edición.",
    "En el campeonato participaron los ocho mejores clubes de España. Antes de empezar, El Panadero contó que la peña <a href='#pena-ajedrecistica-oromana-division-honor-marbella-2026'>viajaba a Marbella con una plantilla de primer nivel</a> para competir en esta categoría.",
    "## Una plantilla internacional",
    "Entre los jugadores del Oromana CEN Solutions en Marbella figuraban Nodirbek Yakubboev, Parham Maghsoodloo, David Antón, Alan Pichot y Sara Khadem, a los que Alcalá+Deporte presenta como referentes del ajedrez nacional e internacional. El portal atribuye el resultado al nivel de la plantilla, a la cohesión del grupo y al respaldo del patrocinador.",
    "La Delegación de Deportes del Ayuntamiento ha felicitado a todos los integrantes del equipo y a la peña por el resultado, que el portal municipal califica de histórico para el club.",
    "## Más de siete décadas de ajedrez en Alcalá",
    "La Peña Ajedrecística Oromana tiene más de 70 años de trayectoria. Además del equipo de élite, mantiene una escuela de formación, organiza torneos y desarrolla actividades para acercar el ajedrez a los jóvenes de Alcalá. Según el portal municipal, el subcampeonato consolida a la ciudad como referente del ajedrez andaluz y nacional.",
    "<span class='howto'><b>Campeonato de España por equipos, División de Honor 2026.</b> Sede: Marbella (Málaga). Fechas: del 20 al 26 de noviembre. Participantes: ocho clubes. Campeón: Jaime Casas de Monzón (Aragón). Subcampeón: Oromana CEN Solutions (Peña Ajedrecística Oromana, Alcalá de Guadaíra).</span>"
   ],
   "seo": [
    "pena-ajedrecistica-oromana-subcampeona-espana-division-honor",
    "Oromana, subcampeona de España de ajedrez por equipos",
    "La Peña Ajedrecística Oromana de Alcalá de Guadaíra termina segunda en la División de Honor jugada en Marbella, por detrás de Jaime Casas de Monzón.",
    [
     "Peña Ajedrecística Oromana",
     "Oromana CEN Solutions",
     "ajedrez",
     "División de Honor",
     "Marbella",
     "Campeonato de España por equipos"
    ]
   ]
  },
  {
   "id": "pepe-garcia-campeon-mutua-madrid-open-sub16-malaga",
   "sec": "deportes",
   "kicker": "Tenis",
   "iso": "2026-11-30",
   "hora": "21:58",
   "src": "Alcalá+Deporte",
   "fuente_url": "https://www.alcalamasdeporte.com/noticias/8455/el-alcalareno-pepe-garcia-se-proclama-campeon-del-mutua-madrid-open-sub-16",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "El alcalareño Pepe García gana en Málaga la prueba del Mutua Madrid Open sub-16 sin ceder un set",
   "sub": "El título le da plaza en el Máster del circuito, que se jugará en abril de 2027 en la Caja Mágica de Madrid durante el Mutua Madrid Open",
   "caption": "Pepe García, con el trofeo de campeón de la prueba de Málaga del circuito Mutua Madrid Open sub-16.",
   "foto": "pepe-garcia-mutua-madrid-open-sub16-of.jpg",
   "fotocredito": "Alcalá+Deporte",
   "claves": [
    "El tenista alcalareño Pepe García ganó la prueba de Málaga del circuito Mutua Madrid Open sub-16, disputada del 27 al 29 de noviembre de 2026.",
    "En la final venció a Diego Ignacio Inostroza Alfaro por 6-3 y 7-5 y no perdió ningún set en todo el torneo.",
    "Con el título se clasifica para el Máster del circuito, en abril de 2027 en la Caja Mágica de Madrid."
   ],
   "body": [
    "El tenista alcalareño Pepe García ha ganado la prueba de Málaga del circuito Mutua Madrid Open sub-16, disputada del viernes 27 al domingo 29 de noviembre, sin ceder un solo set, según ha informado Alcalá+Deporte, el portal deportivo del Ayuntamiento de Alcalá de Guadaíra. El título le da plaza en el Máster del circuito.",
    "García, que acudió al torneo con su entrenador, Agustín Boje, ganó sus cuatro partidos en dos sets. En primera ronda se impuso a Robert López Balak por 6-1 y 6-0; en segunda, a Artem Pandrak por 7-5 y 6-2, y en semifinales, a Alberto Hernández por 6-0 y 6-3.",
    "En la final, el alcalareño derrotó a Diego Ignacio Inostroza Alfaro por 6-3 y 7-5. Ninguno de sus cuatro rivales le ganó un set.",
    "## Al Máster de la Caja Mágica",
    "Con esta victoria, Pepe García jugará el Máster del circuito sub-16, que se celebrará en abril de 2027 en la Caja Mágica de Madrid, a la vez que el Mutua Madrid Open profesional. Según el portal municipal, los tenistas del Máster comparten esos días instalaciones, vestuarios, comedor y pistas de entrenamiento con los profesionales del circuito internacional, como ocurre en el Trofeo Conde de Godó.",
    "El portal deportivo del Ayuntamiento presenta el título como un paso más en la trayectoria del joven tenista, al que sitúa entre las promesas del tenis nacional.",
    "## Tenis alcalareño en noviembre",
    "El tenis base de Alcalá ya sumó otro podio este otoño: Irene Torres y Claudia Gavira, del Club de Tenis Oromana, fueron <a href='#tenis-oromana-subcampeonas-andalucia-dobles-sub13'>subcampeonas de Andalucía de dobles sub-13</a>.",
    "<span class='howto'><b>Mutua Madrid Open sub-16, prueba de Málaga.</b> Fechas: del 27 al 29 de noviembre de 2026. Campeón: Pepe García (Alcalá de Guadaíra), entrenado por Agustín Boje. Final: 6-3 y 7-5 a Diego Ignacio Inostroza Alfaro. Premio: plaza en el Máster del circuito, en abril de 2027 en la Caja Mágica de Madrid.</span>"
   ],
   "seo": [
    "pepe-garcia-campeon-mutua-madrid-open-sub16",
    "Pepe García gana el Mutua Madrid Open sub-16 en Málaga",
    "El tenista de Alcalá de Guadaíra Pepe García gana la prueba de Málaga del Mutua Madrid Open sub-16 sin perder un set y jugará el Máster de la Caja Mágica.",
    [
     "Pepe García",
     "tenis",
     "Mutua Madrid Open sub-16",
     "Caja Mágica",
     "Agustín Boje",
     "tenis base"
    ]
   ]
  },
  {
   "id": "amargura-procesion-nino-dios-2-enero-cartel-adviento-hermandades",
   "sec": "hermandades",
   "kicker": "Adviento",
   "iso": "2026-11-30",
   "hora": "06:55",
   "src": "Hermandad de la Amargura (Facebook)",
   "fuente_url": "https://www.facebook.com/1491046389785408/posts/1504685335088180",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "La Amargura presenta el cartel de la procesión del Niño Dios, que saldrá el 2 de enero en Alcalá",
   "sub": "Las hermandades alcalareñas abren el Adviento con la corona del Santuario del Águila, la Soledad del Santo Entierro ataviada y la Divina Pastora vestida para la Inmaculada",
   "caption": "Cartel anunciador de la salida procesional del Niño Dios de la Hermandad de la Amargura, el 2 de enero de 2027, con fotografía de Jacobo Díaz.",
   "foto": "amargura-procesion-nino-dios-2-enero-cartel-of.jpg",
   "fotocredito": "Facebook de la Hermandad de la Amargura",
   "encuadre": "contain",
   "claves": [
    "La Hermandad de la Amargura de Alcalá de Guadaíra presentó el domingo 29 de noviembre el cartel de la procesión del Niño Dios, que recorrerá las calles de su feligresía el sábado 2 de enero de 2027.",
    "Los hermanos pueden acompañar al Niño Dios con varita, cirio o insignia, o salir de monaguillo; la música la pondrá la Banda de Cornetas y Tambores Juvenil de la Centuria Romana Macarena.",
    "El Santuario de Nuestra Señora del Águila ya tiene su corona de Adviento y la Soledad del Santo Entierro y la Divina Pastora lucen ya los atuendos del nuevo tiempo litúrgico.",
    "El calendario cofrade de diciembre incluye la ofrenda floral a la Inmaculada del lunes 7 a las 19.00 en la capilla del Santo Entierro."
   ],
   "body": [
    "La Hermandad de la Amargura de Alcalá de Guadaíra presentó el domingo 29 de noviembre, primer domingo de Adviento, el cartel de la procesión del Niño Dios, que saldrá por su feligresía el sábado 2 de enero de 2027, víspera del Dulce Nombre de Jesús, según ha publicado en su perfil de Facebook.",
    "El cartel muestra la imagen del Niño Dios sobre su paso, entre candelabros y ángeles, con el lema «Salida procesional | 2 de enero». La fotografía es de Jacobo Díaz Portillo, a quien la hermandad agradece su colaboración.",
    "La corporación invita a formar parte del cortejo portando varita, cirio o insignia, o como monaguillo. El acompañamiento musical correrá a cargo, un año más, de la Banda de Cornetas y Tambores Juvenil de la Centuria Romana Macarena. La hermandad no ha publicado todavía la hora de salida ni el recorrido.",
    "## El Adviento en las hermandades de Alcalá",
    "El inicio del Adviento, el tiempo de cuatro semanas que prepara la Navidad y abre el año litúrgico, ha cambiado el aspecto de varios altares de la ciudad este fin de semana, según han contado las propias hermandades en sus redes sociales.",
    "La Hermandad de Nuestra Señora del Águila, patrona de Alcalá, ha instalado en el Santuario la corona de Adviento. Según la hermandad, lleva tres velas moradas y una de tono rojizo, que se encenderá el tercer domingo, llamado Gaudete.",
    "En su capilla, la Hermandad del Santo Entierro ha ataviado ya para el Adviento a Nuestra Señora de la Soledad. La Asociación Parroquial de Fieles de la Divina Pastora, por su parte, ha vestido a su titular para la solemnidad de la Inmaculada Concepción y las fiestas de Navidad, con fotografías de Miguel Carrasco.",
    "El Consejo General de Hermandades y Cofradías ha concretado además la hora de la <a href='#ofrenda-inmaculada-2026-capilla-santo-entierro'>ofrenda floral de las hermandades a la Inmaculada</a>: será el lunes 7 de diciembre a las 19.00 en la capilla del Santo Entierro. Al día siguiente, el martes 8, el Dulce Nombre celebra a las 17.30 la <a href='#dulce-nombre-santiago-cano-exaltador-navidad-igualas-soledad-nino-dios'>exaltación de la Navidad a cargo de Santiago Cano</a> y la bendición de su belén.",
    "Entre los jóvenes cofrades, la Hermandad Servita de Jesús Cautivo ha convocado la primera reunión del curso de su grupo joven el miércoles 2 de diciembre a las 19.00 en su casa de hermandad de la calle San Sebastián, 25, para organizar las actividades de los próximos meses.",
    "<span class='howto'>Procesión del Niño Dios de la Amargura: sábado 2 de enero de 2027, por las calles de la feligresía (hora y recorrido, pendientes de publicar). Para salir en el cortejo con varita, cirio, insignia o de monaguillo, hay que dirigirse a la hermandad. Ofrenda floral a la Inmaculada: lunes 7 de diciembre, 19.00, capilla del Santo Entierro. Exaltación de la Navidad del Dulce Nombre: martes 8 de diciembre, 17.30.</span>"
   ],
   "seo": [
    "procesion-nino-dios-amargura-alcala-2-enero-adviento",
    "Procesión del Niño Dios de la Amargura en Alcalá: 2 de enero",
    "La Hermandad de la Amargura de Alcalá de Guadaíra presenta el cartel del Niño Dios, que saldrá el 2 de enero, y las hermandades abren el Adviento.",
    [
     "Hermandad de la Amargura",
     "Niño Dios",
     "Adviento",
     "Hermandad del Águila",
     "Santo Entierro",
     "Divina Pastora",
     "Inmaculada"
    ]
   ]
  },
  {
   "id": "zalo-formacion-sublimacion-transicion-vida-adulta-guadaprint",
   "sec": "alcala",
   "kicker": "Inclusión",
   "iso": "2026-11-30",
   "hora": "06:55",
   "src": "Asociación ZALO (Facebook)",
   "fuente_url": "https://www.facebook.com/1094918843550115/posts/1109182862123713",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "El alumnado de ZALO aprende a sublimar productos con la máquina que compró gracias a una ayuda municipal",
   "sub": "La formación, dentro del programa de Transición a la Vida Adulta de la asociación alcalareña, la impartió la empresaria Sara Córdoba Gaitán, de Soluciones Gráficas Guadaprint",
   "caption": "Un alumno de la Asociación ZALO maneja la máquina de sublimación durante la formación en la sede de la entidad, en Alcalá de Guadaíra.",
   "foto": "zalo-formacion-sublimacion-vida-adulta-of.jpg",
   "fotocredito": "Facebook de la Asociación ZALO",
   "claves": [
    "El alumnado del programa de Transición a la Vida Adulta de la Asociación ZALO, de Alcalá de Guadaíra, ha recibido una formación en sublimación, una técnica para estampar diseños en tejidos y objetos.",
    "La asociación usó una máquina de sublimación 8 en 1 que compró con la subvención municipal para mejoras de las sedes de entidades sociales.",
    "Impartió la formación Sara Córdoba Gaitán, de la empresa Soluciones Gráficas Guadaprint.",
    "ZALO es una de las 11 entidades que forman la Mesa de las Capacidades de Alcalá junto a la Delegación municipal de Servicios Sociales."
   ],
   "body": [
    "El alumnado del programa de Transición a la Vida Adulta de la Asociación ZALO, entidad de Alcalá de Guadaíra que trabaja con personas con discapacidad, ha recibido una formación en sublimación para adquirir nuevas competencias laborales, según ha publicado la asociación en su perfil de Facebook el domingo 29 de noviembre.",
    "La sublimación es una técnica de estampación por calor que permite pasar un diseño a tejidos, tazas, gorras u otros objetos. Para el taller, la asociación usó una máquina de sublimación 8 en 1, que admite varias piezas intercambiables para estampar soportes distintos.",
    "ZALO explica que compró esa máquina con la subvención del Ayuntamiento de Alcalá para mejoras de las sedes de las entidades. La asociación no precisa de qué convocatoria procede la ayuda. La línea municipal de ayudas para equipar sedes de entidades sociales abrió su convocatoria de 2026 el 13 de noviembre, con 63.400 euros, como <a href='#subvenciones-sedes-entidades-sociales-2026-63400'>publicó el Boletín Oficial de la Provincia</a>.",
    "La formación la impartió Sara Córdoba Gaitán, de la empresa Soluciones Gráficas Guadaprint, a quien la entidad agradece haber compartido «sus conocimientos, su tiempo y su experiencia» para acercar a sus alumnos al oficio. Según ZALO, el objetivo era que adquirieran «nuevas habilidades ocupacionales», y la asociación vincula el taller a sus productos solidarios.",
    "El programa de Transición a la Vida Adulta es la línea de ZALO que acompaña a sus usuarios en el paso a la etapa adulta, y la entidad lo presenta con el lema «Avanzamos juntos en tu transición a la vida adulta». Con este taller, según la asociación, el alumnado suma competencias laborales nuevas.",
    "ZALO forma parte de la Mesa de las Capacidades, que agrupa a la Delegación municipal de Servicios Sociales y a 11 entidades de la ciudad que trabajan por la inclusión y que cumplió diez años este otoño con <a href='#mesa-capacidades-diez-anos-gala'>una gala en la que participaron usuarios y familias</a>.",
    "<span class='howto'>Quién: Asociación ZALO, entidad de Alcalá de Guadaíra que integra la Mesa de las Capacidades. Qué: formación en sublimación del programa de Transición a la Vida Adulta. Con quién: Sara Córdoba Gaitán (Soluciones Gráficas Guadaprint). Equipo: máquina de sublimación 8 en 1, comprada con una ayuda municipal para sedes de entidades sociales.</span>"
   ],
   "seo": [
    "zalo-formacion-sublimacion-transicion-vida-adulta-alcala",
    "ZALO forma a su alumnado en sublimación en Alcalá",
    "La Asociación ZALO de Alcalá de Guadaíra forma en sublimación a su alumnado de Transición a la Vida Adulta con una máquina pagada con una ayuda municipal.",
    [
     "Asociación ZALO",
     "discapacidad",
     "Mesa de las Capacidades",
     "formación",
     "Transición a la Vida Adulta",
     "Guadaprint"
    ]
   ]
  },
  {
   "id": "29n-escrutinio-directo",
   "sec": "politica",
   "kicker": "Elecciones 29N",
   "iso": "2026-11-30",
   "hora": "01:38",
   "src": "Ministerio del Interior",
   "fuente_url": "https://resultados.29neleccionesgenerales.es/",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "Escrutinio del 29N: el PP gana en Alcalá, en la provincia de Sevilla y en España, con casi todo escrutado",
   "sub": "En Sevilla, con el 99,92 % de las mesas, PP y PSOE logran cuatro escaños cada uno, y VOX y ADELANTE ANDALUCÍA, dos; en España, el PP suma 132 diputados",
   "caption": "Voto al Congreso en Alcalá de Guadaíra, con el 100 % escrutado, y en la provincia de Sevilla, con el 99,92 %, en las generales del 29 de noviembre de 2026, según el escrutinio provisional del Ministerio del Interior.",
   "foto": "29n-escrutinio-directo-gfx-0135.jpg",
   "fotocredito": "Gráfico El Panadero",
   "encuadre": "contain",
   "claves": [
    "Con el 100 % de las mesas escrutadas en Alcalá de Guadaíra, el PP suma el 29,47 % de los votos al Congreso y el PSOE, el 25,92 %, según el Ministerio del Interior.",
    "En la provincia de Sevilla, con el 99,92 % escrutado, PP y PSOE logran cuatro de los 12 escaños cada uno, VOX dos y ADELANTE ANDALUCÍA dos.",
    "En Andalucía, con el 99,97 %, el PP suma 23 escaños, el PSOE 19, VOX 14 y ADELANTE ANDALUCÍA cuatro.",
    "En España, con el 99,98 % de las mesas, el PP logra 132 escaños, el PSOE 116 y VOX 52; son datos provisionales."
   ],
   "body": [
    "<i>Actualizado a las 01:38 con el 100 % escrutado en Alcalá, el 99,92 % en la provincia y el 99,98 % en España.</i>",
    "El PP es la candidatura más votada en Alcalá de Guadaíra al Congreso de los Diputados en las elecciones generales del domingo 29 de noviembre, con las 107 mesas escrutadas: suma 14.199 votos, el 29,47 % de los válidos, según el escrutinio provisional del Ministerio del Interior. El PSOE le sigue a 1.711 votos, con 12.488 y el 25,92 %.",
    "VOX logra en Alcalá el 18,84 % (9.079 votos); ADELANTE ANDALUCÍA, el 16,95 % (8.169); SALF, el 3,64 % (1.755), y FA, el 2,57 % (1.240). Han votado 48.723 personas, el 78,01 % del censo, frente al 66,01 % de 2023. El análisis del municipio está en <a href='#29n-resultados-alcala'>los resultados de Alcalá</a>.",
    "## Provincia de Sevilla",
    "En la circunscripción de Sevilla, que elige 12 diputados, el escrutinio llega al 99,92 % con datos de las 00.57. El PP logra el 31,92 % y cuatro escaños; el PSOE, el 28,79 % y cuatro; VOX, el 16,82 % y dos, y ADELANTE ANDALUCÍA, el 14,5 % y dos. En 2023, el PSOE obtuvo cinco escaños, el PP cuatro, SUMAR dos y VOX uno. La participación provincial es del 80,79 %. Al Senado, con el 98,24 % escrutado, los cuatro más votados son dos candidatos del PP y dos de SDP. El detalle está en <a href='#29n-resultados-provincia-sevilla'>los resultados de la provincia</a>.",
    "## Andalucía y España",
    "En Andalucía, con el 99,97 % escrutado, el PP logra el 34,41 % y 23 escaños; el PSOE, el 27,93 % y 19; VOX, el 19,92 % y 14, y ADELANTE ANDALUCÍA, el 10,61 % y cuatro (<a href='#29n-resultados-andalucia'>resultados de Andalucía</a>).",
    "En el conjunto de España, con el 99,98 % de las mesas y datos de las 01.33, el PP logra el 32,53 % y 132 escaños; el PSOE, el 28,87 % y 116, y VOX, el 16,1 % y 52. Ninguna candidatura alcanza la mayoría absoluta de 176. La participación es del 79,52 %, frente al 70,4 % de 2023. El reparto completo está en <a href='#29n-resultados-espana'>los resultados de España</a> y la participación de la jornada, en <a href='#29n-participacion-alcala'>la pieza de participación</a>.",
    "<span class='howto'><b>Dónde consultar el recuento.</b> El Ministerio del Interior publica el escrutinio provisional por municipio y por mesa en resultados.29neleccionesgenerales.es. Los resultados provisionales no son los oficiales: el escrutinio general lo hacen las juntas electorales a partir del miércoles siguiente a la votación.</span>"
   ],
   "seo": [
    "escrutinio-elecciones-generales-29n-alcala-guadaira-directo",
    "Escrutinio del 29N en Alcalá de Guadaíra, en directo",
    "Escrutinio del 29N: el PP gana en Alcalá de Guadaíra con el 29,47 %, en la provincia de Sevilla y en España. Resultados con el recuento casi completo.",
    [
     "elecciones generales 29N",
     "escrutinio",
     "Alcalá de Guadaíra",
     "provincia de Sevilla",
     "Congreso de los Diputados",
     "Ministerio del Interior"
    ]
   ],
   "rel": [
    "29n-resultados-alcala",
    "29n-resultados-provincia-sevilla",
    "29n-resultados-andalucia",
    "29n-resultados-espana"
   ],
   "actualizada": "2026-11-30T01:38"
  },
  {
   "id": "alcala-29n-pp-primera-fuerza-municipios-sevilla",
   "sec": "politica",
   "kicker": "Elecciones 29N",
   "iso": "2026-11-30",
   "hora": "04:27",
   "src": "Ministerio del Interior",
   "fuente_url": "https://resultados.29neleccionesgenerales.es/",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "Alcalá es uno de los 16 municipios de Sevilla donde el PP releva al PSOE como lista más votada el 29N",
   "sub": "El PP gana ahora en 33 de los 106 municipios de la provincia, frente a 18 en 2023; entre los grandes, el cambio se da en siete, con Dos Hermanas y Utrera",
   "caption": "Número de municipios de la provincia de Sevilla en los que cada candidatura fue la más votada al Congreso en las generales de 2023 y en las del 29 de noviembre de 2026.",
   "fotocredito": "Gráfico El Panadero",
   "encuadre": "contain",
   "claves": [
    "El PP es la lista más votada al Congreso en 33 de los 106 municipios de la provincia de Sevilla en las generales del 29 de noviembre de 2026, frente a 18 en julio de 2023, según el escrutinio provisional del Ministerio del Interior.",
    "Alcalá de Guadaíra es uno de los 16 municipios donde el PP pasa por delante del PSOE; solo Dos Hermanas, de ellos, tiene más electores.",
    "Entre los 20 municipios de la provincia con 15.000 electores o más, el PSOE fue primero en 13 en 2023 y pierde ese puesto en siete: Alcalá, Dos Hermanas, Carmona, Lebrija, Utrera, El Viso del Alcor y Marchena.",
    "La participación en Alcalá sube 12 puntos, hasta el 78,01 %, y su distancia con la media provincial baja de 4,16 a 2,78 puntos."
   ],
   "body": [
    "Alcalá de Guadaíra es uno de los 16 municipios de la provincia de Sevilla en los que el PP ha pasado por delante del PSOE como lista más votada al Congreso en las elecciones generales del domingo 29 de noviembre de 2026, según el escrutinio provisional del Ministerio del Interior. Entre ellos, solo Dos Hermanas tiene más electores.",
    "En Alcalá, el PP obtiene 14.199 votos (29,47 %) y el PSOE, 12.488 (25,92 %), con 1.711 votos de diferencia. En julio de 2023 el orden era el contrario: PSOE, 13.955 votos (36,05 %), y PP, 11.797 (30,47 %). El resultado completo está en <a href='#29n-resultados-alcala'>la información de los resultados en Alcalá</a>.",
    "## El mapa de la provincia",
    "El PP es la candidatura más votada en 33 de los 106 municipios de la provincia, frente a 18 en 2023. El PSOE lo es en 72, frente a 84. SUMAR, que fue primera en cuatro municipios hace tres años, no se presenta en Sevilla en estas elecciones, y PODEMOS gana en uno, Marinaleda.",
    "En total, 21 municipios cambian de lista más votada respecto a 2023. En 16 el PSOE cede el primer puesto al PP. En los demás, el PSOE gana en tres donde ganó SUMAR (Pedrera, Badolatosa y Casariche) y en uno donde ganó el PP (Alanís), y PODEMOS, en Marinaleda.",
    "El cambio se concentra en las ciudades medias. De los 20 municipios con 15.000 electores o más, el PSOE fue primero en 13 en 2023 y conserva ese puesto en seis: Morón de la Frontera, Coria del Río, San Juan de Aznalfarache, Arahal, Camas y La Rinconada. En los otros siete pasa a ser primero el PP: Alcalá, Dos Hermanas, Carmona, Lebrija, Utrera, El Viso del Alcor y Marchena. El PP es ahora la lista más votada en 14 de los 20, el doble que en 2023.",
    "El porcentaje del PSOE en Alcalá, del 25,92 %, es el 14.º de esos 20 municipios. El de ADELANTE ANDALUCÍA, del 16,95 %, es el tercero más alto, por detrás de La Rinconada y Mairena del Aljarafe. VOX logra en Alcalá el 18,84 %, 3,36 puntos más que en 2023.",
    "## Participación",
    "En Alcalá han votado 48.723 de los 62.454 electores, el 78,01 %, 12 puntos más que en 2023. Entre los municipios grandes, solo Coria del Río, Dos Hermanas y El Viso del Alcor tienen una subida mayor. La distancia con la media provincial, del 80,79 % con el 99,96 % de las mesas escrutadas, baja de 4,16 puntos en 2023 a 2,78. Alcalá ha votado por debajo de la provincia en las cinco generales desde 2016, como contó El Panadero en <a href='#participacion-alcala-generales-secciones-guia-29n'>su análisis por secciones previo a la jornada</a>.",
    "Interior todavía no ha publicado los resultados de 2026 por sección censal, por lo que aún no se puede saber en qué barrios de Alcalá ha cambiado más el voto.",
    "<span class='howto'><b>De dónde salen los datos.</b> Escrutinio provisional del Congreso del Ministerio del Interior (resultados.29neleccionesgenerales.es), consultado el 30 de noviembre a las 4.20 para los 106 municipios de la provincia, con la comparación con julio de 2023 que publica la misma web. Todos están escrutados al 100 %, salvo Sevilla capital (99,89 %). «Lista más votada» se refiere al número de votos en cada municipio; los escaños se reparten en el conjunto de la provincia, como recoge <a href='#29n-resultados-provincia-sevilla'>la pieza de resultados provinciales</a>. Los datos por mesa llegarán a la web Infoelectoral de Interior.</span>"
   ],
   "seo": [
    "alcala-pp-lista-mas-votada-municipios-sevilla-29n",
    "29N: el PP gana en Alcalá y en 33 municipios de Sevilla",
    "Alcalá de Guadaíra es uno de los 16 municipios de Sevilla donde el PP supera al PSOE el 29N. El PP es primero en 33 de 106 municipios, frente a 18 en 2023.",
    [
     "elecciones generales 29N",
     "Alcalá de Guadaíra",
     "provincia de Sevilla",
     "PP",
     "PSOE",
     "ADELANTE ANDALUCÍA",
     "VOX",
     "Ministerio del Interior"
    ]
   ],
   "foto": "alcala-29n-pp-primera-fuerza-municipios-sevilla-gfx.jpg"
  },
  {
   "sec": "politica",
   "kicker": "Elecciones 29N",
   "iso": "2026-11-30",
   "hora": "01:38",
   "src": "Ministerio del Interior",
   "fuente_url": "https://resultados.29neleccionesgenerales.es/",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "fotocredito": "Gráfico El Panadero",
   "encuadre": "contain",
   "id": "29n-resultados-provincia-sevilla",
   "title": "PP y PSOE logran cuatro diputados cada uno por Sevilla en el 29N y VOX y ADELANTE ANDALUCÍA, dos",
   "sub": "Con el 99,92 % escrutado, el PSOE pierde un escaño respecto a 2023 y VOX gana uno; en el Senado, PP y SDP se reparten los cuatro puestos",
   "caption": "Porcentaje de voto y escaños al Congreso por candidatura en la circunscripción de Sevilla en las generales del 29 de noviembre de 2026, frente a las de julio de 2023, según el escrutinio provisional del Ministerio del Interior.",
   "foto": "29n-resultados-provincia-sevilla-gfx-0135.jpg",
   "claves": [
    "En la circunscripción de Sevilla, que elige 12 diputados, el PP logra el 31,92 % y cuatro escaños, y el PSOE, el 28,79 % y cuatro, con el 99,92 % de las mesas escrutadas, según el Ministerio del Interior.",
    "VOX obtiene el 16,82 % y dos escaños, uno más que en 2023, y ADELANTE ANDALUCÍA, el 14,5 % y dos.",
    "El PSOE, primero en 2023 con el 36,63 % y cinco escaños, pierde uno y pasa a segunda fuerza.",
    "Al Senado, con el 98,24 % escrutado, los cuatro más votados son dos candidatos del PP y dos de SDP (PSOE, IU y MS)."
   ],
   "body": [
    "El PP ha sido la candidatura más votada al Congreso en la provincia de Sevilla en las elecciones generales del domingo 29 de noviembre de 2026. Con el 99,92 % de las mesas escrutadas, suma 398.313 votos, el 31,92 % de los válidos, y cuatro de los 12 escaños de la circunscripción, según el escrutinio provisional del Ministerio del Interior.",
    "El PSOE obtiene 359.258 votos (28,79 %) y otros cuatro diputados, 39.055 votos por detrás. VOX logra 209.900 votos (16,82 %) y dos escaños, y ADELANTE ANDALUCÍA, 180.979 votos (14,5 %) y dos. FA, con el 3,04 %, y SALF, con el 2,6 %, se quedan sin representación. El dato es de las 00.57 y quedan por escrutar dos de las 2.625 mesas.",
    "## Un escaño menos para el PSOE y uno más para VOX",
    "En las generales del 23 de julio de 2023, el PSOE ganó en la provincia con el 36,63 % y cinco escaños; el PP fue segundo con el 33,37 % y cuatro; SUMAR logró el 14 % y dos, y VOX, el 13,32 % y uno. El PSOE pierde ahora un diputado y 27.255 votos. El PP mantiene sus cuatro escaños y suma 46.211 votos más, aunque baja 1,45 puntos. VOX gana un escaño y 69.378 votos. Los dos diputados que tuvo SUMAR van ahora a ADELANTE ANDALUCÍA, que en 2023 no se presentó en la provincia de Sevilla.",
    "La participación provincial es del 80,79 %, frente al 70,17 % de 2023: han votado 1.262.296 personas, 191.651 más. En <a href='#29n-resultados-alcala'>Alcalá de Guadaíra</a>, con el recuento completo, el PP es primero con el 29,47 % y el PSOE, segundo con el 25,92 %.",
    "## Senado",
    "El escrutinio del Senado en Sevilla llega al 98,24 % de las mesas con datos de las 01.34. Los cuatro candidatos más votados son Juan Manuel Ávila Gutiérrez (PP), con 493.298 votos; María Teresa Astolfi González-Mogena (PP), con 483.901; Rosario Andújar Torrejón (SDP, la candidatura de PSOE, IU y MS), con 397.671, y Antonio Gutiérrez Limones (SDP), con 384.938. La quinta es Eva Patricia Bueno Campanario (SDP), con 377.440, 7.498 votos por detrás del cuarto. Interior todavía no ha marcado a los cuatro como electos.",
    "El reparto en Andalucía está en <a href='#29n-resultados-andalucia'>los resultados andaluces</a> y la evolución de la noche, en <a href='#29n-escrutinio-directo'>el escrutinio en directo</a>.",
    "<span class='howto'><b>Resultados provisionales.</b> Son los datos que el Ministerio del Interior publica la noche electoral en resultados.29neleccionesgenerales.es. No incluyen el voto de los residentes en el extranjero. Los resultados oficiales salen del escrutinio general que hacen las juntas electorales a partir del miércoles siguiente a la votación.</span>"
   ],
   "seo": [
    "resultados-elecciones-generales-29n-provincia-sevilla-escanos",
    "Resultados del 29N en Sevilla: PP y PSOE, 4 escaños",
    "PP y PSOE logran cuatro diputados cada uno por Sevilla en las generales del 29N, VOX y ADELANTE ANDALUCÍA dos. Resultados del Congreso y el Senado.",
    [
     "elecciones generales 29N",
     "provincia de Sevilla",
     "resultados electorales",
     "Congreso de los Diputados",
     "Senado",
     "PP",
     "PSOE",
     "VOX"
    ]
   ],
   "rel": [
    "29n-escrutinio-directo",
    "29n-resultados-alcala",
    "29n-resultados-andalucia"
   ]
  },
  {
   "sec": "politica",
   "kicker": "Elecciones 29N",
   "iso": "2026-11-30",
   "hora": "01:38",
   "src": "Ministerio del Interior",
   "fuente_url": "https://resultados.29neleccionesgenerales.es/",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "fotocredito": "Gráfico El Panadero",
   "encuadre": "contain",
   "id": "29n-resultados-andalucia",
   "title": "El PP gana en Andalucía las generales del 29N con 23 escaños y VOX sube de nueve a 14",
   "sub": "Con el 99,97 % escrutado, el PSOE logra 19 diputados andaluces, dos menos que en 2023, y ADELANTE ANDALUCÍA entra con cuatro",
   "caption": "Porcentaje de voto y escaños al Congreso por candidatura en Andalucía en las generales del 29 de noviembre de 2026, frente a las de julio de 2023, según el escrutinio provisional del Ministerio del Interior.",
   "foto": "29n-resultados-andalucia-gfx-0135.jpg",
   "claves": [
    "El PP es la candidatura más votada al Congreso en Andalucía en las generales del 29 de noviembre de 2026, con el 34,41 % y 23 de los 61 escaños andaluces, con el 99,97 % escrutado.",
    "El PSOE logra el 27,93 % y 19 escaños; VOX, el 19,92 % y 14, y ADELANTE ANDALUCÍA, el 10,61 % y cuatro.",
    "En 2023, el PP sumó 25 escaños andaluces, el PSOE 21, VOX nueve y SUMAR seis.",
    "La participación en Andalucía es del 78,9 %, frente al 68,99 % de 2023."
   ],
   "body": [
    "El PP ha sido la candidatura más votada al Congreso en Andalucía en las elecciones generales del domingo 29 de noviembre de 2026. Con el 99,97 % de las mesas escrutadas, suma 1.754.144 votos, el 34,41 %, y 23 de los 61 diputados que eligen las ocho provincias, según el escrutinio provisional del Ministerio del Interior, con datos de las 01.33.",
    "El PSOE obtiene 1.424.028 votos (27,93 %) y 19 escaños. VOX logra 1.015.486 votos (19,92 %) y 14 diputados, y ADELANTE ANDALUCÍA, 541.304 votos (10,61 %) y cuatro. FA (2,51 %) y SALF (2,41 %) no obtienen escaño en la comunidad.",
    "## Cambios respecto a 2023",
    "En las generales del 23 de julio de 2023, el PP sumó en Andalucía el 36,44 % y 25 escaños; el PSOE, el 33,48 % y 21; VOX, el 15,33 % y nueve, y SUMAR, el 11,95 % y seis. El PP pierde ahora dos diputados aunque gana 165.965 votos; el PSOE pierde dos escaños y 35.236 votos, y VOX gana cinco escaños y 347.207 votos. ADELANTE ANDALUCÍA, que en 2023 solo logró el 0,2 % en la comunidad, consigue cuatro diputados.",
    "Han votado 5.153.823 andaluces, el 78,9 % del censo, frente al 68,99 % de 2023. En la <a href='#29n-resultados-provincia-sevilla'>provincia de Sevilla</a>, PP y PSOE logran cuatro escaños cada uno, y VOX y ADELANTE ANDALUCÍA, dos. El reparto nacional está en <a href='#29n-resultados-espana'>los resultados de España</a> y la evolución de la noche, en <a href='#29n-escrutinio-directo'>el escrutinio en directo</a>.",
    "<span class='howto'><b>Resultados provisionales.</b> Son los datos que el Ministerio del Interior publica la noche electoral en resultados.29neleccionesgenerales.es. No incluyen el voto de los residentes en el extranjero. Los resultados oficiales salen del escrutinio general que hacen las juntas electorales a partir del miércoles siguiente a la votación.</span>"
   ],
   "seo": [
    "resultados-elecciones-generales-29n-andalucia-escanos",
    "Resultados del 29N en Andalucía: el PP logra 23 escaños",
    "El PP gana en Andalucía las generales del 29N con 23 escaños, el PSOE logra 19, VOX 14 y ADELANTE ANDALUCÍA cuatro, con el 99,97 % escrutado.",
    [
     "elecciones generales 29N",
     "Andalucía",
     "resultados electorales",
     "Congreso de los Diputados",
     "PP",
     "PSOE",
     "VOX",
     "ADELANTE ANDALUCÍA"
    ]
   ],
   "rel": [
    "29n-escrutinio-directo",
    "29n-resultados-provincia-sevilla",
    "29n-resultados-espana"
   ]
  },
  {
   "sec": "politica",
   "kicker": "Elecciones 29N",
   "iso": "2026-11-30",
   "hora": "01:38",
   "src": "Ministerio del Interior",
   "fuente_url": "https://resultados.29neleccionesgenerales.es/",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "fotocredito": "Gráfico El Panadero",
   "encuadre": "contain",
   "id": "29n-resultados-espana",
   "title": "El PP gana las generales del 29N con 132 escaños, el PSOE logra 116 y VOX, 52",
   "sub": "Con el 99,98 % escrutado, ninguna candidatura llega a la mayoría absoluta de 176 diputados; la participación sube al 79,52 %",
   "caption": "Escaños del Congreso por candidatura en las generales del 29 de noviembre de 2026, frente a las de julio de 2023, según el escrutinio provisional del Ministerio del Interior.",
   "foto": "29n-resultados-espana-gfx-0135.jpg",
   "claves": [
    "El PP es la candidatura más votada en las generales del 29 de noviembre de 2026, con el 32,53 % y 132 escaños, con el 99,98 % escrutado, según el Ministerio del Interior.",
    "El PSOE logra el 28,87 % y 116 diputados, y VOX, el 16,1 % y 52.",
    "Ninguna candidatura alcanza la mayoría absoluta del Congreso, fijada en 176 de 350 escaños.",
    "La participación es del 79,52 %, frente al 70,4 % de 2023."
   ],
   "body": [
    "El PP ha sido la candidatura más votada en las elecciones generales del domingo 29 de noviembre de 2026. Con el 99,98 % de las mesas escrutadas, suma 9.202.033 votos, el 32,53 %, y 132 de los 350 escaños del Congreso, según el escrutinio provisional del Ministerio del Interior, con datos de las 01.33. Ninguna candidatura alcanza la mayoría absoluta, de 176.",
    "El PSOE obtiene 8.167.284 votos (28,87 %) y 116 diputados, y VOX, 4.554.310 votos (16,1 %) y 52. Les siguen ERC, con 11 escaños; FA, con 10; EH BILDU, con siete; JxCat, con cinco; ADELANTE ANDALUCÍA, con cuatro; COMPROMIS-EUPV-PODEM-ERPV, BNG y EAJ-PNV, con tres cada una, y CCa-1ºCAN y UPN-PP, con dos cada una. SALF, con el 1,63 %, no obtiene escaño.",
    "## Cambios respecto a 2023",
    "En las generales del 23 de julio de 2023, el PP obtuvo 136 escaños; el PSOE, 122; VOX, 33; SUMAR, 31; ERC y JxCAT - JUNTS, siete cada una; EH Bildu, seis, y EAJ-PNV, cinco. El PP pierde ahora cuatro diputados aunque suma 1.110.193 votos más; el PSOE pierde seis y gana 406.314 votos, y VOX gana 19 escaños y 1.520.566 votos. ERC pasa de siete a 11, BNG de uno a tres, EAJ-PNV de cinco a tres y JxCat de siete a cinco.",
    "Han votado 28.588.605 personas, el 79,52 % del censo, frente al 70,4 % de 2023. Los pactos posibles se siguen en <a href='#29n-pactos-directo'>las cuentas de la investidura</a>. Los resultados de <a href='#29n-resultados-andalucia'>Andalucía</a>, de <a href='#29n-resultados-provincia-sevilla'>la provincia de Sevilla</a> y de <a href='#29n-resultados-alcala'>Alcalá de Guadaíra</a> están en sus piezas, y la evolución de la noche, en <a href='#29n-escrutinio-directo'>el escrutinio en directo</a>.",
    "<span class='howto'><b>Resultados provisionales.</b> Son los datos que el Ministerio del Interior publica la noche electoral en resultados.29neleccionesgenerales.es. No incluyen el voto de los residentes en el extranjero. Los resultados oficiales salen del escrutinio general que hacen las juntas electorales a partir del miércoles siguiente a la votación.</span>"
   ],
   "seo": [
    "resultados-elecciones-generales-29n-espana-escanos-congreso",
    "Resultados del 29N en España: PP 132, PSOE 116 y VOX 52",
    "El PP gana las generales del 29N con 132 escaños, el PSOE logra 116 y VOX 52, con el 99,98 % escrutado. Ningún partido llega a la mayoría absoluta.",
    [
     "elecciones generales 29N",
     "resultados electorales",
     "Congreso de los Diputados",
     "escaños",
     "PP",
     "PSOE",
     "VOX",
     "mayoría absoluta"
    ]
   ],
   "rel": [
    "29n-escrutinio-directo",
    "29n-resultados-andalucia",
    "29n-pactos-directo"
   ]
  },
  {
   "id": "29n-resultados-alcala",
   "sec": "politica",
   "kicker": "Elecciones 29N",
   "iso": "2026-11-30",
   "hora": "00:40",
   "src": "Ministerio del Interior",
   "fuente_url": "https://resultados.29neleccionesgenerales.es/",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "El PP gana las generales del 29N en Alcalá de Guadaíra con el 29,47 % y el PSOE pasa a segunda fuerza",
   "sub": "Con el 100 % escrutado, VOX es tercero con el 18,84 % y ADELANTE ANDALUCÍA, cuarta con el 16,95 %; la participación llega al 78,01 %, 12 puntos más que en 2023",
   "caption": "Porcentaje de voto al Congreso por candidatura en Alcalá de Guadaíra en las generales del 29 de noviembre de 2026, frente a las de julio de 2023, con el escrutinio provisional del Ministerio del Interior.",
   "foto": "29n-resultados-alcala-gfx-0040.jpg",
   "fotocredito": "Gráfico El Panadero",
   "encuadre": "contain",
   "claves": [
    "El PP es la candidatura más votada al Congreso en Alcalá de Guadaíra en las generales del 29 de noviembre de 2026, con 14.199 votos (29,47 %) y el 100 % de las mesas escrutadas, según el Ministerio del Interior.",
    "El PSOE, primero en julio de 2023 con el 36,05 %, queda segundo con 12.488 votos (25,92 %), 1.711 menos que el PP.",
    "VOX sube del 15,48 % al 18,84 % y ADELANTE ANDALUCÍA, que no se presentó en la provincia de Sevilla en 2023, logra el 16,95 %.",
    "La participación es del 78,01 %, frente al 66,01 % de 2023: votan 48.723 personas, 9.400 más."
   ],
   "body": [
    "El PP ha sido la candidatura más votada al Congreso de los Diputados en Alcalá de Guadaíra en las elecciones generales del domingo 29 de noviembre de 2026. Con las 107 mesas escrutadas, suma 14.199 votos, el 29,47 % de los válidos, según el escrutinio provisional del Ministerio del Interior. El PSOE queda segundo con 12.488 votos.",
    "La diferencia entre las dos primeras candidaturas es de 1.711 votos. El PSOE obtiene el 25,92 %; VOX es tercero con 9.079 votos (18,84 %), y ADELANTE ANDALUCÍA, cuarta con 8.169 (16,95 %). Les siguen SALF, con 1.755 votos (3,64 %); FA, con 1.240 (2,57 %), y PACMA, con 305 (0,63 %). El resto de candidaturas no llega al 0,5 %.",
    "## Cambio en el primer puesto respecto a 2023",
    "En las generales del 23 de julio de 2023, el PSOE fue primero en Alcalá con 13.955 votos (36,05 %); el PP, segundo con 11.797 (30,47 %); VOX, tercero con 5.995 (15,48 %), y SUMAR, cuarto con 5.563 (14,37 %). PP y PSOE intercambian ahora las dos primeras posiciones, y el cuarto puesto, que entonces ocupó SUMAR, es para ADELANTE ANDALUCÍA, que en 2023 no concurrió en la provincia de Sevilla.",
    "El PP gana 2.402 votos respecto a 2023, aunque su porcentaje baja un punto por el aumento de la participación. El PSOE pierde 1.467 votos y 10,13 puntos. VOX suma 3.084 votos más y sube 3,36 puntos. El PSOE había sido el partido más votado en el municipio en las cuatro generales celebradas entre 2016 y 2023, según <a href='#alcala-generales-secciones-2016-2023'>el análisis por secciones de El Panadero</a> con datos de Interior.",
    "Han votado 48.723 personas de un censo de 62.454, el 78,01 %, frente al 66,01 % de 2023, cuando votaron 39.323. Hubo 611 votos en blanco y 547 nulos. La participación de Alcalá queda 2,76 puntos por debajo de la provincial, del 80,77 % con el 99,65 % escrutado. La evolución de la jornada está en <a href='#29n-participacion-alcala'>la pieza de participación</a>.",
    "## Dos Hermanas y Utrera",
    "El PP también es primero en los municipios cercanos. En Dos Hermanas, con el 98,4 % escrutado, logra el 30 %, frente al 26,64 % del PSOE, el 18,61 % de VOX y el 16,45 % de ADELANTE ANDALUCÍA. En Utrera, con el recuento completo, el PP suma el 30,7 %; el PSOE, el 26,59 %; VOX, el 21,13 %, y ADELANTE ANDALUCÍA, el 13,69 %. En 2023, el PSOE ganó en los dos municipios, con el 36,97 % y el 36,11 %.",
    "En la circunscripción de Sevilla, con el 99,65 % escrutado, PP y PSOE logran cuatro escaños cada uno, y VOX y ADELANTE ANDALUCÍA, dos. El recuento provincial y nacional se sigue en <a href='#29n-escrutinio-directo'>el escrutinio en directo</a>.",
    "<span class='howto'><b>Resultados provisionales.</b> Son los datos que el Ministerio del Interior publica la noche electoral en resultados.29neleccionesgenerales.es, consultables por municipio y por mesa. No incluyen el voto de los residentes en el extranjero. Los resultados oficiales salen del escrutinio general que hacen las juntas electorales a partir del miércoles siguiente a la votación.</span>"
   ],
   "seo": [
    "resultados-elecciones-generales-29n-alcala-guadaira",
    "Resultados del 29N en Alcalá: el PP gana con el 29,47 %",
    "El PP gana las generales del 29N en Alcalá de Guadaíra con el 29,47 % y el PSOE es segundo con el 25,92 %, con el 100 % escrutado. Comparación con 2023.",
    [
     "elecciones generales 29N",
     "resultados electorales",
     "Alcalá de Guadaíra",
     "PP",
     "PSOE",
     "VOX",
     "ADELANTE ANDALUCÍA",
     "Ministerio del Interior"
    ]
   ],
   "rel": [
    "29n-escrutinio-directo",
    "29n-participacion-alcala",
    "alcala-generales-secciones-2016-2023"
   ],
   "actualizada": "2026-11-30T00:40"
  },
  {
   "id": "29n-participacion-alcala",
   "sec": "politica",
   "kicker": "Elecciones 29N",
   "iso": "2026-11-29",
   "hora": "00:40",
   "src": "Ministerio del Interior",
   "fuente_url": "https://resultados.29neleccionesgenerales.es/",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "La participación en Alcalá de Guadaíra en las generales del 29N es del 78,01 %, 12 puntos más que en 2023",
   "sub": "Con el escrutinio provisional completo votan 48.723 alcalareños; la provincia de Sevilla llega al 80,77 % y España, al 79,52 %, con el recuento casi terminado",
   "caption": "Participación en el escrutinio provisional y a las 18.00 en Alcalá de Guadaíra, la provincia de Sevilla, Andalucía y España en las generales del 29 de noviembre de 2026, frente a 2023.",
   "foto": "29n-participacion-alcala-gfx-0040.jpg",
   "fotocredito": "Gráfico El Panadero",
   "encuadre": "contain",
   "claves": [
    "Con el 100 % de las mesas escrutadas en Alcalá de Guadaíra, la participación en las generales del 29 de noviembre de 2026 es del 78,01 %, según el escrutinio provisional del Ministerio del Interior.",
    "En la noche electoral de 2023, el escrutinio provisional dio en Alcalá una participación del 66,01 %, 12 puntos menos; han votado 48.723 personas, 9.400 más.",
    "En la provincia de Sevilla, con el 99,65 % escrutado, vota el 80,77 % (el 70,17 % en 2023); en Andalucía, el 78,9 % (68,99 %), y en España, el 79,52 % (70,4 %).",
    "A las 18.00 había votado en Alcalá el 67,12 % del censo, 15,54 puntos más que a la misma hora de 2023."
   ],
   "body": [
    "<i>Actualizado a las 00:40 con el 100 % escrutado en Alcalá.</i>",
    "La participación en las elecciones generales del domingo 29 de noviembre de 2026 en Alcalá de Guadaíra ha sido del 78,01 %, con las 107 mesas escrutadas, según el escrutinio provisional del Ministerio del Interior. Han votado 48.723 de los 62.454 electores del censo; la abstención es del 21,98 %.",
    "El dato supera en 12 puntos al del escrutinio provisional de las generales del 23 de julio de 2023, cuando la participación en Alcalá fue del 66,01 % y votaron 39.323 personas, 9.400 menos que ahora. En la provincia de Sevilla, con el 99,65 % escrutado, la participación es del 80,77 %, frente al 70,17 % de 2023. Alcalá queda 2,76 puntos por debajo del dato provincial.",
    "En Andalucía, con el 99,68 % de las mesas, vota el 78,9 % (el 68,99 % en 2023), y en España, con el 99,77 %, el 79,52 % (el 70,4 %). Entre los municipios cercanos, en Dos Hermanas, con el 98,4 % escrutado, la participación es del 80,95 % (68,68 % en 2023), y en Utrera, con el recuento completo, del 77,74 % (65,94 %).",
    "## Los avances de la jornada",
    "El 67,12 % de los electores de Alcalá de Guadaíra había votado a las 18.00 de este domingo 29 de noviembre en las elecciones generales, según el segundo avance de participación del Ministerio del Interior. Son 41.921 votantes de un censo de 62.454 y 15,54 puntos más que a la misma hora de las generales del 23 de julio de 2023, cuando la participación era del 51,58 %.",
    "En el primer avance, a las 14.00, había votado en Alcalá el 44,81 % del censo, 27.986 personas, frente al 42,26 % de la misma hora de 2023. Entre las 14.00 y las 18.00 votaron en el municipio 13.935 electores más. Los dos avances recogen las 107 mesas de Alcalá.",
    "## Alcalá, por debajo de la provincia",
    "En la provincia de Sevilla votaba a las 18.00 el 69,18 % del censo, 1.081.562 electores, frente al 53,33 % de la misma hora de 2023, ya con las 2.625 mesas contabilizadas. Alcalá queda 2,06 puntos por debajo de la media provincial. El municipio también votó menos que la provincia en <a href='#participacion-alcala-generales-secciones-guia-29n'>las cuatro generales celebradas entre 2016 y 2023</a>.",
    "Entre los municipios cercanos de tamaño similar, Dos Hermanas alcanzaba a las 18.00 el 68,88 %, 16,2 puntos más que en 2023, y Utrera, el 67,32 %, 15,34 puntos más.",
    "En Andalucía la participación a las 18.00 era del 66,82 %, 4.365.775 votantes, frente al 53,18 % de 2023, y en el conjunto de España, del 68,15 %, frente al 53,13 %, con 24.503.423 votantes. Ambos datos recogen ya el 100 % de las mesas. A las 14.00 había votado el 45,12 % en la provincia (42,77 % en 2023), el 44,09 % en Andalucía (42,05 %) y el 45,73 % en España (40,48 %).",
    "Los datos de esta noche no incluyen el voto de los residentes en el extranjero, que se suma en el escrutinio general. El reparto de votos está en <a href='#29n-resultados-alcala'>los resultados de Alcalá</a> y en <a href='#29n-escrutinio-directo'>el escrutinio en directo</a>.",
    "<span class='howto'><b>Dónde consultar los datos.</b> El Ministerio del Interior publica la participación y los resultados provisionales, mesa a mesa y por municipio, en resultados.29neleccionesgenerales.es. Los resultados provisionales no son los oficiales: el escrutinio general lo hacen las juntas electorales a partir del miércoles siguiente a la votación.</span>"
   ],
   "seo": [
    "participacion-alcala-guadaira-18-horas-elecciones-29n",
    "Participación en Alcalá el 29N: 78,01 %",
    "La participación en Alcalá de Guadaíra en las generales del 29N es del 78,01 % con el 100 % escrutado, 12 puntos más que el 66,01 % de 2023.",
    [
     "elecciones generales 29N",
     "participación electoral",
     "Alcalá de Guadaíra",
     "provincia de Sevilla",
     "Ministerio del Interior",
     "Dos Hermanas",
     "Utrera"
    ]
   ],
   "actualizada": "2026-11-30T00:40"
  },
  {
   "id": "29n-directo-espana",
   "sec": "politica",
   "kicker": "Elecciones 29N",
   "iso": "2026-11-29",
   "hora": "20:48",
   "src": "Ministerio del Interior",
   "fuente_url": "https://resultados.29neleccionesgenerales.es/",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "Resultados de las elecciones generales del 29N en España, en directo",
   "sub": "Votos y escaños del Congreso y participación con el escrutinio provisional del Ministerio del Interior, actualizado cada pocos minutos",
   "caption": "Mesas electorales durante la jornada de votación del 29 de noviembre.",
   "foto": "mesas-electorales-29n-tv.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "Interior difunde desde las 21:00 el escrutinio provisional del Congreso; esta página se actualiza con cada envío.",
    "A las 18:00 había votado el 68,15 % del censo, frente al 53,13 % a la misma hora en julio de 2023.",
    "La mayoría absoluta del Congreso está en 176 escaños.",
    "Los gráficos comparan el reparto de escaños con el de las generales de julio de 2023."
   ],
   "body": [
    "El Ministerio del Interior difunde desde las 21:00 el escrutinio provisional de las elecciones generales de este domingo 29 de noviembre. El Panadero sigue en esta página, en directo, el recuento de votos y escaños del Congreso, la participación y la comparación con 2023, con los datos oficiales que Interior publica en su web de resultados. Las cifras se actualizan solas.",
    "## Participación más alta que en 2023",
    "Las sumas de escaños para una investidura se siguen en <a href='#29n-pactos-directo'>¿Quién suma 176?</a>, que se recalcula con cada avance del escrutinio.",
    "A las 18:00 había votado el 68,15 % de los 35.953.542 electores residentes, frente al 53,13 % a la misma hora en las generales del 23 de julio de 2023. A las 14:00 la participación era del 45,73 %, 5,25 puntos más que entonces.",
    "## Cómo leer el escrutinio",
    "Los datos de esta noche son provisionales. Los transmiten las mesas al terminar el recuento y no incluyen el voto de los residentes en el extranjero, que se suma el miércoles en el escrutinio general. Los resultados oficiales los proclama la Junta Electoral de cada provincia. El reparto de escaños cambia a medida que avanzan las mesas contadas. La participación en Alcalá de Guadaíra se sigue en <a href='#29n-participacion-alcala'>la pieza de participación de El Panadero</a>, y los resultados del municipio también aparecen al final de esta página."
   ],
   "seo": [
    "resultados-elecciones-generales-29n-espana-directo",
    "Resultados de las elecciones generales del 29N, en directo",
    "Escrutinio del Congreso en directo: votos y escaños por partido, participación y comparación con 2023, con los datos oficiales del Ministerio del Interior.",
    [
     "elecciones generales",
     "29N",
     "resultados",
     "escrutinio",
     "Congreso",
     "Ministerio del Interior",
     "sondeo"
    ]
   ]
  },
  {
   "id": "29n-pactos-directo",
   "sec": "politica",
   "kicker": "Elecciones 29N",
   "iso": "2026-11-29",
   "hora": "20:55",
   "src": "Ministerio del Interior",
   "fuente_url": "https://resultados.29neleccionesgenerales.es/",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "¿Quién suma 176? Las cuentas de escaños para la investidura, en directo",
   "sub": "Las sumas de escaños de los partidos en el Congreso, recalculadas con cada avance del escrutinio del Ministerio del Interior, y una calculadora para hacer las propias",
   "caption": "Sumas de escaños en el Congreso tras las elecciones generales del 29 de noviembre.",
   "foto": "29n-pactos-directo-gfx.jpg",
   "fotocredito": "Gráfico El Panadero",
   "encuadre": "contain",
   "claves": [
    "La mayoría absoluta del Congreso está en 176 de los 350 diputados.",
    "Esta página suma en directo los escaños del escrutinio provisional del Ministerio del Interior.",
    "Las sumas son aritméticas: no indican acuerdos entre partidos ni el sentido de su voto.",
    "Un candidato puede ser investido en segunda votación con más síes que noes, sin llegar a 176."
   ],
   "body": [
    "El reparto de los 350 escaños del Congreso decide quién puede formar Gobierno tras las elecciones generales de este domingo 29 de noviembre. El Panadero recalcula en esta página, con cada avance del escrutinio provisional del Ministerio del Interior, las sumas de escaños de distintas combinaciones de partidos y las compara con la mayoría absoluta, fijada en 176 diputados.",
    "Las combinaciones que aparecen agrupan a partidos por cercanía ideológica o por su voto en investiduras anteriores, y también la suma de los dos partidos con más escaños. Son cuentas, no pronósticos: que una suma llegue a 176 no significa que esos partidos vayan a ponerse de acuerdo. La calculadora permite marcar cualquier otra combinación.",
    "## Con el escrutinio provisional",
    "Las cifras son las del reparto provisional de escaños que difunde el Ministerio del Interior y cambian a medida que avanzan las mesas contadas. No incluyen el voto de los residentes en el extranjero, que se suma el miércoles en el escrutinio general y puede mover algún escaño.",
    "## Cómo se elige al presidente",
    "Tras la constitución de las Cortes, el Rey propone un candidato después de consultar a los grupos. Según el artículo 99 de la Constitución, en la primera votación necesita la mayoría absoluta del Congreso, 176 votos. Si no la consigue, 48 horas después basta la mayoría simple: más votos a favor que en contra. Por eso las abstenciones cuentan. Si en dos meses desde la primera votación ningún candidato obtiene la confianza de la Cámara, se disuelven las Cortes y se convocan nuevas elecciones.",
    "Los resultados completos del recuento están en <a href='#29n-directo-espana'>el directo de las elecciones generales en España</a>."
   ],
   "seo": [
    "pactos-investidura-29n-sumas-escanos-directo",
    "¿Quién suma 176? Pactos y escaños del 29N, en directo",
    "Sumas de escaños de los partidos en el Congreso tras el 29N, en directo con el escrutinio de Interior, y calculadora para comprobar quién llega a la mayoría absoluta.",
    [
     "elecciones generales",
     "29N",
     "pactos",
     "investidura",
     "mayoría absoluta",
     "Congreso",
     "escaños"
    ]
   ]
  },
  {
   "id": "el-juana-gana-33-concurso-nacional-cante-flamenco-pena-solea",
   "sec": "cultura",
   "kicker": "Flamenco",
   "iso": "2026-11-29",
   "hora": "21:54",
   "src": "Ayuntamiento de Alcalá de Guadaíra (Facebook)",
   "fuente_url": "https://www.facebook.com/1605699894935684/posts/1620212886817718",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "El sevillano Juan Ruiz «El Juana» gana el 33.º Concurso Nacional de Cante Flamenco de la Peña Soleá",
   "sub": "Se impuso en la final del sábado 28 a otros cuatro cantaores, entre ellos el alcalareño Diego Benítez; La Debla y Pedro Cortés completan el cuadro de honor",
   "caption": "Los premiados del 33.º Concurso Nacional de Cante Flamenco, con sus cuadros, en el escenario de la Peña Flamenca Soleá de Alcalá.",
   "foto": "juana-concurso-cante-solea-of.jpg",
   "fotocredito": "Facebook del Ayuntamiento de Alcalá de Guadaíra",
   "claves": [
    "Juan Ruiz «El Juana», de Sevilla, ganó el 33.º Concurso Nacional de Cante Flamenco de la Peña Flamenca Soleá de Alcalá de Guadaíra.",
    "La final se celebró el sábado 28 de noviembre en la sede de la peña, que organiza el certamen con la Delegación municipal de Cultura.",
    "Julia Moreno «La Debla» (premio Manolito el de María) y Pedro Cortés Cortés (premio Soleá de Alcalá) completan el cuadro de honor.",
    "Susana Romero (premio Excelentísimo Ayuntamiento) quedó segunda; Estéfano Molin «El Nani» ganó el premio Peña Flamenca y el alcalareño Diego Benítez, el segundo accésit."
   ],
   "body": [
    "El cantaor sevillano Juan Ruiz, «El Juana», ganó la noche del sábado 28 de noviembre el 33.º Concurso Nacional de Cante Flamenco de la Peña Flamenca Soleá de Alcalá de Guadaíra, según ha informado el Ayuntamiento en Facebook. La peña organiza el certamen con la Delegación municipal de Cultura.",
    "Por detrás del ganador, la gaditana Susana Romero logró el premio Excelentísimo Ayuntamiento, que la sitúa en segundo lugar; el onubense Estéfano Molin, «El Nani», se llevó el premio Peña Flamenca, y el alcalareño Diego Benítez obtuvo el segundo accésit de la noche. Más de 40 cantaores se inscribieron en el concurso y 40 pasaron por las sesiones de semifinales, que se celebraron durante un mes en la sede de la peña.",
    "Con su victoria en la final, El Juana se suma al cuadro de honor de esta edición, en el que ya figuraban los dos premios especiales que la peña había dado a conocer antes de la gala: la cantaora Julia Moreno, «La Debla», de Lopera (Jaén), con el premio Manolito el de María, y el gaditano de San Roque Pedro Cortés Cortés, con el premio Soleá de Alcalá. El Panadero adelantó esos dos nombres en la <a href='#pena-solea-gala-33-concurso-nacional-cante-diego-benitez'>previa de la gala</a>.",
    "## Cinco cantaores en la final",
    "El cartel de la final lo formaban cinco cantaores: el alicantino Iván Segura, «El Chaskío»; la gaditana de Vejer de la Frontera Susana Romero; el propio Juan Ruiz «El Juana»; el onubense Estéfano Molin, «El Nani», y el alcalareño Diego Benítez, único representante de la ciudad entre los finalistas. El Ayuntamiento no ha detallado la cuantía de los premios.",
    "El delegado municipal de Cultura, Christopher Rivas, describió la final como «una noche para el recuerdo» y sostuvo que el resultado reafirma «la tradición y la fuerza de Alcalá de Guadaíra como vértice de nuestro arte flamenco». Rivas felicitó a los cinco finalistas y agradeció el trabajo de la Peña Soleá.",
    "El delegado afirmó también que el apoyo municipal al flamenco no se limita a las aportaciones económicas y que incluye la difusión del cante y el respaldo a los nuevos talentos y a quienes trabajan por el flamenco en Alcalá.",
    "## La soleá de Alcalá, en el centro",
    "El concurso, con más de tres décadas de historia, se dedica a conservar y difundir el cante flamenco, con especial atención a la soleá de Alcalá, el estilo ligado a figuras locales como Joaquín el de la Paula y Manolito el de María, que da nombre a uno de los dos premios especiales.",
    "La peña combina el certamen con actividades de difusión. Este mes abrió su sede a <a href='#pena-solea-125-alumnos-institutos-dia-flamenco'>125 alumnos de tres institutos de Alcalá por el Día del Flamenco</a>.",
    "El delegado del Gobierno de la Junta de Andalucía en Sevilla, que asistió a la final, defendió en declaraciones a El Panadero el papel de las peñas: «Están los espectáculos, están los grandes eventos, pero lo que apega al territorio son las peñas», afirmó, y pidió fomentar que el público joven se acerque a ellas.",
    "<span class='howto'><b>33.º Concurso Nacional de Cante Flamenco.</b> Organizan: Peña Flamenca Soleá de Alcalá y Delegación de Cultura del Ayuntamiento. Final: sábado 28 de noviembre de 2026. Ganador: Juan Ruiz «El Juana» (Sevilla). Premio Manolito el de María: Julia Moreno «La Debla» (Lopera, Jaén). Premio Soleá de Alcalá: Pedro Cortés Cortés (San Roque, Cádiz).</span>"
   ],
   "seo": [
    "el-juana-gana-concurso-nacional-cante-flamenco-pena-solea-alcala",
    "«El Juana» gana el Concurso de Cante de la Peña Soleá",
    "El sevillano Juan Ruiz «El Juana» gana el 33.º Concurso Nacional de Cante Flamenco de la Peña Soleá de Alcalá de Guadaíra, con La Debla y Pedro Cortés.",
    [
     "Peña Flamenca Soleá",
     "Concurso Nacional de Cante Flamenco",
     "Juan Ruiz El Juana",
     "soleá de Alcalá",
     "Diego Benítez",
     "Christopher Rivas"
    ]
   ],
   "actualizada": "2026-11-30T21:58"
  },
  {
   "id": "campo-beatas-corona-reyes-magos-estrella-ilusion-2027",
   "sec": "cultura",
   "kicker": "Cabalgatas",
   "iso": "2026-11-29",
   "hora": "21:54",
   "src": "Ana Isabel Jiménez (Facebook)",
   "fuente_url": "https://www.facebook.com/1595493005932940/posts/1610015934480647",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "El Campo de las Beatas corona a Claudia Ruiz como Estrella de la Ilusión y a sus tres Reyes Magos de 2027",
   "sub": "Francisco Aguilera será Melchor; Francisco José Chamorro, Gaspar, y Francisco Yeray de Heras, Baltasar; el cartel de 2027 es obra de Paco Peña",
   "caption": "La Estrella de la Ilusión y los Reyes Magos del Campo de las Beatas para 2027, junto a representantes municipales, tras la coronación.",
   "foto": "beatas-reyes-estrella-2027-of.jpg",
   "fotocredito": "Facebook de Ana Isabel Jiménez",
   "claves": [
    "La Cabalgata del Campo de las Beatas, en Alcalá de Guadaíra, coronó el domingo 29 de noviembre a sus Reyes Magos y a su Estrella de la Ilusión para 2027.",
    "Claudia Ruiz Gómez será la Estrella de la Ilusión; Francisco Aguilera Sibianes, Melchor; Francisco José Chamorro Jiménez, Gaspar, y Francisco Yeray de Heras Martín, Baltasar.",
    "El cartel anunciador de la cabalgata de 2027, obra del alcalareño Paco Peña, se presentó en el mismo acto.",
    "La alcaldesa, Ana Isabel Jiménez, ha difundido los nombres en su perfil de Facebook."
   ],
   "body": [
    "La Cabalgata de Reyes Magos del Campo de las Beatas, en Alcalá de Guadaíra, coronó el domingo 29 de noviembre a quienes encarnarán a sus Reyes Magos y a su Estrella de la Ilusión en 2027. Los nombres los ha difundido la alcaldesa, Ana Isabel Jiménez, en su perfil de Facebook.",
    "La Estrella de la Ilusión será Claudia Ruiz Gómez. Francisco Aguilera Sibianes será el rey Melchor; Francisco José Chamorro Jiménez, Gaspar, y Francisco Yeray de Heras Martín, Baltasar.",
    "La coronación estaba prevista desde el mediodía en el restaurante Zambra, como <a href='#cabalgata-campo-beatas-coronacion-zambra-reyesilos-papeletas-beduinos'>anunció la organización la semana pasada</a>. Con ella, los cuatro protagonistas reciben las coronas que llevarán en el cortejo del barrio.",
    "En el mismo acto, celebrado en el restaurante Zambra, la asociación presentó el cartel anunciador de su cabalgata de 2027, obra del artista alcalareño Paco Peña. El primer teniente de alcaldesa, Jesús Mora, asistió a la coronación y destacó en declaraciones a El Panadero que la cabalgata del barrio «va creciendo» y «va ganando en asociados» y en popularidad.",
    "## Un costalero de la Esperanza, Baltasar",
    "La Hermandad Servita de Jesús Cautivo ha felicitado en sus redes a Francisco Yeray de Heras, al que presenta como hermano de la corporación y costalero del paso de Nuestra Señora de la Esperanza, por su designación como rey Baltasar.",
    "En su publicación, la alcaldesa sitúa el recorrido de la cabalgata del Campo de las Beatas en la mañana del 6 de enero. La asociación ya repartió en noviembre las <a href='#cabalgatas-beduinos-campo-beatas-almuerzo-coronacion-reyesilos'>papeletas de sitio para sus beduinos</a>.",
    "## Las cabalgatas de 2027",
    "El Campo de las Beatas es una de las cabalgatas de barrio de Alcalá, junto a la de Silos, ReyeSilos, que coronó a sus Reyes el 21 de noviembre y ya tiene <a href='#cartel-reyesilos-2027-eliseo-leon-rodriguez'>cartel para 2027</a>. El desfile principal de la ciudad, que organiza la Asociación de la Cabalgata de Reyes, ya cuenta también con <a href='#cartel-cabalgata-reyes-2027-mariano-fernandez-goncer'>su cartel, obra de Mariano Fernández Goncer</a>.",
    "<span class='howto'><b>Cabalgata del Campo de las Beatas 2027.</b> Estrella de la Ilusión: Claudia Ruiz Gómez. Melchor: Francisco Aguilera Sibianes. Gaspar: Francisco José Chamorro Jiménez. Baltasar: Francisco Yeray de Heras Martín. Salida: mañana del 6 de enero de 2027, según la alcaldesa; la organización no ha publicado todavía el recorrido.</span>"
   ],
   "seo": [
    "campo-beatas-reyes-magos-estrella-ilusion-2027",
    "Campo de las Beatas corona a sus Reyes Magos de 2027",
    "Claudia Ruiz será la Estrella de la Ilusión del Campo de las Beatas en 2027, con Francisco Aguilera, Francisco José Chamorro y Yeray de Heras como Reyes.",
    [
     "Cabalgata Campo de las Beatas",
     "Reyes Magos 2027",
     "Estrella de la Ilusión",
     "cabalgatas de Alcalá",
     "Hermandad del Cautivo"
    ]
   ],
   "actualizada": "2026-11-30T21:58"
  },
  {
   "id": "calendario-carnaval-alcala-2027-pregon-moreno-gandul-concurso-agrupaciones",
   "sec": "cultura",
   "kicker": "Carnaval",
   "iso": "2026-11-29",
   "hora": "21:54",
   "src": "Asociación Alcalareña de Carnaval (Facebook)",
   "fuente_url": "https://www.facebook.com/1611768100989737/posts/1626878436145370",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "El Carnaval de Alcalá 2027 empieza el 8 de enero y celebra su concurso del 28 de enero al 6 de febrero",
   "sub": "Juan Manuel Moreno Gandul dará el pregón el 16 de enero, día de la entrega de la Máscara de Oro; el Desfile de la Ilusión cierra el 13 de febrero",
   "caption": "Cartel con el calendario del Carnaval 2027 publicado por la Asociación Alcalareña de Carnaval.",
   "foto": "calendario-carnaval-2027-cartel-of.jpg",
   "fotocredito": "Facebook de la Asociación Alcalareña de Carnaval",
   "encuadre": "contain",
   "claves": [
    "La Asociación Alcalareña de Carnaval ha publicado el calendario del Carnaval de Alcalá de Guadaíra 2027, que empieza el viernes 8 de enero con la Merienda Cantera.",
    "El sábado 16 de enero se presenta el cartel, se entrega la Máscara de Oro a Carlos García «Pichón» y Juan Manuel Moreno Gandul pronuncia el pregón.",
    "El XXXIX Concurso de Agrupaciones se celebrará del jueves 28 de enero al sábado 6 de febrero.",
    "La Gran Fiesta del Hornazo será el domingo 7 de febrero y el Gran Desfile de la Ilusión, el sábado 13 de febrero."
   ],
   "body": [
    "La Asociación Alcalareña de Carnaval ha publicado en su perfil de Facebook el calendario del Carnaval de Alcalá de Guadaíra 2027, que comenzará el viernes 8 de enero y terminará el sábado 13 de febrero con el Gran Desfile de la Ilusión. El XXXIX Concurso de Agrupaciones se celebrará del 28 de enero al 6 de febrero.",
    "La asociación avisa de que algunos horarios están todavía por confirmar y que los publicará más adelante.",
    "## Pregón y Máscara de Oro, el 16 de enero",
    "El primer acto es la Merienda Cantera, el viernes 8 de enero a las 16.00. El sábado 16 de enero, a las 20.00, llega uno de los días centrales: la presentación del cartel, la entrega de la Máscara de Oro a Carlos García, «Pichón», y el pregón del Carnaval 2027, a cargo de Juan Manuel Moreno Gandul.",
    "La designación de Pichón como <a href='#mascara-oro-carnaval-2027-carlos-javier-garcia-pichon'>Máscara de Oro 2027</a> se conoció este fin de semana. La asociación le reconoce 40 años de trayectoria como autor de agrupaciones, desde que empezó en 1987 con «Los comecocos».",
    "El carnaval infantil ocupa el viernes 22 de enero, desde las 16.00, y el domingo 24 de enero, desde las 15.00, con la Gala Infantil, el Concurso del Cartel infantil y el pregón infantil, que darán Pablo y Carmen Fernández Chacón.",
    "## Concurso, Hornazo y desfile",
    "El domingo 24 de enero, a las 12.00, se sortea el orden de actuación del XXXIX Concurso de Agrupaciones, que se celebrará entre el jueves 28 de enero y el sábado 6 de febrero. El calendario no detalla todavía el lugar del concurso.",
    "Tras el concurso, el domingo 7 de febrero será la Gran Fiesta del Hornazo, y el sábado 13 de febrero el Gran Desfile de la Ilusión pondrá fin a la programación.",
    "<span class='howto'><b>Carnaval de Alcalá 2027.</b> Viernes 8 de enero, 16.00: Merienda Cantera. Sábado 16 de enero, 20.00: cartel, Máscara de Oro y pregón. Viernes 22 de enero (16.00) y domingo 24 de enero (15.00): Gala Infantil, Concurso del Cartel infantil y pregón infantil. Domingo 24 de enero, 12.00: sorteo del concurso. Del 28 de enero al 6 de febrero: XXXIX Concurso de Agrupaciones. Domingo 7 de febrero: Gran Fiesta del Hornazo. Sábado 13 de febrero: Gran Desfile de la Ilusión. Horarios pendientes de confirmar, según la asociación.</span>"
   ],
   "seo": [
    "calendario-carnaval-alcala-2027",
    "Calendario del Carnaval de Alcalá 2027: fechas y pregón",
    "El Carnaval de Alcalá de Guadaíra 2027 empieza el 8 de enero, su concurso de agrupaciones va del 28 de enero al 6 de febrero y el desfile es el 13.",
    [
     "Carnaval de Alcalá",
     "Asociación Alcalareña de Carnaval",
     "Concurso de Agrupaciones",
     "Máscara de Oro",
     "Juan Manuel Moreno Gandul",
     "Fiesta del Hornazo"
    ]
   ]
  },
  {
   "id": "zambomba-solidaria-te-naces-caseta-municipal-navidad-inclusiva",
   "sec": "alcala",
   "kicker": "Inclusión",
   "iso": "2026-11-29",
   "hora": "21:54",
   "src": "Ayuntamiento de Alcalá de Guadaíra (Facebook)",
   "fuente_url": "https://www.facebook.com/1605699894935684/posts/1620395683466105",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "Te-Naces celebra su II Zambomba Solidaria en la Caseta Municipal por «una Navidad más inclusiva»",
   "sub": "La asociación, que atiende a personas con discapacidad o diversidad funcional, reunió el sábado 28 a familias y artistas en el Recinto Ferial de San Juan",
   "caption": "Actuación musical en la II Zambomba Solidaria de Te-Naces en la Caseta Municipal del Recinto Ferial de San Juan.",
   "foto": "zambomba-solidaria-tenaces-of.jpg",
   "fotocredito": "Facebook del Ayuntamiento de Alcalá de Guadaíra",
   "claves": [
    "La Asociación Te-Naces celebró el sábado 28 de noviembre su II Zambomba Solidaria en la Caseta Municipal del Recinto Ferial de San Juan, en Alcalá de Guadaíra.",
    "El lema de esta edición fue «Juntos por una Navidad más inclusiva».",
    "Actuaron Juanmi Matalia, José Luis Ortiz Sánchez y la Zambomba «Al Compás del Guadaíra»."
   ],
   "body": [
    "La Asociación Te-Naces celebró en la tarde del sábado 28 de noviembre su II Zambomba Solidaria en la Caseta Municipal del Recinto Ferial de San Juan, en Alcalá de Guadaíra, con el lema «Juntos por una Navidad más inclusiva», según ha informado el Ayuntamiento en su perfil de Facebook.",
    "La cita combinó una jornada de convivencia con actuaciones musicales de Juanmi Matalia, José Luis Ortiz Sánchez y la Zambomba «Al Compás del Guadaíra». El Ayuntamiento no ha detallado cuántas personas asistieron ni a qué se destinará lo recaudado.",
    "## Apoyo terapéutico y ocio inclusivo",
    "Te-Naces es una entidad sin ánimo de lucro de Alcalá dedicada al apoyo terapéutico, la intervención psicoeducativa, el deporte y el ocio inclusivo para personas con discapacidad o diversidad funcional y sus familias.",
    "La asociación forma parte de la Mesa de las Capacidades, que agrupa a la Delegación municipal de Servicios Sociales y a once entidades de la ciudad y que <a href='#mesa-capacidades-diez-anos-gala'>celebró este mes sus diez años con una gala</a>.",
    "A la zambomba asistió la delegada municipal de Servicios Sociales, Rocío Bastida, con otros miembros del gobierno municipal. Bastida felicitó a la asociación por la iniciativa y destacó su trabajo con las personas con discapacidad: «Su compromiso, el acierto de todo lo que emprenden, su tenacidad, se reflejan en el bienestar de las personas y las familias a las que se dedican», afirmó.",
    "Es una de las zambombas navideñas que entidades y hermandades de Alcalá organizan estas semanas. El Dulce Nombre, por ejemplo, <a href='#dulce-nombre-zambomba-antonio-canales-20-diciembre-belen'>celebrará la suya el 20 de diciembre con Antonio Canales</a>.",
    "<span class='howto'><b>II Zambomba Solidaria de Te-Naces.</b> Sábado 28 de noviembre de 2026, por la tarde. Caseta Municipal del Recinto Ferial de San Juan. Lema: «Juntos por una Navidad más inclusiva». Organiza: Asociación Te-Naces, integrante de la Mesa de las Capacidades.</span>"
   ],
   "seo": [
    "zambomba-solidaria-te-naces-navidad-inclusiva",
    "II Zambomba Solidaria de Te-Naces en Alcalá",
    "La Asociación Te-Naces celebró su II Zambomba Solidaria en la Caseta Municipal del Recinto Ferial de San Juan de Alcalá por una Navidad más inclusiva.",
    [
     "Te-Naces",
     "zambomba solidaria",
     "Mesa de las Capacidades",
     "discapacidad",
     "Rocío Bastida",
     "Recinto Ferial de San Juan"
    ]
   ]
  },
  {
   "id": "poomsae-bronce-arturo-regadera-isabel-cubero-shiaolin-osbo-campeonato-andalucia",
   "sec": "deportes",
   "kicker": "Taekwondo",
   "iso": "2026-11-29",
   "hora": "21:54",
   "src": "Alcalá+Deporte",
   "fuente_url": "https://www.alcalamasdeporte.com/noticias/8451/arturo-regadera-e-isabel-maria-cubero-consiguen-el-bronce-en-el-campeonato-de-andalucia-de-poomsae",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "Arturo Regadera e Isabel María Cubero, bronce en el Campeonato de Andalucía de Poomsae",
   "sub": "Los dos deportistas del Club Shiaolin OsBo Do Sport subieron al podio en Alameda (Málaga); Alba María Pérez, lesionada, se quedó a décimas en la final júnior",
   "caption": "Los deportistas del Club Shiaolin OsBo Do Sport en el pabellón de Alameda, durante el Campeonato de Andalucía de Poomsae.",
   "foto": "poomsae-bronce-shiaolin-osbo-of.jpg",
   "fotocredito": "Alcalá+Deporte",
   "claves": [
    "Los alcalareños Arturo Regadera Pastor e Isabel María Cubero Sánchez ganaron la medalla de bronce en poomsae en el Campeonato de Andalucía disputado el 28 de noviembre en Alameda (Málaga).",
    "Los dos compiten con el Club Shiaolin OsBo Do Sport, de Alcalá de Guadaíra.",
    "Alba María Pérez Guardia llegó a la final júnior pese a estar lesionada y se quedó a décimas del podio."
   ],
   "body": [
    "Los taekwondistas alcalareños Arturo Regadera Pastor e Isabel María Cubero Sánchez, del Club Shiaolin OsBo Do Sport, ganaron la medalla de bronce en la modalidad de poomsae en el Campeonato de Andalucía de Poomsae, Freestyle y Adaptado, celebrado el sábado 28 de noviembre en Alameda (Málaga), según ha informado Alcalá+Deporte, el portal deportivo del Ayuntamiento.",
    "El club alcalareño llevó a la cita autonómica a una tercera deportista, Alba María Pérez Guardia, que competía en categoría júnior. Pérez superó la semifinal y se clasificó para la final pese a estar lesionada, y terminó a escasas décimas de las medallas.",
    "## Qué es el poomsae",
    "El poomsae es la modalidad técnica del taekwondo: el deportista no combate con un rival, sino que ejecuta una secuencia fija de movimientos de ataque y defensa ante un panel de jueces, que puntúa la precisión, el equilibrio, la potencia y la expresión. Por eso las diferencias entre los finalistas se miden en décimas.",
    "El campeonato, que en el calendario federativo figura como el de 2027, reunía en la misma cita las pruebas de poomsae tradicional, freestyle, que añade música y acrobacias, y la modalidad adaptada para deportistas con discapacidad.",
    "La Delegación de Deportes del Ayuntamiento ha felicitado a los tres deportistas y al club por sus resultados. Alcalá+Deporte no ha detallado el número de participantes en cada categoría ni la puntuación de los alcalareños.",
    "El bronce se suma a otros podios autonómicos de deportistas de Alcalá este otoño, como el de <a href='#alvaro-dominguez-mingorance-campeon-andalucia-motocross-85'>Álvaro Domínguez Mingorance, campeón de Andalucía de Motocross en 85 cc</a>, o los dos <a href='#magia-ecuestre-subcampeones-copa-andalucia-doma-clasica-paraolimpica'>subcampeonatos de La Magia Ecuestre en doma clásica paralímpica</a>.",
    "<span class='howto'><b>Campeonato de Andalucía de Poomsae, Freestyle y Adaptado.</b> Sábado 28 de noviembre de 2026, Alameda (Málaga). Bronce en poomsae: Arturo Regadera Pastor e Isabel María Cubero Sánchez. Finalista júnior: Alba María Pérez Guardia. Club: Shiaolin OsBo Do Sport (Alcalá de Guadaíra).</span>"
   ],
   "seo": [
    "poomsae-bronce-campeonato-andalucia-shiaolin-osbo-alcala",
    "Bronce andaluz en poomsae para dos taekwondistas de Alcalá",
    "Arturo Regadera e Isabel María Cubero, del Club Shiaolin OsBo Do Sport de Alcalá, ganan el bronce en el Campeonato de Andalucía de Poomsae en Alameda.",
    [
     "taekwondo",
     "poomsae",
     "Club Shiaolin OsBo Do Sport",
     "Campeonato de Andalucía",
     "Arturo Regadera",
     "Isabel María Cubero"
    ]
   ]
  },
  {
   "id": "belinda-campeona-andalucia-canicross-samuel-bronce-mushing-lopera",
   "sec": "deportes",
   "kicker": "Mushing",
   "iso": "2026-11-29",
   "hora": "21:54",
   "src": "Alcalá+Deporte",
   "fuente_url": "https://www.alcalamasdeporte.com/noticias/8454/belinda-campeona-de-andalucia-de-canicross-y-samuel-bronce-en-mushing-tierra",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "La alcalareña Belinda, campeona de Andalucía de canicross, y Samuel, bronce en mushing en Lopera",
   "sub": "Los dos deportistas, de la misma familia, subieron al podio el domingo 29 en el Campeonato de Andalucía de Mushing Tierra 2026",
   "caption": "Samuel y Belinda, con sus medallas y la bandera de Alcalá+Deporte, en el podio de Lopera.",
   "foto": "canicross-belinda-mushing-lopera-of.jpg",
   "fotocredito": "Alcalá+Deporte",
   "claves": [
    "La alcalareña Belinda se proclamó el domingo 29 de noviembre campeona de Andalucía de canicross en Lopera (Jaén).",
    "Samuel, con su perro Simba, fue tercero en la modalidad DS1.",
    "La prueba, el I Mushing «Entre Olivos», era el Campeonato de Andalucía de Mushing Tierra 2026 y la primera fase de la Copa de Andalucía 2026/27."
   ],
   "body": [
    "La deportista alcalareña Belinda se proclamó el domingo 29 de noviembre campeona de Andalucía de canicross, y Samuel, también de Alcalá de Guadaíra, logró el bronce en la modalidad DS1 junto a su perro Simba, en el Campeonato de Andalucía de Mushing Tierra 2026 celebrado en Lopera (Jaén), según ha informado Alcalá+Deporte.",
    "Los dos deportistas, de la misma familia según el portal deportivo municipal, compartieron podio en el I Mushing «Entre Olivos», disputado en el paraje de San Isidro de la localidad jiennense. Alcalá+Deporte no ha publicado sus apellidos ni el club con el que compiten.",
    "## Una prueba con doble valor",
    "La competición la organizaron la Federación Andaluza de Deportes de Invierno (FADI) y el Club Deportivo Córdoba Mushing Team. Era a la vez el Campeonato de Andalucía de Mushing Tierra de 2026 y la primera fase de la Copa de Andalucía de la temporada 2026/27.",
    "El mushing tierra es la versión sin nieve de las carreras con perros de trineo. En el canicross, el deportista corre unido a su perro por un arnés y una línea elástica. El DS1 es una modalidad de patinete tirado por un perro. En todas, la compenetración entre deportista y animal es decisiva.",
    "La Delegación de Deportes del Ayuntamiento de Alcalá ha felicitado a ambos por llevar el nombre de la ciudad a los podios andaluces. El portal no ha detallado tiempos ni el número de participantes en cada categoría.",
    "Este fin de semana han sumado también medallas autonómicas los taekwondistas del Club Shiaolin OsBo Do Sport, con <a href='#poomsae-bronce-arturo-regadera-isabel-cubero-shiaolin-osbo-campeonato-andalucia'>dos bronces en el Campeonato de Andalucía de Poomsae</a>.",
    "<span class='howto'><b>I Mushing «Entre Olivos».</b> Domingo 29 de noviembre de 2026, paraje de San Isidro, Lopera (Jaén). Campeonato de Andalucía de Mushing Tierra 2026 y 1.ª fase de la Copa de Andalucía 2026/27. Organizan: FADI y CD Córdoba Mushing Team. Alcalá: Belinda, oro en canicross; Samuel y Simba, bronce en DS1.</span>"
   ],
   "seo": [
    "belinda-campeona-andalucia-canicross-mushing-lopera",
    "Belinda, campeona andaluza de canicross desde Alcalá",
    "La alcalareña Belinda gana el Campeonato de Andalucía de canicross en Lopera y Samuel, con su perro Simba, logra el bronce en mushing tierra DS1.",
    [
     "canicross",
     "mushing tierra",
     "Campeonato de Andalucía",
     "Lopera",
     "Federación Andaluza de Deportes de Invierno",
     "deportistas de Alcalá"
    ]
   ]
  },
  {
   "id": "palomas-raza-hienipa-xvii-concurso-exposicion-ganadores",
   "sec": "deportes",
   "kicker": "Colombicultura",
   "iso": "2026-11-29",
   "hora": "21:54",
   "src": "Alcalá+Deporte",
   "fuente_url": "https://www.alcalamasdeporte.com/noticias/8452/alcala-de-guadaira-clausura-su-xvii-concurso-exposicion-local-de-palomas-de-raza",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "Juan José Puerto logra la nota más alta en el concurso de palomas de raza del CD Hienipa con 88,5 puntos",
   "sub": "El XVII Concurso-Exposición Local cerró el domingo 29 con premios en cinco razas: laudino sevillano, jienense, moroncelo, clase y gaditano",
   "caption": "Trofeos del Concurso-Exposición de Palomas de Raza de Alcalá de Guadaíra, ante las jaulas de la exposición.",
   "foto": "palomas-raza-hienipa-premios-of.jpg",
   "fotocredito": "Alcalá+Deporte",
   "claves": [
    "El Club Deportivo de Colombicultura Hienipa clausuró el domingo 29 de noviembre el XVII Concurso-Exposición Local de Palomas de Raza de Alcalá de Guadaíra.",
    "La puntuación más alta fue la de Juan José Puerto Fernández en gaditano, con 88,5 puntos; José Manuel Ceballos Mendoza ganó en laudino sevillano con 88.",
    "Compitieron ejemplares de cinco razas en las instalaciones de la avenida de Portugal, del 25 al 29 de noviembre."
   ],
   "body": [
    "El Club Deportivo de Colombicultura Hienipa clausuró el domingo 29 de noviembre el XVII Concurso-Exposición Local de Palomas de Raza de Alcalá de Guadaíra con la entrega de premios en cinco razas. La nota más alta fue la de Juan José Puerto Fernández, que ganó en gaditano con 88,5 puntos, según ha informado Alcalá+Deporte.",
    "El certamen se celebró del 25 al 29 de noviembre en las instalaciones de la avenida de Portugal, con la colaboración del Ayuntamiento y de la Federación Andaluza de Colombicultura. Participaron criadores de Alcalá, de municipios cercanos y de otras provincias. El Panadero publicó en su día la <a href='#concurso-exposicion-palomas-raza-hienipa-25-29-noviembre'>convocatoria del concurso</a>.",
    "## Ganadores por raza",
    "En laudino sevillano ganó José Manuel Ceballos Mendoza, con 88 puntos, por delante de Manuel García Morales (86,5); el tercer puesto fue también para Ceballos, con otro ejemplar (86). En jienense, el primero fue Santiago Blanco Giraldo (84,5), seguido de José Luis Zárate Durán (84) y José Michael Ramírez Jiménez (83,5).",
    "En moroncelo se impuso Francisco Javier Acevedo Cabezas (87,5), con Antonio Benítez Díaz segundo (86,75) y Acevedo de nuevo tercero (86). En la raza clase ganó Carmen González Sánchez (86,5), por delante de Laura Díaz Moreno (85,25), y González repitió en el tercer puesto (84,75).",
    "En gaditano, Juan José Puerto Fernández ocupó los dos primeros puestos, con 88,5 y 87,5 puntos, y Juan José Aroca Valverde fue tercero (86).",
    "## La junta del Hienipa",
    "El club está presidido por José Ramírez Postigo. Completan la junta directiva José Michael Ramírez Jiménez, vicepresidente; Jesús Hermosín Nieto, secretario; Miguel Ángel Fernández Álvarez, tesorero, y José Morante Pardo y Francisco Romano Nuflo, vocales.",
    "<span class='howto'><b>XVII Concurso-Exposición Local de Palomas de Raza.</b> Del 25 al 29 de noviembre de 2026, avenida de Portugal (Alcalá de Guadaíra). Organiza: CD de Colombicultura Hienipa. Razas: laudino sevillano, jienense, moroncelo, clase y gaditano. Mejor puntuación: Juan José Puerto Fernández, gaditano, 88,5 puntos.</span>"
   ],
   "seo": [
    "concurso-exposicion-palomas-raza-hienipa-ganadores",
    "Ganadores del concurso de palomas de raza del Hienipa",
    "El CD Hienipa clausura en Alcalá de Guadaíra su XVII Concurso-Exposición de Palomas de Raza: Juan José Puerto logra la nota más alta, 88,5 en gaditano.",
    [
     "colombicultura",
     "palomas de raza",
     "CD Hienipa",
     "Federación Andaluza de Colombicultura",
     "avenida de Portugal",
     "laudino sevillano"
    ]
   ]
  },
  {
   "id": "dulce-nombre-santiago-cano-exaltador-navidad-igualas-soledad-nino-dios",
   "sec": "hermandades",
   "kicker": "Hermandades",
   "iso": "2026-11-29",
   "hora": "06:54",
   "src": "Hermandad del Dulce Nombre (Facebook)",
   "fuente_url": "https://www.facebook.com/1441239044763233/posts/1453857883501349",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "El Dulce Nombre presenta a Santiago Cano como exaltador de la Navidad, que abrirá su Belén el 8 de diciembre",
   "sub": "El Santo Entierro cita a los costaleros de la Soledad el 13 de diciembre y la Amargura forma la cuadrilla infantil del Niño Dios para el 2 de enero",
   "caption": "Santiago Cano González, hermano del Dulce Nombre y exaltador de la Navidad 2026 de la hermandad.",
   "foto": "dulce-nombre-santiago-cano-exaltador-of.jpg",
   "fotocredito": "Facebook de la Hermandad del Dulce Nombre",
   "claves": [
    "La Hermandad de Caridad del Dulce Nombre de María ha anunciado a su hermano Santiago Cano González como exaltador de la Navidad 2026.",
    "La exaltación acompañará la inauguración del Belén de la hermandad, prevista para el martes 8 de diciembre a las 17.30.",
    "La Hermandad del Santo Entierro celebrará la igualá de los costaleros de la Virgen de la Soledad el domingo 13 de diciembre a las 12.00 en los salones del Consejo de Hermandades.",
    "La Hermandad de la Amargura reunió el sábado a niños y jóvenes para formar la cuadrilla que portará al Niño Dios el 2 de enero."
   ],
   "body": [
    "La Hermandad de Caridad de Nuestra Señora del Dulce Nombre de María de Alcalá de Guadaíra ha anunciado a su hermano Santiago Cano González como exaltador de la Navidad 2026. Lo ha comunicado la junta de gobierno en su perfil de Facebook.",
    "La exaltación se pronunciará el martes 8 de diciembre, a las 17.30, en el acto de inauguración del Belén de la hermandad, que contará también con la actuación de su coro. Así lo detalló la hermandad al presentar su <a href='#dulce-nombre-zambomba-antonio-canales-20-diciembre-belen'>programa navideño, con la primera zambomba junto a Antonio Canales el 20 de diciembre</a>.",
    "La corporación ha abierto además una colaboración para el exorno floral de su capilla, con flores de pascua dedicadas a la Virgen. Quien quiera participar puede llamar al teléfono que ha facilitado la hermandad, el 685 73 63 23.",
    "## Igualás para la Soledad y el Niño Dios",
    "La Hermandad del Santo Entierro ha convocado la igualá de la cuadrilla de costaleros del paso de Nuestra Señora de la Soledad para el domingo 13 de diciembre, a las 12.00. Será en los salones del Consejo General de Hermandades y Cofradías, en la calle Nuestra Señora del Águila, número 30. La hermandad recomienda acudir con el calzado negro que se usará el Viernes Santo.",
    "El mismo Santo Entierro recuerda a sus hermanos que, para deducir en la declaración de la renta las cuotas y donativos pagados en 2026 por banco, deben comunicarlo a la mayordomía antes de que termine el año. La ley de mecenazgo permite deducir el 80 % de los primeros 250 euros y el 40 % del resto, que puede llegar al 45 % en aportaciones recurrentes. Quien ya hizo el trámite otros años no tiene que repetirlo salvo que cambien sus datos.",
    "La Hermandad de la Amargura celebró el sábado 28 de noviembre, en su casa hermandad, la igualá de la cuadrilla infantil y juvenil que portará al Niño Dios en su salida del 2 de enero por las calles de Alcalá. La convocatoria estaba abierta a menores de 18 años, con calzado blanco.",
    "## Cultos de este domingo",
    "Este domingo 29 de noviembre, primer domingo de Adviento, la Hermandad del Águila celebra a las 11.00 en el Santuario una misa por todos los hermanos difuntos, en el último domingo del mes dedicado a los fieles difuntos. A la misma hora, la Tercera Palabra celebra en la parroquia de Santa María y San Miguel la función de Madre de Dios de los Ángeles, seguida del besamanos, como adelantó El Panadero al contar el <a href='#tercera-palabra-fajin-estado-mayor-virgen-angeles-capataz-besamanos'>fajín de Estado Mayor que ha recibido la Virgen</a>.",
    "El Consejo de Hermandades mantiene abiertas las inscripciones para su Foro de Formación 2026-2027, que comienza el martes 1 de diciembre, según ha publicado en sus redes sociales.",
    "<span class='howto'><b>Próximas citas cofrades.</b> Domingo 29 de noviembre, 11.00: misa de difuntos de la Hermandad del Águila (Santuario) y función y besamanos de Madre de Dios de los Ángeles (Santa María y San Miguel). Martes 1 de diciembre: arranca el Foro de Formación del Consejo de Hermandades, con inscripción en el formulario que enlaza el Consejo en Facebook. Martes 8 de diciembre, 17.30: inauguración del Belén y exaltación de la Navidad del Dulce Nombre, a cargo de Santiago Cano González. Domingo 13 de diciembre, 12.00: igualá de costaleros de la Virgen de la Soledad, calle Nuestra Señora del Águila, 30.</span>"
   ],
   "seo": [
    "santiago-cano-exaltador-navidad-dulce-nombre-iguala-soledad",
    "Santiago Cano, exaltador de la Navidad del Dulce Nombre",
    "El Dulce Nombre de Alcalá anuncia a Santiago Cano como exaltador de la Navidad; el Santo Entierro cita el 13 de diciembre a los costaleros de la Soledad.",
    [
     "Hermandad del Dulce Nombre",
     "Santiago Cano González",
     "exaltación de la Navidad",
     "Hermandad del Santo Entierro",
     "Virgen de la Soledad",
     "Hermandad de la Amargura",
     "Niño Dios",
     "Adviento"
    ]
   ]
  },
  {
   "id": "alumbrado-navidad-4-diciembre-plaza-almazara-r-que-r",
   "sec": "cultura",
   "kicker": "Navidad",
   "iso": "2026-11-28",
   "hora": "23:00",
   "src": "Ana Isabel Jiménez (Facebook)",
   "fuente_url": "https://www.facebook.com/1595493005932940/posts/1608759931272914",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "Alcalá encenderá las luces de Navidad el viernes 4 de diciembre en la Plaza de La Almazara",
   "sub": "La tarde empezará a las 16.30 con talleres infantiles y seguirá con un pasacalles de la Banda del Cristo de la Bondad, el encendido a las 19.00 y un concierto del Grupo R que R",
   "caption": "Cartel del alumbrado de Navidad de Alcalá de Guadaíra, que se celebra el 4 de diciembre en la Plaza de La Almazara.",
   "foto": "alumbrado-navidad-almazara-cartel-of.jpg",
   "fotocredito": "Facebook de Ana Isabel Jiménez",
   "encuadre": "contain",
   "claves": [
    "El alumbrado de Navidad de Alcalá de Guadaíra será el viernes 4 de diciembre de 2026 en la Plaza de La Almazara.",
    "Las luces se encenderán a las 19.00, después de un pasacalles musical de la Banda del Cristo de la Bondad a las 18.00.",
    "Habrá talleres infantiles desde las 16.30, actuación de Hits Kids a las 17.30 y concierto del Grupo R que R a las 19.30.",
    "La programación incluye sorteos de bicicleta y de patinete."
   ],
   "body": [
    "Alcalá de Guadaíra encenderá el alumbrado de Navidad el viernes 4 de diciembre en la Plaza de La Almazara, con una tarde de actividades que empezará a las 16.30 y terminará con un concierto del Grupo R que R. Así lo ha anunciado la alcaldesa, Ana Isabel Jiménez, en su perfil de Facebook, junto al cartel del acto.",
    "El encendido de las luces está previsto a las 19.00. Media hora antes, a las 18.00, saldrá un pasacalles musical a cargo de la Banda del Cristo de la Bondad, la agrupación musical que <a href='#concierto-bondad-candlelight-san-agustin-medio-millar'>llenó la parroquia de San Agustín con su concierto a la luz de las velas</a> el pasado 21 de noviembre.",
    "## Programa por horas",
    "La tarde arrancará a las 16.30 con talleres infantiles de globoflexia y pintacaras. A las 17.30 actuará el grupo Hits Kids. Después del pasacalles y del encendido, el Grupo R que R ofrecerá un concierto a partir de las 19.30.",
    "Según el cartel, durante la tarde se sortearán una bicicleta y un patinete. La alcaldesa habla en su publicación de «sorteos de bicicletas y patinetes». Ninguno de los dos textos explica cómo se participa en el sorteo ni a qué hora se hará.",
    "El cartel lleva el escudo del Ayuntamiento de Alcalá de Guadaíra, que organiza el acto. El Ayuntamiento no ha publicado todavía en su web una nota sobre el alumbrado ni el resto de su programa de Navidad.",
    "El encendido llega mientras la ciudad prepara otras citas navideñas. Las cabalgatas de Reyes de los barrios ya preparan la próxima edición, con <a href='#cabalgata-campo-beatas-coronacion-zambra-reyesilos-papeletas-beduinos'>coronaciones y reparto de papeletas de sitio</a>, y el Ayuntamiento tiene abierta la inscripción del <a href='#campus-navidad-multideportivas-malasmananas-distrito-sur'>campus deportivo de Navidad</a> para niños de 4 a 14 años.",
    "<span class='howto'><b>Alumbrado de Navidad.</b> Viernes 4 de diciembre de 2026, Plaza de La Almazara. 16.30: talleres infantiles (globoflexia y pintacaras). 17.30: Hits Kids. 18.00: pasacalles de la Banda del Cristo de la Bondad. 19.00: encendido de las luces. 19.30: concierto del Grupo R que R. Sorteos de bicicleta y patinete. Organiza: Ayuntamiento de Alcalá de Guadaíra.</span>"
   ],
   "seo": [
    "alumbrado-navidad-alcala-guadaira-plaza-almazara",
    "Alumbrado de Navidad en Alcalá: 4 de diciembre, La Almazara",
    "Alcalá de Guadaíra enciende las luces de Navidad el 4 de diciembre a las 19.00 en la Plaza de La Almazara, con talleres, pasacalles y concierto de R que R.",
    [
     "alumbrado de Navidad",
     "Plaza de La Almazara",
     "Banda del Cristo de la Bondad",
     "Grupo R que R",
     "Navidad en Alcalá",
     "Ana Isabel Jiménez"
    ]
   ]
  },
  {
   "id": "mascara-oro-carnaval-2027-carlos-javier-garcia-pichon",
   "sec": "cultura",
   "kicker": "Carnaval",
   "iso": "2026-11-28",
   "hora": "23:00",
   "src": "Asociación Alcalareña de Carnaval (Facebook)",
   "fuente_url": "https://www.facebook.com/1611768100989737/posts/1625626069603940",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "Carlos Javier García «Pichón», Máscara de Oro del Carnaval de Alcalá 2027 tras 40 años de coplas",
   "sub": "La Asociación Alcalareña de Carnaval reconoce a un autor que empezó en 1987 con su padre en «Los comecocos» y que ya recibió la primera Pluma de Oro en 2025",
   "caption": "Imagen publicada por la Asociación Alcalareña de Carnaval con el anuncio de la Máscara de Oro 2027.",
   "foto": "mascara-oro-2027-pichon-of.jpg",
   "fotocredito": "Facebook de la Asociación Alcalareña de Carnaval",
   "claves": [
    "Carlos Javier García, «Pichón», es la Máscara de Oro del Carnaval de Alcalá de Guadaíra 2027.",
    "Lo ha anunciado la Asociación Alcalareña de Carnaval, que celebrará con él sus 40 años en la fiesta.",
    "Empezó en 1987 con su padre en «Los comecocos» y firma agrupaciones propias desde 1992.",
    "En 2025 recibió la primera Pluma de Oro del Carnaval de Alcalá."
   ],
   "body": [
    "El autor carnavalesco Carlos Javier García, conocido como «Pichón», será la Máscara de Oro del Carnaval de Alcalá de Guadaíra 2027. Lo ha anunciado este sábado 28 de noviembre la Asociación Alcalareña de Carnaval en su perfil de Facebook, que vincula el reconocimiento a los 40 años que cumple en la fiesta.",
    "La asociación lo presenta como uno de los autores que más ha escrito sobre Alcalá. Según su publicación, García lleva toda la vida dedicado a la música y llevó esa formación al carnaval.",
    "## De «Los comecocos» a «El Obrador»",
    "Su recorrido empezó en 1987, junto a su padre, en la agrupación «Los comecocos». Hacia 1992 comenzó a firmar sus propias agrupaciones. Entre sus agrupaciones, la asociación cita «Los que nunca ganan», «Los paísas», «Los hippies», «La alegría de vivir», «Los flamencos de Doñana», «Los pelotas» y «Los Pataítas». Y entre sus comparsas, «Noche de América», «Noches de brujas», «La Hermandad» y «El Obrador».",
    "No es su primer reconocimiento en la fiesta. En 2025 recibió la Pluma de Oro del Carnaval de Alcalá de Guadaíra, un premio que se entregaba entonces por primera vez.",
    "La alcaldesa, Ana Isabel Jiménez, también ha felicitado a García en sus redes sociales. En su mensaje destaca los 40 años de dedicación del autor a una fiesta que, según escribe, forma parte de la cultura popular de la ciudad.",
    "La Junta de Gobierno Local aprobó en su sesión del 20 de noviembre una <a href='#junta-gobierno-tranvia-linea-alta-tension-procesadora-carnaval'>subvención a la Asociación Alcalareña de Carnaval para sus talleres</a>. La asociación no ha concretado todavía la fecha ni el lugar del acto en el que se entregará la Máscara de Oro 2027.",
    "<span class='howto'><b>Máscara de Oro 2027.</b> Distinción de la Asociación Alcalareña de Carnaval a Carlos Javier García, «Pichón», por sus 40 años en el Carnaval de Alcalá de Guadaíra. Fecha de entrega: pendiente de anunciar.</span>"
   ],
   "seo": [
    "mascara-oro-carnaval-alcala-2027-pichon",
    "Máscara de Oro del Carnaval de Alcalá 2027 para «Pichón»",
    "Carlos Javier García «Pichón», autor de agrupaciones y comparsas desde 1987, recibe la Máscara de Oro del Carnaval de Alcalá de Guadaíra 2027 por 40 años.",
    [
     "Carnaval de Alcalá",
     "Máscara de Oro",
     "Carlos Javier García Pichón",
     "Asociación Alcalareña de Carnaval",
     "Pluma de Oro",
     "comparsas"
    ]
   ]
  },
  {
   "id": "magia-ecuestre-subcampeones-copa-andalucia-doma-clasica-paraolimpica",
   "sec": "deportes",
   "kicker": "Hípica",
   "iso": "2026-11-28",
   "hora": "23:00",
   "src": "Ana Isabel Jiménez (Facebook)",
   "fuente_url": "https://www.facebook.com/1595493005932940/posts/1608970994585141",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "Dos jinetes de La Magia Ecuestre, subcampeones en la XII Copa de Andalucía de Doma Clásica Paraolímpica",
   "sub": "Jesús y Raúl, de la asociación alcalareña de terapias con caballos, logran dos segundos puestos en la final del campeonato",
   "caption": "Los dos jinetes de La Magia Ecuestre con sus trofeos en la final de la XII Copa de Andalucía de Doma Clásica Paraolímpica.",
   "foto": "magia-ecuestre-doma-paraolimpica-of.jpg",
   "fotocredito": "Facebook de Ana Isabel Jiménez",
   "claves": [
    "Dos jinetes de la Asociación Alcalareña de Terapias La Magia Ecuestre han sido subcampeones en la final de la XII Copa de Andalucía de Doma Clásica Paraolímpica.",
    "Los deportistas son Jesús y Raúl; la publicación no da sus apellidos ni las categorías en las que compitieron.",
    "La alcaldesa, Ana Isabel Jiménez, ha felicitado a los jinetes y al equipo de la asociación en sus redes sociales."
   ],
   "body": [
    "Dos jinetes de la Asociación Alcalareña de Terapias La Magia Ecuestre, Jesús y Raúl, han conseguido sendos subcampeonatos en la final de la XII Copa de Andalucía de Doma Clásica Paraolímpica. Lo ha dado a conocer este sábado 28 de noviembre la alcaldesa de Alcalá de Guadaíra, Ana Isabel Jiménez, en su perfil de Facebook.",
    "La publicación muestra a los dos deportistas con sus trofeos en una pista cubierta, con público en las gradas. El mensaje no detalla dónde ni cuándo se disputó la final, en qué categorías compitieron ni cuántos jinetes tomaron parte en ellas.",
    "La doma clásica es la disciplina de la hípica en la que jinete y caballo ejecutan una serie de ejercicios que puntúan los jueces. Su versión adaptada, la paradoma, es la modalidad ecuestre del programa paralímpico.",
    "## Una asociación de terapias con caballos",
    "La Magia Ecuestre es una asociación alcalareña que trabaja con terapias asistidas con caballos. En su mensaje, la alcaldesa reconoce el trabajo de su equipo y defiende el deporte como «una herramienta de inclusión, crecimiento y oportunidades». También dedica una mención especial a Marisma, por su papel en el camino de los dos jinetes.",
    "Jiménez describe los dos subcampeonatos como el reflejo del «esfuerzo, constancia, talento y afán de superación» de Jesús y Raúl, y termina su felicitación con un «¡Qué orgullo para Alcalá contar con personas y entidades como vosotros!».",
    "El resultado se suma a otros logros recientes de deportistas alcalareños en campeonatos andaluces, como el de <a href='#alvaro-dominguez-mingorance-campeon-andalucia-motocross-85'>Álvaro Domínguez Mingorance, campeón de Andalucía de motocross en 85 cc</a>.",
    "<span class='howto'><b>Copa de Andalucía de Doma Clásica Paraolímpica.</b> XII edición. Resultado de La Magia Ecuestre: dos subcampeonatos (Jesús y Raúl). Fuente: perfil de Facebook de la alcaldesa de Alcalá de Guadaíra, 28 de noviembre de 2026.</span>"
   ],
   "seo": [
    "magia-ecuestre-subcampeones-doma-clasica-paraolimpica",
    "La Magia Ecuestre, subcampeona de doma paraolímpica",
    "Dos jinetes de la asociación alcalareña La Magia Ecuestre logran dos subcampeonatos en la XII Copa de Andalucía de Doma Clásica Paraolímpica en noviembre.",
    [
     "La Magia Ecuestre",
     "doma clásica",
     "deporte adaptado",
     "Copa de Andalucía",
     "hípica",
     "Alcalá de Guadaíra"
    ]
   ]
  },
  {
   "id": "tercera-palabra-fajin-estado-mayor-virgen-angeles-capataz-besamanos",
   "sec": "hermandades",
   "kicker": "Tercera Palabra",
   "iso": "2026-11-28",
   "hora": "23:00",
   "src": "Hermandad de la Tercera Palabra (Facebook)",
   "fuente_url": "https://www.facebook.com/1131681099478430/posts/1144150101564863",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "La Virgen de los Ángeles de la Tercera Palabra recibe un fajín de Estado Mayor antes de su besamanos",
   "sub": "Un joven hermano regala la pieza celeste de la Escuela de Guerra durante el triduo; la hermandad renueva además a Javier Baltasar Leiva como capataz del misterio",
   "caption": "Madre de Dios de los Ángeles, con el fajín celeste de Estado Mayor, junto al hermano que lo ha regalado.",
   "foto": "tercera-palabra-fajin-estado-mayor-of.jpg",
   "fotocredito": "Facebook de la Hermandad de la Tercera Palabra",
   "claves": [
    "Madre de Dios de los Ángeles, de la Hermandad de la Tercera Palabra, ha recibido un fajín celeste de Estado Mayor de la Escuela de Guerra de Madrid.",
    "Lo ha regalado Roberto Encabo Roldán, del grupo joven, durante el triduo de la Virgen.",
    "La hermandad ha renovado a Javier Baltasar Leiva como capataz del paso de misterio para el Lunes Santo.",
    "El domingo 29 de noviembre hay función solemne a las 11.00 y después besamanos de la Virgen."
   ],
   "body": [
    "La Hermandad de la Tercera Palabra de Alcalá de Guadaíra ha incorporado al ajuar de Madre de Dios de los Ángeles un fajín celeste de Estado Mayor de la Escuela de Guerra de Madrid. Lo ha regalado durante el triduo el hermano Roberto Encabo Roldán, del grupo joven, según ha informado la hermandad en su perfil de Facebook.",
    "La hermandad explica que la pieza está confeccionada según los pliegos técnicos que publica el Ejército de Tierra. Se entregó en su estuche original, decorado con el escudo del Estado Mayor serigrafiado en dorado. El fajín se suma al fajín rojo de general de división que otro hermano, Ramón, regaló a la Virgen hace dos años.",
    "## Renovado el capataz del misterio",
    "La hermandad también ha comunicado que su hermano Javier Baltasar Leiva recibió el viernes 27 de noviembre el acta de renovación de su nombramiento como capataz del paso de misterio para el próximo Lunes Santo. El acto se celebró con su familia y con su equipo de capataces, al que la hermandad ha extendido su felicitación.",
    "Con su felicitación, la hermandad recuerda que el trabajo de ese equipo es el que permite que cada Lunes Santo el Señor de San Miguel recorra las calles de Alcalá.",
    "## Función y besamanos",
    "Los cultos a Madre de Dios de los Ángeles terminan este domingo 29 de noviembre, primer domingo de Adviento. A las 11.00 se celebrará la función solemne en la parroquia de Santa María y San Miguel y, al terminar, la Virgen quedará expuesta en besamanos. Durante el triduo, la imagen ha estado vestida por José Antonio Grande de León.",
    "La hermandad ya había anunciado estos cultos en la <a href='#agenda-cofrade-triduo-angeles-zambomba-rosario-foro-consejo'>agenda cofrade de la semana</a>, junto a la zambomba del Rosario y el foro de formación del Consejo de Hermandades.",
    "<span class='howto'><b>Función y besamanos.</b> Domingo 29 de noviembre de 2026, 11.00, parroquia de Santa María y San Miguel. Al terminar la función, besamanos de Madre de Dios de los Ángeles.</span>"
   ],
   "seo": [
    "tercera-palabra-fajin-estado-mayor-virgen-angeles",
    "Fajín de Estado Mayor para la Virgen de los Ángeles",
    "La Virgen de los Ángeles de la Tercera Palabra de Alcalá recibe un fajín celeste de Estado Mayor; el domingo 29 hay función a las 11.00 y besamanos.",
    [
     "Hermandad de la Tercera Palabra",
     "Madre de Dios de los Ángeles",
     "besamanos",
     "Lunes Santo",
     "Javier Baltasar Leiva",
     "San Miguel"
    ]
   ]
  },
  {
   "id": "ies-hienipa-bioclimatizacion-fotovoltaica-adjudicacion-392341-euros",
   "sec": "alcala",
   "kicker": "Educación",
   "iso": "2026-11-28",
   "src": "Junta de Andalucía",
   "fuente_url": "https://www.juntadeandalucia.es/organismos/educacion/servicios/actualidad/noticias/detalle/698326.html",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "La Junta adjudica por 392.341 euros la refrigeración y la ampliación solar del IES Hienipa de Alcalá",
   "sub": "Las obras, de cuatro meses, enfriarán 42 dependencias del instituto y elevarán su instalación fotovoltaica de 60 a 100 kilovatios",
   "caption": "Alumnado del IES Hienipa de Alcalá de Guadaíra durante una clase, en una imagen de archivo.",
   "foto": "hienipa-construccion-tv.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "La Agencia Pública Andaluza de Educación ha adjudicado a Vivendio Sostenibilidad Energética S.L. las obras de bioclimatización del IES Hienipa por 392.341,21 euros.",
    "El plazo de ejecución es de cuatro meses y la actuación refrigerará 3.363,69 metros cuadrados repartidos en 42 dependencias que hoy no tienen climatización.",
    "La instalación fotovoltaica del centro pasará de 60 a 100 kilovatios y producirá unos 164.000 kWh al año para autoconsumo.",
    "La obra forma parte de la segunda fase del programa andaluz de Bioclimatización y Energías Renovables, cofinanciado con fondos FEDER 2021-2027."
   ],
   "body": [
    "La Consejería de Educación ha adjudicado por 392.341,21 euros las obras para instalar refrigeración y ampliar las placas solares del IES Hienipa de Alcalá de Guadaíra. La empresa Vivendio Sostenibilidad Energética S.L. tendrá cuatro meses para ejecutarlas, según la nota publicada el viernes 27 de noviembre por la Junta de Andalucía.",
    "La adjudicación la ha hecho pública la Agencia Pública Andaluza de Educación, que es el organismo que contrata y ejecuta las obras en los centros educativos públicos, en el <a href='https://www.juntadeandalucia.es/haciendayadministracionpublica/apl/pdc-front-publico/perfiles-licitaciones/detalle-licitacion?idExpediente=1013860'>Perfil del Contratante</a> de la Junta.",
    "## Refrigeración en 42 dependencias",
    "La obra instalará refrigeración adiabática en los espacios del instituto que hoy no tienen climatización. Este sistema enfría el aire mediante la evaporación de agua. En total, la actuación alcanzará 3.363,69 metros cuadrados repartidos en 42 dependencias, entre ellas aulas, talleres, laboratorios, la biblioteca y el gimnasio.",
    "La segunda parte del contrato afecta a la energía. El centro ya tiene una instalación fotovoltaica de 60 kilovatios de potencia, que se ampliará hasta los 100 kilovatios con las placas y las adaptaciones que hagan falta. La Junta calcula que producirá unos 164.000 kilovatios hora al año, que se destinarán al consumo del propio instituto, con la posibilidad de verter a la red la energía sobrante.",
    "La actuación está incluida en la segunda fase del programa de Bioclimatización y Energías Renovables de los centros educativos públicos de Andalucía, que ejecuta la Agencia Pública Andaluza de Educación. Cuenta con cofinanciación europea del marco FEDER 2021-2027.",
    "## Calendario sin concretar",
    "La nota de la Junta no indica cuándo empezarán los trabajos ni cómo se compaginarán con la actividad del centro durante el curso.",
    "El IES Hienipa es uno de los institutos públicos de la ciudad e imparte formación profesional, como el <a href='#ies-hienipa-ciclo-construccion-alcala'>ciclo de Técnico en Construcción</a> del que informó El Panadero a principios de mes.",
    "<span class='howto'><b>Obras en el IES Hienipa.</b> Adjudicataria: Vivendio Sostenibilidad Energética S.L. Importe: 392.341,21 euros. Plazo: cuatro meses, sin fecha de inicio publicada. Alcance: refrigeración adiabática en 42 dependencias (3.363,69 m²) y ampliación de la fotovoltaica de 60 a 100 kW. Financiación: Junta de Andalucía con fondos FEDER 2021-2027. Expediente en el Perfil del Contratante de la Junta (número 1013860).</span>"
   ],
   "seo": [
    "ies-hienipa-bioclimatizacion-placas-solares-adjudicacion",
    "IES Hienipa: 392.341 euros en refrigeración y placas solares",
    "La Junta adjudica a Vivendio la refrigeración adiabática y la ampliación fotovoltaica del IES Hienipa de Alcalá de Guadaíra, con cuatro meses de plazo.",
    [
     "IES Hienipa",
     "bioclimatización",
     "Agencia Pública Andaluza de Educación",
     "placas solares",
     "fondos FEDER",
     "centros educativos"
    ]
   ],
   "hora": "06:57"
  },
  {
   "id": "soberano-poder-antonio-leon-hermano-mayor-via-crucis-consejo-reglas",
   "sec": "hermandades",
   "kicker": "Hermandades",
   "iso": "2026-11-28",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=bFA4T7YZ-lI&t=25s",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "Antonio León fija sus prioridades en el Soberano Poder: el Vía Crucis del Consejo, las reglas y el paso",
   "sub": "El nuevo hermano mayor, del grupo fundador de la hermandad, gobierna con una junta de 34 personas y no prevé cambios de capataz ni de vestidor",
   "caption": "Antonio León Donoso, hermano mayor de la Hermandad del Soberano Poder, durante la entrevista en el programa Alcalá Cofrade.",
   "foto": "soberano-poder-antonio-leon-tv.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "Antonio León Donoso es hermano mayor de la Hermandad del Soberano Poder desde la toma de posesión del 15 de noviembre de 2026.",
    "Su primera prioridad es el Vía Crucis del Consejo de Hermandades de la próxima Cuaresma, que irá acompañado de un proyecto de caridad que la hermandad presentará en enero.",
    "La junta quiere actualizar las reglas, aprobadas en 2008, y seguir con el paso del Señor y el palio sin cambiar la línea artística aprobada.",
    "León mantiene a los capataces y al vestidor y no prevé optar a un segundo mandato."
   ],
   "body": [
    "Antonio León Donoso, hermano mayor de la Hermandad del Soberano Poder de Alcalá de Guadaíra desde el 15 de noviembre, tiene como primeras tareas el Vía Crucis del Consejo de Hermandades, la reforma de las reglas de 2008 y el paso del Señor. Lo explicó en el programa Alcalá Cofrade del jueves 26 de noviembre.",
    "León forma parte del grupo que fundó la corporación de la barriada de Pablo VI. Entró por primera vez en la junta hacia 1998, cuando todavía era una asociación cultural, y ha sido mayordomo, conciliario y teniente de hermano mayor. Los últimos cuatro años, con Jaime Otero al frente, llevó el estandarte en la cofradía. «Para mí, sobre todo, esto es un privilegio», dijo a El Panadero sobre el cargo.",
    "El relevo se pactó entre los dos, que son compadres. Según León, hace cuatro años no se presentó por sus condiciones de trabajo y Otero dio el paso; esta vez le preguntó si pensaba seguir y Otero le cedió el turno. En la hermandad ningún hermano mayor ha repetido mandato, y León tampoco tiene intención de hacerlo, aunque las reglas lo permiten.",
    "## El Vía Crucis del Consejo",
    "La cita más cercana es el Vía Crucis del Consejo General de Hermandades y Cofradías, que esta Cuaresma corresponde al Soberano Poder. La hermandad ha creado una comisión para organizarlo y quiere que participen, además de los costaleros, el resto de los hermanos. Por coincidir con ese acto, no celebrará este año su vía crucis externo, aunque prepara otro culto para el sábado que le tocaba.",
    "El Vía Crucis irá acompañado de un proyecto de caridad, como ya hizo la hermandad la vez anterior que le correspondió. Lo presentará a los hermanos en enero.",
    "## Reglas, archivo y patrimonio",
    "León gobierna con una junta de 34 personas entre oficiales y auxiliares, organizada en diputaciones que trabajan por separado y ponen en común sus propuestas. Entre los planes figuran actualizar las reglas, aprobadas en 2008, y recopilar la historia de la corporación de cara a su futuro 25 aniversario.",
    "En patrimonio, al paso del Señor le quedan el dorado, el juego de luces, los candelabros auxiliares, las cartelas y la imaginería de la canastilla. El palio seguirá el proyecto de David Calleja aprobado por los hermanos: «hasta ahora no tenemos motivo para cambiarla», afirmó sobre la línea artística. La junta quiere dedicar también parte de la inversión a conservar lo que ya tiene.",
    "No habrá cambios en los cargos de confianza: siguen los mismos capataces y el mismo vestidor. Otero, según León, quiere volcarse ahora en su cuadrilla como capataz. León quiere que la carga se reparta para que nadie se desgaste: «Si el listón lo subes muy alto, todo el mundo no está dispuesto a hipotecar su vida».",
    "## Más citas cofrades",
    "Un grupo de 83 personas de la hermandad viaja este fin de semana a Fátima, y el 4 de diciembre la corporación organiza una zambomba con Cáritas parroquial de San Mateo. En otras hermandades, la de San Mateo ha informado en su perfil de Facebook de que se reunió con el delegado diocesano de Hermandades y Cofradías, Marcelino Manzano, para tratar la futura incorporación de una nueva imagen de San Fernando. La Divina Misericordia celebra este sábado su XIII zambomba en el Cortijo Payar, y el Santo Entierro traslada a este sábado 28 su misa de hermandad, que coincide con la de San Judas Tadeo.",
    "<span class='howto'><b>Hermandad del Soberano Poder.</b> Sede: parroquia de San Mateo (Pablo VI). Hermano mayor: Antonio León Donoso, desde el 15 de noviembre de 2026. Próximas citas: zambomba con Cáritas parroquial de San Mateo, 4 de diciembre; primera reunión con el resto de hermanos mayores, 17 de diciembre. La toma de posesión, en <a href='#cautivo-soberano-poder-toma-posesion-juntas'>esta información</a>. Entrevista completa en el canal de YouTube de MiGuadaíraTV (Alcalá Cofrade, 26 de noviembre, parte 3).</span>"
   ],
   "seo": [
    "soberano-poder-antonio-leon-hermano-mayor-prioridades",
    "Soberano Poder: las prioridades de Antonio León",
    "Antonio León, nuevo hermano mayor del Soberano Poder de Alcalá, prepara el Vía Crucis del Consejo, la reforma de las reglas de 2008 y el paso del Señor.",
    [
     "Hermandad del Soberano Poder",
     "Antonio León Donoso",
     "Vía Crucis del Consejo",
     "Pablo VI",
     "Semana Santa de Alcalá",
     "parroquia de San Mateo"
    ]
   ],
   "hora": "06:57"
  },
  {
   "id": "junta-gobierno-tranvia-linea-alta-tension-procesadora-carnaval",
   "sec": "alcala",
   "kicker": "Junta de Gobierno",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=PLwjQl8HJbk&t=300s",
   "title": "La Junta de Gobierno autoriza a la Junta a llevar por terrenos de Alcalá la línea de alta tensión del tranvía",
   "sub": "El órgano municipal aprueba también el mantenimiento de La Procesadora, sanciones de la Policía Local y una ayuda a los talleres del Carnaval",
   "caption": "Una sesión de la Junta de Gobierno Local en el Ayuntamiento de Alcalá de Guadaíra.",
   "foto": "junta-gobierno-tranvia-alta-tension-tv.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "La Junta de Gobierno Local de Alcalá de Guadaíra ha autorizado a la Junta de Andalucía a instalar en terrenos municipales la línea de alta tensión que necesita el tranvía.",
    "La misma sesión aprobó los servicios de mantenimiento general y control de accesos del Complejo Ideal-La Procesadora.",
    "También dio luz verde a sanciones de la Policía Local por ocupar la vía pública y por incumplir la ordenanza de limpieza viaria, y a una subvención a la Asociación Alcalareña de Carnaval para sus talleres."
   ],
   "body": [
    "La Junta de Gobierno Local de Alcalá de Guadaíra ha autorizado a la Junta de Andalucía a instalar en terrenos municipales la línea de alta tensión que necesita el tranvía. Es una de las obras pendientes para completar las instalaciones eléctricas del futuro servicio, que la Junta construye en la ciudad.",
    "El acuerdo forma parte de los aprobados en la última sesión del órgano de gobierno municipal, que la alcaldesa, Ana Isabel Jiménez, ha resumido en su perfil de Facebook y ha fechado el 20 de noviembre. Ni ese resumen ni la información municipal difundida hasta ahora detallan el trazado de la línea, los terrenos afectados ni el plazo de los trabajos.",
    "## Tranvía, mantenimiento y sanciones",
    "El tranvía de Alcalá es una infraestructura de la Junta de Andalucía. Su calendario ha estado presente en la campaña de las generales del 29 de noviembre: el presidente andaluz, Juanma Moreno, <a href='#moreno-mitin-pp-alcala-tranvia-2027-29n'>situó en 2027 su puesta en servicio en un mitin en la ciudad</a>, y el proyecto de presupuesto autonómico para 2027 le reserva 25,9 millones de euros.",
    "La Junta de Gobierno aprobó además los servicios de mantenimiento general y de control de accesos del Complejo Ideal-La Procesadora, con el objetivo de atender el funcionamiento y la conservación de estas instalaciones municipales. El acuerdo publicado no recoge el importe ni la duración de esos servicios.",
    "En materia de convivencia y espacio público, el órgano dio luz verde a sanciones propuestas por la Policía Local por la ocupación indebida de la vía pública y por incumplimientos de la Ordenanza de Limpieza Viaria. No se ha informado del número de expedientes ni de la cuantía de las multas.",
    "## Ayuda a los talleres del Carnaval",
    "El último de los acuerdos destacados es una subvención a la Asociación Alcalareña de Carnaval para el desarrollo de sus talleres, una actividad ligada a la formación y a la continuidad de esta fiesta en la ciudad. El Ayuntamiento no ha detallado la cantidad concedida.",
    "La Junta de Gobierno Local es el órgano que reúne a la alcaldesa y a los tenientes de alcaldesa para aprobar asuntos de gestión ordinaria, como contratos, licencias, sanciones y subvenciones, que no tienen que pasar por el Pleno.",
    "<span class='howto'><b>Acuerdos de la Junta de Gobierno Local.</b> Autorización a la Junta de Andalucía para instalar en terrenos municipales la línea de alta tensión del tranvía; servicios de mantenimiento y control de accesos del Complejo Ideal-La Procesadora; sanciones por ocupación de la vía pública y por la ordenanza de limpieza viaria; subvención a la Asociación Alcalareña de Carnaval para sus talleres.</span>"
   ],
   "seo": [
    "junta-gobierno-tranvia-linea-alta-tension-alcala",
    "Tranvía de Alcalá: luz verde a la línea de alta tensión",
    "La Junta de Gobierno de Alcalá de Guadaíra autoriza a la Junta a instalar la línea de alta tensión del tranvía y aprueba sanciones y ayudas al Carnaval.",
    [
     "tranvía de Alcalá",
     "Junta de Gobierno Local",
     "Junta de Andalucía",
     "La Procesadora",
     "Policía Local",
     "Asociación Alcalareña de Carnaval"
    ]
   ],
   "iso": "2026-11-27",
   "hora": "22:35",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia"
  },
  {
   "id": "cajas-nido-aves-insectivoras-refugios-murcielagos-diputacion",
   "sec": "alcala",
   "kicker": "Medio ambiente",
   "src": "Ayuntamiento de Alcalá de Guadaíra (Facebook)",
   "fuente_url": "https://www.facebook.com/1605699894935684/posts/1617877087051298",
   "title": "Alcalá instala 95 cajas nido para aves insectívoras y 13 refugios para murciélagos en sus zonas verdes",
   "sub": "La actuación la han hecho la Diputación de Sevilla y Tragsatec para dar a estas especies lugares de refugio y cría",
   "caption": "Una técnica con casco y chaleco muestra una de las cajas nido durante la instalación en una zona verde de Alcalá de Guadaíra.",
   "foto": "cajas-nido-murcielagos-of.jpg",
   "fotocredito": "Facebook del Ayuntamiento de Alcalá de Guadaíra",
   "claves": [
    "En distintos espacios verdes de Alcalá de Guadaíra se han colocado 95 cajas nido para aves insectívoras y 13 refugios para murciélagos.",
    "La actuación la han realizado la Diputación de Sevilla y el equipo de Tragsatec, según el Ayuntamiento.",
    "El objetivo es ofrecer a estas especies nuevos lugares de refugio y reproducción; el Ayuntamiento destaca su papel en el control natural de insectos."
   ],
   "body": [
    "Alcalá de Guadaíra cuenta con 95 cajas nido para aves insectívoras y 13 refugios para murciélagos repartidos por distintos espacios verdes de la ciudad, según ha informado el Ayuntamiento en su perfil de Facebook. La instalación la han hecho la Diputación de Sevilla y el equipo de Tragsatec.",
    "El objetivo, según la información municipal, es dar a estas especies nuevos lugares donde refugiarse y criar. Las cajas nido son pequeñas casetas de madera que se cuelgan de árboles o postes y sustituyen a los huecos naturales que muchas aves necesitan para anidar; los refugios para murciélagos cumplen la misma función para estos mamíferos.",
    "## Control natural de insectos",
    "El Ayuntamiento subraya que aves y murciélagos cumplen un papel en el equilibrio de los ecosistemas y en el control natural de los insectos, y presenta la actuación como parte del cuidado del entorno y de una ciudad más sostenible.",
    "Las aves insectívoras, como carboneros y herrerillos, se alimentan sobre todo de insectos durante la cría, y los murciélagos cazan de noche insectos voladores. Por eso este tipo de instalaciones se usa en parques y zonas arboladas como complemento de otros métodos de control de plagas.",
    "La publicación municipal no detalla en qué parques o zonas concretas se han colocado las cajas, cuánto ha costado la actuación ni si habrá un seguimiento de su ocupación. Tragsatec es una empresa pública del Grupo Tragsa que trabaja para las administraciones en proyectos de medio ambiente.",
    "<span class='howto'><b>Cajas nido y refugios en Alcalá.</b> 95 cajas para aves insectívoras y 13 refugios para murciélagos en distintos espacios verdes. Ejecución: Diputación de Sevilla y Tragsatec.</span>"
   ],
   "seo": [
    "cajas-nido-aves-refugios-murcielagos-alcala",
    "Alcalá coloca 95 cajas nido y 13 refugios de murciélagos",
    "La Diputación de Sevilla y Tragsatec han instalado 95 cajas nido para aves y 13 refugios para murciélagos en zonas verdes de Alcalá de Guadaíra.",
    [
     "cajas nido",
     "murciélagos",
     "Diputación de Sevilla",
     "Tragsatec",
     "zonas verdes",
     "biodiversidad"
    ]
   ],
   "iso": "2026-11-27",
   "hora": "22:35",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia"
  },
  {
   "id": "jornadas-cuando-atender-tambien-es-proteger-centro-igualdad",
   "sec": "alcala",
   "kicker": "Igualdad",
   "src": "Ayuntamiento de Alcalá de Guadaíra",
   "fuente_url": "https://www.alcaladeguadaira.es/noticias/10041/profesionales-del-ambito-de-atencion-a-las-mujeres-victimas-de-violencia-de-genero-reflexionan-en-alcala-sobre-la-atencion-adecuada-y-coordinada-para-evitar-la-revictimizacion",
   "title": "Policías, sanitarios y juristas se forman en Alcalá para no revictimizar a las víctimas de violencia de género",
   "sub": "El Centro de la Igualdad acoge las jornadas «Cuando atender también es proteger», con ponentes de tres universidades y del Instituto de Emergencias",
   "caption": "Participantes en las Jornadas Técnicas Interprofesionales «Cuando atender también es proteger», en el Centro de la Igualdad de Alcalá de Guadaíra.",
   "foto": "jornadas-violencia-genero-centro-igualdad-of.jpg",
   "fotocredito": "Facebook del Ayuntamiento de Alcalá de Guadaíra",
   "claves": [
    "El Centro de la Igualdad de Alcalá de Guadaíra ha acogido las Jornadas Técnicas Interprofesionales «Cuando atender también es proteger», dentro de la programación municipal del 25N.",
    "Han participado profesionales de la justicia, la abogacía, las fuerzas de seguridad, la sanidad, la salud mental, los servicios sociales y la educación.",
    "Las ponencias corrieron a cargo de especialistas de las universidades de Sevilla, Granada y Loyola y del Instituto de Emergencias y Seguridad Pública de Andalucía."
   ],
   "body": [
    "El Centro de la Igualdad de Alcalá de Guadaíra ha reunido a profesionales que atienden a mujeres víctimas de violencia de género en las Jornadas Técnicas Interprofesionales «Cuando atender también es proteger», según ha informado este viernes 27 de noviembre el Ayuntamiento. El objetivo es mejorar la primera atención para evitar la revictimización.",
    "Las jornadas forman parte de la programación municipal por el 25 de noviembre, Día Internacional de la Eliminación de la Violencia contra la Mujer. En ellas han participado la delegada municipal de Igualdad, Abril Castillo Sarmiento, y el teniente de alcaldesa Jesús Mora.",
    "## Quién ha participado",
    "Según el Ayuntamiento, han asistido profesionales de la justicia y la abogacía, de las fuerzas y cuerpos de seguridad, de la atención sanitaria y la salud mental, de los servicios sociales, de la coeducación y la orientación educativa, y de los servicios que acompañan y protegen a las víctimas.",
    "Las ponencias las han impartido especialistas en derecho, psicología, neurociencia e intervención social de las universidades de Sevilla, Granada y Loyola y del Instituto de Emergencias y Seguridad Pública de Andalucía.",
    "La delegada de Igualdad explicó, según la nota municipal, que la jornada busca crear «un espacio interprofesional de sensibilización, formación y reflexión práctica» sobre el impacto de la violencia de género. Castillo defendió que una primera respuesta «adecuada, coordinada y libre de revictimización» es clave para proteger a las mujeres, y que hay que entender sus reacciones en situaciones de crisis e identificar las necesidades de cada una.",
    "## Programa financiado por el Pacto de Estado",
    "Las jornadas se enmarcan en el programa municipal «Alcalá Actúa contra la Violencia de Género», financiado con fondos que transfiere el Ministerio de Igualdad a través del Pacto de Estado contra la Violencia de Género. Incluye talleres, conferencias y encuentros para centros educativos, jóvenes, asociaciones y familias.",
    "La programación del 25N incluyó el miércoles el <a href='#25n-acto-institucional-centro-igualdad-marchas-escolares'>acto institucional en el Centro de la Igualdad, con marchas de escolares</a>, en el que se reclamó un juzgado especializado para Alcalá.",
    "<span class='howto'><b>Ayuda a víctimas de violencia de género.</b> Teléfono 016, gratuito y que no deja rastro en la factura; también por WhatsApp en el 600 000 016. Emergencias: 112. En Alcalá, el Centro de la Igualdad atiende a mujeres durante todo el año.</span>"
   ],
   "seo": [
    "jornadas-violencia-genero-revictimizacion-centro-igualdad-alcala",
    "Jornadas contra la revictimización en Alcalá",
    "Profesionales de justicia, sanidad, policía y educación se forman en el Centro de la Igualdad de Alcalá para atender sin revictimizar a las mujeres.",
    [
     "violencia de género",
     "Centro de la Igualdad",
     "revictimización",
     "Abril Castillo",
     "Pacto de Estado",
     "25N"
    ]
   ],
   "iso": "2026-11-27",
   "hora": "22:35",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia"
  },
  {
   "id": "cautivo-david-cobos-proyectos-cristo-virgen-dolores-obra-social",
   "sec": "hermandades",
   "kicker": "Hermandades",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=k5pekHWeob0",
   "title": "El nuevo hermano mayor del Cautivo quiere encargar un Cristo para el regazo de la Virgen de los Dolores",
   "sub": "David Cobos prioriza poner en marcha una obra social con Cáritas y, tras la Semana Santa, buscar escultor para recuperar la iconografía original",
   "caption": "José David Cobos, hermano mayor de la Hermandad Servita de Jesús Cautivo, durante una entrevista en Alcalá de Guadaíra.",
   "foto": "cautivo-david-cobos-proyectos-tv.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "La nueva junta de la Hermandad Servita de Jesús Cautivo, presidida por José David Cobos, quiere encargar una talla de Cristo para el regazo de la Virgen de los Dolores.",
    "Su primera prioridad es poner en marcha una obra social para hermanos necesitados en colaboración con Cáritas Parroquial.",
    "La hermandad estrenará el techo de palio de la Esperanza el próximo Miércoles Santo y celebrará en 2028 los 50 años de la fusión Servita-Cautivo y en 2030 los 75 de la hechura del Cautivo."
   ],
   "body": [
    "La Hermandad Servita de Jesús Cautivo de Alcalá de Guadaíra quiere encargar una talla de Cristo para el regazo de María Santísima de los Dolores y recuperar así la iconografía original de la imagen. Lo ha explicado a El Panadero su nuevo hermano mayor, José David Cobos, que ganó las elecciones de octubre por 83 votos.",
    "Cobos aseguró que el proyecto es «un sueño añorado» por los hermanos. Todavía no hay escultor: la junta, que tomó posesión hace pocas semanas, dará los pasos para elegirlo próximamente. La talla, dijo, sería propia y hecha para la Virgen. Después de la Semana Santa, la hermandad se sentará a dar forma a ese proyecto.",
    "## Primero, la obra social",
    "La primera tarea, según el hermano mayor, es poner en marcha una obra social dirigida a los hermanos necesitados, en colaboración con Cáritas Parroquial. «Vamos a trabajar muchísimo por cumplir todos los proyectos», afirmó Cobos, que describió su equipo como una mezcla de hermanos de toda la vida y gente joven.",
    "Sobre la Virgen de los Dolores, que protagonizó una salida extraordinaria en octubre del año pasado, Cobos dijo que la hermandad trabajará para darle «su sitio», aunque no concretó si el objetivo incluye una salida procesional propia en la Semana Santa de Alcalá.",
    "## Palio, cultos y aniversarios",
    "Para Nuestra Señora de la Esperanza, la nueva junta estrenará el próximo Miércoles Santo el techo de palio presentado recientemente, un proyecto de la junta anterior. También mantiene el proyecto de un manto y una saya bordados, que se harán con un traje de luces donado por un hermano.",
    "Los priostes ya preparan el altar de los cultos de la Esperanza, cuyo día es el 18 de diciembre, con su función y su besamanos. El mandato coincidirá con dos aniversarios: en 2028 se cumplen 50 años de la fusión de la Hermandad Servita con la del Cautivo, y en 2030, 75 años de la hechura y bendición del Cautivo.",
    "Cobos, con 25 años como hermano, fue diputado de cultos y de formación. La entrevista se grabó antes del cabildo de oficiales que nombró <a href='#cautivo-vestidor-david-del-toro-nombramientos-capataces'>al nuevo vestidor y a los capataces</a>. Su candidatura se impuso en las elecciones de octubre.",
    "<span class='howto'><b>Próximos cultos del Cautivo.</b> Misa de hermandad el último viernes de cada mes, a las 20.00, en la parroquia de San Sebastián. Cultos de Nuestra Señora de la Esperanza: en torno al 18 de diciembre, con función y besamanos; la hermandad publicará el horario.</span>"
   ],
   "seo": [
    "cautivo-david-cobos-cristo-virgen-dolores-alcala",
    "Cautivo de Alcalá: un Cristo para la Virgen de los Dolores",
    "José David Cobos, nuevo hermano mayor del Cautivo de Alcalá, prioriza una obra social con Cáritas y encargar un Cristo para la Virgen de los Dolores.",
    [
     "Hermandad del Cautivo",
     "José David Cobos",
     "Virgen de los Dolores",
     "Esperanza",
     "Cáritas",
     "Semana Santa de Alcalá"
    ]
   ],
   "iso": "2026-11-27",
   "hora": "22:35",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia"
  },
  {
   "id": "voces-invisibles-bulanda-teatro-divertido-gutierrez-de-alba-29-noviembre",
   "sec": "cultura",
   "kicker": "Teatro",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=PLwjQl8HJbk&t=1020s",
   "title": "«Voces invisibles» lleva el domingo 29 al Gutiérrez de Alba una obra contra el racismo a beneficio de Bulanda",
   "sub": "La ONG Bulanda y Teatro Divertido destinan los 7 euros de cada entrada a sus proyectos; habrá coloquio con el público al terminar",
   "caption": "Cartel de la obra «Voces invisibles», de la ONG Bulanda y la Asociación Cultural Teatro Divertido.",
   "foto": "voces-invisibles-bulanda-tv.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "El Teatro Gutiérrez de Alba de Alcalá de Guadaíra acoge el domingo 29 de noviembre, a las 12.00, la obra «Voces invisibles», de la ONG Bulanda y la Asociación Cultural Teatro Divertido.",
    "La obra trata de los prejuicios, la discriminación y el racismo a través de cinco personajes con nombre africano.",
    "La entrada cuesta 7 euros y lo recaudado irá a proyectos de Bulanda, entre ellos un pozo para un colegio de 800 alumnos."
   ],
   "body": [
    "El Teatro Gutiérrez de Alba de Alcalá de Guadaíra acoge el domingo 29 de noviembre, a las 12.00, «Voces invisibles», una obra sobre la discriminación y el racismo que presentan la ONG Bulanda y la Asociación Cultural Teatro Divertido. Lo recaudado con las entradas, a 7 euros, irá a los proyectos de cooperación de la ONG.",
    "La historia parte de cinco personas convocadas a una sesión sin saber muy bien para qué. Tienen en común que todas llevan un nombre africano. A lo largo de la obra cuentan su trayectoria, los problemas que han vivido y algunas anécdotas.",
    "## Una obra para pensar",
    "Un responsable de Bulanda explicó a El Panadero que la obra pretende «hacer pensar» y que el público se pregunte cuál es su posición ante temas como el racismo. Aborda también las desigualdades de trato y los prejuicios sociales. Al terminar, se abrirá un espacio de diálogo para que los asistentes compartan sus impresiones.",
    "El montaje está producido y dirigido por Teatro Divertido, con la participación de Bulanda, y cuenta con financiación de la Diputación de Sevilla, según los créditos del propio cartel.",
    "## Un pozo para un colegio",
    "La recaudación se destinará a los proyectos pendientes de la ONG. El que tienen más avanzado, posiblemente en Guinea Ecuatorial, es la construcción de un pozo para un colegio de 800 alumnos que no tiene agua suficiente y que daría servicio también a una barriada cercana.",
    "Bulanda trabaja desde 2019 en la República Democrática del Congo, donde ha construido pozos en comunidades rurales y ha rehabilitado centros de salud y orfanatos, además de apoyar proyectos de agricultura y ganadería, según la organización.",
    "El Gutiérrez de Alba tiene este fin de semana doble cita: el viernes 27 acogió <a href='#hamlet-guayomini-teatro-gutierrez-de-alba-27-noviembre'>un «Hamlet» con humor y música en directo</a>, y el domingo la música se traslada al <a href='#concierto-santa-cecilia-auditorio-riberas-29-noviembre'>Auditorio Riberas del Guadaíra con el concierto de Santa Cecilia</a>.",
    "<span class='howto'><b>«Voces invisibles».</b> Domingo 29 de noviembre de 2026, a las 12.00. Teatro Gutiérrez de Alba. Entrada: 7 euros, a beneficio de los proyectos de la ONG Bulanda. Venta anticipada en línea, a través de las redes de la ONG, y en taquilla desde media hora antes. Coloquio con el público al final.</span>"
   ],
   "seo": [
    "voces-invisibles-bulanda-teatro-gutierrez-de-alba",
    "«Voces invisibles», teatro contra el racismo en Alcalá",
    "El Teatro Gutiérrez de Alba de Alcalá acoge el domingo 29 la obra «Voces invisibles», de Bulanda y Teatro Divertido, a beneficio de un pozo en África.",
    [
     "Voces invisibles",
     "Bulanda",
     "Teatro Divertido",
     "Teatro Gutiérrez de Alba",
     "racismo",
     "cooperación"
    ]
   ],
   "iso": "2026-11-27",
   "hora": "22:35",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia"
  },
  {
   "id": "cabalgata-campo-beatas-coronacion-zambra-reyesilos-papeletas-beduinos",
   "sec": "cultura",
   "kicker": "Cabalgatas",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=PLwjQl8HJbk&t=1196s",
   "title": "El Campo de las Beatas corona el domingo 29 a su Estrella y ReyeSilos reparte las papeletas de beduino",
   "sub": "Claudia Ruiz será la Estrella de la Ilusión del barrio; ReyeSilos atiende el sábado 28 de 11.00 a 13.00 en su sede",
   "caption": "Una carroza de la Cabalgata de Reyes del Campo de las Beatas recorre el barrio en una edición anterior.",
   "foto": "cabalgatas-beatas-reyesilos-tv.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "La Cabalgata de Reyes Magos del Campo de las Beatas celebra el domingo 29 de noviembre, a partir del mediodía, su acto de coronación en el restaurante Zambra.",
    "Claudia Ruiz será la Estrella de la Ilusión; entre los Reyes Magos de esta edición figuran Francisco Aguilera y Francisco José Chamorro.",
    "La Cabalgata ReyeSilos reparte papeletas de sitio para beduinos el viernes 27, de 17.00 a 20.00, y el sábado 28, de 11.00 a 13.00, en su sede; la edad mínima es 11 años."
   ],
   "body": [
    "La Cabalgata de Reyes Magos del Campo de las Beatas, en Alcalá de Guadaíra, celebra el domingo 29 de noviembre su acto de coronación, en el que presenta a quienes protagonizarán el cortejo del próximo 5 de enero. Será a partir del mediodía en el restaurante Zambra, con los miembros de la organización y las personas vinculadas a la cabalgata.",
    "La Estrella de la Ilusión de esta edición será Claudia Ruiz. Entre los Reyes Magos que recorrerán el barrio figuran Francisco Aguilera y Francisco José Chamorro.",
    "La asociación del Campo de las Beatas ya repartió la semana pasada las <a href='#cabalgatas-beduinos-campo-beatas-almuerzo-coronacion-reyesilos'>papeletas de sitio para sus beduinos</a>, con un precio de 30 euros más otros 30 de fianza.",
    "## Papeletas de ReyeSilos",
    "La Cabalgata ReyeSilos, la del barrio de Silos, reparte este fin de semana las papeletas de sitio para los beduinos que quieran acompañar a sus Reyes en 2027, según ha anunciado en sus redes sociales. La primera convocatoria fue el viernes 27, de 17.00 a 20.00, y la segunda es el sábado 28, de 11.00 a 13.00. Las dos se atienden en la sede de la cabalgata.",
    "La organización fija una edad mínima de 11 años, cumplidos, y no pone límite de edad máxima. En el caso de los menores, la papeleta tiene que tramitarla su padre o su madre. ReyeSilos no ha detallado el precio de la papeleta en la información difundida.",
    "ReyeSilos coronó el 21 de noviembre a sus Reyes y su Estrella y ya tiene <a href='#cartel-reyesilos-2027-eliseo-leon-rodriguez'>cartel para 2027</a>. La cabalgata colabora además con Cáritas Parroquial de la Inmaculada junto a las hermandades del Perdón y San Mateo.",
    "Las cabalgatas de barrio completan en Alcalá el desfile principal de la tarde del 5 de enero, que organiza la Asociación de la Cabalgata de Reyes, cuyo taller <a href='#cabalgata-reyes-2027-construccion-carrozas-taller-grinch'>construye más de una docena de carrozas nuevas</a>.",
    "<span class='howto'><b>Coronación del Campo de las Beatas.</b> Domingo 29 de noviembre, desde el mediodía, restaurante Zambra. <b>Papeletas de beduino de ReyeSilos.</b> Sábado 28 de noviembre, de 11.00 a 13.00, en la sede de la cabalgata. Edad mínima: 11 años; los menores, con su padre o su madre.</span>"
   ],
   "seo": [
    "cabalgata-campo-beatas-coronacion-reyesilos-papeletas",
    "Cabalgatas de Alcalá: coronación y papeletas de beduino",
    "La Cabalgata del Campo de las Beatas corona el domingo 29 a su Estrella de la Ilusión y ReyeSilos reparte el sábado 28 las papeletas de beduino.",
    [
     "Cabalgata del Campo de las Beatas",
     "ReyeSilos",
     "Reyes Magos 2027",
     "beduinos",
     "Silos",
     "cabalgatas de barrio"
    ]
   ],
   "iso": "2026-11-27",
   "hora": "22:35",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia"
  },
  {
   "id": "comercios-emblematicos-ferreteria-mora-pedro-rusillo",
   "sec": "economia",
   "kicker": "Comercio",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=PLwjQl8HJbk&t=422s",
   "title": "Ferretería Mora y Pedro Rusillo, distinguidos como comercios emblemáticos de la provincia de Sevilla",
   "sub": "La Cámara de Comercio de Sevilla reconoce a los dos establecimientos de Alcalá por llevar más de 40 años abiertos",
   "caption": "Representantes de Ferretería Mora y de Pedro Rusillo, con sus distintivos, junto a la alcaldesa, Ana Isabel Jiménez, y la delegada de Comercio, Paula Fuster, en la Cámara de Comercio de Sevilla.",
   "foto": "comercios-emblematicos-mora-rusillo-of.jpg",
   "fotocredito": "Ayuntamiento de Alcalá de Guadaíra",
   "claves": [
    "La Cámara de Comercio de Sevilla ha reconocido a Ferretería Mora y a Pedro Rusillo, de Alcalá de Guadaíra, como Comercios Emblemáticos de la Provincia, un distintivo que este año reciben 15 negocios de 10 municipios.",
    "El distintivo se concede a comercios con más de 40 años de trayectoria y forma parte del programa de apoyo al comercio minorista de la Cámara.",
    "Ferretería Mora abrió en 1928 como ferretería de barrio y hoy tiene una nave de exposición de más de 650 metros cuadrados y un almacén de 900.",
    "La alcaldesa, Ana Isabel Jiménez, y la delegada de Comercio, Paula Fuster, asistieron a la entrega el jueves 26 de noviembre."
   ],
   "body": [
    "Dos negocios de Alcalá de Guadaíra, Ferretería Mora y Pedro Rusillo, han recibido este jueves 26 de noviembre el distintivo de Comercios Emblemáticos de la Provincia que concede la Cámara de Comercio de Sevilla a los establecimientos con más de 40 años de actividad, según el Ayuntamiento y la información recogida por El Panadero.",
    "A la entrega asistieron la alcaldesa, Ana Isabel Jiménez, y la delegada municipal de Comercio, Paula Fuster. La foto difundida por el Ayuntamiento muestra a representantes de los dos negocios con sus diplomas en la escalera de la sede de la Cámara, en Sevilla.",
    "## Qué reconoce el distintivo",
    "La Cámara otorga este reconocimiento junto a los ayuntamientos y las asociaciones empresariales de la provincia. Está reservado a comercios con más de cuatro décadas de trayectoria y se enmarca en su programa de apoyo al comercio minorista, que incluye acciones de promoción, digitalización y campañas para impulsar el consumo responsable, según la nota municipal.",
    "Según el Ayuntamiento, el distintivo busca también apoyar la consolidación de estos negocios y su continuidad entre generaciones, además de su promoción y modernización.",
    "La alcaldesa presentó a los dos negocios como un ejemplo del carácter emprendedor de Alcalá y de la perseverancia de los comerciantes frente a las crisis, y destacó, según la nota, su «cercanía y calidad de servicio a la ciudadanía». En su perfil de Facebook, Jiménez añadió que ambos están «muy presentes en la memoria de los alcalareños».",
    "La Federación de Industriales y Comerciantes de Alcalá (FICA) también ha felicitado a las dos empresas en sus redes sociales por el reconocimiento a «su trayectoria, esfuerzo y compromiso con el comercio local». La federación lleva esta semana una campaña para animar a comprar en las tiendas de la ciudad, como contó El Panadero en <a href='#fica-black-friday-campana-comercio-local'>su llamamiento por el Black Friday</a>.",
    "La Cámara ha concedido este año el distintivo a 15 negocios de 10 municipios de la provincia, entre ellos los dos de Alcalá, dentro del Plan de Comercio Minorista 2026. La historia de Ferretería Mora arranca en 1928 como una pequeña ferretería de barrio en el centro de Alcalá; hoy está especializada en suministro industrial y cuenta con una nave de exposición de más de 650 metros cuadrados y un almacén de 900. Pedro Rusillo es otro nombre ligado durante décadas al comercio tradicional de la ciudad.",
    "<span class='howto'><b>Comercios Emblemáticos de la Provincia.</b> Lo concede la Cámara de Comercio de Sevilla con ayuntamientos y asociaciones empresariales. Requisito: más de 40 años de trayectoria. Distinguidos este año: 15 negocios de 10 municipios; en Alcalá, Ferretería Mora y Pedro Rusillo (26 de noviembre de 2026).</span>"
   ],
   "seo": [
    "comercios-emblematicos-ferreteria-mora-pedro-rusillo-alcala",
    "Ferretería Mora y Pedro Rusillo, comercios emblemáticos",
    "La Cámara de Comercio de Sevilla distingue a Ferretería Mora y Pedro Rusillo, de Alcalá de Guadaíra, como comercios emblemáticos con más de 40 años.",
    [
     "Ferretería Mora",
     "Pedro Rusillo",
     "Cámara de Comercio de Sevilla",
     "comercio local",
     "FICA",
     "Paula Fuster"
    ]
   ],
   "iso": "2026-11-26",
   "hora": "22:20",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "actualizada": "2026-11-27T22:35"
  },
  {
   "id": "ayuda-17-millones-economia-circular-film-plastico-alcala",
   "sec": "economia",
   "kicker": "Industria",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=4wuOMIPhO1I&t=535s",
   "title": "Transición Ecológica propone 1,7 millones para un proyecto de Alcalá que reducirá el plástico virgen",
   "sub": "La inversión total es de 4,5 millones y busca reducir un 40 % el consumo de plástico virgen",
   "caption": "Bolsas de plástico en una línea de envasado. Imagen de recurso.",
   "foto": "ayuda-plastico-economia-circular-tv.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "El Ministerio para la Transición Ecológica ha incluido un proyecto ubicado en Alcalá de Guadaíra entre los beneficiarios de sus ayudas a la economía circular del plástico, con una propuesta de 1,7 millones de euros.",
    "El proyecto, de 4,5 millones de inversión total, incorpora equipos para reducir un 40 % el consumo de materia prima virgen en la fabricación de film plástico.",
    "Con esta segunda resolución, la convocatoria suma 117 proyectos en 14 comunidades autónomas y 153 millones de euros en ayudas."
   ],
   "body": [
    "Un proyecto industrial ubicado en Alcalá de Guadaíra figura entre los nuevos beneficiarios de las ayudas del Ministerio para la Transición Ecológica y el Reto Demográfico (MITECO) para impulsar la economía circular en el sector del plástico, con una propuesta de ayuda de 1,7 millones de euros para mejorar la sostenibilidad en la fabricación de film plástico.",
    "La iniciativa supone una inversión total de 4,5 millones de euros. Prevé incorporar nuevos equipos con los que reducir un 40 % el consumo de materia prima virgen, manteniendo las propiedades mecánicas y la calidad del producto final.",
    "## Dos proyectos nuevos",
    "La ayuda llega en una segunda resolución de la convocatoria, que incorpora dos proyectos: el de Alcalá y otro en Sant Boi de Llobregat (Barcelona). Entre los dos recibirán 3,3 millones de euros.",
    "Con estas incorporaciones, el programa alcanza los 117 proyectos beneficiarios en 14 comunidades autónomas, con 153 millones de euros en ayudas públicas y una inversión pública y privada que puede llegar a los 482 millones.",
    "En marzo, el Ministerio había anunciado la primera resolución de esta línea, con unos 150 millones para 115 proyectos, según <a href='https://www.miteco.gob.es/es/prensa/ultimas-noticias/2026/marzo/el-miteco-impulsa-la-circularidad-en-el-sector-del-plastico-con-.html'>su nota de prensa</a>.",
    "## Fondos europeos",
    "Las ayudas forman parte del Proyecto Estratégico para la Recuperación y Transformación Económica (PERTE) de Economía Circular, financiado con fondos europeos Next Generation EU. Su objetivo es reducir residuos y avanzar hacia procesos industriales más sostenibles, en este caso con menos plástico nuevo en los envases y embalajes.",
    "La información difundida sobre esta segunda resolución no identifica a la empresa que desarrollará el proyecto de Alcalá ni el polígono en el que se ubica.",
    "<span class='howto'><b>Ayudas a la economía circular del plástico.</b> Convoca: Ministerio para la Transición Ecológica (PERTE de Economía Circular, fondos Next Generation EU). Proyecto de Alcalá: 1,7 millones de ayuda propuesta sobre una inversión de 4,5 millones. Total de la convocatoria: 117 proyectos y 153 millones en ayudas.</span>"
   ],
   "seo": [
    "ayuda-economia-circular-plastico-alcala-film",
    "Alcalá: 1,7 millones para un proyecto de film plástico",
    "Transición Ecológica propone 1,7 millones de ayuda a un proyecto de Alcalá de Guadaíra que reducirá un 40 % el plástico virgen en la fabricación de film.",
    [
     "economía circular",
     "plástico",
     "Ministerio para la Transición Ecológica",
     "PERTE",
     "Next Generation EU",
     "industria"
    ]
   ],
   "iso": "2026-11-26",
   "hora": "22:20",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia"
  },
  {
   "id": "hamlet-guayomini-teatro-gutierrez-de-alba-27-noviembre",
   "sec": "cultura",
   "kicker": "Teatro",
   "src": "Ayuntamiento de Alcalá de Guadaíra",
   "fuente_url": "https://www.alcaladeguadaira.es/noticias/10037/la-obra-hamlet-de-shakespeare-llega-este-viernes-al-teatro-gutierrez-de-alba",
   "title": "El Gutiérrez de Alba acoge el viernes 27 un «Hamlet» con humor, música en directo y participación del público",
   "sub": "La compañía Guayominí, premiada en el Certamen Barroco Infantil del Festival de Almagro, actúa a las 20.30",
   "caption": "Público en el patio de butacas del Teatro Gutiérrez de Alba, en una imagen de archivo.",
   "foto": "hamlet-gutierrez-de-alba-of.jpg",
   "fotocredito": "Ayuntamiento de Alcalá de Guadaíra",
   "claves": [
    "El Teatro Gutiérrez de Alba de Alcalá de Guadaíra representa el viernes 27 de noviembre, a las 20.30, una versión de «Hamlet» de Guayominí Producciones.",
    "El montaje cuenta la historia de tres actores que discuten cómo interpretar la tragedia de Shakespeare, con canciones en directo y participación del público.",
    "Las entradas están a la venta en la web municipal entradas.alcaladeguadaira.es."
   ],
   "body": [
    "El Teatro Gutiérrez de Alba de Alcalá de Guadaíra programa el viernes 27 de noviembre, a las 20.30, «Hamlet», un montaje de la compañía Guayominí Producciones que revisa la tragedia de William Shakespeare con humor, canciones en directo y participación del público, según ha informado el Ayuntamiento.",
    "La obra, estrenada en 2024, parte de un juego teatral: tres actores con ideas muy distintas sobre cómo debe representarse «Hamlet» se proponen dar al público exactamente lo que quiere y se interrumpen una y otra vez. El cartel de la producción firma la dirección de Patricia Rodríguez y lleva en el reparto a Arantxa Ramos, Hugo Manso y la propia Patricia Rodríguez.",
    "La pregunta de fondo, según la presentación del montaje, es si los tres intérpretes lograrán terminar la función sin perderse en monólogos interminables y si averiguarán qué espera de un clásico el público del siglo XXI. La compañía lo plantea como una comedia de ritmo rápido sobre el propio oficio teatral.",
    "## Premiada en Almagro",
    "Según la nota municipal, la propuesta mezcla locura, tragedia y comedia con momentos de improvisación. El cartel la presenta como ganadora del 14.º Certamen Barroco Infantil del Festival Internacional de Teatro Clásico de Almagro.",
    "El delegado de Cultura, Christopher Rivas, ha animado a los vecinos a acudir a esta versión «renovada y trepidante» de un clásico, en la que los tres intérpretes defienden maneras opuestas de abordar el texto, según recoge la nota del Ayuntamiento.",
    "La función se suma a la agenda cultural de noviembre en Alcalá. La nota municipal no detalla el precio de las entradas, que se consulta en la web de venta.",
    "<span class='howto'><b>«Hamlet», de Guayominí Producciones.</b> Cuándo: viernes 27 de noviembre de 2026, 20.30. Dónde: Teatro Gutiérrez de Alba, Alcalá de Guadaíra. Entradas: entradas.alcaladeguadaira.es.</span>"
   ],
   "seo": [
    "hamlet-teatro-gutierrez-de-alba-alcala-guayomini",
    "«Hamlet» en el Teatro Gutiérrez de Alba de Alcalá",
    "El Teatro Gutiérrez de Alba de Alcalá de Guadaíra acoge el viernes 27 a las 20.30 un «Hamlet» de Guayominí con humor, música en directo y público activo.",
    [
     "Teatro Gutiérrez de Alba",
     "Hamlet",
     "Guayominí Producciones",
     "Christopher Rivas",
     "teatro",
     "Festival de Almagro"
    ]
   ],
   "iso": "2026-11-26",
   "hora": "22:20",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia"
  },
  {
   "id": "cautivo-vestidor-david-del-toro-nombramientos-capataces",
   "sec": "hermandades",
   "kicker": "Hermandades",
   "src": "Hermandad Servita de Jesús Cautivo (Facebook)",
   "fuente_url": "https://www.facebook.com/1160162549992960/posts/1170997605576121",
   "title": "La Hermandad del Cautivo nombra a David del Toro vestidor de sus dolorosas tras renovar sus cargos",
   "sub": "Las hermandades de Alcalá anuncian también nuevos capataces y el pregonero de la meditación ante el Cristo del Amor",
   "caption": "David del Toro Ríos, nuevo vestidor de María Santísima de los Dolores y Nuestra Señora de la Esperanza.",
   "foto": "cautivo-vestidor-david-del-toro-of.jpg",
   "fotocredito": "Facebook de la Hermandad Servita de Jesús Cautivo",
   "claves": [
    "La Hermandad Servita de Jesús Cautivo de Alcalá de Guadaíra ha designado a David del Toro Ríos vestidor de María Santísima de los Dolores y Nuestra Señora de la Esperanza.",
    "Su Junta de Gobierno acordó nuevos nombramientos en el Cabildo de Oficiales del miércoles 25 de noviembre.",
    "José Luis Jiménez Díaz ha sido nombrado capataz del paso de Nuestro Padre Jesús Cautivo y Rescatado."
   ],
   "body": [
    "La Hermandad Servita de Jesús Cautivo de Alcalá de Guadaíra ha designado a David del Toro Ríos vestidor de sus dos titulares marianas, María Santísima de los Dolores y Nuestra Señora de la Esperanza, según ha publicado la propia hermandad en su perfil de Facebook este jueves 26 de noviembre.",
    "Del Toro es natural de Morón de la Frontera y tiene trayectoria en el mundo cofrade y en la decoración floral para Semana Santa y eventos. Ha sido prioste segundo de la Hermandad de la Redención de Sevilla. Según la hermandad, viste ya a 12 imágenes, entre ellas María Santísima del Rocío Coronada, de Sevilla, y el Dulce Nombre de Bellavista, además de varias dolorosas de Morón, Bollullos Par del Condado, Ronda, Tocina y La Rinconada.",
    "## Nuevos cargos",
    "El nombramiento llega un día después de que la Junta de Gobierno, reunida en Cabildo de Oficiales el miércoles 25, acordara los nuevos cargos para esta etapa, según ha comunicado la hermandad. La hermandad eligió en octubre como hermano mayor a José David Cobos, como contó El Panadero en la información sobre sus elecciones.",
    "Uno de esos relevos se ha conocido por otra hermandad: la Asociación Parroquial de la Divina Pastora ha felicitado en Facebook a su hermano José Luis Jiménez Díaz, miembro de la cuadrilla de capataces de la Virgen, por su nombramiento como capataz del paso de Nuestro Padre Jesús Cautivo y Rescatado.",
    "La Hermandad de Jesús, por su parte, ha felicitado en sus redes a su hermano Enrique Pavón Arroyo por su designación como capataz de la Virgen de la Esperanza.",
    "## Meditación y Adviento",
    "La Hermandad de la Amargura ha anunciado que la Meditación ante el Santísimo Cristo del Amor del sábado 20 de febrero correrá a cargo de su hermano Roberto Portillo Hartillo, auxiliar de la Junta de Gobierno y miembro del equipo de capataces.",
    "La Hermandad del Soberano Poder ha presentado a María Santísima de la Caridad ataviada para el Adviento, con saya de brocado azul y manto malva. La dolorosa estrena una mantilla de tul bordado donada por un hermano.",
    "<span class='howto'><b>Hermandad Servita de Jesús Cautivo.</b> Casa hermandad: calle San Sebastián, 25. Atención a los hermanos: miércoles, de 19.30 a 21.00. Meditación ante el Cristo del Amor (Amargura): sábado 20 de febrero de 2027.</span>"
   ],
   "seo": [
    "cautivo-vestidor-david-del-toro-capataces-alcala",
    "El Cautivo nombra vestidor a David del Toro en Alcalá",
    "La Hermandad del Cautivo de Alcalá de Guadaíra nombra a David del Toro Ríos vestidor de sus dolorosas y José Luis Jiménez, capataz del paso del Señor.",
    [
     "Hermandad del Cautivo",
     "David del Toro Ríos",
     "vestidor",
     "capataces",
     "Hermandad de la Amargura",
     "Soberano Poder"
    ]
   ],
   "iso": "2026-11-26",
   "hora": "22:20",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia"
  },
  {
   "id": "coste-crianza-andalucia-828-euros-save-the-children",
   "sec": "economia",
   "kicker": "Familias",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=4wuOMIPhO1I&t=432s",
   "title": "Criar a un hijo en Andalucía cuesta de media 828 euros al mes, un 3 % más que hace dos años",
   "sub": "El gasto llega a 930 euros en la adolescencia; más de 194.000 hogares andaluces con hijos no llegan a cubrirlo",
   "caption": "Un niño juega en casa. Imagen de recurso.",
   "foto": "coste-crianza-andalucia-tv.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "Criar a un hijo en Andalucía cuesta una media de 828 euros al mes, un 3 % más que hace dos años, según el último informe de Save the Children.",
    "La alimentación es el principal gasto, con 249 euros al mes, y la vivienda ha pasado de 98 a 119 euros por hijo en dos años.",
    "Más de 194.000 hogares andaluces con hijos no tienen ingresos suficientes para cubrir el coste de la crianza."
   ],
   "body": [
    "Criar a un hijo en Andalucía, y por tanto también en Alcalá de Guadaíra, cuesta una media de 828 euros al mes, un 3 % más que hace dos años, según el último informe de Save the Children sobre el coste de la crianza. La organización advierte de que miles de familias andaluzas no llegan a cubrir esos gastos básicos.",
    "El informe calcula lo necesario para garantizar el bienestar de niños y adolescentes. La alimentación es la partida principal, con unos 249 euros al mes por hijo.",
    "## La vivienda pesa más",
    "La vivienda gana peso: el gasto atribuible a cada hijo ha pasado de 98 a 119 euros mensuales en dos años y puede llegar a 146 euros si se suman los suministros y otros gastos del hogar.",
    "El coste crece con la edad. En los tres primeros años de vida ronda los 600 euros al mes y en la adolescencia alcanza los 930 euros.",
    "Según Save the Children, más de 194.000 hogares andaluces con hijos no tienen ingresos suficientes para cubrir el coste de la crianza aunque dedicaran a ello toda su renta disponible, y cerca de la mitad de las familias destina al menos la mitad de sus ingresos a estos gastos.",
    "La organización pide reforzar las políticas públicas de apoyo a las familias, adaptar las ayudas al coste real de criar a un hijo y facilitar el acceso a una vivienda adecuada. El informe ofrece datos para el conjunto de Andalucía, sin desglose por municipios.",
    "<span class='howto'><b>Coste de la crianza en Andalucía (Save the Children).</b> Media: 828 euros al mes por hijo. De 0 a 3 años: unos 600 euros. Adolescencia: 930 euros. Alimentación: 249 euros. Vivienda: 119 euros (146 con suministros).</span>"
   ],
   "seo": [
    "coste-criar-hijo-andalucia-save-the-children",
    "Criar a un hijo en Andalucía cuesta 828 euros al mes",
    "Criar a un hijo en Andalucía cuesta 828 euros al mes de media, un 3 % más en dos años, y 930 en la adolescencia, según el informe de Save the Children.",
    [
     "Save the Children",
     "crianza",
     "familias",
     "pobreza infantil",
     "vivienda",
     "Andalucía"
    ]
   ],
   "iso": "2026-11-26",
   "hora": "22:20",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia"
  },
  {
   "id": "pp-tribuna-tranvia-vive-bomberos-apagones-san-rafael",
   "sec": "politica",
   "kicker": "La Tribuna",
   "iso": "2026-11-26",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=7I9r5MzRdAE&t=0s",
   "title": "El PP de Alcalá propone generadores para los cortes de luz y atribuye el retraso del tranvía a su complejidad",
   "sub": "Su portavoz, Esaú Pérez, reclama más medios para los bomberos y critica que VIVE Alcalá dependa de los préstamos del Ayuntamiento",
   "caption": "Esaú Pérez, portavoz del grupo municipal del PP, en el plató del programa La Tribuna.",
   "foto": "pp-la-tribuna-25-noviembre-tv.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "El portavoz del PP en Alcalá de Guadaíra, Esaú Pérez, defendió el miércoles 25 de noviembre que el retraso del tranvía hasta 2027 se debe a la complejidad técnica de la puesta en servicio.",
    "Pérez propuso que el Ayuntamiento disponga de entre 25 y 30 generadores para atender a vecinos que dependen de aparatos eléctricos durante los cortes de luz, con un coste que cifró en menos de 20.000 euros.",
    "El PP reclamó más personal y medios para los bomberos y sostuvo que la sociedad municipal VIVE Alcalá incumple su objetivo de limitar la responsabilidad económica del Ayuntamiento.",
    "Sobre las 84 viviendas de alquiler del Zacatín, cuyas obras ya han empezado, el portavoz dijo que el PP no celebrará nada hasta que estén entregadas y habitadas."
   ],
   "body": [
    "El portavoz del grupo municipal del PP en Alcalá de Guadaíra, Esaú Pérez, propuso el miércoles 25 de noviembre que el Ayuntamiento compre generadores para atender a los vecinos que dependen de aparatos eléctricos durante los cortes de luz, reclamó más medios para los bomberos y defendió el nuevo retraso del tranvía. Lo hizo en el programa La Tribuna.",
    "Sobre el tranvía, Pérez se refirió al <a href='#moreno-mitin-pp-alcala-tranvia-2027-29n'>mitin de Juanma Moreno en Alcalá</a>, en el que el presidente de la Junta situó en 2027 la puesta en servicio. Hasta ahora la fecha anunciada era el último trimestre de 2026. El portavoz atribuyó el cambio a la complejidad de la segunda fase, la de sistemas, comunicaciones y seguridad, y sostuvo que es preferible esperar unos meses a poner en marcha una instalación que luego dé problemas. Recordó que los seis trenes ya están en las cocheras.",
    "## Generadores y bomberos",
    "Pérez aseguró que en las últimas semanas se repiten los cortes de luz en distintos barrios, según las quejas de los vecinos en redes sociales. Admitió que el suministro no depende del Ayuntamiento, pero propuso que el municipio disponga de entre 25 y 30 generadores para atender a personas conectadas a respiradores o que usan sillas de ruedas eléctricas. Según sus cálculos, costarían menos de 20.000 euros. El PP ya lo planteó, dijo, tras el apagón general.",
    "En cuanto a los bomberos, el portavoz consideró prioritario atender la petición de más personal y medios que <a href='#bomberos-alcala-denuncian-falta-plantilla-vehiculo-altura'>hicieron públicas los representantes del colectivo</a>. Según esa denuncia, el servicio llega en unos cinco minutos a cualquier emergencia de la ciudad, pero si hace falta el camión de altura la respuesta sube a 15. Pérez recordó que los propietarios de viviendas pagan una tasa municipal para sostener el servicio de extinción de incendios.",
    "## Vivienda y VIVE Alcalá",
    "Sobre las <a href='#zacatin-84-viviendas-alquiler-adjudicacion-31-diciembre'>84 viviendas de alquiler del Zacatín</a>, cuyas obras ya han empezado, el portavoz dijo que el PP no celebrará nada hasta que estén entregadas y habitadas, y atribuyó el calendario a la cercanía de las elecciones municipales de 2027. Criticó además los nuevos préstamos a la sociedad municipal VIVE Alcalá <a href='#pleno-noviembre-led-vive-piscina-cabeza-hermosa'>aprobados en el Pleno de noviembre</a>: a su juicio, la empresa se creó para limitar la responsabilidad económica del Ayuntamiento y ese objetivo no se cumple si el Consistorio la financia. El gobierno municipal ha defendido en el Pleno que el préstamo de las 107 viviendas de VIVE se trasladará a los compradores.",
    "Pérez se refirió también al <a href='#pleno-noviembre-mociones-tomillar-protocolo-obras'>protocolo para reparar el entorno de las grandes obras</a>, aprobado por unanimidad a propuesta del PP, y puso como ejemplo el deterioro del acerado y los alcorques de la calle San Francisco tras las obras de la plaza del Duque. Pidió además que los delegados del gobierno expliquen sus propuestas en el primer turno de los debates del Pleno.",
    "## San Rafael y preguntas",
    "El portavoz reclamó para la barriada de San Rafael los mismos servicios que el resto de la ciudad, en limpieza, recogida de basura y atención a las quejas vecinales. A la pregunta de la portavoz del PSOE, Mª Ángeles Ballesteros, sobre la división interna de su partido, respondió que el trabajo de los seis concejales populares no se ve afectado.",
    "El PP dejó sus preguntas para los demás grupos, que responderán en las próximas semanas. Al PSOE le pregunta qué hará para buscar consenso en los presupuestos de 2027, que aún no se han presentado.",
    "<span class='howto'><b>La Tribuna.</b> Programa semanal de debate con los grupos municipales de Alcalá de Guadaíra, los miércoles por la noche. La próxima semana participa el PSOE.</span>"
   ],
   "seo": [
    "pp-alcala-generadores-apagones-bomberos-tranvia",
    "PP de Alcalá: generadores para apagones y tranvía en 2027",
    "El portavoz del PP de Alcalá, Esaú Pérez, propone generadores para los cortes de luz, pide más medios para bomberos y defiende el retraso del tranvía.",
    [
     "PP de Alcalá",
     "Esaú Pérez",
     "La Tribuna",
     "tranvía de Alcalá",
     "VIVE Alcalá",
     "bomberos",
     "cortes de luz",
     "San Rafael"
    ]
   ],
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "hora": "07:54"
  },
  {
   "id": "participacion-alcala-generales-secciones-guia-29n",
   "sec": "politica",
   "kicker": "Elecciones 29N",
   "iso": "2026-11-26",
   "hora": "07:55",
   "src": "Ministerio del Interior",
   "fuente_url": "https://infoelectoral.interior.gob.es/es/elecciones-celebradas/area-de-descargas/",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "Alcalá votó menos que la provincia en las cuatro últimas generales y 11 secciones bajaron del 60 % en 2023",
   "sub": "En julio de 2023 participó el 66,0 % del censo, frente al 70,2 % provincial; el domingo 29 se vota de 9.00 a 20.00 y sirve el DNI digital",
   "caption": "Participación en Alcalá de Guadaíra y en la provincia de Sevilla en las elecciones generales de 2016, abril de 2019, noviembre de 2019 y julio de 2023.",
   "foto": "participacion-alcala-generales-secciones-guia-29n-gfx.jpg",
   "fotocredito": "Gráfico El Panadero",
   "encuadre": "contain",
   "claves": [
    "Alcalá de Guadaíra tuvo una participación inferior a la de la provincia de Sevilla en las generales de 2016, abril de 2019, noviembre de 2019 y julio de 2023, según el Ministerio del Interior.",
    "En julio de 2023 votó en Alcalá el 66,0 % del censo de residentes, frente al 70,2 % del conjunto de la provincia.",
    "Once de las 49 secciones censales de Alcalá quedaron por debajo del 60 % de participación en 2023, con 12.849 electores; en abril de 2019 fueron cuatro.",
    "Las elecciones generales se celebran el domingo 29 de noviembre de 2026, de 9.00 a 20.00, y la Junta Electoral Central ha autorizado identificarse con el DNI digital."
   ],
   "body": [
    "Alcalá de Guadaíra votó menos que el conjunto de la provincia de Sevilla en las cuatro elecciones generales celebradas entre 2016 y 2023. En julio de 2023 participó el 66,0 % de su censo, frente al 70,2 % provincial, y 11 de sus 49 secciones censales quedaron por debajo del 60 %, según los datos del Ministerio del Interior.",
    "El análisis de El Panadero llega a tres días de las generales del domingo 29 de noviembre y completa <a href='#alcala-generales-secciones-2016-2023'>el mapa del voto por secciones publicado el 23 de noviembre</a>. Una sección censal agrupa a los electores de unas calles concretas, que votan en una o varias mesas.",
    "## Unos cuatro puntos por debajo de la provincia",
    "La distancia con la provincia apenas ha variado. En junio de 2016 votó en Alcalá el 65,5 % del censo, frente al 69,4 % provincial. En abril de 2019 fue el 71,4 %, frente al 75,2 %. En noviembre de 2019, el 66,9 %, frente al 70,6 %. En julio de 2023, el 66,0 %, frente al 70,2 %.",
    "Entre los municipios cercanos de tamaño similar, Dos Hermanas superó a Alcalá en 2023, con el 68,7 %, y Utrera se quedó en el 65,9 %. De los 59.569 electores residentes de Alcalá, 20.246 no votaron en las últimas generales.",
    "## Del 45 % al 82 % según la sección",
    "En 2023, las 11 secciones de Alcalá con una participación inferior al 60 % sumaban 12.849 electores, el 21,6 % del censo municipal. En abril de 2019, la cita con más participación de las cuatro, solo cuatro secciones bajaron de ese umbral.",
    "Las diferencias se repiten de una elección a otra. La sección de las calles Pino Blanco, Pino Real y Pino Piñonero fue la de mayor participación en las tres últimas generales, siempre por encima del 77 %, y en 2023 llegó al 81,9 %. La de la avenida de Salud Gutiérrez y las calles Pintor Luna Rubio y Maestro José Gandulfo no pasó del 52 % en ninguna y en 2023 se quedó en el 45,4 %.",
    "De las 40 secciones que han conservado un tamaño parecido en las cuatro citas, 39 votaron menos en 2023 que en abril de 2019 y 24 votaron menos que en 2016.",
    "El domingo, el Ministerio del Interior ofrecerá dos avances de participación, a las 14.00 y a las 18.00. En julio de 2023 había votado en Alcalá el 42,3 % del censo a las 14.00 y el 51,6 % a las 18.00.",
    "Las cifras se calculan sobre el censo de residentes en España y no incluyen el voto de los alcalareños que viven en el extranjero. El dato municipal de 2016 (65,5 %) procede del fichero de resultados por municipio de Interior; la suma de las secciones de la pieza del 23 de noviembre, que no recoge una parte del censo de aquel año, daba un 66,2 %.",
    "<span class='howto'><b>Para votar el domingo 29 de noviembre.</b> Horario: de 9.00 a 20.00; quien esté a esa hora en el colegio o en su acceso todavía puede votar. Identificación: DNI físico o digital (aplicación MiDNI), pasaporte o permiso de conducir, originales y con fotografía; el pasaporte y el permiso de conducir valen aunque estén caducados. No sirven las fotocopias ni el resguardo del DNI en trámite. Dónde votar: lo indica la tarjeta censal, que se envía desde el 2 de noviembre; también se consulta en la sede electrónica del INE con Cl@ve y en el teléfono de la Oficina del Censo Electoral, 900 343 232. Quien trabaje el domingo tiene derecho a hasta cuatro horas retribuidas para votar. Quien pidió el voto por correo debe entregarlo en Correos dentro del plazo fijado por la Junta Electoral Central (<a href='#voto-correo-plazo-ampliado-jueves-26-noviembre-29n'>plazo de entrega en Alcalá</a>). Fuentes: Ministerio del Interior y Junta Electoral Central. Datos de participación: Infoelectoral, resultados por municipio y por mesa de 2016 a 2023. Próxima actualización: el lunes 30 de noviembre, con los resultados del 29N en Alcalá.</span>"
   ],
   "seo": [
    "participacion-alcala-generales-secciones-29n",
    "Participación en Alcalá: generales de 2016 a 2023 y guía 29N",
    "Alcalá de Guadaíra votó menos que la provincia en las generales de 2016 a 2023 y 11 secciones bajaron del 60 % en 2023. Cómo votar el domingo 29N.",
    [
     "participación electoral",
     "elecciones generales 29N",
     "secciones censales",
     "Ministerio del Interior",
     "DNI digital",
     "cómo votar"
    ]
   ]
  },
  {
   "id": "campus-navidad-multideportivas-malasmananas-distrito-sur",
   "sec": "deportes",
   "kicker": "Deporte base",
   "iso": "2026-11-26",
   "src": "Ayuntamiento de Alcalá de Guadaíra",
   "fuente_url": "https://www.alcaladeguadaira.es/agenda/2026/december/2163/actividades-multideportivas-de-navidad",
   "title": "Alcalá abre la inscripción del campus deportivo de Navidad para 100 niños de 4 a 14 años",
   "sub": "Las Actividades Multideportivas se celebran seis días entre el 28 de diciembre y el 8 de enero en los complejos de Malasmañanas y Distrito Sur",
   "caption": "Cartel del Campus de Navidad de la Delegación de Deportes de Alcalá de Guadaíra.",
   "foto": "campus-navidad-multideportivas-cartel-of.jpg",
   "fotocredito": "Ayuntamiento de Alcalá de Guadaíra",
   "encuadre": "contain",
   "claves": [
    "El Ayuntamiento de Alcalá de Guadaíra tiene abierta la inscripción de las Actividades Multideportivas de Navidad, para niños y niñas de entre 4 y 14 años.",
    "El campus se celebra los días 28, 29 y 30 de diciembre y 4, 7 y 8 de enero en los complejos deportivos Malasmañanas y Distrito Sur, con 50 plazas en cada uno.",
    "El horario es de 9.00 a 14.00, con aula matinal de 8.00 a 9.00 y aula de recogida de 14.00 a 15.00."
   ],
   "body": [
    "El Ayuntamiento de Alcalá de Guadaíra ha abierto la inscripción de las Actividades Multideportivas de Navidad, un campus para niños y niñas de entre 4 y 14 años que se celebrará seis días de las vacaciones escolares en los complejos deportivos Malasmañanas y Distrito Sur, con 50 plazas en cada instalación.",
    "El programa lo organiza la Delegación de Deportes, que dirige Pedro Gracia, y ocupa los días 28, 29 y 30 de diciembre y 4, 7 y 8 de enero. Son días laborables de las vacaciones escolares de Navidad. En total, el Ayuntamiento ofrece 100 plazas entre las dos sedes.",
    "## Qué incluye",
    "Según la información municipal, la programación combina talleres, manualidades, juegos tradicionales y distintas disciplinas deportivas. El Ayuntamiento la presenta como una alternativa educativa y de ocio para el periodo navideño.",
    "Cada jornada va de 9.00 a 14.00. Las familias pueden usar además un aula matinal de 8.00 a 9.00 y un aula lúdica o de recogida de 14.00 a 15.00, de modo que la actividad puede cubrir de 8.00 a 15.00.",
    "La información municipal no detalla el precio de la inscripción, si las aulas matinal y de recogida tienen un coste aparte ni la fecha en que se cierra el plazo. Todo ello debe consultarse en el formulario de inscripción en línea.",
    "## Las dos sedes",
    "El complejo de Malasmañanas acoge también la piscina cubierta Los Alcores, que el Ayuntamiento reabrió tras una puesta a punto en agosto. El Distrito Sur reunió el 20 de noviembre a cientos de escolares en la <a href='#jornada-infancia-xii-paz-y-bien-20-noviembre'>XII Jornada por la Infancia</a>.",
    "El campus se suma a las Escuelas Deportivas Alcalareñas, que este curso ofrecen 19 disciplinas para unos 4.000 menores con la colaboración de 21 clubes y entidades de la ciudad, según el Ayuntamiento.",
    "<span class='howto'><b>Actividades Multideportivas de Navidad.</b> Para niños y niñas de 4 a 14 años. Días: 28, 29 y 30 de diciembre y 4, 7 y 8 de enero. Sedes: complejos deportivos Malasmañanas y Distrito Sur (50 plazas en cada uno). Horario: 9.00 a 14.00; aula matinal de 8.00 a 9.00 y aula de recogida de 14.00 a 15.00. Inscripción en línea: alcalaguadaira.procesasistemas.com/cgi-bin/inFini. Organiza: Delegación de Deportes del Ayuntamiento de Alcalá de Guadaíra.</span>"
   ],
   "seo": [
    "campus-navidad-actividades-multideportivas-alcala",
    "Campus de Navidad en Alcalá: inscripción para 4 a 14 años",
    "Alcalá de Guadaíra abre la inscripción de sus Actividades Multideportivas de Navidad: 100 plazas para niños de 4 a 14 años en Malasmañanas y Distrito Sur.",
    [
     "Actividades Multideportivas de Navidad",
     "campus de Navidad",
     "Delegación de Deportes",
     "Malasmañanas",
     "Distrito Sur",
     "deporte base"
    ]
   ],
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "hora": "07:54"
  },
  {
   "id": "25n-acto-institucional-centro-igualdad-marchas-escolares",
   "sec": "alcala",
   "kicker": "25N",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=kWkauvpYWE8&t=155s",
   "title": "Alcalá pide implicación social contra la violencia machista en el 25N y reclama un juzgado específico",
   "sub": "El acto institucional en el Centro de la Igualdad dio voz a alumnado de Secundaria y a la Asociación Alcalareña de Educación Especial, mientras los colegios marchaban hasta el Parque Centro",
   "caption": "Alumnas del IES Cristóbal de Monroy, durante el acto institucional del 25N en el Centro de la Igualdad de Alcalá de Guadaíra.",
   "foto": "25n-acto-institucional-centro-igualdad-tv.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "El Ayuntamiento de Alcalá de Guadaíra celebró el miércoles 25 de noviembre el acto institucional del Día Internacional de la Eliminación de la Violencia contra las Mujeres en el Centro de la Igualdad.",
    "La creadora de contenido Alba Guisado Olivares leyó el manifiesto; intervinieron alumnas del IES Cristóbal de Monroy y usuarios de la Asociación Alcalareña de Educación Especial.",
    "La alcaldesa, Ana Isabel Jiménez, dijo que el Ayuntamiento está solicitando un juzgado específico de violencia de género en Alcalá.",
    "Los centros educativos recorrieron la ciudad hasta el Parque Centro en la marcha escolar del 25N."
   ],
   "body": [
    "El Ayuntamiento de Alcalá de Guadaíra conmemoró el miércoles 25 de noviembre el Día Internacional de la Eliminación de la Violencia contra las Mujeres con un acto institucional en el Centro de la Igualdad, en el que reclamó la implicación de toda la sociedad. Los colegios marcharon esa mañana hasta el Parque Centro.",
    "El acto reunió a miembros de la corporación municipal y a vecinos. La lectura del manifiesto institucional corrió a cargo de Alba Guisado Olivares, creadora de contenido alcalareña que trabaja temas de concienciación social. El texto pide a toda la sociedad, «especialmente a los hombres y a los jóvenes», su máxima implicación contra la desigualdad y la violencia de género.",
    "Alumnas del IES Cristóbal de Monroy hablaron de los celos y del control en las relaciones de pareja jóvenes, y usuarios de la Asociación Alcalareña de Educación Especial (AAEE) pusieron el foco en las mujeres con discapacidad. «Pedimos que ninguna mujer con o sin discapacidad tenga que vivir la violencia en silencio», dijeron en su intervención.",
    "## Un juzgado específico",
    "La alcaldesa, Ana Isabel Jiménez (PSOE), explicó a El Panadero que el Ayuntamiento trabaja con los juzgados, la Fiscalía y la Policía Nacional y que está solicitando «un juzgado específico de violencia de género en Alcalá». Según el Ayuntamiento, la alcaldesa insistió además en la prevención en el entorno digital, el más usado por los jóvenes. La delegada de Igualdad, Abril Castillo Sarmiento (PSOE), recordó la programación <a href='#alcala-actua-violencia-genero-25n-2026'>«Alcalá Actúa contra la Violencia de Género»</a>, financiada con fondos del Pacto de Estado.",
    "Andalucía por Sí, por su parte, ha pedido con motivo del 25N reforzar las plantillas y los medios del Partido Judicial de Alcalá, de la Fiscalía especializada y de las unidades policiales del sistema VioGén, aplicar el Plan Municipal de Igualdad y dar una dotación estable al Centro Municipal de Información a la Mujer.",
    "## La marcha de los colegios",
    "En la marcha educativa, escolares de distintos centros confluyeron en el Parque Centro, donde interpretaron en lengua de signos el estribillo de la canción «Ni una más». El Ayuntamiento colabora con la cesión de camisetas.",
    "Según la Delegación del Gobierno contra la Violencia de Género, con datos a 23 de noviembre, 47 mujeres han sido asesinadas en España por sus parejas o exparejas en 2026, 12 de ellas en Andalucía. Desde 2003 la cifra asciende a 1.388 en España y a 282 en Andalucía.",
    "<span class='howto'>Ayuda: el teléfono 016 atiende a víctimas de violencia de género las 24 horas, es gratuito y no deja rastro en la factura. En Alcalá, el Centro Municipal de Información a la Mujer ofrece atención y asesoramiento. En una emergencia, 112.</span>"
   ],
   "seo": [
    "25n-alcala-acto-institucional-centro-igualdad",
    "25N en Alcalá: acto institucional y marcha escolar",
    "Alcalá de Guadaíra conmemora el 25N en el Centro de la Igualdad, pide implicación social y reclama un juzgado de violencia de género para la ciudad.",
    [
     "25N",
     "violencia de género",
     "Centro de la Igualdad",
     "Ana Isabel Jiménez",
     "IES Cristóbal de Monroy",
     "Asociación Alcalareña de Educación Especial"
    ]
   ],
   "iso": "2026-11-25",
   "hora": "22:09",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia"
  },
  {
   "id": "voto-correo-plazo-ampliado-jueves-26-noviembre-29n",
   "sec": "politica",
   "kicker": "Elecciones 29N",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=kWkauvpYWE8&t=1301s",
   "title": "Los votantes por correo de Alcalá tienen hasta el jueves 26 a las 14.00 para entregar su voto",
   "sub": "La Junta Electoral Central ha ampliado un día el plazo, que acababa este miércoles; solo afecta a quienes ya pidieron votar por correo",
   "caption": "Oficina de Correos en Alcalá de Guadaíra.",
   "foto": "voto-correo-plazo-jueves-26-tv.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "La Junta Electoral Central ha ampliado hasta el jueves 26 de noviembre el plazo para depositar el voto por correo de las generales del 29 de noviembre.",
    "El sobre se entrega en persona en cualquier oficina de Correos, en su horario habitual y en todo caso antes de las 14.00.",
    "La ampliación solo afecta a quienes solicitaron el voto por correo, cuyo plazo de solicitud terminó el 19 de noviembre."
   ],
   "body": [
    "Los electores de Alcalá de Guadaíra que pidieron votar por correo en las elecciones generales del domingo 29 de noviembre tienen hasta el jueves 26, como máximo a las 14.00, para entregar su voto en una oficina de Correos. La Junta Electoral Central ha ampliado un día el plazo, que inicialmente terminaba el miércoles 25.",
    "La medida solo afecta a quienes ya solicitaron esta modalidad y han recibido la documentación electoral en casa. El plazo para pedir el voto por correo terminó el 19 de noviembre, así que no es posible solicitarlo ahora.",
    "## Cómo se entrega",
    "El elector debe llevar personalmente a cualquier oficina postal el sobre con la documentación y acreditar su identidad con el DNI, el pasaporte o el permiso de conducir. La entrega se hace dentro del horario habitual de cada oficina y, en cualquier caso, antes de las dos de la tarde del jueves.",
    "Si no puede acudir, puede autorizar a otra persona para que lo entregue en su nombre. Para ello hace falta una autorización firmada por el elector y copia de los documentos de identidad de los dos.",
    "Correos trasladará después los sobres a las mesas electorales que correspondan, para que se cuenten el domingo junto al resto de papeletas.",
    "En las generales de 2023, el voto por correo registró en toda España una demanda muy superior a la habitual por coincidir con el verano. En esta convocatoria de noviembre no se ha dado a conocer el número de solicitudes en Alcalá.",
    "Para quien quiera contexto antes de votar, El Panadero publicó el 23 de noviembre <a href='#alcala-generales-secciones-2016-2023'>cómo votó la ciudad por secciones entre 2016 y 2023</a>.",
    "<span class='howto'><b>Voto por correo, elecciones generales del 29N.</b> Último día para entregarlo: jueves 26 de noviembre, hasta las 14.00 como máximo. Dónde: cualquier oficina de Correos. Qué llevar: el sobre con la documentación y el DNI, pasaporte o permiso de conducir. Por otra persona: autorización firmada y copias de los documentos de ambos.</span>"
   ],
   "seo": [
    "voto-correo-plazo-ampliado-jueves-26-noviembre",
    "Voto por correo: plazo hasta el jueves 26 a las 14.00",
    "La Junta Electoral Central amplía hasta el jueves 26 de noviembre, a las 14.00, el plazo para entregar en Correos el voto de las generales del 29N.",
    [
     "voto por correo",
     "elecciones generales 29N",
     "Junta Electoral Central",
     "Correos",
     "Alcalá de Guadaíra"
    ]
   ],
   "iso": "2026-11-25",
   "hora": "22:09",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia"
  },
  {
   "id": "clinicas-vivanta-oralis-cierre-pacientes-reclamar",
   "sec": "alcala",
   "kicker": "Consumo",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=kWkauvpYWE8&t=1142s",
   "title": "Los pacientes de Vivanta en Alcalá pueden reclamar el dinero de los tratamientos que quedaron sin hacer",
   "sub": "El grupo Aestes Dental, dueño de Vivanta y Oralis, está en liquidación; Consumo de la Junta explica cómo pedir la devolución y el historial clínico",
   "caption": "Fachada de una clínica de Vivanta Dental.",
   "foto": "clinicas-vivanta-oralis-cierre-tv.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "El cierre de clínicas del grupo Aestes Dental, que opera con las marcas Vivanta y Oralis, afecta también a pacientes de Alcalá de Guadaíra, donde la cadena tiene un centro.",
    "La compañía está en concurso de acreedores y en fase de liquidación.",
    "Los afectados pueden reclamar a la administración concursal, FTI & Partners, la parte pagada de los tratamientos no realizados.",
    "Quien financió el tratamiento con un crédito vinculado puede pedir a la financiera que suspenda los pagos, pero antes debe reclamar por escrito."
   ],
   "body": [
    "Los pacientes de las clínicas dentales Vivanta y Oralis con tratamientos pagados o financiados a medias pueden reclamar la devolución proporcional de lo que no recibieron. El cierre de centros del grupo Aestes Dental, en concurso de acreedores y en fase de liquidación, afecta también a vecinos de Alcalá de Guadaíra, donde la cadena tiene una clínica.",
    "La Dirección General de Consumo de la Junta de Andalucía ha detallado los pasos. El primero es reunir toda la documentación: contratos, presupuestos, facturas, justificantes de pago y cualquier papel que permita acreditar qué parte del tratamiento se hizo y cuál quedó pendiente.",
    "## A quién reclamar",
    "Las cantidades se comunican a la administración concursal, que gestiona FTI & Partners. El plazo ordinario para comunicar créditos ya ha terminado, pero Consumo aconseja enviar la documentación cuanto antes y preguntar si se admiten solicitudes fuera de plazo.",
    "Los pacientes tienen derecho a pedir copia de su historia clínica: historial odontológico, radiografías, fotografías, pruebas diagnósticas e informes, además de información sobre lo hecho y lo pendiente. Se solicita en los formularios de las webs de Vivanta y Oralis.",
    "## Si hay un crédito",
    "Quien pagó con un crédito vinculado puede pedir a la entidad financiera que suspenda los pagos y devuelva lo correspondiente a los servicios no prestados. La Junta advierte de que, antes de dejar de pagar cuotas, hay que presentar una reclamación formal por escrito a la financiera, para evitar consecuencias por impago.",
    "Ni el grupo ni la administración concursal han informado públicamente de cuántos pacientes de la clínica de Alcalá están afectados.",
    "<span class='howto'><b>Afectados por Vivanta y Oralis.</b> 1) Reúna contratos, facturas y justificantes. 2) Comunique lo pagado y no recibido a la administración concursal (FTI & Partners). 3) Pida su historia clínica en los formularios de las webs de Vivanta y Oralis. 4) Si hay crédito vinculado, reclame por escrito a la financiera antes de dejar de pagar. Dudas: Oficina Municipal de Información al Consumidor (OMIC) del Ayuntamiento o el servicio gratuito Consumo Responde de la Junta.</span>"
   ],
   "seo": [
    "vivanta-oralis-cierre-pacientes-reclamar-alcala",
    "Vivanta y Oralis: cómo reclamar en Alcalá",
    "Los pacientes de Vivanta y Oralis en Alcalá pueden reclamar lo pagado y no recibido tras la liquidación de Aestes Dental. Pasos que indica Consumo.",
    [
     "Vivanta",
     "Oralis",
     "Aestes Dental",
     "consumo",
     "OMIC",
     "Consumo Responde"
    ]
   ],
   "iso": "2026-11-25",
   "hora": "22:09",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia"
  },
  {
   "id": "precio-vivienda-alcala-sube-18-5-por-ciento-tercer-trimestre",
   "sec": "economia",
   "kicker": "Vivienda",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=63vzr2jOBaw&t=141s",
   "title": "El valor de la vivienda en Alcalá sube un 18,5 % en un año, la mayor subida del área metropolitana",
   "sub": "El barómetro de Global Analytics del tercer trimestre sitúa a Alcalá por delante de Camas, Tomares, Castilleja de la Cuesta y Dos Hermanas",
   "caption": "Viviendas en una calle de Alcalá de Guadaíra.",
   "foto": "vivienda-precio-alcala-18-por-ciento-tv.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "El valor residencial de Alcalá de Guadaíra subió un 18,5 % interanual en el tercer trimestre de 2026, según el barómetro de Global Analytics.",
    "Es el mayor incremento del área metropolitana de Sevilla, donde el valor medio es de 1.872 euros por metro cuadrado, un 12,6 % más.",
    "Idealista situaba en septiembre el precio anunciado en Alcalá en 1.704 euros por metro cuadrado, un 13,4 % más que un año antes.",
    "El Ministerio de Vivienda daba un valor tasado de la vivienda libre de unos 1.701 euros por metro cuadrado en el segundo trimestre, un 17,6 % más."
   ],
   "body": [
    "El valor de la vivienda en Alcalá de Guadaíra subió un 18,5 % entre el tercer trimestre de 2025 y el de 2026, el mayor incremento del área metropolitana de Sevilla. Así lo recoge el último barómetro del mercado residencial de Andalucía, elaborado por la consultora Global Analytics.",
    "La subida de Alcalá supera a la de Camas, del 16,2 %, y a las de Tomares, Castilleja de la Cuesta y Dos Hermanas, todas por encima del 15 %. En el conjunto del área metropolitana el valor medio alcanza los 1.872 euros por metro cuadrado, con un crecimiento anual del 12,6 %. En Sevilla capital se sitúa en 2.740 euros, un 11,2 % más que hace un año.",
    "## Otros indicadores",
    "Otras fuentes apuntan en la misma dirección. El portal Idealista situaba en septiembre el precio de la vivienda anunciada en Alcalá en 1.704 euros por metro cuadrado, un 13,4 % más que un año antes. Por zonas, el centro registraba la mayor subida, del 24,9 %, y Pinar de Oromana la más moderada, del 3,7 %.",
    "Los datos del Ministerio de Vivienda del segundo trimestre situaban el valor tasado de la vivienda libre en Alcalá en torno a 1.701 euros por metro cuadrado, con un aumento anual del 17,6 %.",
    "Las tres fuentes miden cosas distintas: el barómetro estima el valor residencial, Idealista recoge lo que piden los vendedores en sus anuncios y el Ministerio, el valor de tasación. Por eso las cifras no coinciden, aunque todas reflejan una subida de dos dígitos.",
    "## Debate en campaña",
    "El dato ha entrado en la campaña. El PP de Alcalá ha publicado en su perfil de Facebook que la subida se debe a que no se ha construido vivienda pública en una década, una crítica al gobierno de Ana Isabel Jiménez (PSOE). El Ayuntamiento sostiene que proyectos como el de Los Cercadillos, con 600 viviendas protegidas, buscan facilitar el acceso a la vivienda.",
    "El Panadero ya informó en octubre de la evolución de las compraventas y los precios en la ciudad.",
    "<span class='howto'>Datos: barómetro del mercado residencial de Andalucía de Global Analytics (tercer trimestre de 2026), Idealista (septiembre de 2026) y Ministerio de Vivienda (valor tasado, segundo trimestre de 2026).</span>"
   ],
   "seo": [
    "precio-vivienda-alcala-sube-18-por-ciento",
    "La vivienda en Alcalá sube un 18,5 % en un año",
    "El valor de la vivienda en Alcalá de Guadaíra sube un 18,5 % interanual, la mayor subida del área metropolitana de Sevilla según Global Analytics.",
    [
     "precio de la vivienda",
     "Global Analytics",
     "Idealista",
     "Ministerio de Vivienda",
     "área metropolitana de Sevilla",
     "Pinar de Oromana"
    ]
   ],
   "iso": "2026-11-25",
   "hora": "22:09",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia"
  },
  {
   "id": "contrato-comidas-domicilio-2-millones-58944-comidas",
   "sec": "alcala",
   "kicker": "Servicios sociales",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=63vzr2jOBaw&t=397s",
   "title": "Alcalá adjudica por más de dos millones el servicio de comidas a domicilio para mayores y dependientes",
   "sub": "El contrato, para cuatro años, prevé 58.944 comidas al año para usuarios de la ayuda a domicilio y menores de familias con pocos recursos",
   "caption": "Preparación de menús en bandejas para el reparto a domicilio.",
   "foto": "comidas-domicilio-contrato-tv.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "La Junta de Gobierno Local de Alcalá de Guadaíra ha adjudicado el servicio de comidas a domicilio por más de dos millones de euros para cuatro años.",
    "El contrato prevé 58.944 comidas al año, con primer y segundo plato, pan y postre.",
    "Va dirigido a mayores y dependientes del Servicio de Ayuda a Domicilio con esta prestación prescrita y a menores en riesgo de exclusión social.",
    "El personal de reparto podrá avisar a los servicios sociales de incidencias que detecte en los domicilios."
   ],
   "body": [
    "La Junta de Gobierno Local de Alcalá de Guadaíra ha adjudicado el servicio de comidas a domicilio vinculado a la ayuda a domicilio por un importe de más de dos millones de euros para los próximos cuatro años. El contrato prevé 58.944 comidas al año.",
    "El servicio se dirige sobre todo a personas mayores y dependientes que son usuarias del Servicio de Ayuda a Domicilio y que tienen prescrita esta prestación. Incluye también a menores en riesgo de exclusión social de familias con escasos recursos económicos.",
    "## Qué incluye",
    "La empresa adjudicataria se encarga de elaborar, conservar, envasar, transportar y entregar las comidas en casa, con un sistema de línea refrigerada. Cada menú tendrá primer plato, segundo, pan y postre, preferentemente fruta fresca de temporada.",
    "Según la teniente de alcaldesa de Cohesión Social y delegada de Servicios Sociales, Rocío Bastida (PSOE), los menús se adaptan a las necesidades y a las prescripciones médicas de cada usuario. La delegada explicó a El Panadero que la prestación facilita la vida a personas que no tienen movilidad o suficiente apoyo familiar.",
    "El contrato incluye un seguimiento de los usuarios: el personal que reparte las comidas podrá comunicar a los servicios sociales las incidencias o situaciones de vulnerabilidad que detecte en los domicilios.",
    "## Junto a la ayuda a domicilio",
    "La adjudicación llega después de que la Junta de Gobierno diera luz verde al nuevo contrato del Servicio de Ayuda a Domicilio, de más de 15 millones de euros para dos años y que atiende a más de un millar de personas, según la misma delegación.",
    "El Ayuntamiento no ha detallado en esta información qué empresa ha resultado adjudicataria ni cuándo empezará a prestar el servicio.",
    "<span class='howto'><b>Comidas a domicilio.</b> Para quién: usuarios del Servicio de Ayuda a Domicilio con la prestación prescrita y menores en riesgo de exclusión. Cómo acceder: a través de los Servicios Sociales municipales. Contrato: más de 2 millones de euros, cuatro años, 58.944 comidas al año.</span>"
   ],
   "seo": [
    "contrato-comidas-domicilio-alcala-mayores-dependientes",
    "Comidas a domicilio en Alcalá: contrato de 2 millones",
    "Alcalá adjudica por más de dos millones y cuatro años el servicio de comidas a domicilio: 58.944 comidas al año para mayores, dependientes y menores.",
    [
     "comidas a domicilio",
     "Servicio de Ayuda a Domicilio",
     "Servicios Sociales",
     "Junta de Gobierno Local",
     "mayores",
     "dependencia"
    ]
   ],
   "iso": "2026-11-25",
   "hora": "22:09",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia"
  },
  {
   "id": "cercadillos-centro-deportivo-obras-50-por-ciento",
   "sec": "deportes",
   "kicker": "Instalaciones",
   "src": "Ayuntamiento de Alcalá de Guadaíra",
   "fuente_url": "https://www.alcaladeguadaira.es/noticias/10034/las-obras-del-centro-deportivo-de-los-cercadillos-se-encuentran-al-50-de-su-ejecucion",
   "title": "Las obras del Centro Deportivo Los Cercadillos llegan al 50 % con la pista de atletismo de ocho calles",
   "sub": "El Ayuntamiento cifra la inversión en más de 7 millones; ahora se trabaja en el edificio principal y en un graderío de 531 asientos",
   "caption": "La alcaldesa, Ana Isabel Jiménez, recorre las obras del Centro Deportivo Los Cercadillos junto a técnicos.",
   "foto": "cercadillos-obras-50-por-ciento-of.jpg",
   "fotocredito": "Facebook del Ayuntamiento de Alcalá de Guadaíra",
   "claves": [
    "Las obras del Centro Deportivo Los Cercadillos, en Alcalá de Guadaíra, están al 50 % de ejecución, según el Ayuntamiento.",
    "La instalación tendrá una pista de atletismo de ocho calles y 400 metros de cuerda apta para competiciones oficiales.",
    "El graderío tendrá 531 asientos, 18 adaptados, y el recinto 80 plazas de aparcamiento.",
    "La inversión supera los 7 millones de euros, según la alcaldesa, Ana Isabel Jiménez."
   ],
   "body": [
    "Las obras del Centro Deportivo Los Cercadillos, en Alcalá de Guadaíra, han alcanzado el 50 % de su ejecución, según ha informado el Ayuntamiento tras la visita de la alcaldesa, Ana Isabel Jiménez (PSOE), el miércoles 25 de noviembre. Los trabajos se centran ahora en el edificio principal y en el graderío.",
    "La pieza central será una pista de atletismo de ocho calles y 400 metros de cuerda, con la que la ciudad podrá acoger competiciones oficiales. El proyecto incluye zonas para salto de longitud y triple, altura, pértiga y lanzamientos de peso y jabalina, además de una pista polifuncional en el espacio central para otros deportes.",
    "## Graderío y edificio",
    "El graderío tendrá 531 asientos, 18 de ellos adaptados a personas con movilidad reducida. La edificación, de 1.593 metros cuadrados, albergará vestuarios, gimnasio, zonas administrativas, consulta médica y espacio para los clubes. El recinto tendrá 80 plazas de aparcamiento, arbolado perimetral y una plaza pública nueva en la calle Hogaza, que se reurbaniza.",
    "La alcaldesa cifró la inversión en más de 7 millones de euros y calificó el centro como «uno de los proyectos clave de este mandato». Según el Ayuntamiento, la instalación servirá al deporte federado y al deporte base, y también para actividades educativas.",
    "## 600 viviendas protegidas",
    "El centro deportivo será el eje de un nuevo ámbito urbano de 56.000 metros cuadrados de suelo municipal, fruto de un acuerdo entre el Ayuntamiento y la Fundación San Francisco de Paula. Allí se levantarán 600 viviendas, todas protegidas, según la información municipal.",
    "El Ayuntamiento no ha precisado en esta información la fecha prevista de finalización de las obras ni la empresa que las ejecuta. Los Cercadillos ya apareció en el debate de las aportaciones de los grupos al presupuesto de 2027.",
    "<span class='howto'><b>Centro Deportivo Los Cercadillos.</b> Estado: 50 % de ejecución (25 de noviembre de 2026). Inversión: más de 7 millones de euros. Equipamiento: pista de atletismo de ocho calles, pista polifuncional, graderío de 531 asientos, 80 plazas de aparcamiento.</span>"
   ],
   "seo": [
    "centro-deportivo-cercadillos-obras-50-por-ciento",
    "Los Cercadillos, al 50 %: pista de atletismo en Alcalá",
    "Las obras del Centro Deportivo Los Cercadillos de Alcalá llegan al 50 %: pista de atletismo de ocho calles, graderío de 531 asientos y más de 7 millones.",
    [
     "Los Cercadillos",
     "pista de atletismo",
     "instalaciones deportivas",
     "Ana Isabel Jiménez",
     "Fundación San Francisco de Paula",
     "vivienda protegida"
    ]
   ],
   "iso": "2026-11-25",
   "hora": "22:09",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia"
  },
  {
   "id": "permiso-nacimiento-20-semanas-boe-1-marzo-2027",
   "sec": "economia",
   "kicker": "Conciliación",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=kWkauvpYWE8&t=924s",
   "title": "El permiso por nacimiento sube a 20 semanas por progenitor; la semana extra se podrá pedir desde marzo",
   "sub": "Las familias monoparentales tendrán 34 semanas; la norma, publicada en el BOE, entra en vigor el jueves 26 de noviembre",
   "caption": "Una mujer embarazada en su casa. Imagen de recurso.",
   "foto": "permiso-nacimiento-20-semanas-tv.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "El permiso por nacimiento y cuidado del menor pasa de 19 a 20 semanas por progenitor, retribuidas al 100 %.",
    "Las familias monoparentales tendrán 34 semanas.",
    "El real decreto-ley se publicó en el BOE el miércoles 25 de noviembre y entra en vigor el 26, pero la semana adicional solo podrá disfrutarse desde el 1 de marzo de 2027.",
    "Seis semanas son obligatorias tras el parto, 11 se reparten en el primer año y tres pueden usarse hasta que el menor cumpla ocho años."
   ],
   "body": [
    "El permiso por nacimiento y cuidado del menor pasa de 19 a 20 semanas para cada progenitor, retribuidas al 100 %, y alcanza las 34 semanas en las familias monoparentales. El real decreto-ley que lo regula se publicó el miércoles 25 de noviembre en el Boletín Oficial del Estado (BOE) y se aplica también en Alcalá de Guadaíra.",
    "La norma entra en vigor el jueves 26 de noviembre, pero la semana adicional solo podrá solicitarse y disfrutarse a partir del 1 de marzo de 2027. Se aplicará a los nacimientos y demás situaciones que se produzcan desde la entrada en vigor.",
    "## Cómo se reparte",
    "De las 20 semanas, seis deben disfrutarse de forma obligatoria inmediatamente después del nacimiento. Otras 11 pueden distribuirse de manera flexible durante el primer año de vida del bebé. Las tres restantes se pueden usar de forma acumulada o por semanas hasta que el menor cumpla ocho años.",
    "En las familias monoparentales, las 34 semanas se dividen en seis de descanso obligatorio, 22 durante el primer año y otras seis que pueden disfrutarse hasta los ocho años del menor.",
    "## Adopción y acogimiento",
    "La ampliación se aplica también a la adopción, la guarda con fines de adopción y el acogimiento. Los permisos son individuales e intransferibles: un progenitor no puede ceder sus semanas al otro.",
    "El cambio supone una semana más respecto al permiso que estaba en vigor hasta ahora, de 19 semanas por progenitor.",
    "<span class='howto'><b>Permiso por nacimiento y cuidado del menor.</b> Duración: 20 semanas por progenitor (34 en familias monoparentales), al 100 % del salario. Entrada en vigor: 26 de noviembre de 2026. Semana adicional: disfrutable desde el 1 de marzo de 2027. Reparto: 6 obligatorias tras el nacimiento, 11 en el primer año y 3 hasta los ocho años. La prestación se solicita a la Seguridad Social.</span>"
   ],
   "seo": [
    "permiso-nacimiento-20-semanas-progenitor",
    "Permiso por nacimiento: 20 semanas por progenitor",
    "El permiso por nacimiento sube a 20 semanas por progenitor y 34 en familias monoparentales; la semana extra se podrá disfrutar desde el 1 de marzo de 2027.",
    [
     "permiso por nacimiento",
     "BOE",
     "conciliación",
     "familias monoparentales",
     "Seguridad Social",
     "maternidad y paternidad"
    ]
   ],
   "iso": "2026-11-25",
   "hora": "22:09",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia"
  },
  {
   "id": "pena-solea-gala-33-concurso-nacional-cante-diego-benitez",
   "sec": "cultura",
   "kicker": "Flamenco",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=63vzr2jOBaw&t=672s",
   "title": "La Peña Soleá entrega el sábado 28 los premios de su 33.º Concurso Nacional de Cante con el alcalareño Diego Benítez en la final",
   "sub": "La jaenera Julia Moreno «La Debla» y el gaditano Pedro Cortés Cortés, ganadores; actúan también los cinco finalistas desde las 21.00",
   "caption": "Un cantaor y un guitarrista en el escenario de la Peña Cultural Flamenca Soleá de Alcalá, en una imagen de archivo.",
   "foto": "pena-solea-gala-concurso-cante-tv.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "La Peña Cultural Flamenca Soleá de Alcalá de Guadaíra celebra el sábado 28 de noviembre, a las 21.00, la gala de ganadores y finalistas de su 33.º Concurso Nacional de Cante Flamenco.",
    "Julia Moreno «La Debla», de Jaén, recibe el premio Manolito el de María, y Pedro Cortés Cortés, de San Roque (Cádiz), el premio Soleá de Alcalá.",
    "Entre los cinco finalistas está el cantaor alcalareño Diego Benítez."
   ],
   "body": [
    "La Peña Cultural Flamenca Soleá de Alcalá de Guadaíra celebra el sábado 28 de noviembre, a las 21.00, la gala de ganadores y finalistas de su Concurso Nacional de Cante Flamenco, que llega a su 33.ª edición. En la final actuará el cantaor alcalareño Diego Benítez.",
    "Los dos ganadores de este año son Julia Moreno, conocida como «La Debla», procedente de la provincia de Jaén, que recibirá el premio Manolito el de María, y Pedro Cortés Cortés, de San Roque (Cádiz), que se lleva el premio Soleá de Alcalá.",
    "## Cinco finalistas",
    "El premio Manolito el de María lleva el nombre de un cantaor alcalareño de referencia en la soleá de Alcalá, el estilo que también da nombre a la peña. El otro galardón, el premio Soleá de Alcalá, remite a ese mismo cante, uno de los más ligados a la historia flamenca de la ciudad y al que la peña dedica buena parte de su actividad.",
    "Junto a ellos subirán al escenario los cinco finalistas: Iván Segura «El Chasquío», de Alicante; Susana Romero, de Vejer de la Frontera (Cádiz); Juan Ruiz «El Juana», de Sevilla; Stefano Molín «El Nani», de Huelva, y el alcalareño Diego Benítez.",
    "El concurso reúne cada año a cantaores de distintas provincias y comunidades autónomas. Es una de las citas centrales del calendario de la peña, que mantiene una programación estable de cante y actividades de difusión.",
    "## Una peña con escuela",
    "La Soleá abrió sus puertas la semana pasada a <a href='#pena-solea-125-alumnos-institutos-dia-flamenco'>125 alumnos de tres institutos de Alcalá con motivo del Día del Flamenco</a>, una de sus actividades con centros educativos.",
    "El fin de semana musical de la ciudad se completa el domingo 29 con el <a href='#concierto-santa-cecilia-auditorio-riberas-29-noviembre'>concierto de Santa Cecilia en el Auditorio Riberas del Guadaíra</a>.",
    "<span class='howto'><b>Gala del 33.º Concurso Nacional de Cante Flamenco.</b> Sábado 28 de noviembre de 2026, a las 21.00. Organiza: Peña Cultural Flamenca Soleá de Alcalá. Ganadores: Julia Moreno «La Debla» (premio Manolito el de María) y Pedro Cortés Cortés (premio Soleá de Alcalá). La peña no ha detallado el precio de la entrada.</span>"
   ],
   "seo": [
    "pena-solea-gala-concurso-nacional-cante-flamenco",
    "Peña Soleá: gala del 33.º Concurso de Cante, el sábado 28",
    "La Peña Soleá de Alcalá celebra el sábado 28 la gala de su 33.º Concurso Nacional de Cante Flamenco, con el alcalareño Diego Benítez entre los finalistas.",
    [
     "Peña Soleá",
     "cante flamenco",
     "Diego Benítez",
     "concurso nacional de cante",
     "La Debla",
     "flamenco en Alcalá"
    ]
   ],
   "iso": "2026-11-25",
   "hora": "22:09",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia"
  },
  {
   "id": "cabalgata-reyes-2027-construccion-carrozas-taller-grinch",
   "sec": "cultura",
   "kicker": "Navidad",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=63vzr2jOBaw&t=815s",
   "title": "La Cabalgata de Reyes de Alcalá construye más de una docena de carrozas nuevas para el 5 de enero",
   "sub": "Diseñadores y carpinteros trabajan desde hace meses en el taller; habrá una carroza dedicada al Castillo y el viernes 27 sigue el ciclo de teatro infantil con «El Grinch»",
   "caption": "Una carroza de la Cabalgata de Reyes en construcción en su taller.",
   "foto": "cabalgata-carrozas-2027-taller-tv.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "La Cabalgata de Reyes Magos de Alcalá de Guadaíra estrena cada 5 de enero prácticamente todas sus carrozas: más de una docena de creaciones nuevas al año.",
    "Solo se conservan los tronos de los Reyes Magos, que se actualizan.",
    "Una de las carrozas de 2027 estará dedicada al Castillo de Alcalá.",
    "El IX Ciclo de Teatro Infantil de la Cabalgata sigue el viernes 27 de noviembre con «El Grinch» en la plaza de los Molinos, con entrada gratuita."
   ],
   "body": [
    "La Cabalgata de Reyes Magos de Alcalá de Guadaíra trabaja desde hace meses en la construcción de las carrozas que saldrán a la calle el 5 de enero de 2027. Como cada año, el cortejo estrenará prácticamente todas: son más de una docena de creaciones nuevas, que diseñadores y carpinteros levantan en su taller.",
    "La única excepción son los tronos de los Reyes Magos, que se conservan de un año a otro y se someten a trabajos de actualización para mantenerlos en buen estado.",
    "## Del boceto a la estructura",
    "El proceso empieza mucho antes de la Navidad. Primero llega el diseño; después, la estructura, y por último los elementos decorativos y los acabados. «Esto es poner la obra en tres dimensiones», explicó a El Panadero uno de los diseñadores, que destacó el momento en que los niños suben a las carrozas y «le dan vida» al tema.",
    "El mismo diseñador contó que le gusta cuidar la temática local y recordó que en ediciones anteriores el cortejo ha llevado versiones del tren de Alcalá, de los molinos y del Hotel Oromana. Para 2027 prepara una carroza dedicada al Castillo.",
    "Los responsables del taller subrayan que la seguridad de las estructuras es una de sus prioridades, para que el cortejo salga a la calle con garantías.",
    "## Teatro infantil",
    "Mientras tanto, la Cabalgata mantiene su IX Ciclo de Teatro Infantil, según ha publicado en su perfil de Facebook. El viernes 27 de noviembre, a las 18.00, la compañía Pequeños Duendes representa «El Grinch» en la plaza de los Molinos. El sábado 12 de diciembre, a las 12.00, Teatro Divertido pondrá en escena «Cazadores de tesoros» en la calle Antonio Guerra Ojeda.",
    "El cartel de la próxima salida ya se conoce: lo firma <a href='#cartel-cabalgata-reyes-2027-mariano-fernandez-goncer'>Mariano Fernández Goncer</a>.",
    "<span class='howto'><b>Teatro infantil de la Cabalgata.</b> «El Grinch»: viernes 27 de noviembre, 18.00, plaza de los Molinos. «Cazadores de tesoros»: sábado 12 de diciembre, 12.00, calle Antonio Guerra Ojeda. Entrada gratuita, para todos los públicos. Cabalgata de Reyes: 5 de enero de 2027.</span>"
   ],
   "seo": [
    "cabalgata-reyes-alcala-2027-carrozas-taller",
    "Cabalgata de Alcalá: carrozas nuevas para 2027",
    "La Cabalgata de Reyes de Alcalá construye más de una docena de carrozas nuevas para el 5 de enero, una dedicada al Castillo, y sigue su teatro infantil.",
    [
     "Cabalgata de Reyes Magos",
     "carrozas",
     "Navidad en Alcalá",
     "teatro infantil",
     "El Grinch",
     "Castillo de Alcalá"
    ]
   ],
   "iso": "2026-11-25",
   "hora": "22:09",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia"
  },
  {
   "id": "agenda-cofrade-triduo-angeles-zambomba-rosario-foro-consejo",
   "sec": "hermandades",
   "kicker": "Agenda cofrade",
   "src": "Hermandad de la Tercera Palabra (Facebook)",
   "fuente_url": "https://www.facebook.com/reel/1653900296179934/",
   "title": "La Madre de Dios de los Ángeles abre su triduo y el Consejo inicia el 1 de diciembre su Foro de Formación",
   "sub": "La Tercera Palabra celebra la función y el besamanos el domingo 29; el Rosario organiza el sábado su IV Zambomba en los Salesianos",
   "caption": "La Madre de Dios de los Ángeles, ataviada para los cultos en su honor.",
   "foto": "tercera-palabra-madre-de-dios-angeles-triduo-of.jpg",
   "fotocredito": "Facebook de la Hermandad de la Tercera Palabra",
   "claves": [
    "La Hermandad de la Tercera Palabra celebra el triduo a la Madre de Dios de los Ángeles los días 25, 26 y 27 de noviembre a las 20.30, y la función principal y el besamanos el domingo 29 a las 11.00.",
    "La Hermandad del Rosario celebra el sábado 28 su IV Zambomba en el patio del Colegio Salesianos desde las 16.30, con Juan Tejero, el grupo Tiritrán y DJ; la entrada cuesta 5 euros con consumición.",
    "El Consejo General de Hermandades y Cofradías abre el 1 de diciembre su Foro de Formación con una ponencia del arcipreste, José Antonio Martínez Jiménez."
   ],
   "body": [
    "La Hermandad de la Tercera Palabra de Alcalá de Guadaíra celebra del miércoles 25 al viernes 27 de noviembre, a las 20.30, el triduo a la Madre de Dios de los Ángeles. La función principal será el domingo 29 a las 11.00 y terminará con devoto besamanos, según ha publicado la hermandad en su perfil de Facebook.",
    "La cofradía ha abierto además un horario para fotógrafos y devotos que quieran fotografiar a la dolorosa: de 19.00 a 20.00 los días del triduo.",
    "## Zambomba del Rosario",
    "La Hermandad del Rosario, que ya anunció a primeros de mes su IV Zambomba en el patio del Colegio Salesianos el sábado 28 de noviembre, ha publicado en Facebook el orden de actuaciones. El programa empieza a las 16.30 con la zambomba de Juan Tejero; a las 18.30 actúa el grupo flamenco Tiritrán y a las 20.00, DJ Alejandroff. La hermandad vende también adornos navideños con sus titulares a beneficio de su bolsa de caridad, a 3 euros la unidad y 5 la pareja.",
    "La entrada cuesta 5 euros e incluye una consumición, un plato de garbanzos, según explicó la hermandad a El Panadero. Se vende en la casa hermandad, a través de los miembros de la junta y en línea. La jornada lleva por lema «Que suenen los villancicos y se encienda la Navidad», tendrá ambigú a precios populares y lo recaudado ayuda a financiar la bolsa de caridad, la restauración de enseres y los estrenos de la cofradía.",
    "Ese mismo sábado, a las 17.30, la Hermandad de la Borriquita celebra su retiro de Adviento en la parroquia de San Agustín, dirigido por el párroco, José Antonio Martínez Jiménez.",
    "## Foro de Formación",
    "El Consejo General de Hermandades y Cofradías de Alcalá abre el martes 1 de diciembre su Foro de Formación con la ponencia «El desafío de evangelizar hoy desde nuestras Hermandades a la luz de la visita del Papa a España». La imparte José Antonio Martínez Jiménez, arcipreste de la ciudad y director espiritual del Consejo, según ha publicado este en Facebook. La inscripción se hace a través de un formulario en línea.",
    "El jueves 26, el Consejo y el Ayuntamiento cierran en el Museo el ciclo de conservación del patrimonio con <a href='#jesus-nazareno-ponencia-restauracion-paso-san-juan-museo'>la presentación del retablo de la Inmaculada y del paso de San Juan</a>.",
    "<span class='howto'><b>Agenda.</b> Triduo a la Madre de Dios de los Ángeles: 25, 26 y 27 de noviembre, 20.30; función y besamanos: domingo 29, 11.00. IV Zambomba del Rosario: sábado 28, desde las 16.30, Colegio Salesianos; entrada, 5 euros con consumición. Retiro de Adviento de la Borriquita: sábado 28, 17.30, San Agustín. Foro de Formación del Consejo: martes 1 de diciembre, inscripción en forms.gle/FMRBp1FkAi8b4gne8.</span>"
   ],
   "seo": [
    "triduo-madre-de-dios-angeles-zambomba-rosario-foro-consejo",
    "Agenda cofrade: triduo de los Ángeles y zambomba",
    "La Tercera Palabra celebra el triduo a la Madre de Dios de los Ángeles, el Rosario su IV Zambomba y el Consejo abre el 1 de diciembre su Foro de Formación.",
    [
     "Hermandad de la Tercera Palabra",
     "Madre de Dios de los Ángeles",
     "Hermandad del Rosario",
     "zambomba",
     "Consejo de Hermandades",
     "Foro de Formación"
    ]
   ],
   "iso": "2026-11-25",
   "hora": "22:09",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "actualizada": "2026-11-26T22:20"
  },
  {
   "id": "fica-black-friday-campana-comercio-local",
   "sec": "economia",
   "kicker": "Comercio",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=kWkauvpYWE8&t=1017s",
   "title": "FICA llama a comprar en las tiendas de Alcalá durante el Black Friday",
   "sub": "La federación de comerciantes lanza la campaña «Compra cerca, ahorra y apoya a nuestros comercios»",
   "caption": "Una calle comercial del centro de Alcalá de Guadaíra.",
   "foto": "fica-black-friday-comercio-calle-tv.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "La Federación de Industriales y Comerciantes de Alcalá (FICA) ha lanzado una campaña por el Black Friday para animar a comprar en los comercios de la ciudad.",
    "El lema es «Compra cerca, ahorra y apoya a nuestros comercios».",
    "FICA sostiene que el gasto en el comercio local mantiene negocios abiertos y empleo en Alcalá."
   ],
   "body": [
    "La Federación de Industriales y Comerciantes de Alcalá (FICA) ha lanzado una campaña con motivo del Black Friday para animar a los vecinos de Alcalá de Guadaíra a aprovechar las ofertas y promociones de los negocios de la ciudad. El lema resume su mensaje: «Compra cerca, ahorra y apoya a nuestros comercios».",
    "El Black Friday, que este año cae el viernes 28 de noviembre, se ha convertido en una de las semanas comerciales más importantes del año, con descuentos que muchos consumidores usan para adelantar las compras de Navidad. FICA, que lo ha difundido también en su perfil de Facebook, quiere que parte de ese gasto se quede en Alcalá.",
    "## El argumento de los comerciantes",
    "Según la federación, comprar en los establecimientos locales contribuye a mantener los negocios abiertos, sostener puestos de trabajo y la actividad de autónomos y pequeños empresarios que trabajan en la ciudad. FICA sostiene que ese dinero dinamiza la economía local, genera oportunidades para otros negocios y mantiene la vida en las calles y en los barrios.",
    "La federación añade a esos argumentos las ventajas que atribuye al comercio de proximidad: el trato directo, la atención personalizada y el conocimiento que los comerciantes tienen de sus clientes.",
    "FICA no ha detallado cuántos establecimientos participan con ofertas propias en la campaña ni si existe un distintivo para identificarlos.",
    "## Antes de la campaña de Navidad",
    "La campaña llega a las puertas de la temporada navideña, la de más ventas para el comercio. En los próximos días suelen sumarse las iniciativas de dinamización del centro y de los barrios que organizan el Ayuntamiento y las asociaciones de comerciantes.",
    "<span class='howto'><b>Black Friday en Alcalá.</b> Viernes 28 de noviembre de 2026 (muchas tiendas amplían las ofertas a toda la semana). Campaña de FICA: «Compra cerca, ahorra y apoya a nuestros comercios». Consejo de consumo: compare el precio anterior del producto y guarde el tique para cambios y garantías.</span>"
   ],
   "seo": [
    "fica-black-friday-comercio-local-alcala",
    "FICA anima a comprar en Alcalá en el Black Friday",
    "La Federación de Industriales y Comerciantes de Alcalá (FICA) lanza una campaña por el Black Friday para que los vecinos compren en el comercio local.",
    [
     "FICA",
     "Black Friday",
     "comercio local",
     "comercio de proximidad",
     "Federación de Industriales y Comerciantes de Alcalá"
    ]
   ],
   "iso": "2026-11-25",
   "hora": "22:09",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia"
  },
  {
   "id": "convocatoria-plaza-oficial-primera-mantenimiento-24-diciembre",
   "sec": "economia",
   "kicker": "Empleo público",
   "src": "Ayuntamiento de Alcalá de Guadaíra (Facebook)",
   "fuente_url": "https://www.facebook.com/1605699894935684/posts/1615814840590856",
   "title": "El Ayuntamiento de Alcalá convoca una plaza fija de oficial de primera de mantenimiento hasta el 24 de diciembre",
   "sub": "Es una plaza de personal laboral fijo por turno libre; la convocatoria salió en el BOE el 24 de noviembre y las bases están en la web municipal",
   "caption": "Cartel municipal de la oferta de empleo público.",
   "foto": "oficial-primera-mantenimiento-convocatoria-of.jpg",
   "fotocredito": "Facebook del Ayuntamiento de Alcalá de Guadaíra",
   "encuadre": "contain",
   "claves": [
    "El Ayuntamiento de Alcalá de Guadaíra convoca una plaza de personal laboral fijo, por turno libre, de oficial de primera de mantenimiento.",
    "El plazo de solicitudes va del 25 de noviembre al 24 de diciembre de 2026.",
    "El anuncio de la convocatoria se publicó en el BOE el 24 de noviembre; las bases y el formulario están en la plataforma municipal de convocatorias."
   ],
   "body": [
    "El Ayuntamiento de Alcalá de Guadaíra ha abierto la convocatoria de una plaza en propiedad de personal laboral fijo, por turno libre, de oficial de primera de mantenimiento. Las solicitudes pueden presentarse entre el 25 de noviembre y el 24 de diciembre de 2026, según ha informado el Ayuntamiento en su perfil de Facebook.",
    "El Boletín Oficial del Estado (BOE) publicó el martes 24 de noviembre el <a href='https://www.boe.es/boe/dias/2026/11/24/pdfs/BOE-A-2026-24668.pdf' target='_blank'>anuncio de la resolución de 18 de noviembre</a> por la que se convoca la plaza. Esa publicación es la que abre el plazo de presentación.",
    "## Bases y solicitud",
    "La convocatoria y las bases generales y específicas pueden consultarse en la web municipal, donde también está el formulario de inscripción, dentro de la plataforma de convocatorias del Ayuntamiento. Allí figuran los requisitos de titulación, el sistema de selección, las pruebas y la tasa de examen, que el Ayuntamiento no ha detallado en su anuncio.",
    "Al ser turno libre, puede presentarse cualquier persona que cumpla los requisitos de las bases, no solo personal que ya trabaje en el Ayuntamiento.",
    "## Otros procesos abiertos",
    "La plaza se suma a otros procesos de empleo público en marcha en la ciudad: la oposición a cinco plazas de bombero <a href='#bomberos-oposicion-cinco-plazas-primera-prueba-2-diciembre'>arranca con su primera prueba el 2 de diciembre</a>.",
    "<span class='howto'><b>Oficial de primera de mantenimiento (una plaza).</b> Tipo: personal laboral fijo, turno libre. Plazo: del 25 de noviembre al 24 de diciembre de 2026. Bases y formulario: web municipal, en alcalaguadaira.convoca.online. Anuncio: BOE de 24 de noviembre de 2026 (BOE-A-2026-24668).</span>"
   ],
   "seo": [
    "plaza-oficial-primera-mantenimiento-ayuntamiento-alcala",
    "Plaza de oficial de mantenimiento en Alcalá",
    "El Ayuntamiento de Alcalá de Guadaíra convoca una plaza fija de oficial de primera de mantenimiento por turno libre; plazo hasta el 24 de diciembre.",
    [
     "empleo público",
     "oferta de empleo",
     "Ayuntamiento de Alcalá de Guadaíra",
     "oposiciones",
     "BOE"
    ]
   ],
   "iso": "2026-11-25",
   "hora": "22:09",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia"
  },
  {
   "id": "nacimientos-defunciones-alcala-2025-ine",
   "sec": "alcala",
   "kicker": "Datos",
   "iso": "2026-11-25",
   "hora": "07:53",
   "src": "Instituto Nacional de Estadística",
   "fuente_url": "https://www.ine.es/dyngs/Prensa/es/MNP2025.htm",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "Alcalá registra 503 nacimientos y 580 defunciones en 2025 y suma cinco años con más muertes que nacimientos",
   "sub": "Los nacimientos han caído un 55,8 % desde 2009, más que en Dos Hermanas, Utrera y el conjunto de la provincia de Sevilla, según los datos definitivos del INE",
   "caption": "Gráfico con los nacimientos y las defunciones de vecinos de Alcalá de Guadaíra entre 2009 y 2025, según el INE.",
   "foto": "nacimientos-defunciones-alcala-2025-ine-gfx.jpg",
   "fotocredito": "Gráfico El Panadero",
   "encuadre": "contain",
   "claves": [
    "Alcalá de Guadaíra registró 503 nacimientos y 580 defunciones de vecinos en 2025, con un saldo vegetativo de 77 personas negativo, según el INE.",
    "Es el quinto año seguido con más defunciones que nacimientos: el saldo es negativo desde 2021.",
    "Los nacimientos han bajado un 55,8 % desde 2009, cuando hubo 1.139, frente al 33,7 % de Dos Hermanas, el 29,6 % de Utrera y el 40,3 % de la provincia.",
    "Alcalá tuvo en 2025 una tasa de 6,5 nacimientos por cada 1.000 habitantes, por debajo de Dos Hermanas (8,0) y Utrera (8,2)."
   ],
   "body": [
    "Alcalá de Guadaíra registró en 2025 un total de 503 nacimientos y 580 defunciones de vecinos empadronados en el municipio, según los datos definitivos del Movimiento Natural de la Población que el Instituto Nacional de Estadística (INE) publicó el 18 de noviembre de 2026. El saldo vegetativo, la diferencia entre ambos, fue negativo en 77 personas.",
    "Es el quinto año seguido en que en Alcalá mueren más vecinos de los que nacen. El saldo pasó a negativo en 2021, con 84 personas, y siguió así en 2022 (88), 2023 (135), 2024 (53) y 2025 (77). En 2009, el primer año de la serie municipal del INE, nacieron 647 vecinos más de los que fallecieron.",
    "Los 503 nacimientos de 2025 son seis menos que en 2024, un 1,2 % menos, y la segunda cifra más baja de la serie, solo por encima de los 472 de 2023. En 2009 nacieron 1.139 niños de madres residentes en Alcalá: la caída desde entonces es del 55,8 %. Desde 2015, cuando hubo 797, el descenso es del 36,9 %.",
    "Las defunciones fueron 580, 18 más que en 2024. Son un 17,9 % más que las 492 de 2009. El año con más fallecimientos de la serie fue 2021, con 625.",
    "## Nacimientos en Alcalá, Dos Hermanas y Utrera",
    "La caída de la natalidad en Alcalá es mayor que en los municipios de su entorno. Dos Hermanas registró 1.133 nacimientos en 2025, un 33,7 % menos que en 2009, y 924 defunciones, con lo que mantiene un saldo positivo de 209 personas. Utrera tuvo 433 nacimientos, un 29,6 % menos que en 2009, y 422 defunciones: un saldo positivo de 11.",
    "En el conjunto de la provincia de Sevilla nacieron 14.204 niños en 2025, un 40,3 % menos que en 2009, y murieron 16.895 personas. El saldo provincial fue negativo en 2.691 personas y lleva así desde 2020: es el sexto año consecutivo.",
    "Para comparar municipios de distinto tamaño, El Panadero ha calculado las tasas con la población del padrón a 1 de enero de 2025 que recoge el Instituto de Estadística y Cartografía de Andalucía (IECA): 77.718 habitantes en Alcalá, 142.463 en Dos Hermanas y 52.489 en Utrera. Alcalá tuvo 6,5 nacimientos por cada 1.000 habitantes, por debajo de Dos Hermanas (8,0) y Utrera (8,2). Su tasa de mortalidad fue de 7,5 por 1.000, frente a 6,5 en Dos Hermanas y 8,0 en Utrera.",
    "## Qué mide el saldo vegetativo",
    "La estadística cuenta los nacimientos según el municipio de residencia de la madre y las defunciones según el de residencia del fallecido, aunque el parto o la muerte ocurran en otra localidad, como un hospital de Sevilla. El saldo vegetativo no mide la evolución de la población, porque deja fuera las mudanzas: en 2024, según el IECA, llegaron a vivir a Alcalá 2.519 personas y se marcharon 1.892.",
    "<span class='howto'><b>De dónde salen los datos.</b> Instituto Nacional de Estadística, Movimiento Natural de la Población, datos definitivos de 2025 publicados el 18 de noviembre de 2026 (tablas de nacimientos y defunciones de capitales y principales municipios). La serie municipal empieza en 2009. La población de 2025 y las migraciones de 2024 proceden del IECA. El INE publica cada año los datos definitivos del año anterior.</span>"
   ],
   "seo": [
    "nacimientos-defunciones-alcala-2025-saldo-vegetativo",
    "Nacimientos en Alcalá: 503 en 2025 y 580 defunciones",
    "Alcalá de Guadaíra sumó en 2025 su quinto año con más defunciones que nacimientos: 503 bebés y 580 fallecidos, según el INE. Caída del 55,8 % desde 2009.",
    [
     "natalidad",
     "saldo vegetativo",
     "INE",
     "Movimiento Natural de la Población",
     "Dos Hermanas",
     "Utrera",
     "demografía"
    ]
   ]
  },
  {
   "iso": "2026-11-24",
   "hora": "21:54",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "id": "temporada-plantaciones-1200-arboles-plaza-lima",
   "sec": "alcala",
   "kicker": "Medio ambiente",
   "src": "Ayuntamiento de Alcalá de Guadaíra",
   "fuente_url": "https://www.alcaladeguadaira.es/noticias/10033/alcala-inicia-una-nueva-temporada-de-plantaciones-con-mas-de-1200-nuevos-arboles",
   "title": "Alcalá arranca una temporada de plantaciones con más de 1.200 árboles nuevos",
   "sub": "La campaña empezó con un abeto en la Plaza de Lima, pedido por los vecinos, y llegará a colegios, alcorques vacíos, el Monumento Natural y el futuro parque del Cerro de la Era",
   "caption": "Comienzo de la nueva temporada de plantaciones de árboles en Alcalá de Guadaíra.",
   "foto": "temporada-plantaciones-plaza-lima-of.jpg",
   "fotocredito": "Facebook del Ayuntamiento de Alcalá de Guadaíra",
   "claves": [
    "El Ayuntamiento de Alcalá de Guadaíra prevé plantar más de 1.200 árboles en la temporada que acaba de empezar.",
    "La campaña arrancó con la plantación de un abeto en la zona central de la Plaza de Lima, una petición de los vecinos.",
    "Incluye 115 árboles en 16 colegios públicos, reposición en alcorques vacíos y nuevas plantaciones en el Monumento Natural Riberas del Guadaíra.",
    "Las actuaciones forman parte del Plan de Reforestación 2024-2027 «Alcalá Más Verde», que se fijó como meta 5.000 árboles y 10.000 arbustos."
   ],
   "body": [
    "El Ayuntamiento de Alcalá de Guadaíra ha comenzado una nueva temporada de plantaciones en la que prevé incorporar más de 1.200 árboles en barrios, centros educativos, parques y espacios naturales del municipio. La campaña arrancó el martes 24 de noviembre con la plantación de un abeto en la Plaza de Lima.",
    "El abeto se ha colocado en la zona central de la plaza. Según el Ayuntamiento, era una demanda que los vecinos de la zona trasladaban desde hacía tiempo, y la idea es que el árbol se convierta en un símbolo de ese espacio y pueda adornarse en las fiestas de Navidad.",
    "La delegada de Monumento Natural, Medioambiente y Sostenibilidad, Luisa Campos, ha explicado que el objetivo de la campaña es «recuperar el arbolado que se ha perdido y llevar nuevos ejemplares a aquellos lugares donde hacen falta». Campos ha defendido que el aumento de la masa arbórea ayudará a reducir la temperatura en el entorno de cada ejemplar durante los veranos.",
    "## Dónde se plantará",
    "El programa reúne varias actuaciones. Una de ellas es la plantación de 115 árboles en 16 colegios públicos para crear sombra en los patios, un proyecto que El Panadero ya contó cuando el Ayuntamiento <a href='#arbolado-colegios-115-arboles-16-centros'>lo sacó a licitación</a> el 17 de noviembre.",
    "También seguirá la reposición de árboles en alcorques vacíos de calles y espacios públicos y habrá nuevas plantaciones en el Monumento Natural Riberas del Guadaíra. La nota municipal cita además otras ubicaciones urbanas: la entrada al túnel, el carril bici, la calle Malasmañanas y el futuro parque del Cerro de la Era. El Ayuntamiento no ha detallado cuántos ejemplares irán a cada punto ni el presupuesto total de la temporada.",
    "## El plan Alcalá Más Verde",
    "Todas estas plantaciones se enmarcan en el Plan de Reforestación 2024-2027 «Alcalá Más Verde», que se marcó como objetivo plantar 5.000 árboles y 10.000 arbustos entre espacios urbanos, parques, colegios y enclaves naturales. Según los datos que el propio Ayuntamiento dio al cerrar la campaña 2025-2026, el plan sumaba entonces más de 4.200 árboles plantados desde 2024.",
    "El Ayuntamiento trabaja además en el primer Plan Director del Arbolado de Alcalá, un documento técnico para conocer el estado de los árboles municipales, elegir las especies adecuadas para cada sitio y fijar criterios de conservación y mantenimiento. No hay fecha pública para su aprobación.",
    "<span class='howto'>Qué es: nueva temporada de plantaciones de arbolado municipal. Cuántos: más de 1.200 árboles, según la previsión del Ayuntamiento. Dónde: 16 colegios públicos, alcorques vacíos, Monumento Natural Riberas del Guadaíra, entrada al túnel, carril bici, calle Malasmañanas y parque del Cerro de la Era, entre otros. Información: Delegación de Monumento Natural, Medioambiente y Sostenibilidad.</span>"
   ],
   "seo": [
    "plantaciones-1200-arboles-alcala-mas-verde",
    "Alcalá plantará más de 1.200 árboles esta temporada",
    "El Ayuntamiento de Alcalá de Guadaíra inicia la temporada de plantaciones con más de 1.200 árboles en colegios, barrios y el Monumento Natural.",
    [
     "Alcalá Más Verde",
     "arbolado",
     "Luisa Campos",
     "Plaza de Lima",
     "Monumento Natural Riberas del Guadaíra",
     "Cerro de la Era"
    ]
   ]
  },
  {
   "iso": "2026-11-24",
   "hora": "21:54",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "id": "parques-empresariales-euc-un-millon-venta-liebre-cabeza-hermosa",
   "sec": "economia",
   "kicker": "Industria",
   "src": "Ayuntamiento de Alcalá de Guadaíra",
   "fuente_url": "https://www.alcaladeguadaira.es/noticias/10028/alcala-destina-a-la-conservacion-de-parques-empresariales-mas-de-un-millon-de-euros-a-traves-de-las-subvenciones-a-las-entidades-de-conservacion",
   "title": "El Ayuntamiento destina más de un millón de euros a la conservación de los parques empresariales",
   "sub": "Las ayudas financian obras como la mejora de viales y alumbrado en Venta la Liebre, de 220.000 euros, y las zonas verdes de Cabeza Hermosa",
   "caption": "Visita municipal a uno de los parques empresariales de Alcalá de Guadaíra.",
   "foto": "parques-empresariales-euc-visita-of.jpg",
   "fotocredito": "Facebook del Ayuntamiento de Alcalá de Guadaíra",
   "claves": [
    "El Ayuntamiento de Alcalá de Guadaíra destina más de un millón de euros a la conservación de parques empresariales mediante subvenciones a las Entidades Urbanísticas de Conservación.",
    "En Venta la Liebre se ejecuta una mejora de 220.000 euros, de los que el Ayuntamiento aporta más de 160.000.",
    "En Cabeza Hermosa, la primera fase de mejoras cuesta 110.000 euros y la aportación municipal es de 90.000.",
    "Las dos actuaciones están acogidas a la primera convocatoria de estas ayudas."
   ],
   "body": [
    "El Ayuntamiento de Alcalá de Guadaíra destina más de un millón de euros a la conservación de sus parques empresariales a través de las convocatorias de subvenciones a las Entidades Urbanísticas de Conservación (EUC), que gestionan el mantenimiento de los polígonos. Lo ha informado este martes 24 de noviembre.",
    "La alcaldesa, Ana Isabel Jiménez, recorrió las intervenciones con el delegado de Urbanismo y Planificación Estratégica, Jesús Mora, y el delegado de Desarrollo e Industria, Pablo Chain. Las EUC agrupan a los propietarios de cada polígono. Jiménez enmarcó estas ayudas en el Plan Estratégico Industrial «Alcalá, Corazón Industrial de Andalucía» y defendió la cooperación público-privada para mejorar los polígonos.",
    "## Venta la Liebre y Cabeza Hermosa",
    "La actuación de más importe es la del Parque Empresarial Venta la Liebre: 220.000 euros, de los que el Ayuntamiento aporta más de 160.000. Incluye limpieza y asfaltado de viales, pavimentos, bordillos, recogida de aguas y reparación de arquetas, además de un proyecto de alumbrado que sustituye luminarias y renueva acometidas, cuadros eléctricos y cableado. También se mejora la señalización vertical para ordenar la circulación.",
    "En el Parque Cabeza Hermosa se desarrolla la primera fase de mejoras, con un coste de 110.000 euros, de los que el Ayuntamiento paga 90.000. Se centra en rehabilitar y rediseñar las zonas verdes para dar más sombra y abaratar su mantenimiento, e incluye infraestructuras de recogida y tratamiento de residuos.",
    "Las dos obras están acogidas a la primera convocatoria de estas subvenciones. El Ayuntamiento no ha detallado a qué otras entidades y proyectos se reparte el resto del millón de euros.",
    "## El modelo de las entidades de conservación",
    "Pablo Chain explicó que la ordenanza municipal de las EUC busca que todas las zonas industriales de Alcalá se constituyan en entidades de conservación, porque, según el Ayuntamiento, dan más agilidad que las comunidades de propietarios en servicios como el alumbrado o los puntos limpios. Entre los proyectos que cita el gobierno municipal figuran también la videovigilancia, la gestión de emergencias y la regulación del tráfico en los polígonos.",
    "Jesús Mora sostuvo que Alcalá es «un referente industrial» y que el objetivo es que los parques empresariales sean «espacios innovadores, competitivos y atractivos para nuevos inversores».",
    "<span class='howto'>Qué son las EUC: entidades de los propietarios de un polígono que se ocupan de su conservación en colaboración con el Ayuntamiento. Ayuda municipal: más de un millón de euros en total, según el Ayuntamiento. Obras en marcha: Venta la Liebre (220.000 euros) y Cabeza Hermosa (110.000 euros, primera fase). Información: Delegación de Desarrollo e Industria.</span>"
   ],
   "seo": [
    "parques-empresariales-entidades-conservacion-ayudas",
    "Un millón para conservar los parques empresariales",
    "Alcalá de Guadaíra destina más de un millón de euros a las entidades de conservación de polígonos, con obras en Venta la Liebre y Cabeza Hermosa.",
    [
     "Venta la Liebre",
     "Cabeza Hermosa",
     "Entidades Urbanísticas de Conservación",
     "polígonos industriales",
     "Ana Isabel Jiménez",
     "Pablo Chain"
    ]
   ]
  },
  {
   "iso": "2026-11-24",
   "hora": "21:54",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "id": "estrella-san-agustin-utrera-b-rabesa-denuncia-incidentes",
   "sec": "deportes",
   "kicker": "Fútbol",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=63vzr2jOBaw&t=1004s",
   "title": "El CD Utrera denuncia agresiones e insultos racistas en Rabesa y la Estrella San Agustín lo niega",
   "sub": "Los hechos ocurrieron al acabar el partido del domingo 22, que ganó el Utrera B por 1-2; los dos clubes llevarán su versión al Comité de Competición",
   "caption": "Campo de fútbol de Rabesa, en Alcalá de Guadaíra, en una imagen de archivo.",
   "foto": "estrella-san-agustin-campo-rabesa-of.jpg",
   "fotocredito": "Archivo El Panadero",
   "claves": [
    "El CD Utrera denuncia que jugadores de su equipo sénior B sufrieron agresiones e insultos racistas al acabar el partido del domingo 22 de noviembre en Rabesa.",
    "La Estrella San Agustín reconoce un enfrentamiento entre jugadores de los dos equipos, pero niega que desde el club se profirieran insultos racistas.",
    "Según el CD Utrera, intervinieron siete agentes de la Policía Local.",
    "Ambos clubes llevarán la información de la que disponen al Comité de Competición."
   ],
   "body": [
    "El CD Utrera ha denunciado que varios jugadores de su equipo sénior B sufrieron agresiones físicas e insultos racistas al terminar el partido que jugaron el domingo 22 de noviembre en el campo de Rabesa, en Alcalá de Guadaíra, ante la Estrella San Agustín, que rechaza las acusaciones. El partido, del grupo primero de Segunda Andaluza sénior, lo ganó el Utrera B por 1-2.",
    "## La versión del CD Utrera",
    "En un comunicado, el CD Utrera sostiene que tras el pitido final se produjeron agresiones y vejaciones racistas contra algunos de sus futbolistas, hechos que califica de «intolerables». El club afirma que siete agentes de la Policía Local tuvieron que intervenir para frenar la situación y garantizar la seguridad de jugadores y cuerpo técnico, y agradece su actuación. Añade que sus servicios jurídicos reúnen el acta arbitral, partes médicos y otras pruebas para llevarlas a la Real Federación Andaluza de Fútbol y a las autoridades competentes.",
    "## La versión de la Estrella San Agustín",
    "La Estrella San Agustín ha respondido con otro comunicado. Reconoce que, como recoge el acta arbitral, al acabar el partido hubo un enfrentamiento entre jugadores de los dos equipos, pero asegura que nadie de su club profirió insultos racistas. Según su relato, varios miembros de la directiva entraron en el terreno de juego solo para separar a los implicados y evitar que el incidente fuera a más, y cuando llegaron los agentes el enfrentamiento ya había terminado. Ha anunciado además que estudiará acciones para defender su imagen ante lo que considera acusaciones falsas.",
    "El club alcalareño expresa su rechazo a cualquier tipo de violencia y a todo comportamiento racista o discriminatorio, y subraya que esos valores deben estar presentes en el deporte, en especial en el fútbol base.",
    "## Al Comité de Competición",
    "Las dos entidades han anunciado que emprenderán acciones por la vía que corresponda y que entregarán al Comité de Competición toda la información de que disponen. Será ese órgano federativo el que valore el acta arbitral y los informes de las partes.",
    "La Policía Local no ha informado públicamente sobre su intervención en el campo de Rabesa.",
    "<span class='howto'>Qué pasó: incidentes al final del partido Estrella San Agustín - Utrera B (1-2), el domingo 22 de noviembre en el campo de Rabesa. Versiones: el CD Utrera denuncia agresiones e insultos racistas; la Estrella San Agustín reconoce un enfrentamiento y niega los insultos racistas. Próximo paso: Comité de Competición.</span>"
   ],
   "seo": [
    "estrella-san-agustin-utrera-rabesa-incidentes",
    "Utrera denuncia racismo en Rabesa; la Estrella lo niega",
    "El CD Utrera denuncia agresiones e insultos racistas tras su partido en Rabesa ante la Estrella San Agustín, que lo niega. Irá al Comité de Competición.",
    [
     "Estrella San Agustín",
     "CD Utrera",
     "Rabesa",
     "Comité de Competición",
     "racismo en el fútbol",
     "fútbol base"
    ]
   ]
  },
  {
   "iso": "2026-11-24",
   "hora": "21:54",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "id": "alvaro-dominguez-mingorance-campeon-andalucia-motocross-85",
   "sec": "deportes",
   "kicker": "Motocross",
   "src": "Alcalá+Deporte",
   "fuente_url": "https://www.alcalamasdeporte.com/noticias/8449/alvaro-dominguez-mingorance-se-proclama-campeon-de-andalucia-de-motocross-2026",
   "title": "Álvaro Domínguez Mingorance, campeón de Andalucía de Motocross en 85 cc con nueve victorias en diez carreras",
   "sub": "El piloto alcalareño, de 13 años, se aseguró el título el domingo 22 de noviembre a falta de la última prueba, el 6 de diciembre en Sanlúcar de Barrameda",
   "caption": "Cartel de Álvaro Domínguez Mingorance como campeón de Andalucía de Motocross 2026 en 85 cc.",
   "foto": "alvaro-dominguez-campeon-motocross-of.jpg",
   "fotocredito": "Alcalá+Deporte",
   "claves": [
    "El alcalareño Álvaro Domínguez Mingorance se ha proclamado campeón de Andalucía de Motocross 2026 en la categoría de 85 cc.",
    "Ganó la penúltima prueba el domingo 22 de noviembre y sumó los 50 puntos que le aseguraban el título.",
    "Lleva nueve victorias en las diez carreras disputadas esta temporada.",
    "El campeonato termina el 6 de diciembre en Sanlúcar de Barrameda (Cádiz)."
   ],
   "body": [
    "El piloto alcalareño Álvaro Domínguez Mingorance, de 13 años, se proclamó el domingo 22 de noviembre campeón de Andalucía de Motocross 2026 en la categoría de 85 cc. Ganó la penúltima prueba del campeonato y se aseguró matemáticamente el título a falta de una carrera, según ha informado Alcalá+Deporte, el portal deportivo del Ayuntamiento de Alcalá de Guadaíra.",
    "Domínguez Mingorance, que corre con la escudería Eduardo Castro, terminó primero en esa prueba y sumó los 50 puntos que necesitaba para que ningún rival pudiera alcanzarle en la clasificación general.",
    "## Nueve de diez",
    "El balance de su temporada es de nueve victorias en las diez carreras disputadas.",
    "El campeonato autonómico se cerrará el domingo 6 de diciembre en Sanlúcar de Barrameda (Cádiz), donde el alcalareño correrá ya con el título asegurado.",
    "## Un otoño de títulos",
    "El de Domínguez Mingorance se suma a otros éxitos de deportistas de Alcalá en las últimas semanas. Diogo Miguel Silva <a href='#diogo-miguel-silva-campeon-mundo-k1-fabio-loisi'>se proclamó campeón del mundo de K1</a> y la joven boxeadora María Pavón <a href='#maria-pavon-oro-mejor-boxeadora-antequera'>ganó un nuevo oro y el trofeo a la mejor boxeadora</a> en Antequera.",
    "Alcalá+Deporte no ha detallado en qué circuito se disputó la penúltima prueba ni la ventaja de puntos con la que el piloto llega a la última cita.",
    "<span class='howto'>Campeonato de Andalucía de Motocross 2026, categoría 85 cc. Campeón: Álvaro Domínguez Mingorance (escudería Eduardo Castro). Balance: nueve victorias en diez carreras. Última prueba: domingo 6 de diciembre, en Sanlúcar de Barrameda (Cádiz).</span>"
   ],
   "seo": [
    "alvaro-dominguez-mingorance-campeon-andalucia-motocross",
    "Álvaro Domínguez, campeón andaluz de motocross 85 cc",
    "El alcalareño Álvaro Domínguez Mingorance, de 13 años, gana el Campeonato de Andalucía de Motocross 2026 en 85 cc con nueve victorias en diez carreras.",
    [
     "Álvaro Domínguez Mingorance",
     "motocross",
     "Campeonato de Andalucía de Motocross",
     "85 cc",
     "escudería Eduardo Castro",
     "deporte alcalareño"
    ]
   ],
   "encuadre": "contain"
  },
  {
   "iso": "2026-11-24",
   "hora": "21:54",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "id": "concierto-santa-cecilia-auditorio-riberas-29-noviembre",
   "sec": "cultura",
   "kicker": "Música",
   "src": "Ayuntamiento de Alcalá de Guadaíra",
   "fuente_url": "https://www.alcaladeguadaira.es/noticias/10032/alcala-de-guadaira-celebra-este-domingo-el-concierto-de-santa-cecilia-una-espectacular-oportunidad-para-disfrutar-de-la-musica",
   "title": "La Asociación Musical del Águila celebra Santa Cecilia el domingo 29 en el Auditorio Riberas del Guadaíra",
   "sub": "Actuarán la Coral Polifónica, la Orquesta de Cámara Ciudad de Alcalá, la Banda Académica, la Banda de Música y el coro infantil de su escuela; la entrada cuesta 5 euros",
   "caption": "Concierto de la Asociación Musical Nuestra Señora del Águila en el Auditorio Riberas del Guadaíra, en una imagen difundida por el Ayuntamiento.",
   "foto": "concierto-santa-cecilia-banda-aguila-of.jpg",
   "fotocredito": "Facebook del Ayuntamiento de Alcalá de Guadaíra",
   "claves": [
    "El concierto de Santa Cecilia será el domingo 29 de noviembre, a las 12.00, en el Auditorio Riberas del Guadaíra.",
    "Lo organiza la Asociación Musical Nuestra Señora del Águila con la Delegación de Cultura del Ayuntamiento.",
    "Participan cuatro formaciones de la asociación y el coro infantil de su escuela de música.",
    "Las entradas cuestan 5 euros y se venden en entradas.alcaladeguadaira.es."
   ],
   "body": [
    "La Asociación Musical Nuestra Señora del Águila celebrará el domingo 29 de noviembre, a las 12.00, su tradicional concierto de Santa Cecilia, patrona de los músicos, en el Auditorio Riberas del Guadaíra de Alcalá de Guadaíra. Lo organiza junto a la Delegación de Cultura del Ayuntamiento y las entradas cuestan 5 euros.",
    "Sobre el escenario estarán las formaciones de la asociación: la Coral Polifónica de Alcalá de Guadaíra, la Orquesta de Cámara Ciudad de Alcalá, la Banda Académica Nuestra Señora del Águila y la Banda de Música de Alcalá de Guadaíra. A ellas se sumará el coro infantil de la escuela de música.",
    "Según la nota municipal, la banda tiene más de 160 años de trayectoria. El programa combinará piezas de las distintas agrupaciones; el Ayuntamiento no ha publicado el repertorio.",
    "## Una semana de conciertos",
    "El delegado de Cultura, Christopher Rivas, animó a los vecinos a acudir y destacó el trabajo musical y educativo de la asociación. El concierto llega en una semana con otras citas musicales en la ciudad: la final del XXXIII Concurso Nacional de Cante Flamenco «Soleá de Alcalá», prevista para el sábado 28 a las 21.00, según ha publicado el Ayuntamiento en sus redes sociales.",
    "La Banda de Música de Alcalá ha sido noticia este mes por otros motivos: la hermandad de Los Estudiantes <a href='#estudiantes-banda-musica-alcala-fin-25-anos'>decidió prescindir de ella</a> tras 25 años acompañando su paso de palio.",
    "<span class='howto'>Concierto de Santa Cecilia. Cuándo: domingo 29 de noviembre de 2026, a las 12.00. Dónde: Auditorio Riberas del Guadaíra. Precio: 5 euros. Entradas: entradas.alcaladeguadaira.es. Organiza: Asociación Musical Nuestra Señora del Águila, con la Delegación de Cultura.</span>"
   ],
   "seo": [
    "concierto-santa-cecilia-auditorio-riberas",
    "Concierto de Santa Cecilia en Alcalá: domingo 29",
    "La Asociación Musical del Águila celebra Santa Cecilia el domingo 29 de noviembre a las 12.00 en el Auditorio Riberas del Guadaíra. Entradas, 5 euros.",
    [
     "Santa Cecilia",
     "Asociación Musical Nuestra Señora del Águila",
     "Banda de Música de Alcalá",
     "Auditorio Riberas del Guadaíra",
     "Coral Polifónica",
     "Christopher Rivas"
    ]
   ]
  },
  {
   "iso": "2026-11-24",
   "hora": "06:53",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "id": "jesus-mora-suplente-senado-psoe-sevilla-29n",
   "sec": "politica",
   "kicker": "Elecciones 29N",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=RO4Wfs0CSN4&t=0s",
   "title": "Jesús Mora concurre al Senado como suplente de Rosario Andújar en la lista del PSOE por Sevilla",
   "sub": "El primer teniente de alcaldesa explica que el cambio respecto a Antonio Gutiérrez Limones responde a la regla de listas cremallera del partido",
   "caption": "Jesús Mora, primer teniente de alcaldesa de Alcalá de Guadaíra (PSOE).",
   "foto": "jesus-mora-entrevista-plato-tv.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "Jesús Mora, primer teniente de alcaldesa de Alcalá de Guadaíra y delegado de Urbanismo, es suplente en la candidatura del PSOE al Senado por la provincia de Sevilla en las generales del 29 de noviembre.",
    "Será suplente de Rosario Andújar, número uno de la lista socialista al Senado por Sevilla, y no de Antonio Gutiérrez Limones, como se había apuntado al principio.",
    "Mora atribuye el ajuste a los estatutos del PSOE, que obligan a alternar hombre y mujer en las listas.",
    "Defendió en una entrevista a El Panadero las propuestas de vivienda de su partido y citó las 84 viviendas en alquiler y las 107 en venta de la empresa municipal Vive Alcalá."
   ],
   "body": [
    "Jesús Mora, primer teniente de alcaldesa de Alcalá de Guadaíra y delegado de Urbanismo, concurre a las generales del domingo 29 de noviembre como suplente de Rosario Andújar, que encabeza la lista del PSOE al Senado por la provincia de Sevilla. Lo explicó el lunes 23 en una entrevista a El Panadero.",
    "En un primer momento se había apuntado que Mora sería suplente de Antonio Gutiérrez Limones, senador hasta ahora y también alcalareño, que vuelve a presentarse. Mora explicó que los estatutos del partido obligan a que las listas sean «cremallera», alternando hombre y mujer, y que la candidatura de Sevilla se ajustó para cumplir esa norma interna. Mora es además miembro de la ejecutiva provincial del PSOE.",
    "Preguntado por qué supone para Alcalá tener uno o dos vecinos en el Senado, sostuvo que la ciudad, tercer municipio de la provincia, necesita representación en los centros de decisión «para traer inversiones» y mantener el diálogo con los ministerios. Citó también que la alcaldesa, Ana Isabel Jiménez, es vicepresidenta de la Diputación de Sevilla.",
    "## Vivienda, el eje de su intervención",
    "Como delegado de Urbanismo, Mora dedicó buena parte de la entrevista a la vivienda. Defendió los reales decretos que, según dijo, aprobó el jueves pasado la Diputación Permanente del Congreso y que prorrogan dos años los contratos de alquiler y limitan las subidas, y la propuesta de su partido de destinar el 1 % del PIB a vivienda pública. Puso como ejemplo local la empresa municipal Vive Alcalá, que según dijo tiene en marcha dos promociones: 84 viviendas en alquiler, ya en construcción, y 107 en régimen de compraventa.",
    "Sobre la campaña, afirmó que su partido afronta la última semana «con optimismo» y que, si la participación ronda el 75 % en el conjunto de España, el PSOE volverá a gobernar. Como autocrítica, señaló que la política territorial del Gobierno «no se ha sabido comunicar», y, sobre las causas que afectan a antiguos miembros de su partido, sostuvo que el PSOE ha expulsado a todos los implicados.",
    "La entrevista llega un día después de que el presidente de la Junta y del PP andaluz, Juanma Moreno, <a href='#moreno-mitin-pp-alcala-tranvia-2027-29n'>visitara Alcalá en un mitin de campaña</a> en el que situó en 2027 la puesta en servicio del tranvía. El PSOE ha ganado en Alcalá las cuatro últimas elecciones generales, como recoge el <a href='#alcala-generales-secciones-2016-2023'>análisis por secciones censales</a> que publicó El Panadero.",
    "<span class='howto'><b>Elecciones generales.</b> Domingo 29 de noviembre de 2026. Se eligen diputados al Congreso y senadores. La provincia de Sevilla elige cuatro senadores; cada elector puede marcar hasta tres candidatos en la papeleta del Senado. Entrevista completa: informativo del lunes 23 de noviembre, en el vídeo enlazado como fuente.</span>"
   ],
   "seo": [
    "jesus-mora-suplente-senado-psoe-sevilla",
    "Jesús Mora, suplente al Senado por el PSOE de Sevilla",
    "El primer teniente de alcaldesa de Alcalá, Jesús Mora, es suplente de Rosario Andújar en la lista del PSOE al Senado por Sevilla para el 29 de noviembre.",
    [
     "Jesús Mora",
     "PSOE de Sevilla",
     "Senado",
     "Elecciones generales 2026",
     "Rosario Andújar",
     "Antonio Gutiérrez Limones",
     "Vive Alcalá"
    ]
   ]
  },
  {
   "iso": "2026-11-24",
   "hora": "06:53",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "id": "jesus-nazareno-ponencia-restauracion-paso-san-juan-museo",
   "sec": "hermandades",
   "kicker": "Patrimonio cofrade",
   "src": "Ayuntamiento de Alcalá de Guadaíra",
   "fuente_url": "https://www.alcaladeguadaira.es/noticias/10035/la-restauracion-del-retablo-de-la-inmaculada-concepcion-de-la-parroquia-de-santiago-cierra-manana-el-%E2%80%9Cii-ciclo-de-conservacion-preventiva%E2%80%9D",
   "title": "El paso de San Juan y el retablo de la Inmaculada de Santiago cierran el jueves el ciclo de conservación",
   "sub": "Sus restauradores explicarán los trabajos en el Museo de Alcalá en la última sesión del II Ciclo de Conservación Preventiva del patrimonio de las hermandades",
   "caption": "Cartel de la ponencia sobre la restauración del paso de San Juan Evangelista.",
   "foto": "jesus-nazareno-ponencia-paso-san-juan-cartel-of.jpg",
   "fotocredito": "Facebook de la Hermandad de Jesús Nazareno",
   "claves": [
    "El II Ciclo de Conservación Preventiva del patrimonio de las hermandades se cierra el jueves 26 de noviembre en el Museo de Alcalá de Guadaíra.",
    "Carmen Palacios y María José Cordero presentarán la restauración de elementos del retablo de la Inmaculada Concepción de la parroquia de Santiago.",
    "Manuel Lozano, María de la Cruz Gabarro y Pablo Tejero explicarán la intervención en el paso de San Juan Evangelista de la Hermandad de Jesús Nazareno.",
    "El Ayuntamiento sitúa el inicio a las 20.00 y el Consejo de Hermandades, a las 19.30."
   ],
   "body": [
    "El II Ciclo de Conservación Preventiva del patrimonio de las hermandades de Alcalá de Guadaíra se cierra el jueves 26 de noviembre en el Museo de Alcalá con dos presentaciones: la restauración de elementos del retablo de la Inmaculada Concepción de la parroquia de Santiago y la del paso de San Juan Evangelista de la Hermandad de Jesús Nazareno.",
    "El ciclo lo organizan la Delegación de Cultura del Ayuntamiento y el Consejo General de Hermandades y Cofradías. Las restauradoras Carmen Palacios y María José Cordero explicarán su trabajo en el retablo, y Manuel Lozano, María de la Cruz Gabarro y Pablo Tejero, el del paso. La hora no coincide en las dos fuentes: el Ayuntamiento la fija a las 20.00 y el Consejo de Hermandades, a las 19.30. El ciclo es de participación libre y gratuita.",
    "El delegado de Cultura, Patrimonio y Museos, Christopher Rivas (Andalucía Por Sí), defendió la importancia de «dar a conocer todas las intervenciones realizadas sobre bienes patrimoniales». La Delegación de Cultura ha publicado además un vídeo que resume las restauraciones presentadas en esta segunda edición, que empezó en septiembre en la capilla de los Salesianos con el retablo de San Juan Bosco.",
    "La ponencia llega cinco días después de que la hermandad <a href='#jesus-paso-san-juan-cartel-semana-santa-foro-formacion'>abriera su casa de hermandad para mostrar el paso restaurado</a>, el sábado 21 de noviembre, con visitas guiadas por los propios restauradores.",
    "## Seis meses de trabajo",
    "La intervención se hizo entre enero y julio de 2026 y la firmaron Jesús Manuel Lozano Muñoz, María de la Cruz Gabarro Bando y Pablo Tejero Cárdenas. El Ayuntamiento de Alcalá ha financiado una parte del coste, cuya cuantía no se ha detallado. La hermandad se acogió para ello al II Ciclo de Conservación Preventiva que organizan la Delegación de Patrimonio y el Consejo General de Hermandades y Cofradías.",
    "La canastilla nació en las primeras décadas del siglo XX como paso de la Virgen, está ligada a San Juan desde 1943 y recibió en 1980 la reforma neobarroca de Manuel Guzmán Bejarano. Según la hermandad, presentaba ataques de insectos xilófagos, grietas, pérdidas de dorado y barnices oxidados. Los restauradores consolidaron la estructura, limpiaron y fijaron el dorado y recuperaron la policromía de los cuatro ángeles de las esquinas.",
    "El mismo ciclo llevó al Museo en octubre la conferencia del restaurador Pedro Manzano sobre la manipulación de las imágenes, y el 18 de noviembre la presentación de dos pinturas restauradas de la parroquia de San Sebastián.",
    "<span class='howto'><b>Cierre del II Ciclo de Conservación Preventiva.</b> Jueves 26 de noviembre de 2026. Museo de Alcalá de Guadaíra. Hora: 20.00 según el Ayuntamiento; 19.30 según el Consejo de Hermandades. Presentaciones: retablo de la Inmaculada de Santiago y paso de San Juan Evangelista de la Hermandad de Jesús Nazareno. Entrada libre y gratuita.</span>"
   ],
   "seo": [
    "cierre-ciclo-conservacion-preventiva-retablo-inmaculada-paso-san-juan",
    "Retablo de Santiago y paso de San Juan, en el Museo",
    "El ciclo de conservación de las hermandades de Alcalá se cierra el jueves 26 en el Museo con el retablo de la Inmaculada de Santiago y el paso de San Juan.",
    [
     "Conservación Preventiva",
     "retablo de la Inmaculada",
     "parroquia de Santiago",
     "Hermandad de Jesús Nazareno",
     "San Juan Evangelista",
     "Museo de Alcalá"
    ]
   ],
   "encuadre": "contain",
   "actualizada": "2026-11-25T22:09"
  },
  {
   "id": "moreno-mitin-pp-alcala-tranvia-2027-29n",
   "sec": "politica",
   "kicker": "Elecciones 29N",
   "iso": "2026-11-23",
   "src": "El Panadero",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "Juanma Moreno sitúa en 2027 la puesta en servicio del tranvía en un mitin del PP en Alcalá",
   "sub": "El presidente de la Junta cifró la obra en más de 300 millones y respaldó a Sandra González, candidata del PP a la Alcaldía",
   "caption": "Acto de campaña del PP con Juanma Moreno, el domingo 22 de noviembre en Alcalá de Guadaíra.",
   "foto": "moreno-mitin-pp-alcala-29n-apaisada-of.jpg",
   "fotocredito": "Facebook del PP de Alcalá de Guadaíra",
   "claves": [
    "Juanma Moreno, presidente de la Junta y del PP andaluz, afirmó el domingo 22 de noviembre en Alcalá de Guadaíra que el tranvía entrará en servicio en 2027.",
    "Según Moreno, el proyecto supera los 300 millones de euros; responsabilizó de su paralización a los anteriores gobiernos socialistas de la Junta.",
    "El acto, de cara a las elecciones generales del 29 de noviembre, contó con la candidata del PP a la Alcaldía, Sandra González, y los cabezas de lista Juan Bravo y Juan Ávila."
   ],
   "body": [
    "El presidente de la Junta de Andalucía y del PP andaluz, Juanma Moreno, afirmó el domingo 22 de noviembre de 2026 en Alcalá de Guadaíra que el tranvía de la ciudad entrará en servicio en 2027. Lo dijo en un acto de campaña del PP para las elecciones generales del domingo 29 de noviembre, en Celebraciones Zambra.",
    "El tranvía unirá Alcalá con el Metro de Sevilla en Montequinto. Moreno responsabilizó de la paralización del proyecto a los anteriores gobiernos socialistas de la Junta y aseguró que tuvo que negociar en Bruselas para recuperar los fondos europeos de la obra. Según sus cifras, la inversión total supera los 300 millones de euros.",
    "La fecha llega en plena discusión sobre los retrasos de la obra. El proyecto de presupuestos de la Junta para 2027 reserva una partida para terminarla y ponerla en marcha, y Adelante Andalucía <a href='#campana-29n-adelante-tranvia-pp-moreno-vox-plazuela'>criticó el viernes en Alcalá</a> que se hable de inauguraciones de un tranvía que los vecinos todavía no pueden usar.",
    "## Críticas al urbanismo municipal",
    "Moreno defendió el potencial económico de Alcalá, que según dijo cuenta con más de 30 polígonos industriales y podría duplicar esa cifra. También criticó lo que considera desorden urbanístico en la ciudad, gobernada por el PSOE, y pidió apoyo para la candidata del PP a la Alcaldía y presidenta del partido en Alcalá, Sandra González.",
    "En el acto participaron además los cabezas de lista del PP por la provincia de Sevilla al Congreso y al Senado, Juan Bravo y Juan Ávila, según ha publicado el PP de Alcalá en su perfil de Facebook. Moreno pidió a los asistentes que se movilicen para que Alberto Núñez Feijóo llegue a la Presidencia del Gobierno.",
    "El mitin cierra la agenda del PP en Alcalá en el fin de semana, después de que el sábado la candidata local y varias candidatas al Congreso visitaran empresas y barrios. Vox y Adelante Andalucía también han hecho campaña esta semana en la ciudad.",
    "<span class='howto'><b>Elecciones generales.</b> Domingo 29 de noviembre de 2026. La campaña electoral termina a las 00.00 del viernes 27 al sábado 28 de noviembre; el sábado 28 es jornada de reflexión.</span>"
   ],
   "seo": [
    "juanma-moreno-tranvia-alcala-2027-mitin-pp",
    "Moreno sitúa en 2027 el tranvía de Alcalá en un mitin",
    "Juanma Moreno afirma en un acto del PP en Alcalá de Guadaíra que el tranvía entrará en servicio en 2027 y cifra en más de 300 millones la inversión.",
    [
     "Juanma Moreno",
     "tranvía de Alcalá",
     "PP de Alcalá",
     "Sandra González",
     "elecciones generales 29N",
     "Junta de Andalucía"
    ]
   ],
   "hora": "21:55"
  },
  {
   "id": "documental-entre-el-pan-y-el-olvido-jornadas-memoria-democratica",
   "sec": "cultura",
   "kicker": "Memoria democrática",
   "iso": "2026-11-23",
   "hora": "21:53",
   "src": "Ayuntamiento de Alcalá de Guadaíra",
   "fuente_url": "https://www.alcaladeguadaira.es/noticias/10030/el-documental-entre-el-pan-y-el-olvido-recupera-testimonios-reales-en-las-iii-jornadas-de-memoria-democratica-de-alcala",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "El documental «Entre el pan y el olvido» cierra en Alcalá las III Jornadas de Memoria Democrática",
   "sub": "La película de Pablo Coca reúne testimonios de familias alcalareñas marcadas por la represión que siguió al golpe de julio de 1936",
   "caption": "Público en una de las sesiones de las III Jornadas de Memoria Democrática de Alcalá de Guadaíra.",
   "foto": "jornadas-memoria-democratica-publico-tv.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "El documental «Entre el pan y el olvido», del productor y director gaditano Pablo Coca, se proyectó en el Auditorio Riberas del Guadaíra en la última sesión de las III Jornadas de Memoria Democrática de Alcalá de Guadaíra.",
    "La película reconstruye la historia de Alcalá desde la Segunda República hasta la represión posterior al golpe de 1936 con testimonios de vecinos y familias, imágenes de archivo y referencias a las exhumaciones de fosas.",
    "Tras la proyección, el historiador José María García Márquez dio la conferencia «La represión franquista en Sevilla. El caso de Alcalá de Guadaíra».",
    "Las jornadas, con el lema «Memoria, Democracia e Identidad», las organizan el Ayuntamiento y la Asociación de Memoria Histórica y Democrática Siglo XXI."
   ],
   "body": [
    "El documental «Entre el pan y el olvido», del productor y director gaditano Pablo Coca, cerró las III Jornadas de Memoria Democrática de Alcalá de Guadaíra con una proyección en el Auditorio Riberas del Guadaíra, según ha informado el Ayuntamiento este lunes 23 de noviembre. La película recoge testimonios de vecinos y familias que vivieron el golpe de Estado de julio de 1936 en la ciudad.",
    "Las jornadas, que este año llevan el lema «Memoria, Democracia e Identidad», las organizan el Ayuntamiento y la Asociación de Memoria Histórica y Democrática Siglo XXI. Según la nota municipal, su objetivo es preservar la memoria colectiva y fortalecer los valores democráticos. La edición de 2026 se abrió con la presentación del <a href='#memorial-circulo-memoria-cementerio-san-mateo'>«Círculo de la Memoria», el futuro memorial a las víctimas de la represión en el cementerio de San Mateo</a>.",
    "## De las panaderías a las fosas",
    "El relato del documental parte de la Alcalá de las panaderías, los hornos y los molinos y de los cambios sociales durante la Segunda República. A partir de ahí muestra cómo la violencia política, las detenciones y los asesinatos que siguieron al golpe alteraron la vida de la ciudad. Las voces de las familias se combinan con explicaciones históricas, imágenes de archivo y referencias a las investigaciones y a las exhumaciones de fosas.",
    "Tras la proyección, el historiador José María García Márquez impartió la conferencia «La represión franquista en Sevilla. El caso de Alcalá de Guadaíra», con la colaboración de Vicente Pérez. La sesión terminó con un coloquio en el que participaron el propio cineasta y algunas de las personas que aparecen en el documental, entre ellas Francisco Falcón, Ana Jiménez y Manuela Genicio.",
    "## Lo que dice la delegación",
    "El responsable del Área de Identidad y delegado de Memoria Democrática, Christopher Rivas, sostiene que estas terceras jornadas mantienen el objetivo de recuperar y difundir la memoria histórica local, profundizar en el conocimiento de la represión franquista y abrir espacios de reflexión sobre los derechos humanos y las libertades. Según la nota municipal, su delegación seguirá impulsando actividades de divulgación e investigación.",
    "El Ayuntamiento señala que, aunque las jornadas de 2026 han terminado, la colaboración con la Asociación de Memoria Histórica y Democrática Siglo XXI continúa. La nota no detalla qué actividades concretas se programarán a partir de ahora ni sus fechas.",
    "<span class='howto'>Qué fue: proyección del documental «Entre el pan y el olvido» (dirección de Pablo Coca), conferencia de José María García Márquez y coloquio. Dónde: Auditorio Riberas del Guadaíra. Organizan: Ayuntamiento de Alcalá de Guadaíra (delegación de Memoria Democrática) y Asociación de Memoria Histórica y Democrática Siglo XXI. Fue la última sesión de las III Jornadas de Memoria Democrática.</span>"
   ],
   "seo": [
    "documental-entre-pan-olvido-memoria-democratica-alcala",
    "«Entre el pan y el olvido» cierra la memoria en Alcalá",
    "El documental de Pablo Coca sobre la represión tras el golpe de 1936 en Alcalá de Guadaíra cerró las III Jornadas de Memoria Democrática en el Riberas.",
    [
     "Entre el pan y el olvido",
     "Pablo Coca",
     "memoria democrática",
     "Christopher Rivas",
     "José María García Márquez",
     "Auditorio Riberas del Guadaíra"
    ]
   ]
  },
  {
   "id": "ofrenda-inmaculada-2026-capilla-santo-entierro",
   "sec": "hermandades",
   "kicker": "Inmaculada",
   "iso": "2026-11-23",
   "hora": "21:53",
   "src": "Consejo de Hermandades de Alcalá",
   "fuente_url": "https://www.consejohermandadesalcala.es/2026/11/23/la-capilla-del-santo-entierro-acogera-la-ofrenda-a-la-inmaculada/",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "La capilla del Santo Entierro acogerá este año la ofrenda floral de las hermandades a la Inmaculada",
   "sub": "El Consejo de Hermandades lo propuso y la hermandad del Viernes Santo, que tendrá un papel especial en el acto, aceptó",
   "caption": "Fachada de la capilla del Santo Entierro de Alcalá de Guadaíra.",
   "foto": "capilla-santo-entierro-ofrenda-inmaculada-of.jpg",
   "fotocredito": "Consejo de Hermandades de Alcalá",
   "claves": [
    "La ofrenda de flores de las hermandades de Alcalá de Guadaíra a la Inmaculada será el lunes 7 de diciembre a las 19.00 en la capilla del Santo Entierro, en la víspera de la festividad.",
    "La sede la propuso la Junta Superior del Consejo de Hermandades y la Hermandad del Santo Entierro aceptó.",
    "El altar estará presidido por la pintura de la Inmaculada de la capilla, obra del pintor alcalareño Manuel Márquez."
   ],
   "body": [
    "La capilla del Santo Entierro será este año el templo de la ofrenda de flores que las hermandades de Alcalá de Guadaíra dedican a la Inmaculada en la víspera de su festividad, según ha anunciado el Consejo General de Hermandades y Cofradías el lunes 23 de noviembre en su web y en sus redes sociales.",
    "El Consejo ha fijado después la hora del acto: será el lunes 7 de diciembre a las 19.00, según ha publicado en su perfil de Facebook el domingo 29 de noviembre.",
    "La elección partió de una propuesta de la Junta Superior del Consejo, que la Hermandad del Santo Entierro aceptó, según la nota. En el acto participarán todas las hermandades alcalareñas, que ofrecerán flores y oraciones, con una participación especial de la Hermandad del Santo Entierro, la del Viernes Santo.",
    "## La Inmaculada de Manuel Márquez",
    "El altar de la ofrenda estará presidido por la pintura de la Inmaculada que se conserva en la capilla, obra del pintor alcalareño Manuel Márquez, según el Consejo.",
    "La festividad de la Inmaculada Concepción se celebra el 8 de diciembre, por lo que la ofrenda corresponde al lunes 7 de diciembre, a las 19.00. El Consejo no ha detallado el orden de participación de las hermandades.",
    "La ofrenda llega en plena actividad de cultos de las hermandades de la ciudad en el final del año litúrgico, que este domingo 22 de noviembre incluyó la solemnidad de Cristo Rey, con la <a href='#cristo-rey-2026-borriquita-procesion-eucaristica-san-agustin'>procesión eucarística de la Borriquita por San Agustín</a>.",
    "<span class='howto'>Qué: ofrenda de flores de las hermandades a la Inmaculada. Dónde: capilla del Santo Entierro. Cuándo: lunes 7 de diciembre, víspera de la Inmaculada, a las 19.00. Participan: todas las hermandades de Alcalá, con especial participación de la Hermandad del Santo Entierro. Organiza: Consejo General de Hermandades y Cofradías de Alcalá de Guadaíra.</span>"
   ],
   "seo": [
    "ofrenda-floral-inmaculada-capilla-santo-entierro-alcala",
    "Ofrenda a la Inmaculada en el Santo Entierro de Alcalá",
    "Las hermandades de Alcalá de Guadaíra harán su ofrenda floral a la Inmaculada en la capilla del Santo Entierro, ante la pintura de Manuel Márquez.",
    [
     "Inmaculada",
     "Hermandad del Santo Entierro",
     "Consejo de Hermandades",
     "ofrenda floral",
     "Manuel Márquez"
    ]
   ],
   "actualizada": "2026-11-30T06:55"
  },
  {
   "id": "rescate-conductor-furgoneta-a92-km12-bomberos",
   "sec": "sucesos",
   "kicker": "Tráfico",
   "iso": "2026-11-23",
   "hora": "17:47",
   "src": "El Panadero",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "Los bomberos rescatan al conductor de una furgoneta que se salió de la A-92 en Alcalá",
   "sub": "El hombre, único ocupante del vehículo, estaba semiinconsciente y en una posición que dificultaba sacarlo; el accidente no causó retenciones",
   "caption": "Imagen de archivo de la sección de sucesos.",
   "foto": "generica-sucesos.jpg",
   "fotocredito": "Archivo El Panadero",
   "claves": [
    "Una furgoneta se salió de la A-92 en el kilómetro 12, sentido Sevilla, en el término de Alcalá de Guadaíra, la mañana del lunes 23 de noviembre.",
    "El aviso llegó a las 9.13 a través del 112 Andalucía e informaba de una persona atrapada en el vehículo.",
    "Bomberos de los parques de Alcalá y Mairena del Alcor liberaron al conductor, que viajaba solo y estaba semiinconsciente.",
    "No se ha informado del estado del herido ni de las causas de la salida de vía."
   ],
   "body": [
    "Los bomberos rescataron la mañana del lunes 23 de noviembre al conductor de una furgoneta que se salió de la autovía A-92 en el kilómetro 12, sentido Sevilla, dentro del término de Alcalá de Guadaíra. El hombre viajaba solo y estaba semiinconsciente cuando llegaron los equipos de emergencia.",
    "El aviso entró a las 9.13 en el centro de coordinación del Consorcio de Prevención, Extinción de Incendios y Salvamento de la Provincia de Sevilla, a través del 112 Andalucía. La primera información alertaba de una furgoneta que había sufrido una salida de vía y de una persona atrapada en su interior.",
    "Al lugar acudieron dotaciones de los parques de bomberos de Alcalá de Guadaíra y de Mairena del Alcor. El conductor estaba en una posición que complicaba sacarlo del vehículo. Los bomberos lo liberaron y facilitaron su evacuación. En el dispositivo participaron también la Policía Nacional y la Guardia Civil, y se avisó a los servicios de mantenimiento de carreteras.",
    "## Sin cortes en la autovía",
    "El accidente no provocó retenciones ni cortes de circulación en la A-92. Una vez terminado el rescate, las dotaciones regresaron a sus parques.",
    "No se ha informado de la evolución del conductor, de si fue trasladado a un hospital ni de las circunstancias en que la furgoneta abandonó la calzada.",
    "## La vía con más accidentes del término",
    "La A-92 es la carretera que más accidentes con víctimas acumula en el término municipal. Según los microdatos de la Dirección General de Tráfico, <a href='#accidentes-trafico-alcala-2025-dgt'>Alcalá registró 204 accidentes con víctimas en 2025</a>, y 33 de ellos se produjeron en esta autovía, frente a 18 el año anterior. Los dos fallecidos en accidentes de tráfico de 2025 en el municipio murieron en la A-92, en sendas salidas de vía en febrero y mayo.",
    "<span class='howto'><b>Si presencias un accidente.</b> Llama al 112, indica la carretera, el kilómetro y el sentido, y señaliza el vehículo con la baliza V-16 sin ponerte en peligro. No muevas a los heridos salvo riesgo inmediato.</span>"
   ],
   "seo": [
    "rescate-conductor-furgoneta-a-92-alcala-bomberos",
    "Rescate en la A-92: bomberos liberan a un conductor",
    "Bomberos de Alcalá y Mairena del Alcor rescatan al conductor semiinconsciente de una furgoneta que se salió de la A-92 en el kilómetro 12, sentido Sevilla.",
    [
     "A-92",
     "bomberos",
     "accidente de tráfico",
     "Mairena del Alcor",
     "112 Andalucía",
     "rescate"
    ]
   ]
  },
  {
   "id": "plan-vertidos-ilegales-camaras-moviles-vigilancia",
   "sec": "alcala",
   "kicker": "Medio ambiente",
   "iso": "2026-11-23",
   "hora": "17:47",
   "src": "El Panadero",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "Alcalá comprará cámaras móviles para vigilar los puntos de vertidos ilegales",
   "sub": "El plan municipal refuerza la vigilancia en polígonos, caminos, zonas rurales y espacios urbanos e incluye carteles sobre sanciones y campañas por los excrementos de perros",
   "caption": "Reunión de coordinación en la que se acordaron las líneas del plan contra los vertidos ilegales.",
   "foto": "plan-vertidos-reunion-tv.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "El Ayuntamiento de Alcalá de Guadaíra ha puesto en marcha un plan contra los vertidos ilegales que incluye la compra de cámaras móviles.",
    "Participan las delegaciones de Urbanismo, Hábitat Urbano y Medio Ambiente, la Policía Local y la empresa municipal AIRA Gestión Ambiental.",
    "La vigilancia se reforzará en polígonos industriales, caminos, zonas rurales y espacios urbanos, con atención a los puntos negros.",
    "El Ayuntamiento no ha detallado cuántas cámaras comprará, su coste ni los plazos."
   ],
   "body": [
    "El Ayuntamiento de Alcalá de Guadaíra ha puesto en marcha un plan de actuación contra los vertidos ilegales que incluye la compra de cámaras móviles para vigilar los lugares donde se producen vertidos. Las líneas del plan salieron de una reunión de coordinación encabezada por la alcaldesa, Ana Isabel Jiménez, cuyo contenido se conoció el lunes 23 de noviembre.",
    "En el plan trabajan las delegaciones de Urbanismo, Hábitat Urbano y Medio Ambiente, la Policía Local y la empresa municipal AIRA Gestión Ambiental. Según el Ayuntamiento, el objetivo es detectar a quienes tiran residuos fuera de los lugares autorizados y sancionarlos.",
    "## Dónde se vigilará",
    "La vigilancia se reforzará en los polígonos industriales, en los caminos, en las zonas rurales y en los espacios urbanos, con un seguimiento específico de los puntos negros, los lugares donde los vertidos se repiten.",
    "El plan prevé también la instalación de carteles que informen de las sanciones administrativas y de las posibles consecuencias penales de los vertidos, y campañas dirigidas a los dueños de perros para que recojan los excrementos de sus animales en la vía pública.",
    "El Ayuntamiento no ha detallado cuántas cámaras comprará, cuánto costarán ni cuándo empezarán a funcionar.",
    "## Casos recientes",
    "En octubre, la Policía Local identificó y denunció al autor de los vertidos de aceites y sustancias tóxicas en La Pirotecnia, junto a una casa abandonada, tras la queja de un vecino. El responsable admitió los hechos y el Ayuntamiento le abrió un expediente sancionador. A finales de septiembre, la Policía Local tenía a doce personas y empresas investigadas por vertidos en polígonos y caminos del término.",
    "<span class='howto'><b>Dónde dejar los residuos.</b> El punto limpio de San Juan, gestionado por AIRA, recibe aceites y otros residuos que no pueden ir al contenedor, y abre también los sábados y los domingos. AIRA retira además muebles y enseres a domicilio de forma gratuita.</span>"
   ],
   "seo": [
    "plan-vertidos-ilegales-camaras-moviles-alcala",
    "Vertidos ilegales: Alcalá tendrá cámaras móviles",
    "El Ayuntamiento de Alcalá de Guadaíra comprará cámaras móviles y reforzará la vigilancia en polígonos, caminos y zonas rurales contra vertidos ilegales.",
    [
     "vertidos ilegales",
     "Policía Local",
     "AIRA Gestión Ambiental",
     "Ana Isabel Jiménez",
     "medio ambiente",
     "puntos negros"
    ]
   ]
  },
  {
   "id": "maria-pavon-oro-mejor-boxeadora-antequera",
   "sec": "deportes",
   "kicker": "Boxeo",
   "iso": "2026-11-23",
   "hora": "17:47",
   "src": "Alcalá+Deporte",
   "fuente_url": "https://www.alcalamasdeporte.com/noticias/8446/la-alcalarena-maria-pavon-conquista-un-nuevo-oro-y-el-trofeo-a-la-mejor-boxeadora-en-antequera",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "La alcalareña María Pavón gana el oro y el trofeo a la mejor boxeadora en Antequera",
   "sub": "La deportista, de 11 años, se impuso en la categoría infantil femenina de un campeonato con unos 90 participantes de toda Andalucía y suma ya nueve oros",
   "caption": "María Pavón, con la medalla de oro y el trofeo a la mejor boxeadora en Antequera.",
   "foto": "maria-pavon-oro-antequera-of.jpg",
   "fotocredito": "Alcalá+Deporte",
   "claves": [
    "La boxeadora alcalareña María Pavón Salguero, de 11 años, ganó la medalla de oro en la categoría infantil femenina del Campeonato de Boxeo Formas de Antequera.",
    "También recibió el trofeo a la mejor boxeadora del campeonato, que reunió a unos 90 participantes de 5 a 14 años de varias provincias andaluzas.",
    "Con este resultado acumula nueve medallas de oro y seis trofeos a la mejor boxeadora, según el portal deportivo municipal."
   ],
   "body": [
    "La boxeadora alcalareña María Pavón Salguero, de 11 años, ha ganado la medalla de oro en la categoría infantil femenina del Campeonato de Boxeo Formas celebrado en Antequera (Málaga). Además, la organización le entregó el trofeo a la mejor boxeadora de la competición, según ha informado Alcalá+Deporte, el portal deportivo del Ayuntamiento de Alcalá de Guadaíra.",
    "El campeonato reunió a unos 90 deportistas de entre 5 y 14 años llegados de distintas provincias andaluzas. María Pavón compite con el Carmonense Club Toro Boxing.",
    "## Nueve oros",
    "Con el de Antequera, la joven deportista suma nueve medallas de oro y seis trofeos a la mejor boxeadora en las competiciones en las que ha participado, según el mismo portal municipal, que no detalla en qué campeonatos los ha conseguido.",
    "El resultado se suma a otros éxitos recientes de deportistas alcalareños en los deportes de contacto. Otro deportista alcalareño, el luchador Diogo Miguel Silva, <a href='#diogo-miguel-silva-campeon-mundo-k1-fabio-loisi'>se proclamó campeón del mundo de K1</a> en una velada celebrada en El Puerto de Santa María."
   ],
   "seo": [
    "maria-pavon-oro-mejor-boxeadora-antequera",
    "María Pavón, oro y mejor boxeadora en Antequera",
    "La alcalareña María Pavón, de 11 años, gana el oro infantil femenino y el trofeo a la mejor boxeadora en el Campeonato de Boxeo Formas de Antequera.",
    [
     "María Pavón",
     "boxeo",
     "Antequera",
     "Carmonense Club Toro Boxing",
     "deporte base",
     "Alcalá+Deporte"
    ]
   ]
  },
  {
   "id": "copa-andalucia-escalada-bloque-wiseclimb-celebrada",
   "sec": "deportes",
   "kicker": "Escalada",
   "iso": "2026-11-23",
   "hora": "17:47",
   "src": "Alcalá+Deporte",
   "fuente_url": "https://www.alcalamasdeporte.com/noticias/8447/alcala-de-guadaira-reune-a-la-escalada-andaluza-en-la-ii-prueba-de-la-copa-de-andalucia-de-bloque",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "Wiseclimb reúne a la escalada andaluza en la segunda prueba de la Copa de Andalucía de Bloque",
   "sub": "La competición se disputó el sábado 21 y el domingo 22 de noviembre en Alcalá, con categorías desde sub-9 hasta absoluta",
   "caption": "Montaje de presas en el rocódromo de Wiseclimb antes de la Copa de Andalucía de Bloque.",
   "foto": "wiseclimb-rocodromo-tv.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "Alcalá de Guadaíra acogió el 21 y el 22 de noviembre la II Prueba de la Copa de Andalucía de Escalada de Bloque, en las instalaciones de Wiseclimb.",
    "La organizó el CD Climbing Canyon, bajo la supervisión de Emilio Acosta Granados, con la Federación Andaluza de Deportes de Montaña, Escalada y Senderismo (FADMES).",
    "Compitieron escaladores de todas las categorías, de sub-9 a absoluta; no se han publicado los resultados ni el número de participantes."
   ],
   "body": [
    "Las instalaciones de Wiseclimb, en Alcalá de Guadaíra, acogieron el sábado 21 y el domingo 22 de noviembre la segunda prueba de la Copa de Andalucía de Escalada de Bloque, con escaladores de todas las categorías, desde sub-9 hasta absoluta, según ha informado Alcalá+Deporte, el portal deportivo del Ayuntamiento.",
    "La prueba la organizó el Club Deportivo Climbing Canyon, bajo la supervisión de Emilio Acosta Granados, junto con la Federación Andaluza de Deportes de Montaña, Escalada y Senderismo (FADMES).",
    "## Una prueba puntuable",
    "La escalada de bloque se practica en paredes de poca altura, sin cuerda y con colchonetas en el suelo. La Copa de Andalucía se compone de varias pruebas que suman puntos en una clasificación acumulada. Como se explicó al <a href='#copa-andalucia-escalada-bloque-wiseclimb-21-22-noviembre'>anunciar la cita de Alcalá</a>, solo los deportistas con licencia federativa anual de la FADMES o de la Federación Española de Deportes de Montaña y Escalada (FEDME) podían optar al podio y puntuar en la general. Quienes tenían una licencia de medio año o de un día pudieron competir, pero sin opción a podio ni a puntos.",
    "Alcalá+Deporte no ha publicado el número de participantes ni las clasificaciones de la prueba. Tampoco ha detallado si hubo escaladores de clubes alcalareños entre los premiados."
   ],
   "seo": [
    "copa-andalucia-escalada-bloque-alcala-wiseclimb",
    "Copa de Andalucía de Escalada de Bloque en Alcalá",
    "Wiseclimb, en Alcalá de Guadaíra, acogió el 21 y 22 de noviembre la II Prueba de la Copa de Andalucía de Escalada de Bloque, de sub-9 a absoluta.",
    [
     "escalada",
     "Copa de Andalucía de Bloque",
     "Wiseclimb",
     "CD Climbing Canyon",
     "FADMES",
     "Emilio Acosta Granados"
    ]
   ]
  },
  {
   "id": "alcala-generales-secciones-2016-2023",
   "sec": "politica",
   "kicker": "Elecciones",
   "iso": "2026-11-23",
   "hora": "07:40",
   "src": "Ministerio del Interior",
   "fuente_url": "https://infoelectoral.interior.gob.es/es/elecciones-celebradas/area-de-descargas/",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "El PSOE ganó en Alcalá las cuatro últimas generales y el PP fue primero en 12 de sus 49 secciones en 2023",
   "sub": "La participación de 2023 osciló entre el 81,9 % de la sección más votante y el 45,4 % de la que menos, según los resultados por mesa del Ministerio del Interior",
   "caption": "Voto válido del PSOE, el PP y Vox en Alcalá de Guadaíra en las generales de 2016, abril de 2019, noviembre de 2019 y 2023. El PSOE fue primero en las cuatro.",
   "foto": "alcala-generales-secciones-2016-2023-gfx2.jpg",
   "fotocredito": "Gráfico El Panadero",
   "encuadre": "contain",
   "claves": [
    "El PSOE fue el partido más votado en Alcalá de Guadaíra en las generales de 2016, abril de 2019, noviembre de 2019 y 2023.",
    "En 2023 el PP fue primero en 12 de las 49 secciones censales del municipio, frente a 4 en las dos elecciones de 2019 y 13 en 2016.",
    "La participación en Alcalá fue del 66,0 % en 2023, con un máximo del 81,9 % y un mínimo del 45,4 % según la sección.",
    "Los datos salen de los resultados por mesa del Ministerio del Interior y no incluyen el voto de los residentes en el extranjero."
   ],
   "body": [
    "El PSOE fue el partido más votado en Alcalá de Guadaíra en las cuatro elecciones generales celebradas entre 2016 y 2023, pero el mapa por secciones cambió. En julio de 2023 el PP fue primero en 12 de las 49 secciones censales, según los resultados por mesa del Ministerio del Interior analizados por El Panadero.",
    "El análisis llega a seis días de las generales del domingo 29 de noviembre. Una sección censal es la unidad mínima del censo electoral: agrupa a unos pocos miles de electores de unas calles concretas y vota en una o varias mesas. Alcalá tenía 47 secciones en 2016, 48 en las dos elecciones de 2019 y 49 en 2023.",
    "## Cuatro generales en el conjunto de Alcalá",
    "En 2016 el PSOE obtuvo el 32,5 % del voto válido en Alcalá, por delante del PP (25,1 %), la candidatura de Podemos e IU (22,3 %) y Ciudadanos (15,6 %). En abril de 2019 subió al 35,0 %, con Ciudadanos (18,1 %) como segunda fuerza. En noviembre de 2019 logró el 33,5 % y Vox fue segundo con el 19,6 %.",
    "En 2023 el PSOE alcanzó el 36,1 %, su mejor resultado de las cuatro citas, y el PP pasó al 30,5 %, frente al 15,0 % de noviembre de 2019. Vox se quedó en el 15,5 % y Sumar, en el 14,4 %. Ciudadanos no se presentó.",
    "## Dónde ganó cada partido",
    "El PSOE fue primero en 32 secciones en 2016, en 43 en abril de 2019, en 42 en noviembre de 2019 y en 37 en 2023. El PP ganó en 13 en 2016, en cuatro en cada elección de 2019 y en 12 en 2023. Vox fue primero en una sección en abril de 2019 y en dos en noviembre de ese año.",
    "El mejor porcentaje del PP en 2023 fue el 58,6 % de la sección del centro histórico que incluye la plaza de Cervantes, la plaza del Cabildo y la calle Alcalá y Orti. Casi igualó esa cifra, con el 58,4 %, la sección de las urbanizaciones Sevilla-Golf, Torrequinto y El Regidor, donde Vox obtuvo su mejor dato (28,0 %) y el PSOE, el peor (7,9 %). El mejor resultado del PSOE, el 57,3 %, fue en la sección de las calles Écija, Paradas y Morón de la Frontera.",
    "## Diferencias de participación",
    "En 2023 votaron 39.323 de los 59.569 electores residentes en Alcalá, el 66,0 %. La participación fue del 66,2 % en 2016, del 71,4 % en abril de 2019 y del 66,9 % en noviembre de 2019. Por secciones, en 2023 fue del 81,9 % en la de las calles Pino Blanco, Pino Real y Pino Piñonero, y del 45,4 % en la de la avenida de Salud Gutiérrez y las calles Pintor Luna Rubio y Maestro José Gandulfo.",
    "Las cifras de participación se calculan sobre el censo de residentes en España y no incluyen el voto de los alcalareños que viven en el extranjero, que se cuenta aparte. Los límites de algunas secciones cambian entre elecciones, por lo que las comparaciones sección a sección entre años son aproximadas.",
    "<span class='howto'>Datos: resultados por mesa de las elecciones generales de junio de 2016, abril de 2019, noviembre de 2019 y julio de 2023 (Ministerio del Interior, área de descargas de Infoelectoral). Las calles de cada sección salen del callejero del censo electoral del INE de julio de 2023. Porcentajes de voto sobre voto válido. Los colegios abren el domingo 29 de noviembre de 9.00 a 20.00. El Panadero publicará el lunes 30 los resultados del 29N en Alcalá.</span>"
   ],
   "seo": [
    "voto-secciones-alcala-generales-psoe-pp",
    "Voto por secciones en Alcalá: generales de 2016 a 2023",
    "El PSOE ganó en Alcalá de Guadaíra las generales de 2016 a 2023 y el PP fue primero en 12 de sus 49 secciones censales en 2023, según Interior.",
    [
     "elecciones generales",
     "secciones censales",
     "participación electoral",
     "PSOE",
     "PP",
     "Vox",
     "Ministerio del Interior"
    ]
   ]
  },
  {
   "id": "accidentes-trafico-alcala-2025-dgt",
   "sec": "sucesos",
   "kicker": "Tráfico",
   "iso": "2026-11-23",
   "hora": "07:40",
   "src": "DGT",
   "fuente_url": "https://www.dgt.es/menusecundario/dgt-en-cifras/dgt-en-cifras-resultados/dgt-en-cifras-detalle/Ficheros-de-microdatos-de-accidentes-con-victimas-2025/",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "Alcalá registró 204 accidentes con víctimas en 2025, la cifra más alta desde 2016",
   "sub": "Los siniestros subieron un 25,2 % en un año, frente al 4,2 % de la provincia, y la A-92 concentró 33, según los microdatos de la DGT",
   "caption": "Accidentes de tráfico con víctimas en Alcalá de Guadaíra entre 2016 y 2025, según los microdatos de la DGT.",
   "foto": "accidentes-trafico-alcala-2025-dgt-gfx.jpg",
   "fotocredito": "Gráfico El Panadero",
   "encuadre": "contain",
   "claves": [
    "Alcalá de Guadaíra registró 204 accidentes de tráfico con víctimas en 2025, frente a 163 en 2024.",
    "Es la cifra más alta de la serie de la DGT desde 2016; el máximo anterior eran los 169 accidentes de 2022.",
    "Los accidentes de 2025 dejaron 296 víctimas: dos fallecidos, 22 heridos hospitalizados y 272 heridos no hospitalizados.",
    "La A-92 sumó 33 accidentes con víctimas en el término municipal en 2025, frente a 18 en 2024."
   ],
   "body": [
    "Alcalá de Guadaíra registró 204 accidentes de tráfico con víctimas en 2025, un 25,2 % más que los 163 de 2024 y la cifra más alta desde 2016, según los microdatos de la Dirección General de Tráfico (DGT) publicados en octubre de 2026. En la provincia de Sevilla la subida fue del 4,2 %.",
    "Esos 204 accidentes dejaron 296 víctimas en el término municipal: dos personas fallecidas en los 30 días siguientes, 22 heridos que necesitaron hospitalización y 272 heridos leves. En 2024 hubo 221 víctimas, con dos fallecidos y 20 heridos hospitalizados.",
    "## Más accidentes en ciudad y en carretera",
    "De los 204 accidentes, 118 ocurrieron en vías urbanas y 86 en vías interurbanas. Los 86 interurbanos son el dato más alto de la serie: en 2016 fueron 59. La A-92 concentró 33 de ellos en 2025, frente a 18 el año anterior. Le siguieron la A-376 (ocho), la SE-40 (siete), la A-392 (seis) y la A-360 (seis).",
    "Los dos fallecidos de 2025 murieron en accidentes en la A-92, en febrero y en mayo, en salidas de la vía. Entre 2016 y 2025 los accidentes en el término de Alcalá causaron 31 muertes, según la misma estadística.",
    "Por tipo, los más frecuentes fueron las colisiones fronto-laterales (43), los alcances (35) y los atropellos a personas (25). Hubo además 19 caídas, una categoría que la DGT reserva sobre todo a motocicletas y bicicletas.",
    "## Alcalá frente a sus vecinos",
    "Dos Hermanas pasó de 172 accidentes con víctimas en 2024 a 263 en 2025. Utrera bajó de 103 a 85. La serie de Alcalá tuvo su mínimo en 2020, con 116 accidentes, el año de las restricciones de movilidad por la pandemia, y bajó de nuevo a 121 en 2023 antes de subir en los dos años siguientes.",
    "La estadística de la DGT recoge los accidentes con al menos un herido o fallecido de los que informan la Guardia Civil y las policías locales. No incluye los choques con daños materiales. La cifra de un municipio depende de la vía donde ocurre el accidente, no del domicilio de los conductores, por lo que en Alcalá pesa el tráfico de paso por la A-92 y la SE-40. En 2025, 126 accidentes de la provincia figuran sin municipio asignado.",
    "Los datos de 2026 no están aún publicados. En lo que va de año, El Panadero ha informado de sucesos como el <a href='#atropello-mortal-autobus-cabeza-hermosa'>atropello mortal en la urbanización Cabeza Hermosa</a>.",
    "<span class='howto'>Datos: microdatos de accidentes con víctimas de la DGT, años 2016 a 2025 (el de 2025 se publicó el 20 de octubre de 2026). Fallecidos y heridos computados a 30 días. Accidente urbano o interurbano según la vía. La DGT publica cada otoño los microdatos del año anterior: los de 2026 saldrán previsiblemente en el otoño de 2027.</span>"
   ],
   "seo": [
    "accidentes-trafico-alcala-2025-dgt-a92",
    "Accidentes de tráfico en Alcalá: 204 con víctimas en 2025",
    "Alcalá de Guadaíra tuvo 204 accidentes de tráfico con víctimas en 2025, un 25,2 % más que en 2024, con 33 en la A-92, según los microdatos de la DGT.",
    [
     "accidentes de tráfico",
     "DGT",
     "A-92",
     "seguridad vial",
     "SE-40",
     "víctimas de tráfico"
    ]
   ]
  },
  {
   "id": "sociedades-creadas-alcala-2026-borme",
   "sec": "economia",
   "kicker": "Empresas",
   "iso": "2026-11-23",
   "hora": "07:40",
   "src": "BORME",
   "fuente_url": "https://www.boe.es/diario_borme/",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "Alcalá suma 168 sociedades nuevas en 2026, dos más que hace un año, y es el tercer municipio de Sevilla",
   "sub": "La provincia crece un 10,8 % en constituciones de empresas hasta el 20 de noviembre; dos de cada tres sociedades alcalareñas nacen con 3.000 euros de capital o menos",
   "caption": "Sociedades mercantiles constituidas por cada 10.000 habitantes en Alcalá de Guadaíra, Dos Hermanas, Utrera y la provincia de Sevilla en 2026.",
   "foto": "sociedades-creadas-alcala-2026-borme-gfx.jpg",
   "fotocredito": "Gráfico El Panadero",
   "encuadre": "contain",
   "claves": [
    "El BORME publicó entre el 1 de enero y el 20 de noviembre de 2026 la constitución de 168 sociedades con domicilio en Alcalá de Guadaíra, frente a 166 en el mismo periodo de 2025.",
    "Alcalá es el tercer municipio de la provincia de Sevilla por número de sociedades creadas, tras Sevilla (2.047) y Dos Hermanas (329).",
    "En toda la provincia se constituyeron 4.669 sociedades, un 10,8 % más que en 2025.",
    "Alcalá registra 21,7 sociedades nuevas por cada 10.000 habitantes, por debajo de la media provincial de 23,6."
   ],
   "body": [
    "El Boletín Oficial del Registro Mercantil (BORME) publicó entre el 1 de enero y el 20 de noviembre de 2026 la constitución de 168 sociedades con domicilio social en Alcalá de Guadaíra, dos más que en el mismo periodo de 2025, según el recuento de El Panadero. La provincia de Sevilla creció un 10,8 %.",
    "Con esas 168 sociedades, Alcalá es el tercer municipio de la provincia por número de empresas creadas, después de Sevilla (2.047) y Dos Hermanas (329), y por delante de Mairena del Aljarafe (163) y Utrera (135). En todo el territorio del Registro Mercantil de Sevilla se constituyeron 4.669 sociedades, frente a 4.215 en el mismo periodo del año anterior.",
    "## Crecen menos que la provincia",
    "El aumento de Alcalá, del 1,2 %, queda lejos del de sus vecinos. Dos Hermanas pasó de 299 a 329 sociedades nuevas (un 10,0 % más) y Utrera, de 106 a 135 (un 27,4 % más).",
    "En relación con su población, Alcalá suma 21,7 sociedades nuevas por cada 10.000 habitantes, con el padrón del INE a 1 de enero de 2025. La media de la provincia es de 23,6. Dos Hermanas registra 23,1 y Utrera, 25,8.",
    "## Pequeñas y sin un sector dominante",
    "La mayoría de las sociedades alcalareñas nace con poco capital. De las 168, 111 declararon 3.000 euros o menos, dos de cada tres. Solo 16 superaron los 60.000 euros, y la mayor se constituyó con cinco millones. Desde la Ley 18/2022, de creación y crecimiento de empresas, una sociedad limitada puede constituirse con un euro, pero ninguna de las de Alcalá declaró menos de 3.000.",
    "La construcción y la actividad inmobiliaria aparecen en el objeto social de 32 de las nuevas sociedades, frente a 51 en el mismo periodo de 2025. La hostelería figura en 18. Muchas empresas declaran varias actividades a la vez, por lo que estas cifras no suman el total.",
    "El recuento no mide toda la actividad emprendedora: no incluye a los trabajadores autónomos, que no se inscriben en el Registro Mercantil, ni descuenta las sociedades que se disuelven. El domicilio social es el que figura en la escritura de constitución y no siempre coincide con el lugar donde la empresa trabaja. El Panadero informó este mes de las <a href='#bop-bases-ayudas-comercios-pai-edil'>bases de las ayudas europeas para que pymes y autónomos modernicen sus comercios</a>.",
    "<span class='howto'>Datos: anuncios de constitución publicados en la sección primera del BORME (Registro Mercantil de Sevilla) del 1 de enero al 20 de noviembre de 2025 y de 2026, contados por el municipio del domicilio social. Población: padrón continuo del INE a 1 de enero de 2025. El BORME se publica cada día laborable; El Panadero actualizará el recuento con el año completo en enero.</span>"
   ],
   "seo": [
    "sociedades-creadas-alcala-2026-borme",
    "Sociedades creadas en Alcalá en 2026: 168 según el BORME",
    "El BORME publicó hasta el 20 de noviembre 168 sociedades nuevas con domicilio en Alcalá de Guadaíra, dos más que en 2025; la provincia creció un 10,8 %.",
    [
     "creación de empresas",
     "BORME",
     "Registro Mercantil de Sevilla",
     "sociedades limitadas",
     "emprendimiento",
     "Dos Hermanas"
    ]
   ]
  },
  {
   "id": "bomberos-oposicion-cinco-plazas-primera-prueba-2-diciembre",
   "sec": "economia",
   "kicker": "Empleo público",
   "iso": "2026-11-23",
   "hora": "06:55",
   "src": "BOP de Sevilla",
   "fuente_url": "https://bopsevilla.dipusevilla.es/publica/buscador-anuncios/anuncio/Lista-definitiva-de-personas-admitidas-y-excluidas-y-fecha-de-comienzo-de-las-pruebas-de-la-convocatoria-para-la-provision-en-turno-libre-de-cinco-plazas-de-Bombero-vacantes-en-la-plantilla-de-pers/",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "La oposición a cinco plazas de bombero de Alcalá arranca el 2 de diciembre con 409 aspirantes admitidos",
   "sub": "El BOP publica la lista definitiva del proceso, con 11 excluidos, y cita a los opositores a la primera prueba a las 16.00 en el IES Albero",
   "caption": "Datos de la convocatoria de cinco plazas de bombero del Ayuntamiento de Alcalá de Guadaíra.",
   "foto": "bomberos-oposicion-cinco-plazas-primera-prueba-gfx.jpg",
   "fotocredito": "Gráfico El Panadero",
   "encuadre": "contain",
   "claves": [
    "El Ayuntamiento de Alcalá de Guadaíra ha aprobado la lista definitiva de su oposición a cinco plazas de bombero, de turno libre y de la oferta de empleo público de 2026.",
    "Hay 409 aspirantes admitidos y 11 excluidos, diez de ellos por no acreditar seis meses como demandantes de empleo.",
    "La primera prueba será el miércoles 2 de diciembre a las 16.00 en el IES Albero, en la avenida del Tren de los Panaderos.",
    "La plantilla de bomberos reclama al menos nueve efectivos más para el parque de la ciudad."
   ],
   "body": [
    "La oposición del Ayuntamiento de Alcalá de Guadaíra para cubrir cinco plazas de bombero empezará el miércoles 2 de diciembre, a las 16.00, con 409 aspirantes admitidos. El Boletín Oficial de la Provincia (BOP) de Sevilla publica este lunes 23 de noviembre la lista definitiva del proceso y la fecha, el lugar y la hora de la primera prueba.",
    "Las plazas son de bombero o bombera, del subgrupo C1, para personal funcionario, y se cubren por turno libre dentro de la oferta de empleo público de 2026. La lista se aprobó por la resolución 5903/2026, del 12 de noviembre, según el <a href='https://bopsevilla.dipusevilla.es/publica/buscador-anuncios/anuncio/Lista-definitiva-de-personas-admitidas-y-excluidas-y-fecha-de-comienzo-de-las-pruebas-de-la-convocatoria-para-la-provision-en-turno-libre-de-cinco-plazas-de-Bombero-vacantes-en-la-plantilla-de-pers/'>anuncio del BOP</a>.",
    "La primera prueba se celebrará en el Instituto de Educación Secundaria Albero, en el número 13 de la avenida del Tren de los Panaderos. El anuncio autoriza además a la presidencia del tribunal a convocar sus sesiones fuera de la jornada de trabajo.",
    "## Once aspirantes excluidos",
    "La lista definitiva deja fuera a 11 aspirantes. Diez no acreditaron seis meses de antigüedad como demandantes de empleo a la fecha en que la convocatoria se publicó en el Boletín Oficial del Estado, y uno no aportó el justificante de pago de la tasa. Las bases recogen también la exclusión por presentar la solicitud fuera de plazo, aunque en la lista definitiva nadie queda fuera por ese motivo.",
    "El Ayuntamiento publica la misma relación en su tablón de anuncios y en el portal de transparencia, a través de la sede electrónica municipal.",
    "## Una plantilla que pide refuerzos",
    "La convocatoria llega en plena reclamación de los bomberos de la ciudad. La plantilla explicó el jueves 19 de noviembre a El Panadero que el parque cuenta con 31 bomberos operativos, tres de ellos interinos, y que <a href='#bomberos-alcala-denuncian-falta-plantilla-vehiculo-altura'>pide al menos nueve efectivos más</a>, además del pago de los servicios de refuerzo que asegura que se le adeudan. Según su versión, los procesos selectivos en marcha tardarán al menos año y medio en dar bomberos operativos.",
    "El Sindicato Andaluz de Bomberos había pedido a principios de mes que la oferta de empleo de 2027 aumente la plantilla. Por parte del gobierno municipal, la delegada de Hacienda, Mª de los Ángeles Ballesteros, sostuvo a finales de octubre que el parque ha incorporado cinco bomberos en 2026 y que habrá nuevas plazas de bombero en 2027, sin concretar cuántas.",
    "<span class='howto'><b>Oposición a bombero (cinco plazas, turno libre).</b> Primera prueba: miércoles 2 de diciembre de 2026, a las 16.00. Lugar: IES Albero, avenida del Tren de los Panaderos, 13, Alcalá de Guadaíra. Lista definitiva de admitidos y excluidos: BOP de Sevilla núm. 226, del 23 de noviembre, y sede electrónica del Ayuntamiento (ciudadalcala.sedelectronica.es).</span>"
   ],
   "seo": [
    "oposicion-bombero-alcala-cinco-plazas-primera-prueba",
    "Oposición a bombero en Alcalá: 1.ª prueba el 2 de diciembre",
    "Alcalá de Guadaíra publica la lista definitiva de la oposición a cinco plazas de bombero: 409 admitidos y 1.ª prueba el 2 de diciembre en el IES Albero.",
    [
     "oposiciones",
     "bomberos de Alcalá",
     "empleo público",
     "BOP de Sevilla",
     "IES Albero",
     "oferta de empleo público 2026"
    ]
   ]
  },
  {
   "id": "cartel-reyesilos-2027-eliseo-leon-rodriguez",
   "sec": "cultura",
   "kicker": "Cabalgatas de Reyes",
   "iso": "2026-11-23",
   "hora": "06:55",
   "src": "Cabalgata ReyeSilos (Facebook)",
   "fuente_url": "https://www.facebook.com/1517510493848468/posts/1523577439908440",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "Eliseo León Rodríguez firma el cartel de la Cabalgata ReyeSilos de 2027, un día después de la coronación",
   "sub": "La obra, con el lema «Donde nace la ilusión, comienza la magia», presenta a los tres Reyes Magos sobre una estrella dorada",
   "caption": "Cartel de la Cabalgata ReyeSilos de Alcalá de Guadaíra para 2027, obra de Eliseo León Rodríguez.",
   "foto": "cartel-reyesilos-2027-eliseo-leon-of.jpg",
   "fotocredito": "Facebook de la Cabalgata ReyeSilos",
   "encuadre": "contain",
   "claves": [
    "La Cabalgata ReyeSilos, del barrio de Silos, ha presentado su cartel de 2027, obra de Eliseo León Rodríguez.",
    "El cartel muestra a los tres Reyes Magos, cada uno en un color, alrededor de una estrella dorada, con el lema «Donde nace la ilusión, comienza la magia».",
    "La asociación coronó el sábado 21 de noviembre en la Hacienda La Caridad a sus Reyes Magos y a su Estrella de 2027."
   ],
   "body": [
    "La Cabalgata ReyeSilos, la del barrio de Silos de Alcalá de Guadaíra, ha presentado el cartel de su desfile de 2027, obra de Eliseo León Rodríguez. La asociación lo dio a conocer el domingo 22 de noviembre en su perfil de Facebook, un día después de coronar a los Reyes Magos y a la Estrella que saldrán en la cabalgata.",
    "El cartel presenta a los tres Reyes Magos dibujados cada uno en un color, rojo, azul y verde, alrededor de una gran estrella dorada. El rey del centro, con turbante, abraza a un niño, y el de la derecha le tiende un pequeño regalo. En la parte superior se lee «Reyes Silos 2027» y, abajo, el lema «Donde nace la ilusión, comienza la magia». La asociación ha puesto la obra también como imagen de portada de su perfil.",
    "## Coronación en la Hacienda La Caridad",
    "La asociación coronó el sábado 21 de noviembre, en un almuerzo en la Hacienda La Caridad, a sus Reyes de 2027, que recibieron las coronas de los monarcas salientes, como <a href='#cabalgatas-beduinos-campo-beatas-almuerzo-coronacion-reyesilos'>adelantó El Panadero</a>. David Martínez Naranjo será Melchor; Álvaro Gómez García, Gaspar, y Diego Fuentes Cruz, Baltasar. Ángela Harana Sánchez será la Estrella de la Ilusión. Al acto asistieron miembros de la Corporación municipal, encabezados por la alcaldesa, Ana Isabel Jiménez, que agradeció el trabajo de la Asociación Reyes Magos Silos, según la nota del <a href='https://www.alcaladeguadaira.es/noticias/10025/la-coronacion-de-ssmm-los-reyes-magos-de-la-cabalgata-silos-adelanta-la-ilusion-navidena-en-alcala'>Ayuntamiento</a>.",
    "Según el Ayuntamiento, Martínez Naranjo es licenciado en Historia del Arte y ha ocupado cargos directivos y de entrenador en clubes de fútbol base de Alcalá. Gómez García es empresario y pertenece a las hermandades del Perdón y del Rocío. Fuentes Cruz regenta un pequeño negocio en la calle Silos. La Estrella está vinculada a la cabalgata desde niña y es conocida en la Hermandad del Rosario.",
    "La Hermandad de San Mateo ha informado en sus redes de que una representación suya acompañó a Gómez García, hermano de la corporación, en su coronación como Gaspar para el próximo 6 de enero.",
    "La cabalgata del barrio se suma a la que organiza la Asociación de la Cabalgata de Reyes la tarde del 5 de enero, cuyo cartel, obra de Mariano Fernández Goncer, <a href='#cartel-cabalgata-reyes-2027-mariano-fernandez-goncer'>se presentó el viernes 20 de noviembre</a>."
   ],
   "seo": [
    "cartel-cabalgata-reyesilos-2027-eliseo-leon",
    "Cartel de la Cabalgata ReyeSilos 2027 en Alcalá",
    "La Cabalgata ReyeSilos de Alcalá de Guadaíra presenta su cartel de 2027, obra de Eliseo León Rodríguez, tras coronar a sus Reyes Magos y a su Estrella.",
    [
     "Cabalgata ReyeSilos",
     "barrio de Silos",
     "Reyes Magos 2027",
     "Eliseo León Rodríguez",
     "cartel",
     "Hacienda La Caridad"
    ]
   ]
  },
  {
   "id": "diogo-miguel-silva-campeon-mundo-k1-fabio-loisi",
   "sec": "deportes",
   "kicker": "Deportes de contacto",
   "iso": "2026-11-22",
   "src": "Alcalá+Deporte",
   "fuente_url": "https://www.alcalamasdeporte.com/noticias/8445/diogo-miguel-silva-se-proclama-campeon-del-mundo-de-k1",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "El alcalareño Diogo Miguel Silva se proclama campeón del mundo de K1 tras vencer a Fabio Loisi",
   "sub": "El deportista del CD Qalat, de 25 años, ganó el título el domingo en la velada CFNT de El Puerto de Santa María",
   "caption": "Diogo Miguel Silva, con el cinturón de campeón, sobre el ring de la velada CFNT en El Puerto de Santa María.",
   "foto": "diogo-silva-campeon-mundo-k1-of.jpg",
   "fotocredito": "Alcalá+Deporte",
   "claves": [
    "Diogo Miguel Silva, deportista de Alcalá de Guadaíra, se proclamó campeón del mundo de K1 el domingo 22 de noviembre de 2026.",
    "Ganó al francés Fabio Loisi, que defendía el título, en la velada CFNT de El Puerto de Santa María (Cádiz).",
    "Silva, de 25 años y del CD Qalat, preparó el combate durante tres meses en Tailandia con su entrenador, Rafa Martínez."
   ],
   "body": [
    "El alcalareño Diogo Miguel Silva se ha proclamado campeón del mundo de K1 al vencer al francés Fabio Loisi en la velada CFNT celebrada el domingo 22 de noviembre de 2026 en El Puerto de Santa María (Cádiz), según ha informado Alcalá+Deporte, el portal deportivo del Ayuntamiento de Alcalá de Guadaíra.",
    "Loisi llegaba al combate como campeón vigente, y Silva aspiraba a quitarle el título en <a href='#diogo-miguel-silva-titulo-mundial-k1-puerto-santa-maria'>la pelea que el portal municipal anunció la semana pasada</a>. El K1 es una modalidad del kickboxing que permite golpear con los puños, las piernas y las rodillas.",
    "## Tres meses en Tailandia",
    "Silva, de 25 años, compite con el CD Qalat, de Alcalá, y lo entrena Rafa Martínez, a quien el portal municipal atribuye un papel fundamental en su carrera. Para este combate se preparó durante tres meses en Tailandia.",
    "El título mundial se suma a un palmarés que ya incluía cuatro campeonatos de España y seis de Andalucía en categoría amateur. Como profesional, Silva había sido campeón de Europa de la WAKO, una de las principales federaciones internacionales de deportes de contacto, y había peleado en ONE Championship, una de las grandes ligas internacionales del sector. Antes del combate, el deportista había pedido el apoyo de empresas, entidades y patrocinadores para seguir con su preparación y su carrera internacional, según recogió el portal municipal.",
    "El triunfo llega en un buen momento para el deporte alcalareño de competición. Esta misma semana, la Peña Ajedrecística Oromana disputa en Marbella <a href='#pena-ajedrecistica-oromana-division-honor-marbella-2026'>el Campeonato de España de División de Honor</a>, la máxima categoría del ajedrez nacional por equipos, que termina el jueves 26 de noviembre.",
    "<span class='howto'><b>Diogo Miguel Silva.</b> 25 años. Club: CD Qalat (Alcalá de Guadaíra). Entrenador: Rafa Martínez. Título: campeón del mundo de K1, ganado el 22 de noviembre de 2026 ante Fabio Loisi en la velada CFNT de El Puerto de Santa María (Cádiz). Las empresas interesadas en patrocinar al deportista pueden escribir a Alcalá+Deporte (info@alcalamasdeporte.com).</span>"
   ],
   "seo": [
    "diogo-miguel-silva-campeon-mundo-k1",
    "Diogo Miguel Silva, campeón del mundo de K1",
    "El alcalareño Diogo Miguel Silva gana el título mundial de K1 al vencer a Fabio Loisi en la velada CFNT de El Puerto de Santa María el 22 de noviembre.",
    [
     "Diogo Miguel Silva",
     "K1",
     "kickboxing",
     "CD Qalat",
     "Fabio Loisi",
     "deportes de contacto"
    ]
   ],
   "hora": "21:55"
  },
  {
   "id": "homenaje-manuel-delgado-lianez-pena-betica-miguel-espina",
   "sec": "alcala",
   "kicker": "Asociaciones",
   "iso": "2026-11-22",
   "src": "Ayuntamiento de Alcalá de Guadaíra (Facebook)",
   "fuente_url": "https://www.facebook.com/1605699894935684/posts/1612466754258998",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "La Peña Bética Miguel Espina homenajea a Manuel Delgado Liánez tras más de 20 años al frente de la entidad",
   "sub": "El acto, en La Harinera del Guadaíra, reunió a la alcaldesa, entidades deportivas y culturales y vecinos del Distrito Este",
   "caption": "Manuel Delgado Liánez, en el centro, junto a la alcaldesa, Ana Isabel Jiménez, y representantes de la Peña Bética Miguel Espina y de la Corporación.",
   "foto": "homenaje-manuel-delgado-lianez-pena-betica-of.jpg",
   "fotocredito": "Facebook del Ayuntamiento de Alcalá de Guadaíra",
   "claves": [
    "La Peña Bética Miguel Espina de Alcalá de Guadaíra homenajeó el domingo 22 de noviembre a Manuel Delgado Liánez, su presidente durante más de dos décadas.",
    "El acto se celebró en La Harinera del Guadaíra con la alcaldesa, Ana Isabel Jiménez, y el delegado de Deportes, Pedro Gracia.",
    "Varias entidades, entre ellas la Federación de Peñas Béticas, entregaron recuerdos al homenajeado."
   ],
   "body": [
    "La Peña Bética Miguel Espina de Alcalá de Guadaíra rindió homenaje el domingo 22 de noviembre de 2026 a Manuel Delgado Liánez, que la presidió durante más de 20 años. El acto se celebró en La Harinera del Guadaíra y el Ayuntamiento se sumó a él, según ha informado en su perfil de Facebook.",
    "Asistieron la alcaldesa, Ana Isabel Jiménez, el delegado de Deportes, Pedro Gracia, y otros miembros de la Corporación municipal. Jiménez destacó, según la nota municipal, «su dedicación por más de dos décadas a una entidad que ha engrandecido» y su labor de cohesión social con los vecinos.",
    "## Recuerdos de varias entidades",
    "Junto a la junta directiva de la peña, varias entidades deportivas y culturales de la ciudad entregaron recuerdos al homenajeado. Entre ellas estaban la Federación de Peñas Béticas, el Club de Fútbol Estrella San Agustín, del que Delgado es socio, y la Hermandad de la Divina Pastora. También participó Juan Espina, hijo de Miguel Espina, el nombre que lleva la peña, además de vecinos y comerciantes del Distrito Este, donde el homenajeado ha desarrollado su actividad social.",
    "Según el Ayuntamiento, Delgado ha llevado su afición al deporte, y sobre todo al fútbol, más allá de la peña: ha narrado partidos del CD Alcalá en la radio local, ha presentado informativos deportivos y ha colaborado con diarios deportivos y programas de televisión.",
    "La alcaldesa aprovechó el acto para reivindicar el papel de las asociaciones en Alcalá. Según la nota municipal, pidió reflexionar sobre cómo sería la ciudad sin el trabajo, muchas veces discreto, de sus entidades, y agradeció a la peña su labor. Jiménez también dedicó el homenaje en sus redes sociales al conjunto del movimiento asociativo de la ciudad.",
    "El homenaje llega en un fin de semana con otros actos de entidades locales, como la <a href='#cabalgatas-beduinos-campo-beatas-almuerzo-coronacion-reyesilos'>coronación de los Reyes Magos de la Cabalgata ReyeSilos</a> el sábado 21 de noviembre."
   ],
   "seo": [
    "homenaje-manuel-delgado-lianez-pena-betica-miguel-espina",
    "Homenaje a Manuel Delgado Liánez en la Peña Bética",
    "La Peña Bética Miguel Espina de Alcalá de Guadaíra homenajea en La Harinera a Manuel Delgado Liánez, su presidente durante más de dos décadas.",
    [
     "Peña Bética Miguel Espina",
     "Manuel Delgado Liánez",
     "La Harinera del Guadaíra",
     "asociaciones",
     "Distrito Este",
     "Ana Isabel Jiménez"
    ]
   ],
   "hora": "21:55"
  },
  {
   "id": "paseando-por-alcala-xxv-edicion-alcazaba-torre-mocha",
   "sec": "cultura",
   "kicker": "Patrimonio",
   "iso": "2026-11-22",
   "src": "Ayuntamiento de Alcalá de Guadaíra",
   "fuente_url": "https://www.alcaladeguadaira.es/noticias/9996/el-ciclo-paseando-por-alcala-culmina-su-xxv-edicion-con-un-recorrido-por-la-alcazaba-de-la-torre-mocha",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "«Paseando por Alcalá» cierra su 25.ª edición con una visita a las obras de la alcazaba de la Torre Mocha",
   "sub": "El arqueólogo Enrique L. Domínguez explicó la restauración de la torre y sus murallas, incluida en el Plan Almena II",
   "caption": "El arqueólogo Enrique L. Domínguez, a la izquierda, durante la visita del ciclo «Paseando por Alcalá» a la zona del Castillo.",
   "foto": "paseando-por-alcala-torre-mocha-of.jpg",
   "fotocredito": "Facebook del Ayuntamiento de Alcalá de Guadaíra",
   "claves": [
    "El ciclo municipal «Paseando por Alcalá» cerró su 25.ª edición con una visita guiada a la alcazaba de la Torre Mocha, en la zona del Castillo.",
    "La guio el arqueólogo Enrique L. Domínguez, que explicó las obras de conservación y restauración de la torre y su entorno.",
    "Los trabajos forman parte del Plan Almena II (2019-2030) e incluyen la consolidación de la torre y la restauración de las murallas y el antemuro."
   ],
   "body": [
    "El ciclo municipal de rutas guiadas «Paseando por Alcalá» ha cerrado su 25.ª edición con un recorrido por la alcazaba de la Torre Mocha, en la zona del Castillo de Alcalá de Guadaíra, según ha informado el Ayuntamiento. La visita, titulada «Recuperando la alcazaba de la Torre Mocha», la guio el arqueólogo Enrique L. Domínguez.",
    "Los participantes conocieron el valor arqueológico de la alcazaba y las obras de conservación y restauración que se hacen en la torre y en su entorno dentro del Plan Almena II, que abarca de 2019 a 2030.",
    "## Qué incluyen las obras",
    "Según la explicación del arqueólogo que recoge la nota municipal, los trabajos consisten en la consolidación estructural de la Torre Mocha y su alcazaba, la restauración de los lienzos de muralla, la torre y el antemuro, y la adecuación de los espacios interiores del recinto. La actuación permitirá además recuperar la lectura histórica del entorno de la antigua Puerta de Santa María, uno de los principales accesos al recinto fortificado en la Edad Media.",
    "El Ayuntamiento no ha detallado en la nota el presupuesto de estas obras ni la fecha prevista para terminarlas.",
    "El delegado municipal de Cultura, Christopher Rivas, defendió que el patrimonio histórico es «una parte fundamental de nuestra identidad como ciudad» y que conocer los trabajos de recuperación ayuda a valorarlo. Rivas, cuya delegación organiza también el ciclo de conciertos <a href='#concierto-bondad-candlelight-san-agustin-medio-millar'>Alcalá EnClave de Música</a>, destacó la trayectoria de «Paseando por Alcalá».",
    "El programa lleva más de dos décadas ofreciendo rutas guiadas por la historia, el patrimonio, la arquitectura, los personajes, los paisajes y las tradiciones de la ciudad, abiertas a vecinos y visitantes. Con esta visita termina la edición de este año.",
    "<span class='howto'><b>Paseando por Alcalá.</b> Ciclo municipal de rutas guiadas de la Delegación de Cultura del Ayuntamiento de Alcalá de Guadaíra. La 25.ª edición terminó en noviembre de 2026 con la visita a la alcazaba de la Torre Mocha. Información en www.alcaladeguadaira.es.</span>"
   ],
   "seo": [
    "paseando-por-alcala-alcazaba-torre-mocha",
    "Paseando por Alcalá cierra en la Torre Mocha",
    "El ciclo Paseando por Alcalá termina su 25.ª edición con una visita guiada a las obras de restauración de la alcazaba de la Torre Mocha, en el Castillo.",
    [
     "Paseando por Alcalá",
     "Torre Mocha",
     "Castillo de Alcalá",
     "Plan Almena",
     "patrimonio",
     "Christopher Rivas"
    ]
   ],
   "hora": "21:55"
  },
  {
   "iso": "2026-11-22",
   "hora": "06:52",
   "id": "cristo-rey-2026-borriquita-procesion-eucaristica-san-agustin",
   "sec": "hermandades",
   "kicker": "Cristo Rey",
   "src": "Hermandad de la Borriquita (Facebook)",
   "fuente_url": "https://www.facebook.com/1767714672070448/posts/1775578311284084",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "La Borriquita celebra su procesión eucarística por San Agustín tras su función de Cristo Rey",
   "sub": "El grupo de metales de la Agrupación Musical del Cristo de la Bondad acompañó el cortejo; Jesús Nazareno luce la túnica de «los cristalitos», de 1856",
   "caption": "Altar de cultos de la Hermandad de la Borriquita por la festividad de Cristo Rey.",
   "foto": "cristo-rey-2026-borriquita-procesion-eucaristica-of.jpg",
   "fotocredito": "Facebook de la Hermandad de la Borriquita",
   "encuadre": "contain",
   "claves": [
    "La Hermandad de la Borriquita celebró el domingo 22 de noviembre su función solemne por la festividad de Jesucristo, Rey del Universo, en San Agustín.",
    "Al terminar salió una procesión eucarística por los alrededores de la parroquia, con el grupo de metales de la Agrupación Musical Santísimo Cristo de la Bondad.",
    "La Hermandad de Jesús viste a Nuestro Padre Jesús Nazareno con la túnica conocida como «la de los cristalitos», bordada en 1856 por Josefa Cano y María Dolores Moreno.",
    "El pintor Ricardo Gil trabaja ya en el cartel de las Glorias, dedicado a la Inmaculada Concepción, según el Consejo de Hermandades."
   ],
   "body": [
    "La Hermandad de la Borriquita de Alcalá de Guadaíra celebró el domingo 22 de noviembre en la parroquia de San Agustín su función solemne por la festividad de Jesucristo, Rey del Universo, y al terminar la misa sacó una procesión eucarística por los alrededores del templo, según ha publicado la hermandad en su perfil de Facebook.",
    "El cortejo lo acompañó el grupo de metales de la Agrupación Musical Santísimo Cristo de la Bondad, que lleva el nombre de uno de los titulares de la cofradía. La hermandad destaca que los cultos reunieron a una numerosa asistencia de hermanos y devotos. El domingo fue además el último día del <a href='#borriquita-besamano-cristo-bondad-mantolin-cristo-rey'>besamano del Cristo de la Bondad</a>, que la hermandad abrió el viernes 20 y en el que la imagen estrenó un mantolín bordado en oro.",
    "## Las hermandades, de gala por Cristo Rey",
    "La Hermandad de Jesús ha vestido para esta solemnidad a Nuestro Padre Jesús Nazareno con la túnica conocida como «la de los cristalitos», según ha informado en sus redes sociales. Es una pieza bordada en 1856 por Josefa Cano y María Dolores Moreno, que restauró en 2013 el taller de José Antonio Grande de León, el mismo que se ha encargado ahora de vestir la imagen. El Nazareno lleva también las antiguas potencias doradas de salida.",
    "La misma hermandad mostró el sábado 21 en el patio de su casa de hermandad, en la calle Alcalá y Orti, <a href='#jesus-paso-san-juan-cartel-semana-santa-foro-formacion'>el paso de San Juan Evangelista ya restaurado</a>, con visitas guiadas de los restauradores.",
    "La Hermandad Servita de Jesús Cautivo cierra también este domingo sus cultos a Cristo Rey en la parroquia de San Sebastián, donde terminó el sábado su triduo. La <a href='#cautivo-triduo-cristo-rey-19-22-noviembre'>función solemne estaba anunciada para las 11.00</a>.",
    "## Cartel de las Glorias y lienzos restaurados",
    "El Consejo General de Hermandades y Cofradías de Alcalá ha informado en su perfil de Facebook de que el pintor Ricardo Gil trabaja ya en el cartel de las Glorias, que estará dedicado a la Inmaculada Concepción, y de que el artista ha mostrado a la institución el avance de la obra.",
    "Este domingo es también la última jornada para ver el lienzo restaurado del Cristo de los Desamparados, de la Hermandad de la Amargura. La hermandad asistió a la presentación de la intervención, dentro del II Ciclo de Conservación Preventiva del Patrimonio, en la que el conservador-restaurador Alejandro Redondo, vicepresidente del Consejo, explicó los trabajos, según ha publicado la Amargura en Facebook.",
    "<span class='howto'><b>Cultos de Cristo Rey.</b> La Borriquita celebró su función y su procesión eucarística el domingo 22 de noviembre en la parroquia de San Agustín. Ese día terminaron también el besamano del Cristo de la Bondad y la exposición del lienzo restaurado del Cristo de los Desamparados.</span>"
   ],
   "seo": [
    "borriquita-procesion-eucaristica-cristo-rey-san-agustin",
    "Cristo Rey en Alcalá: procesión eucarística de la Borriquita",
    "La Borriquita celebró el 22 de noviembre su función de Cristo Rey y una procesión eucarística por San Agustín, en Alcalá, con numerosos devotos.",
    [
     "Hermandad de la Borriquita",
     "Cristo Rey",
     "procesión eucarística",
     "parroquia de San Agustín",
     "Hermandad de Jesús",
     "Consejo de Hermandades",
     "cartel de las Glorias"
    ]
   ],
   "actualizada": "2026-11-23T06:55"
  },
  {
   "iso": "2026-11-21",
   "hora": "21:52",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "id": "concierto-bondad-candlelight-san-agustin-medio-millar",
   "sec": "cultura",
   "kicker": "Alcalá EnClave de Música",
   "src": "Ayuntamiento de Alcalá de Guadaíra",
   "fuente_url": "https://www.alcaladeguadaira.es/noticias/10024/mas-de-medio-millar-de-espectadores-se-emocionan-con-la-musica-de-la-bondad-en-el-concierto-de-san-agustin",
   "title": "Más de 500 personas llenan San Agustín en el concierto a la luz de las velas de la Bondad",
   "sub": "El ciclo municipal Alcalá EnClave de Música sigue el 12 de diciembre en el Parque Centro y termina el 6 de marzo con un concierto conjunto de las dos bandas",
   "caption": "Un momento del concierto «Bondad: Candlelight» en la parroquia de San Agustín, con miembros de la Agrupación Musical Cristo de la Bondad.",
   "foto": "concierto-bondad-candlelight-san-agustin-of.jpg",
   "fotocredito": "Facebook del Ayuntamiento de Alcalá de Guadaíra",
   "claves": [
    "Más de 500 espectadores asistieron en la parroquia de San Agustín de Alcalá de Guadaíra al concierto «Bondad: Candlelight» de la Agrupación Musical Santísimo Cristo de la Bondad, según el Ayuntamiento.",
    "El concierto forma parte del ciclo municipal Alcalá EnClave de Música, que lleva a las dos formaciones musicales de la ciudad a distintos espacios.",
    "Las próximas citas son el 12 de diciembre en el Parque Centro, con la Guadaíra Big Band; el 20 de febrero en el Centro San Miguel, y el 6 de marzo de 2027 en el Auditorio Riberas del Guadaíra."
   ],
   "body": [
    "Más de medio millar de personas asistieron en la parroquia de San Agustín de Alcalá de Guadaíra al concierto «Bondad: Candlelight», que la Agrupación Musical Santísimo Cristo de la Bondad ofreció a la luz de las velas en la noche del viernes 20 de noviembre, según ha informado el Ayuntamiento. La cita forma parte del ciclo municipal Alcalá EnClave de Música.",
    "El delegado de Turismo, Cultura, Patrimonio y Museos, Christopher Rivas, describió el concierto como un espectáculo «multisensorial» que unió la música, la acústica del templo y la iluminación de las velas. Rivas atribuyó la asistencia a la calidad del programa y agradeció la colaboración de la parroquia y de la Hermandad de la Borriquita, a la que pertenece la agrupación y que celebra estos días <a href='#borriquita-besamano-cristo-bondad-mantolin-cristo-rey'>el besamano del Cristo de la Bondad</a>.",
    "## Un ciclo con las dos bandas de la ciudad",
    "Alcalá EnClave de Música es una propuesta de la Delegación de Cultura para llevar la música a distintos lugares de la ciudad con las dos formaciones musicales alcalareñas: la Agrupación Musical Cristo de la Bondad y la Banda de Música de Alcalá, de la Asociación Musical Nuestra Señora del Águila. Según el Ayuntamiento, el ciclo ha permitido por primera vez conciertos conjuntos de las dos.",
    "El programa ya había llevado al Castillo dos conciertos, uno de música andaluza y otro de bandas sonoras, y al Parque de Oromana un concierto nocturno de cámara con un cuarteto de saxofones de la Banda de Música.",
    "## Próximas citas",
    "El ciclo continuará el sábado 12 de diciembre en el Parque Centro con la actuación de la Guadaíra Big Band, de la Asociación Musical Nuestra Señora del Águila. El 20 de febrero se trasladará al Centro San Miguel, que acogerá el concierto «Bondad al piano» de la agrupación del Cristo de la Bondad.",
    "La última cita será conjunta: el 6 de marzo de 2027, a las puertas de la Cuaresma, las dos formaciones ofrecerán un concierto de música procesional en el Auditorio Riberas del Guadaíra. El Ayuntamiento no ha detallado todavía los horarios ni si las próximas citas necesitarán entrada.",
    "<span class='howto'><b>Alcalá EnClave de Música.</b> 12 de diciembre: Guadaíra Big Band en el Parque Centro. 20 de febrero: «Bondad al piano» en el Centro San Miguel. 6 de marzo de 2027: concierto conjunto de música procesional en el Auditorio Riberas del Guadaíra. Información en alcaladeguadaira.es.</span>"
   ],
   "seo": [
    "concierto-bondad-candlelight-san-agustin-alcala",
    "Concierto de la Bondad a la luz de las velas en Alcalá",
    "Más de 500 personas asistieron en San Agustín al concierto a la luz de las velas de la Bondad, dentro del ciclo Alcalá EnClave de Música de Alcalá.",
    [
     "Agrupación Musical Cristo de la Bondad",
     "Alcalá EnClave de Música",
     "parroquia de San Agustín",
     "Christopher Rivas",
     "Banda de Música de Alcalá",
     "Guadaíra Big Band"
    ]
   ]
  },
  {
   "iso": "2026-11-21",
   "hora": "21:52",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "id": "retirada-costillar-chicharron-carne-mechada-horneados-lora",
   "sec": "alcala",
   "kicker": "Seguridad alimentaria",
   "src": "El Panadero",
   "title": "Sanidad retira costillar, chicharrón y carne mechada de Horneados Lora vendidos en Alcalá",
   "sub": "Los tres productos, envasados al vacío, se elaboraban en un obrador de Sevilla sin autorización sanitaria y llegaron también a comercios de la capital y de Dos Hermanas",
   "caption": "Una pieza de carne envasada al vacío. Imagen de recurso.",
   "foto": "retirada-productos-carnicos-horneados-lora-stock.jpg",
   "fotocredito": "Unsplash",
   "claves": [
    "La Consejería de Presidencia, Sanidad y Emergencias de la Junta de Andalucía y el Ayuntamiento de Sevilla han retirado del mercado el costillar de cerdo, el chicharrón de Cádiz y la carne mechada de la marca Horneados Lora.",
    "Los productos, listos para el consumo y envasados al vacío, se distribuyeron en establecimientos de Alcalá de Guadaíra, Dos Hermanas y Sevilla capital.",
    "Sanidad recomienda no consumirlos y devolverlos al establecimiento donde se compraron."
   ],
   "body": [
    "La Consejería de Presidencia, Sanidad y Emergencias de la Junta de Andalucía y el Ayuntamiento de Sevilla han retirado del mercado tres productos cárnicos de la marca Horneados Lora que se han vendido en comercios de Alcalá de Guadaíra: costillar de cerdo, chicharrón de Cádiz y carne mechada. Los tres se comercializaban envasados al vacío y listos para el consumo.",
    "Según la información disponible, los productos se distribuyeron en establecimientos de Sevilla capital y de los municipios de Alcalá de Guadaíra y Dos Hermanas. Las autoridades sanitarias no han hecho pública la lista de comercios que los recibieron ni los lotes afectados.",
    "## Un obrador sin autorización",
    "La retirada se ha decidido después de comprobar que un comercio minorista de Sevilla capital elaboraba estos productos en un obrador que no tenía la autorización sanitaria obligatoria. De acuerdo con el informe de la inspección municipal de Sevilla, el local tampoco cumplía los requisitos exigidos para sus equipos e instalaciones y no tenía un sistema de autocontrol adecuado, el procedimiento con el que una empresa alimentaria vigila por sí misma los riesgos de lo que produce.",
    "La actividad del obrador ha quedado suspendida. Las actuaciones sobre el establecimiento siguen abiertas a la espera de los resultados de los análisis de laboratorio.",
    "Inspectores del Ayuntamiento de Sevilla y de la Consejería están comprobando que los establecimientos que recibieron los productos los han retirado de la venta.",
    "## Qué hacer si se ha comprado",
    "Sanidad recomienda a quienes tengan en casa alguno de estos tres productos de Horneados Lora que no los consuman y que los devuelvan en el establecimiento donde los compraron.",
    "<span class='howto'><b>Productos retirados.</b> Marca Horneados Lora: costillar de cerdo, chicharrón de Cádiz y carne mechada, envasados al vacío y listos para el consumo. Qué hacer: no consumirlos y devolverlos en el comercio donde se compraron. Zonas de distribución: Alcalá de Guadaíra, Dos Hermanas y Sevilla capital.</span>"
   ],
   "seo": [
    "retirada-costillar-chicharron-carne-mechada-horneados-lora-alcala",
    "Retiran costillar, chicharrón y carne mechada en Alcalá",
    "Sanidad retira costillar de cerdo, chicharrón de Cádiz y carne mechada de Horneados Lora, vendidos en Alcalá y elaborados en un obrador sin autorización.",
    [
     "Horneados Lora",
     "alerta sanitaria",
     "seguridad alimentaria",
     "Junta de Andalucía",
     "carne mechada",
     "chicharrón de Cádiz",
     "Dos Hermanas"
    ]
   ]
  },
  {
   "iso": "2026-11-21",
   "hora": "21:52",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "id": "pena-ajedrecistica-oromana-division-honor-marbella-2026",
   "sec": "deportes",
   "kicker": "Ajedrez",
   "src": "Alcalá+Deporte",
   "fuente_url": "https://www.alcalamasdeporte.com/noticias/8444/la-pena-ajedrecistica-oromana-compite-en-el-campeonato-de-espana-de-division-de-honor",
   "title": "La Peña Ajedrecística Oromana juega en Marbella el Campeonato de España de División de Honor",
   "sub": "El club alcalareño compite hasta el 26 de noviembre como Oromana CEN Solutions, con cinco grandes maestros en su plantilla",
   "caption": "Cartel de la Peña Ajedrecística Oromana con la plantilla del equipo Oromana CEN Solutions para el Campeonato de España de División de Honor.",
   "foto": "pena-ajedrecistica-oromana-division-honor-of.jpg",
   "fotocredito": "Alcalá+Deporte",
   "encuadre": "contain",
   "claves": [
    "La Peña Ajedrecística Oromana, de Alcalá de Guadaíra, disputa del 20 al 26 de noviembre en Marbella el Campeonato de España por Equipos de Clubes de División de Honor.",
    "El equipo compite con el nombre de Oromana CEN Solutions y cuenta con cinco grandes maestros: Nodirbek Yakubboev, Parham Maghsoodloo, David Antón Guijarro, Benjamin Gledura y Alan Pichot.",
    "El presidente del club, José Manuel Gómez Solís, es el delegado del equipo durante el campeonato."
   ],
   "body": [
    "La Peña Ajedrecística Oromana, de Alcalá de Guadaíra, disputa desde el viernes 20 y hasta el jueves 26 de noviembre en Marbella (Málaga) el Campeonato de España por Equipos de Clubes de División de Honor, la máxima categoría del ajedrez español, según ha informado Alcalá+Deporte, el portal deportivo municipal.",
    "El club compite con el nombre de Oromana CEN Solutions, por su patrocinador, y se enfrenta en esta fase a los mejores clubes del país. Para esta edición ha reforzado su plantilla con jugadores de nivel nacional e internacional.",
    "## Cinco grandes maestros",
    "El equipo alcalareño lo forman los grandes maestros Nodirbek Yakubboev, Parham Maghsoodloo, David Antón Guijarro, Benjamin Gledura y Alan Pichot; los maestros internacionales Sara Khadem e Ismael Alshameary Puente; el maestro FIDE Carlos J. Bernabéu López, y Juan Chacón Pérez.",
    "El presidente de la Peña, José Manuel Gómez Solís, ejerce de delegado del equipo durante el campeonato. El club ha agradecido el apoyo de sus patrocinadores, en especial de CEN Solutions, al que atribuye que pueda competir con una plantilla de este nivel.",
    "La de este año es una nueva participación de la Peña en la División de Honor, en la que, según Alcalá+Deporte, el club sigue consolidando su trayectoria deportiva.",
    "El torneo coincide con otra cita de un deportista de la ciudad: el alcalareño Diogo Miguel Silva <a href='#diogo-miguel-silva-titulo-mundial-k1-puerto-santa-maria'>disputa el domingo 22 de noviembre el título mundial de K1</a> en El Puerto de Santa María.",
    "<span class='howto'><b>Campeonato de España por Equipos de Clubes de División de Honor.</b> Del 20 al 26 de noviembre de 2026, en Marbella (Málaga). Equipo: Oromana CEN Solutions (Peña Ajedrecística Oromana, Alcalá de Guadaíra).</span>"
   ],
   "seo": [
    "pena-ajedrecistica-oromana-division-honor-marbella",
    "Peña Ajedrecística Oromana, en la División de Honor",
    "La Peña Ajedrecística Oromana de Alcalá juega en Marbella hasta el 26 de noviembre el Campeonato de España de División de Honor con cinco grandes maestros.",
    [
     "Peña Ajedrecística Oromana",
     "ajedrez",
     "División de Honor",
     "Campeonato de España por Equipos",
     "Marbella",
     "CEN Solutions"
    ]
   ]
  },
  {
   "id": "cartel-cabalgata-reyes-2027-mariano-fernandez-goncer",
   "sec": "cultura",
   "kicker": "Cabalgata de Reyes",
   "iso": "2026-11-21",
   "hora": "07:24",
   "src": "Cabalgata de Reyes Magos de Alcalá (Facebook)",
   "fuente_url": "https://www.facebook.com/1852796172875241/posts/1858451555643036",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "Mariano Fernández Goncer firma el cartel de la Cabalgata de Reyes de Alcalá de 2027",
   "sub": "La obra muestra a niños recogiendo caramelos al paso de los Reyes Magos, con sus siluetas al fondo y una estrella sobre el camino",
   "caption": "Cartel de la Cabalgata de Reyes Magos de Alcalá de Guadaíra 2027.",
   "foto": "cartel-cabalgata-reyes-2027-cartel-of.jpg",
   "fotocredito": "Facebook de la Cabalgata de Reyes Magos de Alcalá",
   "encuadre": "contain",
   "claves": [
    "El cartel de la Cabalgata de Reyes Magos de Alcalá de Guadaíra de 2027 es obra de Mariano Fernández Goncer.",
    "La asociación lo dio a conocer el viernes 20 de noviembre en su perfil de Facebook.",
    "La imagen muestra a niños recogiendo caramelos, con las siluetas de los tres Reyes, una estrella y una farola al fondo.",
    "La cabalgata recorrerá Alcalá la tarde del martes 5 de enero de 2027."
   ],
   "body": [
    "La Asociación de la Cabalgata de Reyes Magos de Alcalá de Guadaíra ha dado a conocer el cartel de su desfile de 2027, obra de Mariano Fernández Goncer. La entidad lo publicó en la noche del viernes 20 de noviembre en su perfil de Facebook, a mes y medio de la cabalgata, que recorrerá la ciudad la tarde del martes 5 de enero.",
    "Según la descripción de la propia asociación, la imagen recoge una escena que reconoce cualquier vecino: niños pequeños recogiendo los caramelos que han dejado a su paso los Reyes Magos. Al fondo aparecen las siluetas de Melchor, Gaspar y Baltasar, una estrella que ilumina el camino y la luz cálida de una farola. La asociación la define como «una estampa llena de nostalgia y ternura» que transmite la Navidad «sin necesidad de mostrar demasiado».",
    "En su publicación, la entidad agradece también a Bodega Góngora su colaboración con la cabalgata, que mantiene un año más. La Hermandad de San Mateo, de la que el autor es hermano, lo ha felicitado en sus redes junto a la asociación por una obra que, a juicio de la hermandad, «representa la ilusión de los niños».",
    "## Las próximas citas de la cabalgata",
    "El cartel llega después de que la asociación comunicara a principios de noviembre, con visitas por sorpresa a sus casas, quiénes serán Melchor, Gaspar y Baltasar. Su siguiente cita es el domingo 22 de noviembre, cuando representa en el Auditorio Riberas del Guadaíra <a href='#cenicienta-musical-solidario-cabalgata-22-noviembre'>un musical solidario de «La Cenicienta»</a> para recaudar fondos para su obra social. Las entradas cuestan 15 euros y se venden en la plataforma Giglon y en la taquilla del auditorio el mismo día.",
    "Las cabalgatas de barrio también avanzan en sus preparativos. La de Silos, ReyeSilos, celebra este sábado 21 de noviembre su almuerzo de coronación en la Hacienda La Caridad, y la del Campo de las Beatas <a href='#cabalgatas-beduinos-campo-beatas-almuerzo-coronacion-reyesilos'>repartió esta semana las papeletas de sitio para sus beduinos</a>. La asociación no ha detallado si el original del cartel se expondrá al público.",
    "<span class='howto'><b>Cabalgata de Reyes Magos de Alcalá de Guadaíra 2027.</b> Desfile: tarde del martes 5 de enero de 2027. Cartel: obra de Mariano Fernández Goncer. Próxima cita: musical solidario «La Cenicienta», domingo 22 de noviembre, Auditorio Riberas del Guadaíra; entradas a 15 euros en Giglon y en taquilla.</span>"
   ],
   "seo": [
    "cartel-cabalgata-reyes-alcala-2027-mariano-fernandez-goncer",
    "Cartel de la Cabalgata de Reyes de Alcalá 2027",
    "Mariano Fernández Goncer firma el cartel de la Cabalgata de Reyes Magos de Alcalá de Guadaíra de 2027: niños, caramelos y las siluetas de los Reyes.",
    [
     "Cabalgata de Reyes de Alcalá",
     "Mariano Fernández Goncer",
     "Reyes Magos 2027",
     "Hermandad de San Mateo",
     "Navidad en Alcalá",
     "cartel"
    ]
   ]
  },
  {
   "id": "dulce-nombre-zambomba-antonio-canales-20-diciembre-belen",
   "sec": "hermandades",
   "kicker": "Dulce Nombre",
   "iso": "2026-11-21",
   "hora": "07:24",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=bD3RUmxfiaE&t=0s",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "El Dulce Nombre celebrará el 20 de diciembre su primera zambomba con el artista flamenco Antonio Canales",
   "sub": "La hermandad pide un donativo de 5 euros por entrada para un aforo de 600 personas e inaugurará su Belén el 8 de diciembre",
   "caption": "Representantes de la Hermandad del Dulce Nombre, durante la entrevista.",
   "foto": "dulce-nombre-zambomba-entrevista-tv.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "La Hermandad del Dulce Nombre celebrará su primera zambomba el domingo 20 de diciembre con Antonio Canales y su cuadro flamenco.",
    "La entrada será un donativo de 5 euros y el aforo, de 600 personas.",
    "El Belén de la hermandad se inaugurará el martes 8 de diciembre a las 17.30, con una exaltación de la Navidad de Santiago Cano González.",
    "Los ingresos del merchandising, incluido el catálogo «Esencias de caridad», van a la bolsa de caridad."
   ],
   "body": [
    "La Hermandad del Dulce Nombre de Alcalá de Guadaíra celebrará el domingo 20 de diciembre su primera zambomba, con la actuación del artista flamenco Antonio Canales y su cuadro flamenco. La entrada será un donativo de 5 euros y el aforo, de 600 personas, según explicaron a El Panadero miembros de su Junta de Gobierno en el programa Alcalá Cofrade.",
    "La fecha, posterior a la de otras zambombas de la ciudad, la marcó la agenda del artista. Según el hermano mayor, Canales lleva años queriendo colaborar con la hermandad y el 20 de diciembre, el domingo anterior al sorteo de la Lotería de Navidad, era el único día que tenía libre. La hermandad asegura que la cita se celebrará aunque llueva, porque el espacio cuenta con dependencias cubiertas, aunque no detalló el lugar.",
    "La zambomba servirá también para estrenar la nueva línea de ropa de la hermandad, con un logotipo diseñado por Antonio Jaén que acompañará todo 2027, año de su 75 aniversario fundacional. Los miembros de la junta acudirán uniformados con esa línea. La hermandad publicará en breve el cartel del evento con las empresas que colaboran.",
    "## Un catálogo para la bolsa de caridad",
    "Los ingresos del merchandising se destinan a la bolsa de caridad de la hermandad. El diputado de comunicación explicó que se ha añadido un catálogo solidario, «Esencias de caridad», con velas de Adviento, aromas para armarios y cajoneras y adornos para el árbol y la casa. Según la hermandad, las velas de Adviento fueron lo más vendido el año pasado y este año se ha triplicado el pedido. El catálogo está en sus redes sociales.",
    "La hermandad inaugurará además su Belén el martes 8 de diciembre a las 17.30, con una exaltación de la Navidad a cargo del hermano Santiago Cano González y la actuación de su coro. Según el hermano mayor, el Belén tendrá este año «una peculiaridad muy especial» que no quiso adelantar.",
    "Estas citas preceden al <a href='#dulce-nombre-75-aniversario-programa-2027'>programa del 75 aniversario</a>, que arrancará el 30 de diciembre con la presentación del cartel de José Cabrera Lasso de la Vega. Los miembros de la junta precisaron que la única salida extraordinaria de la Virgen será la del domingo 11 de abril: la de septiembre es la procesión de tercia que su regla 16 prevé cuando el 12 de septiembre, festividad del Dulce Nombre de María, cae en domingo, como ocurrirá en 2027.",
    "<span class='howto'><b>Dulce Nombre, próximas citas.</b> Martes 8 de diciembre, 17.30: inauguración del Belén, con exaltación de la Navidad de Santiago Cano González. Domingo 20 de diciembre: primera zambomba, con Antonio Canales y su cuadro flamenco; donativo de 5 euros y aforo de 600 personas. Catálogo «Esencias de caridad»: en las redes sociales de la hermandad.</span>"
   ],
   "seo": [
    "dulce-nombre-zambomba-antonio-canales-belen-alcala",
    "Zambomba del Dulce Nombre con Antonio Canales en Alcalá",
    "El Dulce Nombre de Alcalá de Guadaíra celebrará el 20 de diciembre su primera zambomba con Antonio Canales, con donativo de 5 euros y aforo de 600.",
    [
     "Hermandad del Dulce Nombre",
     "Antonio Canales",
     "zambomba",
     "Belén",
     "Navidad en Alcalá",
     "75 aniversario"
    ]
   ]
  },
  {
   "iso": "2026-11-20",
   "hora": "22:06",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "id": "jornada-infancia-220-escolares-red-apoyos",
   "sec": "alcala",
   "kicker": "Infancia",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=P4Pent5fpSc&t=0s",
   "title": "Más de 220 escolares de cinco colegios de Alcalá participan en la XII Jornada por la Infancia",
   "sub": "Alumnos de quinto de Primaria rotaron por diez talleres sobre familia, entidades y administraciones bajo el lema «Ninguna historia crece sola»",
   "caption": "Escolares en la XII Jornada por la Infancia de Paz y Bien.",
   "foto": "jornada-infancia-paz-y-bien-escolares-tv.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "Más de 220 escolares de Alcalá de Guadaíra participaron el viernes 20 de noviembre en la XII Jornada por la Infancia.",
    "Tomaron parte diez clases de quinto de Primaria de cinco colegios del municipio, que rotaron por diez talleres.",
    "La organizan la Asociación Paz y Bien y el Ayuntamiento, con la Fundación Azvi, bajo el lema «Ninguna historia crece sola, necesita una red de apoyos».",
    "La jornada terminó con una red simbólica hecha con cuerdas y la lectura de un manifiesto."
   ],
   "body": [
    "Más de 220 escolares de Alcalá de Guadaíra participaron el viernes 20 de noviembre en la XII Jornada por la Infancia, organizada por la Asociación Paz y Bien y el Ayuntamiento con la Fundación Azvi. La cita, que coincide con el Día Mundial de los Derechos de la Infancia, giró este año en torno a las redes de apoyo que necesitan niños y niñas para crecer.",
    "Participaron diez clases de quinto de Primaria de cinco centros educativos del municipio: los colegios Antonio Rodríguez Almodóvar, José Ramón, San Mateo, Manuel Alonso y Silos. Durante la mañana, los alumnos fueron rotando por diez talleres en los que trabajaron los distintos tipos de familia y de entorno doméstico y el papel que tienen las entidades sociales y las administraciones en la protección de la infancia.",
    "La cifra final queda por debajo de las previsiones que se dieron en la presentación de la jornada, cuando el Ayuntamiento habló de más de 350 menores y la organización, de más de 250, como recogió El Panadero al <a href='#jornada-infancia-xii-paz-y-bien-20-noviembre'>anunciar la cita</a>. El Ayuntamiento cifra ahora la participación en «más de 220 menores», según ha informado en sus redes sociales.",
    "## Una red con cuerdas",
    "El lema de esta edición fue «Ninguna historia crece sola, necesita una red de apoyos». Los organizadores explicaron a El Panadero que el objetivo es visibilizar los derechos de la infancia y subrayar que el crecimiento de los menores no depende de una sola persona, sino de la familia, la escuela, las entidades y las administraciones.",
    "La jornada terminó con la creación de una red simbólica que unió a todos los participantes mediante cuerdas elaboradas en los talleres, y con la lectura de un manifiesto. El texto recordó que todas las personas forman parte de la historia de los demás y que nadie crece solo.",
    "Los organizadores señalaron que el interés de los centros educativos crece cada año y expresaron su deseo de contar en próximas ediciones con espacios más amplios para poder sumar más colegios.",
    "## Quién colabora",
    "Además de Paz y Bien, el Ayuntamiento y la Fundación Azvi, la jornada contó con la colaboración de la Peña Sevillista La Previa y de la empresa Eutronics, y con la participación de la Unidad de Atención a la Familia y a la Mujer (UFAM) de la Policía Nacional, según el Ayuntamiento.",
    "Paz y Bien trabaja desde 1998 con menores en situación de protección a través de una red de recursos en las provincias de Sevilla y Huelva. La asociación forma parte también de <a href='#mesa-capacidades-diez-anos-gala'>la Mesa de las Capacidades</a> de Alcalá."
   ],
   "seo": [
    "jornada-infancia-paz-y-bien-220-escolares-alcala",
    "Jornada por la Infancia: 220 escolares en Alcalá",
    "Más de 220 escolares de cinco colegios de Alcalá de Guadaíra participan el viernes en la XII Jornada por la Infancia de Paz y Bien y el Ayuntamiento.",
    [
     "Asociación Paz y Bien",
     "Jornada por la Infancia",
     "derechos de la infancia",
     "Fundación Azvi",
     "colegios de Alcalá",
     "quinto de Primaria"
    ]
   ]
  },
  {
   "iso": "2026-11-20",
   "hora": "22:06",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "id": "dulce-nombre-75-aniversario-programa-2027",
   "sec": "hermandades",
   "kicker": "LXXV aniversario",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=8k0HRVsvKgg&t=0s",
   "title": "El Dulce Nombre celebrará su 75 aniversario con cuatro salidas de la Virgen y una Semana de la Caridad",
   "sub": "La efeméride arranca el 30 de diciembre con la presentación del cartel e incluye una salida extraordinaria el 11 de abril y la procesión de tercia de septiembre",
   "caption": "Representantes del Dulce Nombre, junto al logotipo del 75 aniversario fundacional.",
   "foto": "dulce-nombre-75-aniversario-logo-tv.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "La Hermandad del Dulce Nombre de Alcalá de Guadaíra celebrará su 75 aniversario fundacional entre el 30 de diciembre de 2026 y el 30 de diciembre de 2027.",
    "La Virgen saldrá cuatro veces; la única salida extraordinaria será la del domingo 11 de abril de 2027, y en septiembre hará la procesión de tercia que prevén sus reglas.",
    "Del 5 al 11 de abril la hermandad organizará una Semana de la Caridad en cinco parroquias de la ciudad.",
    "Ángel Gutiérrez Oliveros pronunciará el pregón del aniversario el domingo 5 de septiembre en el Teatro Gutiérrez de Alba."
   ],
   "body": [
    "La Hermandad del Dulce Nombre de Alcalá de Guadaíra celebrará su 75 aniversario fundacional con un año de actos que empezará el 30 de diciembre de 2026 y terminará el 30 de diciembre de 2027. El programa incluye cuatro salidas de la Virgen, una Semana de la Caridad y una procesión extraordinaria en abril, según explicaron a El Panadero miembros de su Junta de Gobierno.",
    "La hermandad nació en 1952. El aniversario arrancará el 30 de diciembre con la misa que su regla dedica a Manuel Pineda Calderón, figura clave en su historia, y con la presentación del cartel, obra de José Cabrera Lasso de la Vega, <a href='#dulce-nombre-cartel-75-aniversario-jose-cabrera'>designado esta semana</a>.",
    "## De enero a mayo",
    "El domingo 3 de enero, antes de la función del Dulce Nombre de Jesús, de las 20.00, habrá a las 18.30 una procesión infantil con el Niño Jesús, que portarán los grupos de catequesis en un pequeño paso. El domingo 7 de febrero, festividad de la Candelaria, la Virgen irá por un recorrido extraordinario hasta la plaza de la Almazara, donde se celebrará una misa a las 12.00.",
    "Del lunes 5 al domingo 11 de abril tendrá lugar la Semana de la Caridad, que la hermandad presenta como la obra social del aniversario. Cada día estará dedicado a un tema, con un ponente, en una parroquia distinta. El sábado 10 habrá un festival de la juventud en la caseta municipal y el domingo 11, una misa con la Virgen en la Plazuela, a la que llegará en andas y de la que volverá en procesión con banda.",
    "En mayo, el quinario contará cada día con un predicador distinto y la función principal la presidirá el obispo auxiliar, Teodoro León. La procesión ordinaria será el sábado 15 de mayo.",
    "## Pregón y procesión extraordinaria",
    "La Junta de Gobierno ha designado a Ángel Gutiérrez Oliveros pregonero del aniversario, según ha publicado la hermandad en su perfil de Facebook. El pregón será el domingo 5 de septiembre a las 12.30 en el Teatro Gutiérrez de Alba, con una banda que estrenará al menos una marcha nueva.",
    "El triduo de septiembre lo predicarán los últimos párrocos de San Sebastián. Como el 12 de septiembre de 2027, festividad del Dulce Nombre de María, cae en domingo, la regla 16 de la hermandad prevé ese año una procesión de tercia, que no es técnicamente una salida extraordinaria, precisaron miembros de la junta. La hermandad ha pedido dispensa para adelantarla: la Virgen saldrá el sábado 11, con un recorrido distinto del habitual que llegará al Ayuntamiento, y se recogerá ya el domingo 12, cuya función presidirá el arzobispo de Sevilla, José Ángel Saiz Meneses. La única salida extraordinaria será la del domingo 11 de abril.",
    "Octubre y noviembre se dedicarán a exposiciones, con una muestra en el Museo de las Hermandades, conferencias y conciertos. Según la hermandad, todos los actos extraordinarios se han acordado con el párroco y director espiritual, Álvaro Montilla.",
    "La hermandad celebrará antes, el domingo 20 de diciembre, <a href='#dulce-nombre-zambomba-antonio-canales-20-diciembre-belen'>su primera zambomba, con Antonio Canales</a>.",
    "<span class='howto'><b>LXXV aniversario del Dulce Nombre.</b> 30 de diciembre: inicio y cartel. 3 de enero, 18.30: procesión infantil. 7 de febrero, 12.00: misa en la plaza de la Almazara. 5-11 de abril: Semana de la Caridad. 15 de mayo: procesión. 5 de septiembre, 12.30: pregón en el Teatro Gutiérrez de Alba. 11 de septiembre: procesión de tercia.</span>"
   ],
   "seo": [
    "dulce-nombre-75-aniversario-programa-alcala",
    "Dulce Nombre: programa del 75 aniversario en Alcalá",
    "La Hermandad del Dulce Nombre de Alcalá celebrará su 75 aniversario con cuatro salidas de la Virgen, una Semana de la Caridad y pregón en septiembre.",
    [
     "Hermandad del Dulce Nombre",
     "75 aniversario",
     "Ángel Gutiérrez Oliveros",
     "San Sebastián",
     "procesión extraordinaria",
     "Semana de la Caridad"
    ]
   ],
   "actualizada": "2026-11-21T07:24"
  },
  {
   "iso": "2026-11-20",
   "hora": "22:06",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "id": "jesus-paso-san-juan-cartel-semana-santa-foro-formacion",
   "sec": "hermandades",
   "kicker": "Consejo de Hermandades",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=vaD8S9WO0R8&t=0s",
   "title": "Jesús Nazareno abre el sábado su casa para mostrar el paso de San Juan restaurado",
   "sub": "La intervención, financiada en parte por el Ayuntamiento, la hicieron tres conservadores entre enero y julio; el cartel de la Semana Santa de Rafael Muñoz estará dedicado a la cofradía",
   "caption": "La imagen de San Juan en su paso, en una imagen de archivo.",
   "foto": "jesus-paso-san-juan-tv.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "La Hermandad de Jesús Nazareno de Alcalá de Guadaíra muestra el sábado 21 de noviembre el paso de San Juan restaurado, de 10.30 a 13.30 y de 19.00 a 20.30.",
    "La restauración, hecha entre enero y julio de 2026 por Jesús Manuel Lozano Muñoz, María de la Cruz Gabarro Bando y Pablo Tejero Cárdenas, la ha financiado en parte el Ayuntamiento.",
    "El cartel de la Semana Santa que pinta Rafael Muñoz estará dedicado a la Hermandad de Jesús Nazareno.",
    "El Foro de Formación del Consejo tendrá su primera charla el martes 1 de diciembre, a cargo del arcipreste José Antonio Martínez."
   ],
   "body": [
    "La Hermandad de Jesús Nazareno de Alcalá de Guadaíra abrirá el sábado 21 de noviembre su casa de hermandad para mostrar el paso de San Juan tras su restauración. Las visitas serán de 10.30 a 13.30 y de 19.00 a 20.30, según ha publicado el Consejo General de Hermandades y Cofradías en su perfil de Facebook.",
    "La intervención integral de las andas de San Juan Evangelista se hizo entre enero y julio de 2026 y la ejecutaron los conservadores-restauradores Jesús Manuel Lozano Muñoz, María de la Cruz Gabarro Bando y Pablo Tejero Cárdenas, según ha detallado la propia hermandad en su perfil de Facebook. El Ayuntamiento de Alcalá de Guadaíra ha financiado parte del coste; la hermandad no ha precisado la cuantía. El paso se expone en el patio delantero de la casa de hermandad, en la calle Alcalá y Orti, 41.",
    "La canastilla nació en las primeras décadas del siglo XX como paso de la Virgen, está vinculada a San Juan desde 1943 y en 1980 recibió la reforma neobarroca de Manuel Guzmán Bejarano, con su talla, cresterías, respiraderos y los cuatro ángeles de las esquinas. Según la hermandad, presentaba ataques de insectos xilófagos, grietas, pérdidas de dorado, cera, barnices oxidados y repintes. Los restauradores consolidaron la estructura, revisaron los anclajes, limpiaron, fijaron el dorado y reintegraron el color con oro, y recuperaron la policromía de los ángeles.",
    "Habrá además visitas guiadas por el equipo de restauradores a las 12.30 y a las 19.30. La presentación forma parte del II Ciclo de Conservación Preventiva que organizan la Delegación de Patrimonio y el Consejo, y al que la hermandad se acogió para intervenir en este paso, como avanzó en octubre.",
    "El mismo ciclo presentó el miércoles 18 en el Museo de la Ciudad la restauración de las pinturas del Santo Cristo de Burgos y del <a href='#amargura-exposicion-cristo-desamparados-18-noviembre'>Cristo de los Desamparados</a>, ambas de la parroquia de San Sebastián. Durante la limpieza del Cristo de Burgos apareció una firma, hoy ilegible, y una fecha de comienzos del siglo XVIII, 1706 o 1709, según explicó a El Panadero el conservador Alejandro Redondo, vicepresidente del Consejo.",
    "## El cartel, dedicado a Jesús",
    "El Consejo ha conocido el avance de los trabajos del cartel de la próxima Semana Santa, que pinta Rafael Muñoz y que en esta edición estará dedicado a la Hermandad de Jesús Nazareno. El Consejo no ha dado todavía la fecha de presentación.",
    "La hermandad celebró además el jueves 19 en su Salón de Cabildos una mesa redonda sobre la donación y el trasplante de órganos con el médico José Pérez Bernal, y ya tiene a la venta sus almanaques de pared y de sobremesa.",
    "## Foro de Formación",
    "El Consejo ha presentado también su Foro de Formación 2026-2027, con dos líneas: una de formación cristiana y otra cultural y cofrade. La primera charla será el martes 1 de diciembre, a cargo del arcipreste de la ciudad, José Antonio Martínez, sobre «el desafío de evangelizar hoy desde nuestras hermandades» a la luz de la visita del Papa a España. La segunda, el 26 de abril, la impartirá Álvaro Román Villalón. La línea cultural incluirá un ciclo de encuentros cofrades en enero, aún sin fechas.",
    "<span class='howto'><b>Paso de San Juan restaurado.</b> Sábado 21 de noviembre. Casa de hermandad de Jesús Nazareno. Visitas de 10.30 a 13.30 y de 19.00 a 20.30. Visitas guiadas a las 12.30 y a las 19.30. Inscripción en el Foro de Formación: código QR en la web del Consejo de Hermandades.</span>"
   ],
   "seo": [
    "jesus-nazareno-paso-san-juan-restaurado-alcala",
    "Jesús Nazareno muestra el paso de San Juan restaurado",
    "La Hermandad de Jesús Nazareno de Alcalá abre el sábado 21 su casa para ver el paso de San Juan restaurado; el cartel de Semana Santa le estará dedicado.",
    [
     "Hermandad de Jesús Nazareno",
     "paso de San Juan",
     "Consejo de Hermandades",
     "Rafael Muñoz",
     "cartel Semana Santa",
     "conservación preventiva"
    ]
   ],
   "actualizada": "2026-11-21T21:52"
  },
  {
   "iso": "2026-11-20",
   "hora": "22:06",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "id": "centenaria-libro-historias-contadas-50-anos",
   "sec": "cultura",
   "kicker": "Patrimonio",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=P4Pent5fpSc&t=0s",
   "title": "La Centenaria, confitería de Alcalá fundada en 1860, ya tiene su libro en la colección Historias contadas",
   "sub": "Antonio García Calderón presentó la obra en el Museo el mismo año en que la familia que la regenta cumple 50 años al frente",
   "caption": "Entrevista sobre el libro de La Centenaria en la colección Historias contadas.",
   "foto": "centenaria-historias-contadas-tv.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "Antonio García Calderón presentó el jueves 19 de noviembre en el Museo de Alcalá de Guadaíra un libro sobre la confitería La Centenaria.",
    "La confitería se fundó en 1860 y el libro es el tercer volumen de la colección municipal Historias contadas.",
    "En 2026 se cumplen 50 años desde que la familia que la regenta tomó las riendas del establecimiento, en 1976."
   ],
   "body": [
    "La confitería La Centenaria, fundada en Alcalá de Guadaíra en 1860, ya tiene su propio libro. Antonio García Calderón presentó el jueves 19 de noviembre en el Museo de la ciudad esta publicación, que repasa la historia del establecimiento y es el tercer volumen de la colección municipal Historias contadas.",
    "La colección, impulsada desde el Museo, busca recuperar episodios, personajes, negocios y tradiciones que ayudan a entender la historia de Alcalá, según ha informado el Ayuntamiento en sus redes sociales, que la define como una serie centrada en el patrimonio local inmaterial. A la misma colección se acaba de incorporar <a href='#amalia-borrero-libro-aceituneras-historias-contadas'>el libro de Amalia Borrero sobre las mujeres de los almacenes de aceitunas</a>.",
    "## Medio siglo de la misma familia",
    "La presentación coincide con un aniversario para la familia que regenta La Centenaria: en 2026 se cumplen 50 años desde que el padre tomó las riendas del negocio, en 1976. Bajo el lema «50 años custodiando un legado», la familia ha preparado un proyecto audiovisual que reúne fotografías y testimonios de familiares, trabajadores y clientes.",
    "Uno de los hijos contó a El Panadero que llegó a la confitería siendo estudiante de instituto para echar un verano, tras un mal curso, y que medio siglo después sigue en el obrador. Otra integrante de la familia se incorporó más tarde, cuando la familia abrió un segundo punto de venta en Nueva Alcalá, hace unos 15 años.",
    "La confitería tiene su sede en la calle Nuestra Señora del Águila. Entre sus productos más conocidos están las tortas de Alcalá y el tocino de cielo. Sus responsables explican que han incorporado rellenos y cremas al gusto actual, pero mantienen la base tradicional, como el bizcocho y el petisú, y lamentan que algunos pasteles antiguos ya no se elaboren porque no atraen al público joven.",
    "Preguntados por el futuro, aseguran que La Centenaria seguirá abierta con el personal que trabaja hoy en el obrador.",
    "El libro llega en pleno otoño de actividades sobre la tradición repostera y panadera de la ciudad, después de que <a href='#mes-del-pan-2026-record-3000-participantes'>el Mes del Pan superara por primera vez los 3.000 participantes</a>."
   ],
   "seo": [
    "centenaria-confiteria-libro-historias-contadas",
    "La Centenaria de Alcalá, en la colección Historias contadas",
    "Antonio García Calderón presenta en el Museo de Alcalá el libro de La Centenaria, confitería de 1860, en el 50 aniversario de la familia que la regenta.",
    [
     "La Centenaria",
     "confitería",
     "Historias contadas",
     "Museo de Alcalá",
     "Antonio García Calderón",
     "tortas de Alcalá"
    ]
   ]
  },
  {
   "iso": "2026-11-20",
   "hora": "22:06",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "id": "relanza-t-segunda-jornada-marca-personal",
   "sec": "economia",
   "kicker": "Empleo",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=P4Pent5fpSc&t=0s",
   "title": "RELANZA-T reúne a más de un centenar de desempleados en su segunda jornada sobre marca personal",
   "sub": "La empresa municipal de limpieza examina el sábado en el IES Cristóbal de Monroy a los aspirantes a 14 plazas fijas discontinuas",
   "caption": "La alcaldesa, Ana Isabel Jiménez, en la jornada del programa RELANZA-T.",
   "foto": "relanza-t-jornada-talento-tv.jpg",
   "fotocredito": "MiGuadaíraTV",
   "encuadre": "center 30%",
   "claves": [
    "El Auditorio Riberas del Guadaíra acogió el viernes 20 de noviembre la segunda Jornada de Activación para el Empleo de RELANZA-T, con más de un centenar de participantes.",
    "El proyecto beneficia a 800 personas con más de 60 itinerarios y una financiación aproximada de 5,7 millones de euros, según el Ayuntamiento.",
    "Las próximas jornadas serán el 10 de febrero y el 12 de marzo.",
    "El sábado 21 se examinan en el IES Cristóbal de Monroy los aspirantes a ocho plazas de oficial conductor y seis de operario especialista de la empresa municipal de limpieza."
   ],
   "body": [
    "Más de un centenar de personas desempleadas participaron el viernes 20 de noviembre en el Auditorio Riberas del Guadaíra en la segunda Jornada de Activación para el Empleo del proyecto RELANZA-T, que impulsa el Ayuntamiento de Alcalá de Guadaíra. Bajo el título «Marca personal, talento y oportunidades», la sesión trabajó las habilidades personales que pueden ayudar a encontrar trabajo.",
    "A través de conferencias y talleres prácticos, los participantes abordaron el autoconocimiento, la identificación de las propias capacidades, la confianza y la forma de presentar el perfil profesional ante las empresas. El objetivo, según la organización, es que cuenten con más recursos para afrontar entrevistas y procesos de selección.",
    "La alcaldesa, Ana Isabel Jiménez, se dirigió a los asistentes para reconocer su esfuerzo. «Quiero reconocerlo como alcaldesa porque no solo es positivo para vosotros, sino que es positivo para vuestra ciudad», dijo. En sus redes sociales, Jiménez sostiene que los datos de empleo en Alcalá han mejorado.",
    "## 800 participantes",
    "RELANZA-T beneficia a 800 personas con más de 60 itinerarios en profesiones de alta demanda laboral en sus distintas convocatorias y cuenta con una financiación aproximada de 5,7 millones de euros, según ha informado el Ayuntamiento en sus redes sociales. La primera de las cuatro jornadas <a href='#relanza-t-primera-jornada-activacion-empleo'>reunió a más de 120 personas a primeros de mes</a>.",
    "El ciclo continuará el 10 de febrero con una jornada sobre gestión emocional, resiliencia y autocuidado, y terminará el 12 de marzo con otra centrada en el empleo, el networking y el contacto directo con las empresas.",
    "## Examen para 14 plazas",
    "En paralelo, la empresa municipal encargada de la limpieza de las calles y la recogida de residuos examina el sábado 21 de noviembre, en el IES Cristóbal de Monroy, a los aspirantes a 14 puestos de trabajo: ocho plazas de oficial conductor y seis de operario especialista. Todas tienen carácter fijo discontinuo y se cubren por oposición libre, con un examen teórico y, después, una prueba práctica.",
    "<span class='howto'><b>Próximas jornadas de RELANZA-T.</b> 10 de febrero: gestión emocional, resiliencia y autocuidado. 12 de marzo: empleo, networking y contacto con empresas. <b>Examen de la empresa municipal de limpieza:</b> sábado 21 de noviembre, IES Cristóbal de Monroy.</span>"
   ],
   "seo": [
    "relanza-t-jornada-activacion-empleo-marca-personal",
    "RELANZA-T: segunda jornada de empleo en Alcalá",
    "Más de un centenar de desempleados participan en Alcalá en la segunda jornada de RELANZA-T, un proyecto de 800 plazas y unos 5,7 millones de euros.",
    [
     "RELANZA-T",
     "empleo",
     "Auditorio Riberas del Guadaíra",
     "Ana Isabel Jiménez",
     "oposiciones",
     "IES Cristóbal de Monroy"
    ]
   ]
  },
  {
   "iso": "2026-11-20",
   "hora": "22:06",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "id": "campana-29n-adelante-tranvia-pp-moreno-vox-plazuela",
   "sec": "politica",
   "kicker": "Elecciones 29N",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=P4Pent5fpSc&t=0s",
   "title": "Adelante Andalucía critica en Alcalá los retrasos del tranvía y el PP trae a Juanma Moreno el domingo",
   "sub": "Vox acusó el viernes en La Plazuela al PSOE de no hacer viviendas protegidas en nueve años y el PP recorrió el sábado empresas y barrios antes del acto del domingo",
   "caption": "Carpa de Adelante Andalucía en Alcalá de Guadaíra durante la campaña del 29N.",
   "foto": "campana-29n-adelante-andalucia-tv.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "Adelante Andalucía instaló el viernes 20 de noviembre una mesa informativa en Alcalá de Guadaíra y criticó los retrasos del tranvía.",
    "La formación llevará al Parlamento andaluz el jueves 26 una propuesta para que Andalucía asuma competencias sobre los trenes de cercanías.",
    "El PP celebra el domingo 22 a las 12.00 un acto con Juanma Moreno en Celebraciones Zambra.",
    "Vox reunió el viernes 20 en La Plazuela a Reyes Romero, que acusó a los gobiernos socialistas de «nueve años y cero viviendas protegidas»."
   ],
   "body": [
    "Adelante Andalucía instaló el viernes 20 de noviembre una mesa informativa en Alcalá de Guadaíra para presentar sus propuestas para las elecciones generales del domingo 29 de noviembre. Su candidato al Congreso, José Ignacio García, centró sus declaraciones en los retrasos del tranvía y en las competencias ferroviarias.",
    "Desde la asamblea local de Adelante Andalucía se quejaron de que, casi 20 años después de que comenzara el proyecto, la ciudad sigue sin poder usar el tranvía, y cuestionaron que se hable de inauguraciones cuando todavía no funciona para los usuarios. La formación sostiene que el presidente de la Junta de Andalucía, Juanma Moreno, lo ha inaugurado «muchísimas veces» y que «nos están tomando el pelo».",
    "La formación amplió la crítica al conjunto del transporte público. Considera insuficientes las conexiones de una ciudad del tamaño de Alcalá, dentro del municipio y con Sevilla y su área metropolitana, y citó también la falta de estación de autobuses y la carencia de vivienda. El partido ya <a href='#adelante-andalucia-tranvia-retraso-explicaciones'>pidió a la Junta una fecha definitiva para el tranvía</a> a principios de mes.",
    "## Una propuesta en el Parlamento",
    "Adelante Andalucía anunció que el jueves 26 de noviembre llevará al Parlamento de Andalucía una propuesta para que la comunidad asuma competencias sobre los trenes de cercanías y tenga más capacidad de decisión en su planificación y gestión. La formación recordó que el PP apoyó esa idea hace tres años y dijo que quiere ver si mantiene ese apoyo.",
    "## Agenda del PP y de Vox",
    "El PP celebrará el domingo 22 de noviembre a las 12.00 un acto de campaña con Juanma Moreno en Celebraciones Zambra, bajo el lema «El cambio necesario», según ha anunciado el PP de Alcalá en su perfil de Facebook.",
    "El sábado 21, la candidata del PP a la Alcaldía, Sandra González García, visitó a las monjas clarisas y la empresa Aluminios Galisur con las números dos y seis de la lista popular al Congreso por Sevilla, Sol Cruz-Guzmán y Alicia Martínez, según ha publicado el PP de Alcalá en su perfil de Facebook. El partido hizo campaña también en la zona de Silos con Lourdes Fuster, número cuatro de la candidatura.",
    "Vox reunió el viernes 20 en La Plazuela a sus candidatos Reyes Romero, cabeza de lista al Congreso por Sevilla, y Fernando Rodríguez Galisteo, número dos. Romero acusó a los gobiernos socialistas de mantener Alcalá en una «parálisis urbanística y residencial», resumió su balance en «nueve años y cero viviendas protegidas» y sostuvo que el acceso a la vivienda depende de la voluntad política del gobierno municipal. «En materia de vivienda, Alcalá tiene mucho que aprender de la gestión de Vox en Bormujos», afirmó.",
    "El Ayuntamiento tiene abierto el proceso para adjudicar <a href='#zacatin-84-viviendas-alquiler-adjudicacion-31-diciembre'>84 viviendas protegidas de alquiler</a> que la empresa pública VIVE Alcalá construye en la Cornisa del Zacatín, y el Pleno aprobó el 17 de noviembre <a href='#pleno-noviembre-led-vive-piscina-cabeza-hermosa'>un préstamo de 11 millones de euros</a> para que la sociedad levante otras 107.",
    "El PSOE celebró esta semana su propio acto con candidatos y con la alcaldesa, Ana Isabel Jiménez, como recogió El Panadero en la información sobre <a href='#junta-electoral-pp-carteles-calle-arahal-campana-29n'>los carteles retirados por orden de la Junta Electoral</a>."
   ],
   "seo": [
    "campana-29n-alcala-tranvia-adelante-pp-vox",
    "Campaña del 29N en Alcalá: tranvía, PP y Vox",
    "Adelante Andalucía critica en Alcalá de Guadaíra los retrasos del tranvía; el PP trae a Juanma Moreno el domingo 22 y Vox reúne a sus candidatos.",
    [
     "elecciones generales 29N",
     "Adelante Andalucía",
     "tranvía de Alcalá",
     "PP de Alcalá",
     "Vox Alcalá",
     "Juanma Moreno",
     "vivienda protegida"
    ]
   ],
   "actualizada": "2026-11-22T06:52"
  },
  {
   "iso": "2026-11-20",
   "hora": "22:06",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "id": "junta-gobierno-plan-estrategico-turismo-cipaem",
   "sec": "politica",
   "kicker": "Junta de Gobierno",
   "src": "Ana Isabel Jiménez (Facebook)",
   "fuente_url": "https://www.facebook.com/1595493005932940/posts/1599800155502225",
   "title": "La Junta de Gobierno de Alcalá aprueba el Plan Estratégico de Turismo y el convenio del CIPAEM",
   "sub": "También avanza la contratación del mantenimiento, la reparación y la limpieza de los vehículos municipales",
   "caption": "Resumen de los acuerdos de la Junta de Gobierno Local difundido por la alcaldesa.",
   "foto": "junta-gobierno-plan-turismo-of.jpg",
   "fotocredito": "Facebook de Ana Isabel Jiménez",
   "encuadre": "contain",
   "claves": [
    "La Junta de Gobierno Local de Alcalá de Guadaíra aprobó el viernes 20 de noviembre el Plan Estratégico de Turismo de la ciudad.",
    "Aprobó también el convenio con la Diputación de Sevilla para las actuaciones del CIPAEM en el Teatro Gutiérrez de Alba y el Auditorio Riberas del Guadaíra.",
    "La Junta avanzó además en la contratación del mantenimiento, la reparación y la limpieza de los vehículos municipales."
   ],
   "body": [
    "La Junta de Gobierno Local de Alcalá de Guadaíra aprobó el viernes 20 de noviembre el Plan Estratégico de Turismo de la ciudad y el convenio con la Diputación de Sevilla para las actuaciones artísticas del CIPAEM, según ha publicado la alcaldesa, Ana Isabel Jiménez, en su perfil de Facebook.",
    "Según la alcaldesa, el plan de turismo es una herramienta para impulsar una oferta turística integrada, dar más visibilidad a la ciudad y generar nuevas oportunidades de actividad económica. La publicación no detalla el contenido del plan, su presupuesto ni el periodo que abarca.",
    "El documento llega en un otoño con varias citas ligadas a la promoción de la ciudad. La empresa alcalareña Decoalbero <a href='#decoalbero-premio-turismo-industrial-industria-viva-2026'>ganó esta semana el Premio Turismo Industrial de la Diputación</a> en la categoría «Industria Viva», y <a href='#mes-del-pan-2026-record-3000-participantes'>el Mes del Pan superó por primera vez los 3.000 participantes</a>.",
    "## Artes escénicas y vehículos",
    "El convenio con la Diputación permitirá programar en el Teatro Gutiérrez de Alba y en el Auditorio Riberas del Guadaíra actuaciones del CIPAEM, el circuito con el que la institución provincial lleva espectáculos de artes escénicas y música a los municipios de la provincia.",
    "La Junta de Gobierno avanzó además en la contratación del servicio de mantenimiento, reparación, mecánica y limpieza de los vehículos municipales, que la alcaldesa considera fundamental para el funcionamiento de los servicios públicos. Jiménez no ha precisado el importe ni el plazo de ese contrato.",
    "La Junta de Gobierno Local es el órgano que reúne cada semana a la alcaldesa y a los concejales del equipo de gobierno para aprobar expedientes de gestión ordinaria, como contratos, convenios y planes, que no tienen que pasar por el Pleno."
   ],
   "seo": [
    "junta-gobierno-plan-estrategico-turismo-alcala",
    "Alcalá aprueba su Plan Estratégico de Turismo",
    "La Junta de Gobierno de Alcalá de Guadaíra aprueba el Plan Estratégico de Turismo, el convenio del CIPAEM y avanza el contrato de vehículos municipales.",
    [
     "Junta de Gobierno Local",
     "Plan Estratégico de Turismo",
     "CIPAEM",
     "Diputación de Sevilla",
     "Teatro Gutiérrez de Alba",
     "Ana Isabel Jiménez"
    ]
   ]
  },
  {
   "iso": "2026-11-20",
   "hora": "07:25",
   "id": "salario-minimo-2027-1286-euros-boe",
   "sec": "economia",
   "kicker": "Empleo",
   "src": "BOE",
   "fuente_url": "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-24189",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "El salario mínimo subirá un 5,3 % en 2027 y quedará en 1.286 euros al mes",
   "sub": "El BOE fija también un mínimo anual de 18.004 euros y 10,06 euros la hora para el empleo de hogar por horas",
   "caption": "Gráfico con las nuevas cuantías del salario mínimo interprofesional para 2027.",
   "foto": "salario-minimo-2027-gfx.jpg",
   "fotocredito": "Gráfico El Panadero",
   "encuadre": "contain",
   "claves": [
    "El salario mínimo interprofesional será de 1.286 euros al mes o 42,87 euros al día desde el 1 de enero de 2027, un 5,3 % más que en 2026.",
    "Ningún trabajador a jornada completa podrá cobrar menos de 18.004 euros al año, el equivalente a 14 pagas de 1.286 euros.",
    "Los eventuales de hasta 120 días cobrarán al menos 60,88 euros por jornada y el empleo de hogar por horas, 10,06 euros la hora.",
    "Las ayudas autonómicas y municipales que usan el salario mínimo como referencia mantienen en 2027 la cuantía anterior, salvo que se decida lo contrario."
   ],
   "body": [
    "El salario mínimo interprofesional (SMI) será de 1.286 euros al mes en 2027, un 5,3 % más que en 2026, según el Real Decreto 1013/2026, publicado el jueves 19 de noviembre en el Boletín Oficial del Estado (BOE). Desde el 1 de enero, la subida afecta a los trabajadores de Alcalá de Guadaíra que cobran el mínimo legal.",
    "El Consejo de Ministros aprobó la norma el martes 17 de noviembre, a propuesta del Ministerio de Trabajo y Economía Social. Para los sueldos que se pagan por días, el mínimo queda en 42,87 euros por jornada. En cómputo anual, ningún trabajador a jornada completa podrá cobrar menos de 18.004 euros, el equivalente a 14 pagas de 1.286 euros.",
    "## Eventuales y empleo de hogar",
    "Los trabajadores con contratos temporales que no pasen de 120 días en la misma empresa cobrarán al menos 60,88 euros por jornada, una cantidad que ya incluye la parte proporcional de domingos, festivos y las dos pagas extraordinarias. Las empleadas y empleados de hogar que trabajan por horas en régimen externo tendrán un mínimo de 10,06 euros por hora efectivamente trabajada.",
    "El salario mínimo se cuenta solo en dinero: el pago en especie no puede rebajarlo. Los sueldos que en su conjunto y en cómputo anual ya superan esa cantidad no cambian, porque el decreto permite compensar la subida con los complementos que el trabajador ya cobra.",
    "## Ayudas que usan el SMI como referencia",
    "El decreto no actualiza las normas autonómicas y municipales que usan el salario mínimo para fijar el nivel de renta de una ayuda o el acceso a un servicio público. En ellas seguirá valiendo durante 2027 la cuantía anterior, salvo que la Junta de Andalucía o el propio Ayuntamiento decidan aplicar la nueva. Lo mismo ocurre con los contratos privados que toman el SMI como referencia, salvo que las partes acuerden otra cosa.",
    "Según el preámbulo de la norma, la subida tiene en cuenta el informe que presentó el 3 de noviembre la Comisión Asesora para el Análisis del Salario Mínimo Interprofesional y busca que el SMI alcance el 60 % del salario medio. En Alcalá, el paro registrado bajó en octubre a 5.941 personas.",
    "<span class='howto'><b>Salario mínimo 2027.</b> 1.286 euros al mes o 42,87 euros al día. Mínimo anual: 18.004 euros. Eventuales de hasta 120 días: 60,88 euros por jornada. Empleo de hogar por horas: 10,06 euros la hora. En vigor del 1 de enero al 31 de diciembre de 2027. Texto completo en el <a href='https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-24189'>BOE</a>.</span>"
   ],
   "seo": [
    "salario-minimo-2027-1286-euros",
    "Salario mínimo 2027: 1.286 euros al mes, un 5,3 % más",
    "El BOE fija el salario mínimo de 2027 en 1.286 euros al mes y 18.004 al año. Qué cambia para trabajadores y empleo de hogar en Alcalá de Guadaíra.",
    [
     "salario mínimo interprofesional",
     "SMI 2027",
     "BOE",
     "empleo de hogar",
     "Ministerio de Trabajo",
     "empleo Alcalá de Guadaíra"
    ]
   ]
  },
  {
   "iso": "2026-11-20",
   "hora": "07:25",
   "id": "amalia-borrero-libro-aceituneras-historias-contadas",
   "sec": "cultura",
   "kicker": "Libros",
   "src": "Ana Isabel Jiménez (Facebook)",
   "fuente_url": "https://www.facebook.com/1595493005932940/posts/1598745202274387",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "Un libro de Amalia Borrero recoge los recuerdos de las mujeres de los almacenes de aceitunas de Alcalá",
   "sub": "«Al hilo de los recuerdos» se incorpora a la colección municipal Historias contadas, según ha informado la alcaldesa en sus redes",
   "caption": "Amalia Borrero, con la alcaldesa, Ana Isabel Jiménez.",
   "foto": "amalia-borrero-libro-aceituneras-of.jpg",
   "fotocredito": "Facebook de Ana Isabel Jiménez",
   "claves": [
    "«Al hilo de los recuerdos», de Amalia Borrero, reúne historias de las mujeres que trabajaron en los almacenes de aceitunas de Alcalá de Guadaíra.",
    "El libro se incorpora a la colección municipal Historias contadas, según ha publicado la alcaldesa, Ana Isabel Jiménez."
   ],
   "body": [
    "«Al hilo de los recuerdos», un libro de Amalia Borrero, reúne las historias de las mujeres que trabajaron en los almacenes de aceitunas de Alcalá de Guadaíra. La obra se incorpora a la colección municipal Historias contadas, según ha publicado la alcaldesa, Ana Isabel Jiménez, en sus perfiles de Facebook e Instagram el jueves 19 de noviembre.",
    "Según la alcaldesa, el libro recoge historias personales de mujeres que trabajaron en esos almacenes para sacar adelante a sus familias y que forman parte de la historia de la ciudad. Jiménez lo presenta como el retrato de una época que ayuda a entender la evolución de Alcalá y agradece a la autora su contribución a la memoria colectiva.",
    "## Las aceituneras, en el centro",
    "El trabajo de las aceituneras ha protagonizado otras actividades municipales este otoño. El ciclo «Paseando por Alcalá» abrió su edición el sábado 17 de octubre con una ruta dedicada a estas trabajadoras, en la que antiguas aceituneras contaron cómo lavaban, deshuesaban y rellenaban la aceituna en los almacenes.",
    "La publicación de la alcaldesa no detalla dónde se puede conseguir el libro ni si habrá una presentación pública."
   ],
   "seo": [
    "libro-amalia-borrero-aceituneras-alcala",
    "Libro de Amalia Borrero sobre las aceituneras de Alcalá",
    "«Al hilo de los recuerdos», de Amalia Borrero, recoge historias de las mujeres de los almacenes de aceitunas y entra en la colección Historias contadas.",
    [
     "Amalia Borrero",
     "aceituneras",
     "Historias contadas",
     "memoria local",
     "almacenes de aceitunas",
     "libros"
    ]
   ]
  },
  {
   "iso": "2026-11-19",
   "hora": "22:34",
   "id": "bomberos-alcala-denuncian-falta-plantilla-vehiculo-altura",
   "sec": "alcala",
   "kicker": "Bomberos",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=Yi3h2edvSD0&t=0s",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "Los bomberos de Alcalá piden nueve efectivos más y denuncian ocho meses de retraso en el pago de los refuerzos",
   "sub": "La plantilla, con 31 bomberos operativos, reclama también un vehículo de altura, la segunda actividad para los mayores de 55 años y la reclasificación al grupo C1",
   "caption": "Dos bomberos de Alcalá, ante el parque de bomberos.",
   "foto": "bomberos-alcala-parque-plantilla-tv.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "El Servicio de Bomberos de Alcalá de Guadaíra cuenta con 31 bomberos operativos, tres de ellos interinos, y la plantilla pide llegar al menos a 40.",
    "Los bomberos aseguran que el Ayuntamiento les debe ocho meses de servicios de refuerzo y que el plan de pago acordado no se ha aplicado.",
    "Según la plantilla, el parque lleva cerca de un año prácticamente sin vehículo de altura operativo.",
    "Reclaman además la segunda actividad para los cinco compañeros mayores de 55 años y la reclasificación al grupo C1, prevista para marzo de 2027."
   ],
   "body": [
    "Los bomberos de Alcalá de Guadaíra reclaman al Ayuntamiento al menos nueve efectivos más, el pago de ocho meses de servicios de refuerzo que, según aseguran, se les adeudan, y un vehículo de altura operativo. La plantilla expuso el jueves 19 de noviembre a El Panadero lo que considera un problema estructural del servicio.",
    "El parque cuenta hoy con 31 bomberos operativos, de los cuales tres son interinos. «Nosotros mínimo estamos pidiendo 40 bomberos», explicó uno de sus integrantes. La plantilla presentó en 2024 un plan de empleo plurianual que tuviera en cuenta las jubilaciones y los pases a segunda actividad.",
    "## Seis plazas en proceso",
    "Según los bomberos, el Ayuntamiento ha habilitado seis plazas, que llevan un año en proceso y necesitarán otro año para resolverse. «Estamos hablando de mínimo año y medio para que esos bomberos estén operativos», señalan, y para entonces se habrán producido nuevas jubilaciones. El gobierno municipal cifró a finales de octubre en cinco los bomberos que han entrado en 2026.",
    "El servicio funciona con un mínimo de siete bomberos por turno. Con la plantilla actual, afirman, es difícil cubrir vacaciones, permisos y fechas como la Navidad o el verano sin recurrir a horas extraordinarias.",
    "Esas horas son el segundo frente. Los bomberos sostienen que acumulan ocho meses de deuda por los servicios de refuerzo y que el principio de acuerdo para un plan de pago no se ha llevado a efecto. El Pleno de octubre aprobó más de 1,2 millones de euros para pagar horas extraordinarias del personal municipal.",
    "## Vehículo de altura y segunda actividad",
    "En cuanto a los medios, la plantilla explica que en noviembre de 2025 llegó al parque un vehículo de altura de 17 o 18 años que solo duró dos meses en servicio, y que desde entonces están prácticamente sin él. Hoy tardan unos cinco minutos en llegar a un incendio en el término municipal; si tiene que acudir un vehículo de Sanlúcar la Mayor o de Dos Hermanas, el tiempo sube a unos 15 minutos, advierten.",
    "Piden también la segunda actividad, que permite a los bomberos mayores de 55 años pasar a funciones no operativas. En el parque hay cinco en esa situación. Y reclaman la reclasificación profesional al grupo C1, recogida en la modificación de la normativa andaluza de emergencias, que según la plantilla debe aplicarse antes de marzo de 2027 y sigue sin fecha.",
    "Las reclamaciones coinciden con las que el Sindicato Andaluz de Bomberos trasladó al Ayuntamiento a principios de noviembre y con las que <a href='#vox-tribuna-bomberos-san-rafael-autobus-hotel-oromana'>Vox planteó el miércoles en el programa La Tribuna</a>. El Ayuntamiento no ha detallado cuántas plazas de bombero incluirá la oferta de empleo de 2027."
   ],
   "seo": [
    "bomberos-alcala-plantilla-vehiculo-altura-horas-extra",
    "Bomberos de Alcalá piden 9 efectivos y un vehículo de altura",
    "Los bomberos de Alcalá de Guadaíra, con 31 efectivos, piden llegar a 40, cobrar ocho meses de refuerzos y recuperar un vehículo de altura operativo.",
    [
     "Bomberos de Alcalá",
     "Ayuntamiento de Alcalá de Guadaíra",
     "plantilla municipal",
     "horas extraordinarias",
     "vehículo de altura",
     "segunda actividad"
    ]
   ]
  },
  {
   "iso": "2026-11-19",
   "hora": "22:34",
   "id": "decoalbero-premio-turismo-industrial-industria-viva-2026",
   "sec": "economia",
   "kicker": "Empresas",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=Yi3h2edvSD0&t=0s",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "Decoalbero, empresa de Alcalá, gana el Premio Turismo Industrial de la Diputación en «Industria Viva»",
   "sub": "El galardón reconoce las visitas a sus instalaciones y a su cantera de albero e incluye su presencia en Fitur 2027 con la provincia de Sevilla",
   "caption": "Premiados en la gala «Industria Viva» de la Diputación de Sevilla.",
   "foto": "decoalbero-premio-turismo-industrial-tv.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "Decoalbero, empresa de Alcalá de Guadaíra de los hermanos Salguero, ha recibido el XII Premio Turismo Industrial de la Provincia de Sevilla en la modalidad «Industria Viva».",
    "El premio lo concede la Diputación de Sevilla y reconoce las visitas a sus instalaciones y a la cantera de albero.",
    "Incluye la participación de la empresa en Fitur 2027 con la representación turística de la provincia, un vídeo promocional y una campaña en redes.",
    "La otra distinción de esta edición, en patrimonio industrial, ha sido para la Torre del Agua de Los Palacios y Villafranca."
   ],
   "body": [
    "Decoalbero, la empresa de Alcalá de Guadaíra de los hermanos Salguero, ha recibido esta semana el XII Premio Turismo Industrial de la Provincia de Sevilla en la modalidad «Industria Viva». Lo concede la Diputación de Sevilla, que en esta edición ha distinguido también, en patrimonio industrial, a la Torre del Agua de Los Palacios y Villafranca.",
    "La modalidad «Industria Viva» reconoce, según el Ayuntamiento de Alcalá, la recuperación y puesta en valor de instalaciones, espacios y elementos vinculados a actividades económicas. En el caso de Decoalbero, el jurado ha tenido en cuenta las visitas que organiza a sus instalaciones y a la cantera de albero, donde el público puede conocer cómo se extrae y se trabaja este material.",
    "## Fitur y promoción",
    "El premio incluye promoción: la empresa participará en Fitur 2027, la feria internacional de turismo de Madrid, dentro de la representación turística de la provincia de Sevilla, y contará con un vídeo promocional y una campaña de difusión en redes sociales.",
    "La alcaldesa, Ana Isabel Jiménez, acompañó a la empresa en la entrega. En su perfil de Facebook escribió que Decoalbero «lleva un pedacito de Alcalá allá donde va» y que ha creado un producto «que une nuestro albero con el espíritu emprendedor» de la ciudad. El albero, la tierra amarilla con la que se cubren paseos, jardines y plazas de toros, es una de las señas de identidad de Alcalá, que da nombre también a uno de sus institutos.",
    "Los Premios Turismo Industrial forman parte de la estrategia de la Diputación, a través de su sociedad Prodetur, para promocionar las empresas de la provincia que abren sus puertas al público. La semana pasada, el programa «Al Día» ya mostró una de las visitas que Decoalbero organiza a la cantera para explicar el origen del albero.",
    "Otras empresas instaladas en Alcalá han estado estos días en el escaparate de la Diputación: <a href='#press-trip-diputacion-naturgy-pilatus-alcala'>periodistas latinoamericanos visitaron Naturgy y Pilatus</a> dentro de un viaje de prensa organizado por Prodetur."
   ],
   "seo": [
    "decoalbero-premio-turismo-industrial-industria-viva",
    "Decoalbero gana el Premio Turismo Industrial de Diputación",
    "Decoalbero, empresa de albero de Alcalá de Guadaíra, gana el XII Premio Turismo Industrial de la Diputación de Sevilla e irá a Fitur 2027 con la provincia.",
    [
     "Decoalbero",
     "Diputación de Sevilla",
     "Prodetur",
     "turismo industrial",
     "albero",
     "Fitur 2027"
    ]
   ],
   "encuadre": "contain"
  },
  {
   "iso": "2026-11-19",
   "hora": "22:34",
   "id": "memorial-circulo-memoria-cementerio-san-mateo",
   "sec": "alcala",
   "kicker": "Memoria democrática",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=Yi3h2edvSD0&t=0s",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "Alcalá presenta el «Círculo de la Memoria», futuro memorial a las víctimas de la represión en San Mateo",
   "sub": "El proyecto, presentado en las III Jornadas de Memoria Democrática, levanta círculos de hormigón, piedra y acero alrededor de un olivo",
   "caption": "Presentación del proyecto «Círculo de la Memoria».",
   "foto": "memorial-circulo-memoria-tv.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "El Ayuntamiento de Alcalá de Guadaíra presentó el miércoles 18 de noviembre el proyecto «Círculo de la Memoria», un memorial en el cementerio de San Mateo.",
    "El espacio tendrá círculos concéntricos de hormigón, piedra y acero alrededor de un olivo de gran porte, en una zona del cementerio sin uso.",
    "Estará dedicado a las víctimas de la represión cuyos restos se han localizado en las fosas de Alcalá en los últimos años.",
    "La presentación abrió las III Jornadas de Memoria Democrática en el Auditorio Riberas del Guadaíra."
   ],
   "body": [
    "El Ayuntamiento de Alcalá de Guadaíra presentó el miércoles 18 de noviembre el «Círculo de la Memoria», el proyecto del futuro memorial en el cementerio de San Mateo para recordar a las víctimas de la represión franquista. La presentación abrió las III Jornadas de Memoria Democrática en el Auditorio Riberas del Guadaíra.",
    "El delegado de Identidad y Memoria Democrática, Christopher Rivas, explicó a El Panadero que Alcalá no tiene hasta hoy «un lugar físico» donde los familiares de las víctimas y de los represaliados puedan recordarlos. Era, dijo, una petición de la Asociación de Memoria de Alcalá desde hace años y uno de los objetivos de su delegación.",
    "## Círculos alrededor de un olivo",
    "El diseño plantea una estructura de círculos concéntricos de hormigón, piedra y acero cortén alrededor de un olivo de gran porte, como símbolo de paz. Se levantará en una zona del cementerio que ahora no tiene uso. Según Rivas, el proyecto está «prácticamente culminado» y se ha preparado con los técnicos de la delegación de Monumento Natural, Medio Ambiente y Sostenibilidad.",
    "El memorial estará dedicado a las víctimas cuyos restos se han localizado en las fosas de Alcalá durante los trabajos de los últimos años. «Siempre hemos tenido presente que debería ser un espacio que inspirase tranquilidad, respeto y dignidad», afirmó el delegado. El Ayuntamiento no ha detallado el presupuesto ni el plazo de ejecución de la obra.",
    "## El programa de las jornadas",
    "La primera sesión siguió con un coloquio sobre las mujeres represaliadas durante el franquismo y la proyección del documental «Descarriadas, otro enfoque», centrado en el Patronato de Protección a la Mujer. Las jornadas continuaron el jueves 19 con el documental «Entre el pan y el olvido», impulsado por la delegación municipal de Memoria Democrática y presentado por su director, Pablo Coca, y un nuevo coloquio. El programa incluye también una conferencia sobre la represión en Sevilla a cargo del experto José María Márquez.",
    "La Diputación de Sevilla abrió en octubre un millón de euros en ayudas de memoria democrática para los ayuntamientos, a las que Alcalá puede optar."
   ],
   "seo": [
    "memorial-circulo-memoria-cementerio-san-mateo-alcala",
    "Memorial «Círculo de la Memoria» en el cementerio de Alcalá",
    "Alcalá de Guadaíra presenta el Círculo de la Memoria, un memorial en el cementerio de San Mateo para las víctimas de la represión halladas en sus fosas.",
    [
     "memoria democrática",
     "cementerio de San Mateo",
     "Christopher Rivas",
     "Ayuntamiento de Alcalá de Guadaíra",
     "represión franquista",
     "fosas"
    ]
   ]
  },
  {
   "iso": "2026-11-19",
   "hora": "22:34",
   "id": "pena-solea-125-alumnos-institutos-dia-flamenco",
   "sec": "cultura",
   "kicker": "Flamenco",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=Yi3h2edvSD0&t=0s",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "La Peña Flamenca Soleá abre sus puertas a 125 alumnos de tres institutos de Alcalá por el Día del Flamenco",
   "sub": "Los estudiantes escucharon una ponencia de Manolo Moreno y una muestra con el cante de Paco Morillo y la guitarra de Juan Manuel Flores",
   "caption": "Cante y guitarra ante el alumnado de los institutos en la Peña Flamenca Soleá.",
   "foto": "pena-solea-dia-flamenco-tv.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "La Peña Flamenca Soleá de Alcalá de Guadaíra recibió el jueves 19 de noviembre a 125 alumnos de tres institutos de la ciudad.",
    "La jornada se organizó con motivo del Día Internacional del Flamenco, que se celebró el 16 de noviembre.",
    "Incluyó una ponencia de Manolo Moreno y una muestra con el cante de Paco Morillo y la guitarra de Juan Manuel Flores."
   ],
   "body": [
    "La Peña Flamenca Soleá de Alcalá de Guadaíra recibió la mañana del jueves 19 de noviembre a 125 alumnos de tres institutos de la ciudad, entre ellos el Al-Guadaíra y el Albero, en una jornada de puertas abiertas con motivo del Día Internacional del Flamenco, que se celebró el lunes 16.",
    "Los estudiantes escucharon una ponencia de Manolo Moreno sobre el Día Internacional del Flamenco y asistieron después a una muestra en directo con el cante de Paco Morillo y la guitarra de Juan Manuel Flores.",
    "La peña organiza esta actividad desde hace varios años para acercar el flamenco a los jóvenes. «Para nosotros es una alegría muy grande ver que la juventud viene aquí, a nuestra casa», explicó a El Panadero uno de sus responsables, que defendió el trabajo de las peñas «para que el flamenco no se olvide» y recordó el carácter andaluz de este arte y las aportaciones que ha recibido, en especial la del pueblo gitano.",
    "## Flamenco en las aulas",
    "Uno de los docentes que acompañó a los alumnos valoró la iniciativa porque, señaló, trabajar el flamenco en los centros educativos «es un poco complicado» y no siempre hay profesionales formados para impartirlo. Por eso considera útil llevar a los estudiantes a los lugares «donde el flamenco se vive».",
    "La jornada combinó divulgación y música en directo para mostrar a los jóvenes los distintos estilos del flamenco, declarado Patrimonio Cultural Inmaterial de la Humanidad por la Unesco el 16 de noviembre de 2010, la fecha que da origen a su día internacional.",
    "Alcalá celebró esa efeméride el domingo 15 con <a href='#dia-flamenco-auditorio-lleno-encuentro-penas-2026'>el Auditorio Riberas del Guadaíra lleno para ver a María Terremoto, Caracafé y El Petete</a>. Esta semana el flamenco sigue también en el Centro San Miguel, que <a href='#centro-san-miguel-flamenco-poesia-comedia-arte-18-22-noviembre'>programa talleres y un recital de Elvira Ponce</a> el sábado 21 a las 13.00."
   ],
   "seo": [
    "pena-flamenca-solea-alumnos-institutos-dia-flamenco",
    "Peña Soleá de Alcalá recibe a 125 alumnos por el flamenco",
    "La Peña Flamenca Soleá de Alcalá de Guadaíra recibe a 125 alumnos de tres institutos con una ponencia y cante en directo por el Día del Flamenco.",
    [
     "Peña Flamenca Soleá",
     "Día Internacional del Flamenco",
     "institutos de Alcalá",
     "Paco Morillo",
     "Juan Manuel Flores",
     "Manolo Moreno"
    ]
   ]
  },
  {
   "iso": "2026-11-19",
   "hora": "22:34",
   "id": "transformando-entre-mujeres-charla-violencia-vicaria-25n",
   "sec": "alcala",
   "kicker": "25N",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=Yi3h2edvSD0&t=0s",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "Transformando Entre Mujeres explica cómo detectar la violencia vicaria y convoca una marcha sufragista",
   "sub": "La asociación alcalareña aconseja pedir asesoramiento en el 016 ante un caso y participará en la manifestación del 25N en Sevilla",
   "caption": "Una representante de Transformando Entre Mujeres, durante la entrevista.",
   "foto": "transformando-entre-mujeres-25n-tv.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "La asociación Transformando Entre Mujeres celebró el miércoles 18 de noviembre en Alcalá de Guadaíra una charla para dar a conocer la violencia vicaria.",
    "La ponente recomendó pedir asesoramiento en el 016 o en los teléfonos de atención a la mujer y a la infancia antes de actuar.",
    "La asociación participará el 25 de noviembre en la manifestación del Movimiento Feminista en Sevilla y el viernes 27 organizará una marcha sufragista por Alcalá."
   ],
   "body": [
    "La asociación Transformando Entre Mujeres celebró el miércoles 18 de noviembre en Alcalá de Guadaíra una charla para dar visibilidad a la violencia vicaria, la que utiliza a los hijos y las hijas para causar daño a sus madres. La actividad forma parte de su programación en torno al 25 de noviembre, Día Internacional de la Eliminación de la Violencia contra las Mujeres.",
    "El objetivo, explicó la ponente a El Panadero, era sensibilizar sobre esta violencia y enseñar a detectarla y a actuar «de una forma que no sea dañina ni para la madre ni para el hijo». Según sus datos, en España se contabilizan unos 68 menores asesinados por violencia vicaria desde 2013, aunque subrayó que existen otras formas más sutiles, más difíciles de denunciar e igual de dañinas a largo plazo.",
    "## Qué hacer ante un caso",
    "Ante una sospecha, lo primero es asesorarse para no revictimizar al menor y proteger su seguridad y la de la madre. Ese asesoramiento se puede pedir en el 016 o en los teléfonos de atención a la mujer y a la infancia y la adolescencia. La ponente explicó que esta violencia genera en la mujer «incertidumbre, miedo, malestar y sobre todo control», y que es una forma de mantener la relación tras una ruptura.",
    "La asociación ofrece además juegos coeducativos gratuitos a los centros escolares que los soliciten.",
    "El programa municipal <a href='#alcala-actua-violencia-genero-25n-2026'>«Alcalá Actúa contra la Violencia de Género»</a> reúne estos días talleres, encuentros y teatro en torno a la misma fecha.",
    "<span class='howto'><b>Próximas citas de Transformando Entre Mujeres.</b> Miércoles 25 de noviembre, 19.30: manifestación del Movimiento Feminista en Sevilla, desde la plaza de San Francisco; la asociación es una de las entidades organizadoras. Viernes 27 de noviembre, 17.30: marcha sufragista por Alcalá, con salida desde la avenida de la Constitución. Ayuda y asesoramiento: 016, gratuito y disponible las 24 horas.</span>"
   ],
   "seo": [
    "violencia-vicaria-charla-transformando-entre-mujeres",
    "Charla sobre violencia vicaria en Alcalá por el 25N",
    "Transformando Entre Mujeres explica en Alcalá de Guadaíra cómo detectar la violencia vicaria y convoca una marcha sufragista para el 27 de noviembre.",
    [
     "Transformando Entre Mujeres",
     "violencia vicaria",
     "25N",
     "violencia de género",
     "016",
     "marcha sufragista"
    ]
   ],
   "encuadre": "center 30%"
  },
  {
   "iso": "2026-11-19",
   "hora": "22:34",
   "id": "junta-electoral-pp-carteles-calle-arahal-campana-29n",
   "sec": "politica",
   "kicker": "Elecciones 29N",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=Yi3h2edvSD0&t=0s",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "La Junta Electoral obliga al PP de Alcalá a retirar carteles de las farolas de la calle Arahal, según el PSOE",
   "sub": "Los socialistas sostienen que ese espacio no está entre los autorizados para la propaganda electoral de las generales del 29 de noviembre",
   "caption": "La calle Arahal de Alcalá de Guadaíra.",
   "foto": "calle-arahal-carteles-29n-tv.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "Según el PSOE de Alcalá de Guadaíra, la Junta Electoral de Zona de Sevilla ha obligado al PP local a retirar los carteles que colocó en las farolas de la calle Arahal.",
    "Los socialistas afirman que esa calle no figura entre los lugares autorizados, que el Ayuntamiento publicó en el BOP el 20 de octubre.",
    "El Ayuntamiento informó el 20 de noviembre de que ha cumplido la orden de la Junta Electoral y ha retirado la propaganda colocada en lugares no habilitados.",
    "PSOE y PP intensifican esta semana sus actos en Alcalá ante las elecciones generales del domingo 29 de noviembre."
   ],
   "body": [
    "La Junta Electoral de Zona de Sevilla ha obligado al PP de Alcalá de Guadaíra a retirar los carteles electorales que había colocado en las farolas de la calle Arahal, según informó el jueves 19 de noviembre el PSOE local en un comunicado. Los socialistas sostienen que ese espacio no está entre los autorizados para la propaganda de las elecciones generales del domingo 29 de noviembre.",
    "En su nota, el PSOE recuerda que los lugares habilitados para colocar carteles los determinó el Ayuntamiento y se publicaron en el Boletín Oficial de la Provincia el 20 de octubre. Según los socialistas, cada formación tiene asignados espacios concretos, repartidos en función de los resultados de las anteriores elecciones y acordados en una reunión entre los partidos. El PSOE asegura que estará «vigilante» para que se respeten esas ubicaciones durante la campaña.",
    "El Ayuntamiento de Alcalá informó el viernes 20 de noviembre de que ha cumplido la orden de la Junta Electoral de Zona de Sevilla y ha retirado la propaganda electoral colocada en lugares no habilitados para ello, según <a href='https://www.alcaladeguadaira.es/noticias/10019/la-junta-electoral-de-zona-obliga-al-ayuntamiento-a-retirar-propaganda-electoral-colocada-en-lugares-que-no-estan-habilitados' target='_blank' rel='noopener'>su nota</a>. La nota municipal no detalla qué carteles ni de qué formaciones se han retirado.",
    "## Actos de campaña",
    "La campaña ha llevado esta semana a Alcalá a candidatos del PSOE y del PP. El PSOE reunió el miércoles 18 en su sede a militantes y simpatizantes con la presencia de Francisco Toscano, candidato socialista al Congreso por Sevilla, de Carmen Castilla y de la alcaldesa y secretaria general del partido en la ciudad, Ana Isabel Jiménez.",
    "Toscano pidió el voto a jóvenes, pensionistas, inquilinos y pequeños propietarios y acusó a la oposición de querer desmovilizar al electorado: «No es casual que pongan en cuestión el voto por correo», dijo. Jiménez defendió el modelo de su partido frente al que llamó «el retroceso» de los recortes y advirtió de un gobierno de la derecha con la ultraderecha. Los socialistas anunciaron presencia en plazas, barrios y domicilios hasta el día de la votación.",
    "El PP, por su parte, recorrió el mismo miércoles la ciudad con Rafael Belmonte, su candidato al Congreso por Sevilla, según ha publicado en su perfil de Facebook. Los populares explican que siguen visitando Alcalá «barrio a barrio, calle a calle, negocio a negocio» para pedir el voto a Alberto Núñez Feijóo bajo el lema «El cambio necesario».",
    "Las mesas electorales de la ciudad se sortearon en un pleno extraordinario el 30 de octubre."
   ],
   "seo": [
    "junta-electoral-pp-carteles-calle-arahal-alcala",
    "Junta Electoral obliga al PP a quitar carteles en Alcalá",
    "El PSOE de Alcalá de Guadaíra afirma que la Junta Electoral obliga al PP a retirar carteles de la calle Arahal, en plena campaña de las elecciones del 29N.",
    [
     "Junta Electoral de Zona de Sevilla",
     "PP de Alcalá",
     "PSOE de Alcalá",
     "elecciones generales 29N",
     "propaganda electoral",
     "calle Arahal"
    ]
   ],
   "actualizada": "2026-11-20T22:25"
  },
  {
   "iso": "2026-11-19",
   "hora": "22:34",
   "id": "cabalgatas-beduinos-campo-beatas-almuerzo-coronacion-reyesilos",
   "sec": "cultura",
   "kicker": "Cabalgatas",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=Yi3h2edvSD0&t=0s",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "La Cabalgata del Campo de las Beatas reparte papeletas de beduino y ReyeSilos celebra su coronación",
   "sub": "Salir de beduino en el cortejo cuesta 30 euros más una fianza; la Cabalgata ReyeSilos corona ya a sus Reyes Magos de 2027",
   "caption": "La Cabalgata de Reyes Magos del Campo de las Beatas, en una imagen de archivo.",
   "foto": "cabalgata-campo-beatas-tv.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "La Cabalgata de Reyes Magos del Campo de las Beatas entrega el jueves 19 y el viernes 20 de noviembre las papeletas de sitio para salir como beduino.",
    "La papeleta cuesta 30 euros, más una fianza de 30 euros que se devuelve al entregar el traje.",
    "La Cabalgata ReyeSilos coronó el sábado 21 de noviembre, con la asistencia de la alcaldesa, a David Martínez Naranjo, Álvaro Gómez García y Diego Fuentes Cruz como Reyes Magos de 2027, y a Ángela Harana Sánchez como Estrella de Oriente."
   ],
   "body": [
    "La Cabalgata de Reyes Magos del Campo de las Beatas, en Alcalá de Guadaíra, ha abierto el reparto de papeletas de sitio para quienes quieran formar parte de su cortejo como beduinos. La entrega se hace el jueves 19 y el viernes 20 de noviembre, de 17.00 a 19.30, en su local del número 33 de la calle Rápida.",
    "La papeleta cuesta 30 euros, a los que se suma una fianza de otros 30 euros que la asociación devuelve cuando se entrega el traje después del desfile.",
    "## ReyeSilos corona a sus Reyes",
    "La Cabalgata ReyeSilos, la del barrio de Silos, coronó el sábado 21 de noviembre a sus Reyes Magos y a su Estrella para 2027, en un acto en el que los monarcas salientes les entregaron las coronas, según ha informado el Ayuntamiento en sus redes sociales. Al acto asistieron representantes de la Corporación municipal, encabezados por la alcaldesa, Ana Isabel Jiménez. David Martínez Naranjo será el rey Melchor; Álvaro Gómez García, Gaspar, y Diego Fuentes Cruz, Baltasar. La Estrella de Oriente será Ángela Harana Sánchez. La asociación había anunciado que el almuerzo de coronación sería en la Hacienda Caridad, y atiende a sus socios todos los miércoles, de 18.00 a 20.00, en su sede de la calle Cabalgata ReyeSilos.",
    "Las cabalgatas de barrio completan en Alcalá el desfile principal de la tarde del 5 de enero, el que organiza la Asociación de la Cabalgata de Reyes, que comunicó a principios de noviembre quiénes serán Melchor, Gaspar y Baltasar. Esa asociación representa además el domingo 22 de noviembre <a href='#cenicienta-musical-solidario-cabalgata-22-noviembre'>un musical solidario de «La Cenicienta»</a> para recaudar fondos.",
    "Otras entidades preparan también la noche de Reyes: el Grupo Joven de la Hermandad del Perdón <a href='#perdon-reyes-magos-visitan-casas-5-enero-2027'>organiza visitas de los Reyes Magos a domicilio</a> el 5 de enero.",
    "<span class='howto'><b>Papeletas de beduino de la Cabalgata del Campo de las Beatas.</b> Jueves 19 y viernes 20 de noviembre, de 17.00 a 19.30. Local de la calle Rápida, 33. Precio: 30 euros más 30 euros de fianza, que se devuelven al entregar el traje.</span>"
   ],
   "seo": [
    "cabalgata-campo-beatas-papeletas-beduino-reyesilos",
    "Cabalgata del Campo de las Beatas: papeletas de beduino",
    "La Cabalgata del Campo de las Beatas de Alcalá reparte papeletas de beduino por 30 euros y ReyeSilos celebra el sábado 21 su almuerzo de coronación.",
    [
     "Cabalgata del Campo de las Beatas",
     "Cabalgata ReyeSilos",
     "Reyes Magos 2027",
     "beduinos",
     "Silos",
     "cabalgatas de Alcalá"
    ]
   ],
   "actualizada": "2026-11-21T21:52"
  },
  {
   "iso": "2026-11-19",
   "hora": "22:34",
   "id": "diogo-miguel-silva-titulo-mundial-k1-puerto-santa-maria",
   "sec": "deportes",
   "kicker": "Kickboxing",
   "src": "Alcalá+Deporte",
   "fuente_url": "https://www.alcalamasdeporte.com/noticias/8442/diogo-miguel-silva-luchara-por-el-titulo-mundial-de-k1",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "El alcalareño Diogo Miguel Silva disputa el domingo el título mundial de K1 ante el campeón, Fabio Loisi",
   "sub": "El excampeón de Europa WAKO Pro, de 25 años, pelea en la velada CFNT de El Puerto de Santa María tras tres meses de preparación en Tailandia",
   "caption": "Diogo Miguel Silva, en una imagen de archivo.",
   "foto": "diogo-silva-k1-of.jpg",
   "fotocredito": "Alcalá+Deporte",
   "encuadre": "center 25%",
   "claves": [
    "Diogo Miguel Silva, deportista de Alcalá de Guadaíra de 25 años, disputa el domingo 22 de noviembre el título mundial de K1.",
    "Su rival es el francés Fabio Loisi, actual campeón, en la velada CFNT de El Puerto de Santa María (Cádiz).",
    "Silva suma cuatro campeonatos de España y seis de Andalucía amateur y el título europeo WAKO Pro."
   ],
   "body": [
    "El alcalareño Diogo Miguel Silva disputará el domingo 22 de noviembre el título mundial de K1 frente al francés Fabio Loisi, actual campeón, en la velada CFNT que se celebra en El Puerto de Santa María (Cádiz). Lo ha anunciado Alcalá+Deporte, el portal deportivo del Ayuntamiento de Alcalá de Guadaíra.",
    "El K1 es una modalidad del kickboxing que permite golpes de puño, pierna y rodilla. Silva, de 25 años, llega al combate con un palmarés que incluye cuatro campeonatos de España y seis de Andalucía en categoría amateur, el título europeo profesional de la WAKO, una de las principales federaciones internacionales de deportes de contacto, y combates en ONE Championship, una de las grandes ligas internacionales del sector.",
    "## Preparación en Tailandia",
    "El deportista ha pasado los últimos tres meses preparándose en Tailandia para este combate, que Alcalá+Deporte describe como uno de los mayores retos de su carrera.",
    "Más allá del resultado del domingo, Silva busca el apoyo de empresas, entidades y patrocinadores que le permitan seguir con su preparación y su trayectoria internacional, según recoge el portal municipal.",
    "Los deportes de combate alcalareños cierran un buen otoño: el <a href='#milu-luchas-olimpicas-subcampeon-liga-iberdrola-2026'>Club de Luchas Olímpicas Milu acabó la temporada como subcampeón de la Liga Iberdrola</a>.",
    "<span class='howto'><b>Combate por el título mundial de K1.</b> Diogo Miguel Silva contra Fabio Loisi. Domingo 22 de noviembre, velada CFNT, El Puerto de Santa María (Cádiz). Las empresas interesadas en patrocinar al deportista pueden contactar a través de Alcalá+Deporte (info@alcalamasdeporte.com).</span>"
   ],
   "seo": [
    "diogo-miguel-silva-titulo-mundial-k1",
    "Diogo Miguel Silva, de Alcalá, pelea por el mundial de K1",
    "El alcalareño Diogo Miguel Silva, excampeón de Europa WAKO Pro, disputa el 22 de noviembre el título mundial de K1 ante Fabio Loisi en El Puerto.",
    [
     "Diogo Miguel Silva",
     "K1",
     "kickboxing",
     "Fabio Loisi",
     "WAKO",
     "deportistas de Alcalá"
    ]
   ]
  },
  {
   "iso": "2026-11-19",
   "hora": "22:34",
   "id": "borriquita-besamano-cristo-bondad-mantolin-cristo-rey",
   "sec": "hermandades",
   "kicker": "Cultos",
   "src": "Hermandad de la Borriquita (Facebook)",
   "fuente_url": "https://www.facebook.com/1767714672070448/posts/1772263474948901",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "El Cristo de la Bondad estrena mantolín bordado en oro en su besamano de Cristo Rey, del 20 al 22 de noviembre",
   "sub": "La pieza, bordada por Pepi Maya y diseñada por Rafael de Rueda, es una donación de hermanos y devotos de la Borriquita",
   "caption": "El Cristo de la Bondad, en una imagen difundida por la Hermandad de la Borriquita.",
   "foto": "borriquita-cristo-bondad-of.jpg",
   "fotocredito": "Facebook de la Hermandad de la Borriquita",
   "claves": [
    "El Santísimo Cristo de la Bondad de la Hermandad de la Borriquita de Alcalá de Guadaíra estará en besamano del viernes 20 al domingo 22 de noviembre.",
    "La imagen estrena un mantolín bordado en oro por Pepi Maya y diseñado por Rafael de Rueda, donado por hermanos y devotos.",
    "La Agrupación Musical Santísimo Cristo de la Bondad ofrece el viernes 20 a las 21.00 un concierto en la parroquia de San Agustín.",
    "El fin de semana incluye además la presentación de la restauración del paso de San Juan de la Hermandad de Jesús, el sábado 21."
   ],
   "body": [
    "La Hermandad de la Borriquita de Alcalá de Guadaíra expone en besamano al Santísimo Cristo de la Bondad del viernes 20 al domingo 22 de noviembre con motivo de la solemnidad de Jesucristo, Rey del Universo. La imagen estrena para la ocasión un mantolín bordado en oro, según ha publicado la hermandad en su perfil de Facebook.",
    "El mantolín lo ha bordado Pepi Maya sobre un diseño de Rafael de Rueda y es una donación de hermanos y devotos de la cofradía. La Borriquita trabaja además en el patrimonio de su titular: en octubre estudiaba restaurar al Cristo de la Bondad.",
    "## Concierto de la Bondad",
    "El mismo viernes 20, la Agrupación Musical Santísimo Cristo de la Bondad ofrece el concierto «Bondad: Candlelight» en la parroquia de San Agustín, dentro del ciclo municipal Alcalá EnClave de Música. El Ayuntamiento ha retrasado una hora su comienzo, que será a las 21.00 y no a las 20.00 como estaba previsto.",
    "## Un fin de semana cofrade",
    "No es la única cita del fin de semana. La Hermandad de Jesús presenta el sábado 21 la restauración del paso procesional de San Juan Evangelista, que quedará expuesto en su casa de hermandad. Ha recuperado también para el Adviento y la Navidad una antigua capa y una túnica de terciopelo con agremán de oro para la imagen del evangelista, según ha publicado en sus redes.",
    "El Cautivo celebra hasta el sábado 21 <a href='#cautivo-triduo-cristo-rey-19-22-noviembre'>su triduo de Cristo Rey en San Sebastián</a>, a las 20.00. La Amargura convoca ese mismo sábado, a las 12.00, en su casa de hermandad una reunión informativa para los hermanos que quieran incorporarse como acólitos o monaguillos. Y la Divina Pastora celebra el viernes 20 su misa mensual, como cada tercer viernes de mes.",
    "Fuera de Alcalá, la Hermandad del Águila mantiene hasta el miércoles 25 el manto de los devotos y la peana dorada, recién restaurados, en la muestra «Sevilla Fecit 2026» de la Casa Consistorial del Ayuntamiento de Sevilla. El Consejo General de Hermandades y Cofradías ha presentado, por su parte, su Foro de Formación 2026-2027, con una línea de formación cristiana y otra cultural y cofradiera.",
    "<span class='howto'><b>Besamano del Cristo de la Bondad.</b> Del viernes 20 al domingo 22 de noviembre. <b>Concierto «Bondad: Candlelight».</b> Viernes 20, 21.00, parroquia de San Agustín. <b>Restauración del paso de San Juan.</b> Sábado 21, casa de hermandad de Jesús. <b>«Sevilla Fecit 2026».</b> Hasta el 25 de noviembre: de lunes a viernes, de 10.00 a 13.30 y de 17.00 a 20.00; sábados, de 10.00 a 13.30.</span>"
   ],
   "seo": [
    "cristo-bondad-besamano-mantolin-borriquita-alcala",
    "Besamano del Cristo de la Bondad con mantolín nuevo",
    "El Cristo de la Bondad de la Borriquita de Alcalá estrena mantolín bordado en oro en su besamano de Cristo Rey, del 20 al 22 de noviembre de 2026.",
    [
     "Hermandad de la Borriquita",
     "Cristo de la Bondad",
     "besamano",
     "Cristo Rey",
     "Hermandad de Jesús",
     "hermandades de Alcalá"
    ]
   ],
   "encuadre": "center 20%"
  },
  {
   "iso": "2026-11-19",
   "hora": "07:25",
   "id": "emasesa-agua-regenerada-edar-ranilla-775000-m3",
   "sec": "alcala",
   "kicker": "Agua",
   "src": "BOE",
   "fuente_url": "https://www.boe.es/diario_boe/txt.php?id=BOE-B-2026-37954",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "Emasesa pide permiso para producir 775.000 metros cúbicos de agua regenerada al año en la depuradora de Ranilla",
   "sub": "La Confederación Hidrográfica del Guadalquivir abre 30 días de información pública en el expediente, que el BOE sitúa en Alcalá de Guadaíra",
   "caption": "Gráfico con el volumen anual de agua regenerada que solicita Emasesa para la depuradora de Ranilla.",
   "foto": "emasesa-agua-regenerada-ranilla-gfx.jpg",
   "fotocredito": "Gráfico El Panadero",
   "encuadre": "contain",
   "claves": [
    "Emasesa ha solicitado a la Confederación Hidrográfica del Guadalquivir autorización para producir y suministrar agua regenerada en la depuradora de Ranilla.",
    "El volumen anual solicitado es de 775.000 metros cúbicos, según el anuncio publicado en el BOE el 18 de noviembre de 2026.",
    "El agua se trataría con un proceso fisicoquímico, filtración por arena y cloración residual.",
    "Las alegaciones se pueden presentar durante 30 días desde la publicación del anuncio."
   ],
   "body": [
    "Emasesa, la Empresa Metropolitana de Abastecimiento y Saneamiento de Aguas de Sevilla, ha pedido a la Confederación Hidrográfica del Guadalquivir (CHG) autorización para producir y suministrar 775.000 metros cúbicos al año de agua regenerada en la depuradora de Ranilla, que el anuncio publicado en el BOE el 18 de noviembre sitúa en Alcalá de Guadaíra.",
    "El agua regenerada es agua residual depurada que recibe un tratamiento adicional para poder reutilizarse en lugar de verterse al cauce. El anuncio del Boletín Oficial del Estado, firmado en Sevilla el 16 de octubre por la Comisaría de Aguas de la CHG, abre un periodo de información pública de 30 días contados desde su publicación en el <a href='https://www.boe.es/diario_boe/txt.php?id=BOE-B-2026-37954'>BOE</a>.",
    "## Cómo se trataría el agua",
    "Según el anuncio, el agua saldría de la depuradora y pasaría por un tratamiento fisicoquímico, una filtración por arena y una cloración residual en laberinto antes de entregarse. El expediente, con la referencia ERA0015/SE-278/2025, incluye además un Plan de Gestión del Riesgo de Aguas Regeneradas, el documento que exige la normativa para controlar la calidad del agua según el uso al que se destine.",
    "El volumen solicitado equivale a unos 2.100 metros cúbicos diarios de media. El anuncio fija el punto de cumplimiento, donde se comprobará la calidad del agua, en unas coordenadas concretas, pero no detalla para qué usos se suministrará ni quiénes serán los usuarios del agua regenerada.",
    "La reutilización de aguas depuradas es una de las vías que contemplan las administraciones para reducir la presión sobre los embalses en periodos de sequía, porque permite destinar a riego, limpieza o usos industriales un agua que no procede de la red de abastecimiento.",
    "## Quién puede alegar",
    "Solo pueden presentar alegaciones quienes tengan la condición de interesados en el procedimiento. Para consultar la documentación, deben pedirlo expresamente a la Confederación antes de que termine el plazo, a través del Registro Electrónico Común, con el asunto «Solicitud acceso a documentación en fase de información pública», la referencia del expediente y sus datos de contacto.",
    "<span class='howto'><b>Alegaciones al expediente ERA0015/SE-278/2025.</b> Plazo: 30 días desde el 18 de noviembre de 2026, fecha de publicación en el BOE. Dónde: Registro Electrónico Común, dirigido a la Comisaría de Aguas de la Confederación Hidrográfica del Guadalquivir; las personas físicas también pueden presentarlas en persona. Solo para quienes tengan la condición de interesados.</span>"
   ],
   "seo": [
    "agua-regenerada-emasesa-edar-ranilla-alcala",
    "Agua regenerada en Ranilla: Emasesa pide 775.000 m³",
    "Emasesa solicita a la Confederación del Guadalquivir producir 775.000 m³ al año de agua regenerada en la EDAR de Ranilla, en Alcalá de Guadaíra.",
    [
     "Emasesa",
     "EDAR de Ranilla",
     "agua regenerada",
     "Confederación Hidrográfica del Guadalquivir",
     "BOE",
     "reutilización de agua"
    ]
   ]
  },
  {
   "iso": "2026-11-19",
   "hora": "07:25",
   "id": "vox-tribuna-bomberos-san-rafael-autobus-hotel-oromana",
   "sec": "politica",
   "kicker": "La Tribuna",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=cx-PvKkOf5c&t=0s",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "Vox pide más medios para los bomberos y un autobús urbano para San Rafael tras un Pleno marcado por la deuda",
   "sub": "Pedro Navarro y Carmen Loscertales cuestionan también la nueva licitación del Hotel Oromana y reclaman reactivar la comisión sobre el accidente de la Casa Ibarra",
   "caption": "Un momento del programa La Tribuna con el grupo municipal de Vox.",
   "foto": "vox-la-tribuna-18-noviembre-tv.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "Vox reclamó el 18 de noviembre, en el programa La Tribuna, más personal y medios materiales para el Servicio de Bomberos de Alcalá de Guadaíra.",
    "El portavoz, Pedro Navarro, pidió un autobús urbano que conecte la barriada de San Rafael con el centro, aunque sea deficitario.",
    "La concejala Carmen Loscertales criticó que VIVE Alcalá acumule cerca de 20 millones de deuda sin haber empezado ninguna vivienda.",
    "El grupo pidió reactivar la comisión municipal sobre el accidente laboral de la Casa Ibarra."
   ],
   "body": [
    "El grupo municipal de Vox en Alcalá de Guadaíra reclamó el miércoles 18 de noviembre más personal y medios para el Servicio de Bomberos y un autobús urbano para la barriada de San Rafael. Su portavoz, Pedro Navarro, y la concejala Carmen Loscertales repasaron en el programa La Tribuna el Pleno del día anterior y otros asuntos de la ciudad.",
    "Loscertales volvió sobre el endeudamiento, el asunto que centró <a href='#pleno-noviembre-led-vive-piscina-cabeza-hermosa'>el Pleno de noviembre</a>. Vox no cuestiona el cambio del alumbrado a LED, dijo, pero sí que se financie con más deuda cuando el Ayuntamiento ya tuvo que aprobar un plan económico-financiero por incumplir la regla de gasto. Sobre VIVE Alcalá, sostuvo que la sociedad municipal se acerca a los 20 millones de euros de deuda sin haber empezado ninguna vivienda y aludió a un sobrecoste de casi 500.000 euros en la cimentación de una de sus promociones. En el Pleno, el gobierno defendió que el préstamo de las 107 viviendas se subrogará a los compradores.",
    "## Bomberos y San Rafael",
    "Sobre los bomberos, Loscertales afirmó que el colectivo lleva años pidiendo más efectivos y que la falta de plantilla obliga a pagar horas extra, que a su juicio se abonan con retraso, y provoca cansancio en el servicio. Es la misma reclamación que el Sindicato Andaluz de Bomberos dirigió al Ayuntamiento a principios de noviembre. El gobierno municipal ha anunciado nuevas plazas para 2027, sin concretar cuántas.",
    "Navarro describió San Rafael como un barrio con carencias de alumbrado, limpieza y mobiliario urbano, con árboles caídos y una sede vecinal en mal estado. Trasladó además la petición de los vecinos de un autobús urbano diario que los conecte con el centro y con los servicios municipales. Según el portavoz, el gobierno argumenta que esa línea sería deficitaria; Vox sostiene que es un servicio público que debe prestarse igualmente.",
    "## Obras, hotel y Casa Ibarra",
    "El portavoz criticó los retrasos de las obras del centro y de Malas Mañanas, que atribuyó al calendario electoral, y se refirió de nuevo a la <a href='#vox-tala-arboles-castillo-ayuntamiento-88-ejemplares'>tala de árboles en el entorno del Castillo</a>. Loscertales dudó de que haya empresas interesadas en la nueva licitación del Hotel Oromana por el coste de las reformas exigidas; el delegado de Turismo, Christopher Rivas, ha defendido que los cambios en los pliegos fueron técnicos. El plazo para presentar candidaturas termina el 27 de noviembre.",
    "Sobre el accidente laboral de la Casa Ibarra, en el que murieron dos personas, Loscertales pidió respetar las decisiones judiciales y reclamó que se reactive la comisión municipal creada para informar a los grupos, que según Vox lleva tiempo paralizada.",
    "El programa incluyó preguntas de los demás grupos. La próxima semana participará el Partido Popular."
   ],
   "seo": [
    "vox-alcala-bomberos-san-rafael-autobus-tribuna",
    "Vox pide más bomberos y un autobús para San Rafael",
    "Vox reclama en Alcalá de Guadaíra más medios para los bomberos, un autobús urbano para San Rafael y critica la deuda de VIVE tras el Pleno de noviembre.",
    [
     "Vox Alcalá",
     "Pedro Navarro",
     "Carmen Loscertales",
     "bomberos",
     "San Rafael",
     "VIVE Alcalá",
     "Hotel Oromana"
    ]
   ],
   "encuadre": "center 25%"
  },
  {
   "iso": "2026-11-19",
   "hora": "07:25",
   "id": "dulce-nombre-cartel-75-aniversario-jose-cabrera",
   "sec": "hermandades",
   "kicker": "Glorias",
   "src": "Hermandad del Dulce Nombre (Facebook)",
   "fuente_url": "https://www.facebook.com/1441239044763233/posts/1443133774573760",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "José Cabrera Lasso de la Vega pintará el cartel del 75 aniversario fundacional del Dulce Nombre",
   "sub": "La Junta de Gobierno de la Hermandad de Caridad de Nuestra Señora del Dulce Nombre de María ha designado al cartelista de la efeméride",
   "caption": "José Cabrera Lasso de la Vega, autor del cartel del 75 aniversario fundacional del Dulce Nombre.",
   "foto": "dulce-nombre-cartelista-75-aniversario-of.jpg",
   "fotocredito": "Facebook de la Hermandad del Dulce Nombre",
   "claves": [
    "La Hermandad del Dulce Nombre de Alcalá de Guadaíra ha elegido a José Cabrera Lasso de la Vega como autor del cartel de su LXXV aniversario fundacional.",
    "La designación la ha decidido la Junta de Gobierno y la ha comunicado la hermandad en Facebook el 18 de noviembre.",
    "La hermandad no ha dado todavía la fecha de presentación del cartel ni el programa de la efeméride."
   ],
   "body": [
    "La Hermandad de Caridad de Nuestra Señora del Dulce Nombre de María de Alcalá de Guadaíra ha designado a José Cabrera Lasso de la Vega como autor del cartel que anunciará su 75 aniversario fundacional. Lo ha comunicado la propia hermandad en su perfil de Facebook el miércoles 18 de noviembre.",
    "Según la publicación, la decisión la ha tomado la Junta de Gobierno, que desea al cartelista acierto en el encargo y pide a su titular, Nuestra Señora del Dulce Nombre de María, que guíe su trabajo para anunciar la efeméride.",
    "## Una efeméride por delante",
    "La corporación no ha detallado aún cuándo se presentará el cartel ni qué actos prepara para conmemorar sus 75 años de historia.",
    "La hermandad mantiene estas semanas su actividad habitual. Su coro, el de Nuestra Señora del Dulce Nombre de María, pondrá la música en los <a href='#cautivo-triduo-cristo-rey-19-22-noviembre'>cultos de Cristo Rey que la Hermandad del Cautivo celebra en San Sebastián</a> del 19 al 22 de noviembre. Además, la hermandad tiene prevista su zambomba para el 20 de diciembre, según recogió El Panadero en la información sobre las zambombas de estas fechas.",
    "<span class='howto'><b>Hermandad del Dulce Nombre.</b> Cartelista del LXXV aniversario fundacional: José Cabrera Lasso de la Vega. Fecha de presentación del cartel: pendiente de anunciar por la hermandad.</span>"
   ],
   "seo": [
    "dulce-nombre-cartel-75-aniversario-alcala",
    "Dulce Nombre: cartelista del 75 aniversario en Alcalá",
    "La Hermandad del Dulce Nombre de Alcalá de Guadaíra elige a José Cabrera Lasso de la Vega como autor del cartel de su 75 aniversario fundacional.",
    [
     "Hermandad del Dulce Nombre",
     "José Cabrera Lasso de la Vega",
     "75 aniversario",
     "cartel",
     "glorias de Alcalá"
    ]
   ],
   "encuadre": "contain"
  },
  {
   "iso": "2026-11-19",
   "hora": "07:25",
   "id": "perdon-iguala-cristo-angustias-enero-2027",
   "sec": "hermandades",
   "kicker": "Semana Santa",
   "src": "Hermandad del Perdón (Facebook)",
   "fuente_url": "https://www.facebook.com/1653440960158738/posts/1655725393263628",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "El Perdón fija las igualás del Cristo y de la Virgen de las Angustias para el 17 y el 24 de enero",
   "sub": "Las dos citas para los aspirantes a costaleros del Martes Santo serán a las 13.00 en los salones de la parroquia de la Inmaculada Concepción",
   "caption": "Cartel de la igualá de costaleros del Santísimo Cristo del Perdón, el 17 de enero.",
   "foto": "perdon-iguala-cristo-2027-cartel-of.jpg",
   "fotocredito": "Facebook de la Hermandad del Perdón",
   "claves": [
    "La igualá del Santísimo Cristo del Perdón será el domingo 17 de enero de 2027 a las 13.00.",
    "La de Nuestra Señora de las Angustias será el domingo 24 de enero de 2027, también a las 13.00.",
    "Ambas se celebran en los salones de la parroquia de la Inmaculada Concepción, de cara al Martes Santo.",
    "La hermandad pide a los aspirantes que acudan con el mismo calzado que usarán el día de la salida."
   ],
   "body": [
    "La Hermandad del Perdón de Alcalá de Guadaíra celebrará el domingo 17 de enero de 2027 la igualá de los costaleros del Santísimo Cristo del Perdón y el domingo 24 la de Nuestra Señora de las Angustias, ambas a las 13.00 en los salones de la parroquia de la Inmaculada Concepción, según ha anunciado en Facebook.",
    "La igualá es la reunión en la que el capataz mide a los costaleros y los coloca bajo el paso según su altura, para que el peso se reparta de forma pareja. Es el primer paso para formar las cuadrillas que llevarán los dos pasos de la hermandad el Martes Santo.",
    "La hermandad ha publicado las dos convocatorias por separado este miércoles 18 de noviembre y pide a los aspirantes que acudan con el mismo calzado que vayan a llevar el día de la salida, porque la altura de cada costalero cambia según el zapato.",
    "## Otras citas de la hermandad",
    "Antes de las igualás, el Perdón tiene otras citas en el calendario. Su Grupo Joven ha abierto la inscripción para que <a href='#perdon-reyes-magos-visitan-casas-5-enero-2027'>los Reyes Magos visiten casas la noche del 5 de enero</a>.",
    "<span class='howto'><b>Igualás de la Hermandad del Perdón.</b> Santísimo Cristo del Perdón: domingo 17 de enero de 2027, 13.00. Nuestra Señora de las Angustias: domingo 24 de enero de 2027, 13.00. Lugar: salones de la parroquia de la Inmaculada Concepción, Alcalá de Guadaíra. Los aspirantes deben llevar el calzado que usarán el Martes Santo.</span>"
   ],
   "seo": [
    "perdon-iguala-costaleros-cristo-angustias-alcala",
    "Igualás del Perdón en Alcalá: 17 y 24 de enero",
    "La Hermandad del Perdón de Alcalá de Guadaíra convoca las igualás del Cristo del Perdón y de la Virgen de las Angustias el 17 y el 24 de enero de 2027.",
    [
     "Hermandad del Perdón",
     "igualá",
     "costaleros",
     "Martes Santo",
     "Nuestra Señora de las Angustias",
     "Inmaculada Concepción"
    ]
   ],
   "encuadre": "contain"
  },
  {
   "id": "pleno-noviembre-led-vive-piscina-cabeza-hermosa",
   "sec": "politica",
   "kicker": "Pleno",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=vfa9QI5-D1o&t=0s",
   "title": "El Pleno aprueba los préstamos para cambiar 7.800 farolas a LED y para las 107 viviendas de VIVE en Mar Mediterráneo",
   "sub": "Salen adelante también el dinero para la piscina de verano de Cabeza Hermosa, con el voto en contra del PP y las críticas de Vox y Alcalá Nos Importa por la deuda",
   "caption": "Concejales durante una sesión plenaria del Ayuntamiento de Alcalá de Guadaíra, en una imagen de archivo.",
   "foto": "pleno-octubre-votaciones.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "El Pleno de Alcalá de Guadaíra aprobó el 17 de noviembre una operación de financiación con el IDAE para sustituir más de 7.800 luminarias del alumbrado público por tecnología LED.",
    "También autorizó un préstamo de 11 millones de euros con una entidad bancaria para que VIVE Alcalá construya 107 viviendas protegidas en venta en la avenida Mar Mediterráneo.",
    "El gobierno municipal aprobó un suplemento de crédito para la futura piscina de verano de Cabeza Hermosa.",
    "PP, Vox y Alcalá Nos Importa criticaron el aumento de la deuda municipal; Andalucía Por Sí, socio de gobierno, respaldó los tres acuerdos."
   ],
   "body": [
    "El Pleno del Ayuntamiento de Alcalá de Guadaíra aprobó el martes 17 de noviembre, en su sesión ordinaria, la financiación para sustituir más de 7.800 puntos de luz del alumbrado público por tecnología LED y un préstamo de 11 millones de euros para que la sociedad municipal VIVE Alcalá construya 107 viviendas protegidas en la avenida Mar Mediterráneo.",
    "La sesión dio luz verde además a un suplemento de crédito para la futura piscina de verano de Cabeza Hermosa. La segunda teniente de alcaldesa y delegada de Hacienda, Mª Ángeles Ballesteros (PSOE), lo cifró en 1,2 millones de euros en declaraciones a El Panadero; Andalucía Por Sí se refirió a una modificación presupuestaria de un millón.",
    "## Alumbrado LED con un crédito del IDAE",
    "La renovación del alumbrado se pagará con un préstamo del Instituto para la Diversificación y Ahorro de la Energía (IDAE), dependiente del Ministerio. Según Ballesteros, el crédito es a interés cero, la sustitución estará terminada en nueve meses y el cambio ahorrará al Ayuntamiento un millón de euros al año en la factura eléctrica, con lo que el préstamo quedará amortizado a medio plazo. Andalucía Por Sí situó la operación en más de seis millones de euros.",
    "La delegada explicó que las nuevas luminarias consumen menos y llevan sistemas que permiten localizar antes las averías de cada farola.",
    "## Once millones para las viviendas de VIVE",
    "El préstamo de 11 millones financiará las 107 viviendas protegidas en régimen de compraventa que VIVE Alcalá prevé en Mar Mediterráneo, las mismas que la sociedad anunció que sorteará a principios de diciembre. Según Ballesteros, el crédito hipotecario se subrogará a los compradores cuando asuman sus hipotecas. El gobierno sostiene que las viviendas irán destinadas sobre todo a jóvenes.",
    "Sobre la piscina, la delegada recordó que la de verano de San Juan se ha quedado pequeña para una ciudad que ha crecido y que la zona norte reclamaba una instalación propia desde hace años.",
    "## La oposición, contra el endeudamiento",
    "El PP votó en contra de los dos préstamos. El concejal popular Esaú Pérez dijo no cuestionar las actuaciones sino el modelo de financiación. «¿Cómo es posible que el Ayuntamiento sea quien pida el préstamo, quien lo avala y quien se haga responsable de ese mismo préstamo en caso de impago?», planteó. Pérez defiende que sea el propio Ayuntamiento, y no una sociedad mercantil, el que promueva las viviendas.",
    "La portavoz adjunta de Vox, Carmen Loscertales, afirmó que la deuda municipal supera ya los 50 millones de euros, el 64,60 % de los ingresos, y que con este préstamo la de VIVE llega a 20 millones «sin que haya de momento ni una vivienda construida». «Tenemos deuda, pero no tenemos vivienda», resumió. Vox criticó también que el suplemento para la piscina se haya reunido con partidas sin usar, algunas de hace más de 20 años.",
    "El concejal de Alcalá Nos Importa, José Luis Roldán, calculó que los acuerdos elevarán la deuda hasta 58 millones de euros y reprochó que la piscina no figurase en el presupuesto. Andalucía Por Sí, socio del PSOE en el gobierno, respaldó los tres expedientes y sostuvo que la ciudad necesita más instalaciones como la piscina."
   ],
   "seo": [
    "pleno-alcala-prestamos-led-vive-piscina",
    "Pleno de Alcalá: préstamos para LED, VIVE y piscina",
    "El Pleno de Alcalá de Guadaíra aprueba financiar 7.800 farolas LED, 11 millones para 107 viviendas de VIVE Alcalá y la nueva piscina de Cabeza Hermosa.",
    [
     "Pleno de Alcalá",
     "VIVE Alcalá",
     "alumbrado LED",
     "IDAE",
     "piscina Cabeza Hermosa",
     "deuda municipal",
     "Mar Mediterráneo"
    ]
   ],
   "iso": "2026-11-18",
   "hora": "22:28",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia"
  },
  {
   "id": "pleno-noviembre-mociones-tomillar-protocolo-obras",
   "sec": "politica",
   "kicker": "Pleno",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=vfa9QI5-D1o&t=0s",
   "title": "El Pleno rechaza convertir El Tomillar en hospital general y aprueba por unanimidad el protocolo del PP para reparar el entorno de las obras",
   "sub": "El gobierno prefiere pedir a la Junta un hospital nuevo en suelo municipal; también salen adelante la moción ferroviaria de Alcalá Nos Importa y la propuesta de Manuel Araujo sobre la plantilla",
   "caption": "Fachada del Hospital El Tomillar, en Alcalá de Guadaíra, en una imagen de archivo.",
   "foto": "alcala-nos-importa-tomillar.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "El Pleno de Alcalá de Guadaíra rechazó el 17 de noviembre la moción de Alcalá Nos Importa para transformar el Hospital El Tomillar en un hospital general.",
    "Se aprobó por unanimidad la propuesta del PP de un protocolo municipal para proteger y reparar el espacio público en las grandes obras.",
    "También por unanimidad se declaró de interés público local a la Asociación Molinos del Guadaíra.",
    "Las dos mociones de Vox, sobre actividades con menores y sobre una ruta fernandina, fueron rechazadas."
   ],
   "body": [
    "El Pleno del Ayuntamiento de Alcalá de Guadaíra rechazó el martes 17 de noviembre la moción de Alcalá Nos Importa para transformar el Hospital El Tomillar en un hospital público general, y aprobó por unanimidad la propuesta del PP para crear un protocolo de protección y reparación del espacio público en las grandes obras.",
    "La moción sobre El Tomillar, que el grupo anunció en octubre, pedía estudiar urgencias hospitalarias las 24 horas, una unidad de cuidados intensivos, maternidad, hospitalización general y nuevas especialidades. Su concejal, José Luis Roldán, explicó a El Panadero que no se trataba de evitar un cierre sino de ampliar el centro, que según sus datos ocupa 16.000 de los 46.000 metros cuadrados de una parcela de la Tesorería de la Seguridad Social.",
    "## Dos modelos para la sanidad",
    "La delegada de Hacienda y portavoz del gobierno, Mª Ángeles Ballesteros (PSOE), dijo que el gobierno quiere que la Junta de Andalucía siga invirtiendo en El Tomillar, pero que su objetivo es pedir la construcción de un nuevo hospital general para Alcalá y Los Alcores. Para ello, recordó, el Ayuntamiento ha ofrecido a la Junta un terreno municipal en el núcleo urbano.",
    "El PP se abstuvo. El concejal popular Esaú Pérez sostuvo que cualquier decisión sobre una infraestructura sanitaria debe estudiarse en el sector sanitario y recordó que El Tomillar forma parte del Área de Gestión Sanitaria Sur. Roldán calificó esa postura de excusa para un asunto que considera «estrictamente político», y el PP replicó este miércoles en Facebook que el futuro del hospital deben decidirlo los profesionales sanitarios.",
    "## Obras, molinos y plantilla",
    "La propuesta del PP plantea conocer el estado del entorno antes de cada gran obra, fijar las obligaciones de la constructora y crear un órgano que vigile su cumplimiento. El partido puso como ejemplo la calle San Francisco tras las obras del aparcamiento de Nicolás Alpériz. Por unanimidad se declaró además de interés público local a la Asociación Molinos del Guadaíra.",
    "Salió adelante la segunda moción de Alcalá Nos Importa, que pide garantías en la modernización de la línea Madrid-Sevilla y el esclarecimiento del accidente de Urda, en el que murió una vecina de Alcalá. Roldán lamentó que nadie interviniera en el debate. También se aprobó, con la abstención del gobierno, la propuesta del concejal no adscrito Manuel Araujo sobre la plantilla, en la que preguntó por la valoración de puestos pendiente desde 2022 y por unas 226 plazas de funcionario vacantes, según sus datos, en la relación de puestos de 2023.",
    "## Las mociones de Vox",
    "Vox pidió que el Ayuntamiento y los grupos no organicen actividades con menores en las que se difundan cuestiones políticas, tras criticar su portavoz, Pedro Navarro, que un ponente aludiera a su partido en las Jornadas de Memoria Democrática con escolares. El delegado de Memoria Democrática, Christopher Rivas (Andalucía Por Sí), defendió la actividad y sostuvo que la represión franquista «hay que contarla». La segunda moción, una ruta turística dedicada a Fernando III, también fue rechazada: Rivas argumentó que esa figura ya se trata en la ruta del Castillo, mientras el concejal de Vox Evaristo Téllez acusó al gobierno de rechazar sus propuestas por motivos ideológicos."
   ],
   "seo": [
    "pleno-alcala-tomillar-hospital-general-mociones",
    "Pleno de Alcalá rechaza el hospital general en El Tomillar",
    "El Pleno de Alcalá de Guadaíra rechaza convertir El Tomillar en hospital general y aprueba el protocolo del PP para reparar el entorno de las obras.",
    [
     "Hospital El Tomillar",
     "Pleno de Alcalá",
     "Alcalá Nos Importa",
     "PP Alcalá",
     "Vox Alcalá",
     "Asociación Molinos del Guadaíra",
     "Manuel Araujo"
    ]
   ],
   "iso": "2026-11-18",
   "hora": "22:28",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia"
  },
  {
   "id": "ross-conciertos-escolares-sheherazade-auditorio-riberas",
   "sec": "cultura",
   "kicker": "Música",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=vfa9QI5-D1o&t=0s",
   "title": "La Sinfónica de Sevilla interpreta «Sheherazade» para escolares en el auditorio Riberas del Guadaíra hasta el viernes",
   "sub": "Son tres conciertos didácticos del ciclo educativo de la ROSS, con narración de Ana Hernández Sanchiz y dirección de Alejandro Muñoz",
   "caption": "La Sinfónica de Sevilla, en el concierto escolar del auditorio Riberas del Guadaíra.",
   "foto": "ross-conciertos-escolares-riberas-tv.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "La Real Orquesta Sinfónica de Sevilla ofrece entre el 18 y el 20 de noviembre tres conciertos escolares en el auditorio Riberas del Guadaíra de Alcalá.",
    "El programa es «Sheherazade», de Nikolái Rimski-Kórsakov, con narración de Ana Hernández Sanchiz y dirección de Alejandro Muñoz.",
    "Según el Ayuntamiento, unos 4.000 alumnos han pasado por estos conciertos educativos en las dos últimas temporadas."
   ],
   "body": [
    "La Real Orquesta Sinfónica de Sevilla (ROSS) ofrece desde este miércoles 18 de noviembre y hasta el viernes 20 tres conciertos para escolares en el auditorio Riberas del Guadaíra, en Alcalá de Guadaíra, con «Sheherazade», la suite sinfónica de Nikolái Rimski-Kórsakov inspirada en los relatos de «Las mil y una noches».",
    "Las sesiones forman parte del ciclo educativo con el que la orquesta acerca la música sinfónica a los alumnos. La narración corre a cargo de Ana Hernández Sanchiz y la dirección musical, de Alejandro Muñoz. La primera función se celebró este miércoles y las otras dos son el jueves 19 y el viernes 20.",
    "## Una historia contada con la orquesta",
    "El espectáculo combina la música con la narración y con ilustraciones proyectadas que funcionan como un musicograma: guían a los niños para que sigan la partitura y reconozcan a personajes como Simbad. Responsables del programa explicaron a El Panadero que la obra se presta a este formato porque Rimski-Kórsakov asigna a cada familia de instrumentos un personaje de la historia, lo que ayuda a los escolares a entender lo que escuchan.",
    "Según el equipo de la orquesta, la idea es que la palabra y la imagen refuercen la audición, en lugar de ofrecer una animación como las que los niños ven a diario en casa. Los alumnos escuchan la música en directo y ven de cerca a los músicos y sus instrumentos.",
    "## Cuatro mil alumnos en dos temporadas",
    "El Ayuntamiento sostiene, en una nota publicada este miércoles, que la colaboración continuada con la ROSS ha convertido al auditorio en sede habitual de estos conciertos educativos, por los que han pasado unos 4.000 alumnos en las dos últimas temporadas. La alcaldesa, Ana Isabel Jiménez, destacó en sus redes que las funciones reúnen a escolares de toda la provincia y que el ciclo incluye también conciertos familiares.",
    "<span class='howto'><b>Conciertos escolares de la ROSS.</b> «Sheherazade», de Rimski-Kórsakov. Auditorio Riberas del Guadaíra. Miércoles 18, jueves 19 y viernes 20 de noviembre. Funciones para grupos escolares.</span>"
   ],
   "seo": [
    "ross-sheherazade-conciertos-escolares-auditorio-riberas",
    "La ROSS lleva «Sheherazade» a escolares en Alcalá",
    "La Real Orquesta Sinfónica de Sevilla ofrece del 18 al 20 de noviembre tres conciertos escolares de «Sheherazade» en el auditorio Riberas de Alcalá.",
    [
     "Real Orquesta Sinfónica de Sevilla",
     "ROSS",
     "auditorio Riberas del Guadaíra",
     "conciertos escolares",
     "Sheherazade",
     "música clásica"
    ]
   ],
   "iso": "2026-11-18",
   "hora": "22:28",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia"
  },
  {
   "id": "press-trip-diputacion-naturgy-pilatus-alcala",
   "sec": "economia",
   "kicker": "Industria",
   "src": "Ayuntamiento de Alcalá de Guadaíra (Facebook)",
   "fuente_url": "https://www.facebook.com/1605699894935684/posts/1607970251375315",
   "title": "Periodistas latinoamericanos visitan Naturgy y Pilatus en Alcalá dentro de un viaje de prensa de la Diputación",
   "sub": "El programa de Prodetur y SevillaCityOne reunió a una docena de informadores especializados de seis países para conocer la industria de la provincia",
   "caption": "Los periodistas latinoamericanos, ante la sede de Pilatus en Alcalá.",
   "foto": "press-trip-pilatus-of.jpg",
   "fotocredito": "Ayuntamiento de Alcalá de Guadaíra",
   "claves": [
    "Una docena de periodistas especializados de seis países latinoamericanos ha visitado las empresas Naturgy y Pilatus en Alcalá de Guadaíra.",
    "La visita forma parte de un programa de la Diputación de Sevilla organizado a través de Prodetur con la colaboración de SevillaCityOne.",
    "El delegado de Desarrollo Económico, Pablo Chain, defiende que estos viajes de prensa ayudan a atraer inversión internacional."
   ],
   "body": [
    "Una docena de periodistas especializados de Panamá, Argentina, Colombia, Perú, México y Venezuela ha visitado estos días las empresas Naturgy y Pilatus, instaladas en Alcalá de Guadaíra, dentro de un viaje de prensa de la Diputación de Sevilla para dar a conocer la industria de la provincia, según ha informado el Ayuntamiento en su perfil de Facebook.",
    "El programa, titulado «Sevilla, polos de innovación industrial, transición energética y desarrollo urbano y otros sectores del sur de Europa», lo organiza la Diputación a través de Prodetur, su sociedad de promoción, con la colaboración de SevillaCityOne.",
    "En Alcalá, la expedición conoció el centro de energías renovables de Naturgy y la planta de Pilatus, que el Ayuntamiento describe como una implantación reciente en la localidad. La nota municipal presenta a las dos empresas como ejemplos de innovación en los sectores energético y aeronáutico.",
    "## La visión del Ayuntamiento",
    "El delegado de Desarrollo Económico e Industria, Pablo Chain (PSOE), participó en las visitas a la ciudad. Según Chain, el viaje da visibilidad a «las oportunidades de negocio y desarrollo en Alcalá» en esos dos sectores. El delegado sostiene que estos viajes «son una herramienta útil para el sector» porque mostrar en medios especializados el potencial económico de la provincia «contribuye a atraer la inversión internacional».",
    "El Ayuntamiento sitúa a Alcalá entre los principales polos industriales del área metropolitana de Sevilla por la combinación de industria, energía y suelo disponible para nuevos proyectos empresariales. La nota no detalla qué medios han participado en el viaje, cuántos días ha durado ni cuándo se publicarán los reportajes de los periodistas.",
    "Los viajes de prensa de este tipo, conocidos como press trips, son una herramienta habitual de promoción turística y empresarial: las instituciones invitan a periodistas a conocer un territorio para que lo den a conocer en sus países."
   ],
   "seo": [
    "press-trip-diputacion-naturgy-pilatus-alcala",
    "Periodistas extranjeros visitan Naturgy y Pilatus en Alcalá",
    "Una docena de periodistas de seis países latinoamericanos visita Naturgy y Pilatus en Alcalá de Guadaíra en un viaje de prensa de la Diputación.",
    [
     "Diputación de Sevilla",
     "Prodetur",
     "Naturgy",
     "Pilatus",
     "Pablo Chain",
     "industria Alcalá"
    ]
   ],
   "iso": "2026-11-18",
   "hora": "22:28",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia"
  },
  {
   "id": "tenis-oromana-irene-torres-finalista-babolat-senior-international",
   "sec": "deportes",
   "kicker": "Tenis",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=vfa9QI5-D1o",
   "title": "Irene Torres, del Club de Tenis Oromana, finalista del Torneo Nacional Babolat mientras el club acoge el Senior International",
   "sub": "El campeonato internacional para mayores de 30 años se disputa en las pistas de Oromana hasta el sábado 21 de noviembre",
   "caption": "Cartel del XVI Senior International Champion MT200 del Club de Tenis Oromana.",
   "foto": "tenis-senior-mt200-oromana-of.jpg",
   "fotocredito": "Alcalá+Deporte",
   "encuadre": "contain",
   "claves": [
    "La tenista Irene Torres Gómez, del Club de Tenis Oromana, ha sido finalista de su categoría en el Torneo Nacional Babolat, con 22 jugadoras inscritas.",
    "Es su segundo resultado destacado de la semana, tras el subcampeonato de Andalucía de dobles Sub-13 con Claudia Gavira.",
    "El Club de Tenis Oromana acoge hasta el sábado 21 de noviembre el XVI Senior International Champion MT200, prueba del circuito de veteranos de la ITF."
   ],
   "body": [
    "La tenista Irene Torres Gómez, del Club de Tenis Oromana de Alcalá de Guadaíra, ha sido finalista de su categoría en el Torneo Nacional Babolat, según ha informado este miércoles 18 de noviembre Alcalá+Deporte, el portal deportivo del Ayuntamiento. El cuadro reunió a 22 jugadoras inscritas, entre ellas tenistas de España, Rusia y China.",
    "Torres se abrió paso hasta la final y terminó entre las dos mejores de su categoría. El portal municipal no ha detallado dónde se disputó el torneo ni el resultado del partido decisivo.",
    "Es el segundo resultado destacado de la jugadora en pocos días: con su compañera de club Claudia Gavira fue <a href='#tenis-oromana-subcampeonas-andalucia-dobles-sub13'>subcampeona de Andalucía de dobles Sub-13</a> en el campeonato autonómico celebrado en Córdoba.",
    "## Tenis internacional en Oromana",
    "Mientras, el propio Club de Tenis Oromana es estos días escenario del XVI Senior International Champion MT200, que arrancó el lunes 16 de noviembre y se prolonga hasta el sábado 21. Es una prueba del circuito internacional de veteranos de la Federación Internacional de Tenis (ITF), organizada por Senior Tennis Events, y reúne a jugadores de distintas nacionalidades en categorías que van de los 30 a los 85 años.",
    "El campeonato incluye pruebas individuales y de dobles masculinos, femeninos y mixtos. Los partidos se juegan preferentemente por la mañana, para que los participantes puedan conocer por la tarde el Castillo, el centro histórico o el parque de Oromana. En ediciones anteriores participaron jugadores de Canadá, Suiza, Alemania, Portugal e Inglaterra. La organización invita a los aficionados y al público en general a acercarse al club para seguir los partidos.",
    "<span class='howto'><b>XVI Senior International Champion MT200.</b> Club de Tenis Oromana, Alcalá de Guadaíra. Hasta el sábado 21 de noviembre, con partidos sobre todo por la mañana. Categorías de 30 a 85 años, individuales y dobles. La organización invita al público a asistir.</span>"
   ],
   "seo": [
    "irene-torres-babolat-tenis-oromana-senior",
    "Irene Torres, finalista del Babolat; Oromana acoge el Senior",
    "Irene Torres, del Club de Tenis Oromana de Alcalá, finalista del Torneo Nacional Babolat; el club acoge el Senior International hasta el 21 de noviembre.",
    [
     "Club de Tenis Oromana",
     "Irene Torres",
     "Torneo Nacional Babolat",
     "Senior International Champion MT200",
     "tenis Alcalá",
     "Alcalá+Deporte"
    ]
   ],
   "iso": "2026-11-18",
   "hora": "22:28",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia"
  },
  {
   "id": "centro-san-miguel-flamenco-poesia-comedia-arte-18-22-noviembre",
   "sec": "cultura",
   "kicker": "Agenda",
   "src": "Ayuntamiento de Alcalá de Guadaíra (Facebook)",
   "fuente_url": "https://www.facebook.com/1605699894935684/posts/1607795788059428",
   "title": "El Centro San Miguel programa flamenco, poesía y un festival de comedia del arte del 18 al 22 de noviembre",
   "sub": "Incluye puertas abiertas con la Peña El Arrabal, un recital de Elvira Ponce y la obra «Quieto Parao»; el concierto de la Bondad en San Agustín se retrasa a las 21.00",
   "caption": "Cartel de las jornadas de puertas abiertas del Centro San Miguel por el Día Mundial del Flamenco.",
   "foto": "centro-san-miguel-flamenco-cartel-of.jpg",
   "fotocredito": "Ayuntamiento de Alcalá de Guadaíra",
   "claves": [
    "El Centro San Miguel de Alcalá de Guadaíra acoge del 18 al 22 de noviembre talleres de flamenco, un recital de poesía, un recital de cante y un festival de comedia del arte.",
    "Las actividades son de entrada libre hasta completar aforo; los talleres del festival de La Sala requieren inscripción gratuita.",
    "El concierto «Bondad: Candlelight» del viernes 20 en la parroquia de San Agustín empezará a las 21.00 y no a las 20.00."
   ],
   "body": [
    "El Centro San Miguel de Alcalá de Guadaíra programa del miércoles 18 al domingo 22 de noviembre jornadas de puertas abiertas de flamenco, un recital de poesía, otro de cante y un festival de comedia del arte, todo con entrada libre hasta completar aforo, según ha anunciado el Ayuntamiento en su perfil de Facebook.",
    "La semana arranca con dos jornadas de puertas abiertas por el Día Mundial del Flamenco, de la mano de la Peña Flamenca El Arrabal, de 18.30 a 20.30. El miércoles 18 hay talleres de cante y baile, y el jueves 19, de guitarra y baile.",
    "El viernes 20, a las 19.30, Luis Brenes presenta «Odisea a Poética», un recital de poesía en homenaje a Alcalá de Guadaíra. El sábado 21, a las 13.00, la cantaora Elvira Ponce ofrece un recital dentro del ciclo Otoño Flamenco en Sevilla, con la colaboración de la Peña El Arrabal.",
    "## Comedia del arte con La Sala",
    "La Asociación Cultural La Sala celebra el sábado 21 y el domingo 22 su Festival Internacional de Comedia del Arte. El sábado, de 17.00 a 20.30, habrá presentación, una entrevista abierta con los directores teatrales Michelle Salvatori y Luis Miguel Rodríguez, un taller de esta técnica teatral y una proyección. El domingo, a las 18.00, se representa «Quieto Parao». La inscripción es gratuita escribiendo a infolasalasevilla@gmail.com.",
    "La comedia del arte es un género teatral nacido en Italia en el siglo XVI, basado en la improvisación y en personajes fijos con máscara.",
    "## Cambio de hora en San Agustín",
    "El Ayuntamiento ha avisado también de un cambio en el ciclo Alcalá EnClave de Música: el concierto «Bondad: Candlelight», de la Agrupación Musical Santísimo Cristo de la Bondad, en la parroquia de San Agustín, empezará el viernes 20 de noviembre a las 21.00, una hora más tarde de lo previsto.",
    "<span class='howto'><b>Centro San Miguel.</b> Puertas abiertas de flamenco: 18 y 19 de noviembre, 18.30-20.30. «Odisea a Poética»: 20 de noviembre, 19.30. Elvira Ponce: 21 de noviembre, 13.00. Comedia del arte: 21 de noviembre, 17.00-20.30, y «Quieto Parao», 22 de noviembre, 18.00. Entrada libre hasta completar aforo. <b>Concierto de la Bondad:</b> viernes 20, 21.00, parroquia de San Agustín.</span>"
   ],
   "seo": [
    "centro-san-miguel-flamenco-poesia-comedia-arte",
    "Flamenco, poesía y comedia del arte en el Centro San Miguel",
    "El Centro San Miguel de Alcalá de Guadaíra programa del 18 al 22 de noviembre flamenco, poesía y un festival de comedia del arte con entrada libre.",
    [
     "Centro San Miguel",
     "Peña Flamenca El Arrabal",
     "Elvira Ponce",
     "comedia del arte",
     "Asociación Cultural La Sala",
     "Alcalá EnClave de Música"
    ]
   ],
   "iso": "2026-11-18",
   "hora": "22:28",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "encuadre": "contain"
  },
  {
   "id": "paz-vega-rueda-ana-no-alcala-angela-molina",
   "sec": "cultura",
   "kicker": "Cine",
   "iso": "2026-11-18",
   "hora": "07:24",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=vfa9QI5-D1o",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "Paz Vega rueda en Alcalá de Guadaíra «Ana no», su segunda película como directora, con Ángela Molina",
   "sub": "El largometraje, una coproducción hispano-italiana con estreno previsto en 2027, adapta una novela de Agustín Gómez Arcos y graba en la ribera del Guadaíra",
   "caption": "La ribera del Guadaíra en el entorno de Oromana, durante otro rodaje celebrado en octubre, en una imagen de archivo.",
   "foto": "rodaje-pelicula-oromana-of.jpg",
   "fotocredito": "Instagram del Ayuntamiento de Alcalá de Guadaíra",
   "claves": [
    "Alcalá de Guadaíra es uno de los escenarios del rodaje de «Ana no», el segundo largometraje de Paz Vega como directora.",
    "La película adapta una novela del escritor almeriense Agustín Gómez Arcos sobre una generación que sufrió la represión de la dictadura.",
    "Ángela Molina protagoniza el filme, con Álvaro Morte, Rossy de Palma y Alessio Boni en el reparto.",
    "La película es una coproducción entre España e Italia y tiene previsto su estreno en salas en 2027."
   ],
   "body": [
    "La actriz y directora sevillana Paz Vega rueda en Alcalá de Guadaíra parte de «Ana no», su segundo largometraje detrás de las cámaras, una coproducción entre España e Italia basada en una novela de Agustín Gómez Arcos y protagonizada por Ángela Molina, con estreno previsto en 2027.",
    "La alcaldesa, Ana Isabel Jiménez, que ha visitado al equipo de producción, lo dio a conocer en sus perfiles de Facebook e Instagram. Según Jiménez, la película «recupera la memoria de toda una generación que sufrió la represión de la dictadura y que supo responder a ella con dignidad». El reparto lo completan Álvaro Morte, Rossy de Palma y el actor italiano Alessio Boni.",
    "Jiménez sostiene que la producción es «una magnífica oportunidad para proyectar la imagen de Alcalá», porque muestra «algunos de los rincones más especiales» de la ribera del Guadaíra. La alcaldesa destacó también el trabajo de la Film Office municipal y su colaboración con Andalucía Film Commission para atraer rodajes. No se han detallado los puntos concretos de grabación ni cuántos días dura el rodaje en el término municipal.",
    "## Una novela del exilio",
    "Agustín Gómez Arcos, nacido en Enix (Almería) en 1933 y fallecido en París en 1998, desarrolló buena parte de su obra en Francia y en francés, después de exiliarse durante el franquismo. «Ana no» es el título con el que se conoce en español su novela «Ana non», publicada en 1977, la historia de una mujer mayor que emprende un viaje a pie a través de España en busca de su hijo, preso.",
    "Para Paz Vega, «Ana no» llega después de «Rita», el largometraje con el que debutó como directora. En la nueva película dirige a Ángela Molina, que encarna el papel principal.",
    "## Alcalá, escenario de rodajes",
    "No es la primera grabación de cine en la ciudad este otoño. A finales de octubre, otro equipo de cine trabajó junto a los molinos de la Aceña y del Algarrobo, en el parque de Oromana, con cortes intermitentes del paso en los senderos, como ya informó El Panadero. El Ayuntamiento no ha precisado si se trataba de la misma producción.",
    "La alcaldesa cerraba su publicación con la idea de que la ciudad sigue «sumando historias, cultura y cine». La historia aborda la posguerra a través del viaje de una mujer y trata la represión, la memoria y la dignidad de los vencidos."
   ],
   "seo": [
    "paz-vega-ana-no-rodaje-alcala-guadaira",
    "Paz Vega rueda «Ana no» en Alcalá con Ángela Molina",
    "Paz Vega graba en Alcalá de Guadaíra «Ana no», su segunda película como directora, basada en una novela de Gómez Arcos y protagonizada por Ángela Molina.",
    [
     "Paz Vega",
     "Ángela Molina",
     "Agustín Gómez Arcos",
     "rodaje de cine",
     "Ana no",
     "Ribera del Guadaíra"
    ]
   ],
   "actualizada": "2026-11-18T22:28"
  },
  {
   "id": "rocio-cartel-evento-ecuestre-2027-sicab",
   "sec": "hermandades",
   "kicker": "Rocío",
   "iso": "2026-11-18",
   "hora": "07:24",
   "src": "Alcalá+Deporte",
   "fuente_url": "https://www.alcalamasdeporte.com/noticias/8441/alcala-presenta-en-sicab-el-ii-concurso-de-doma-vaquera-y-enganches-ciudad-de-alcala",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "La Hermandad del Rocío presenta en SICAB el II Concurso de Doma Vaquera y Enganches, del 5 al 7 de marzo de 2027",
   "sub": "La cita, con pruebas puntuables para la Copa de Andalucía, se celebrará en el recinto ferial con la colaboración del Ayuntamiento; el cartel es obra de Bruno Halcón",
   "caption": "Cartel de la primera edición del concurso de doma vaquera de la Hermandad del Rocío, celebrada en marzo de 2026, en una imagen de archivo.",
   "foto": "rocio-cartel-evento-ecuestre-2027-sicab-cartel-of.jpg",
   "fotocredito": "Facebook de la Hermandad del Rocío de Alcalá de Guadaíra",
   "claves": [
    "La Hermandad del Rocío de Alcalá de Guadaíra presentó el 18 de noviembre en SICAB el cartel del II Concurso de Doma Vaquera y Enganches Ciudad de Alcalá.",
    "El concurso se celebrará del 5 al 7 de marzo de 2027 en el recinto ferial, con pruebas de doma vaquera y de enganches puntuables para la Copa de Andalucía.",
    "La hermandad celebra el sábado 21 de noviembre su XLIII aniversario con misa y cena."
   ],
   "body": [
    "La Hermandad de Nuestra Señora del Rocío de Alcalá de Guadaíra presentó el miércoles 18 de noviembre en el Salón Internacional del Caballo (SICAB), en Sevilla, el cartel del II Concurso de Doma Vaquera y Enganches Ciudad de Alcalá, que se celebrará del 5 al 7 de marzo de 2027 en el recinto ferial, según Alcalá+Deporte.",
    "La hermandad organiza el evento con la colaboración municipal. El programa incluye el Concurso de Doma Vaquera y el Concurso de Enganches de Obstáculos, los dos puntuables para la Copa de Andalucía, además de exhibiciones ecuestres, actividades formativas, espectáculos de volteo, desfiles de moda y actuaciones musicales.",
    "En la presentación estuvieron la alcaldesa, Ana Isabel Jiménez; el delegado de Deportes, Pedro Gracia (PSOE); la delegada de Fiestas Mayores, Rocío Bastida (PSOE), y el hermano mayor de la Hermandad del Rocío, Salvador Ramos. El cartel anunciador es obra de Bruno Halcón, según publicó la alcaldesa en su perfil de Facebook.",
    "Jiménez destacó, según el Ayuntamiento, la visibilidad y el impacto económico de una cita que, a su juicio, atrae miles de visitas a la ciudad, y agradeció a la hermandad la organización de un evento que aspira a superar la participación de su primera edición, celebrada en marzo de 2026.",
    "SICAB, el Salón Internacional del Caballo, es la feria dedicada al caballo de pura raza española que se celebra cada otoño en Sevilla y reúne a criadores, jinetes y aficionados.",
    "## Semana de aniversario",
    "La presentación llega en una semana señalada para la hermandad, con sede en la parroquia de San Agustín. El sábado 21 de noviembre celebra su XLIII aniversario con una misa a las 19.30 y una cena posterior en el Salón de Celebraciones Zambra, a las 21.00, en la que proclamará al pregonero de 2027, como <a href='#rocio-xliii-aniversario-pregonero-2027-nuevas-reglas'>ya anunció</a>.",
    "La corporación ha aprobado además en cabildo general extraordinario, celebrado el sábado 7 de noviembre, el proyecto de sus nuevas reglas, que adaptan su organización a las normas diocesanas de la Archidiócesis de Sevilla y que la hermandad elevará al Arzobispado para su aprobación definitiva.",
    "<span class='howto'><b>II Concurso de Doma Vaquera y Enganches Ciudad de Alcalá.</b> Del 5 al 7 de marzo de 2027, recinto ferial de Alcalá de Guadaíra. Organiza: Hermandad del Rocío, con la colaboración del Ayuntamiento. <b>Aniversario:</b> sábado 21 de noviembre, misa a las 19.30 en San Agustín y cena a las 21.00 en el Salón Zambra.</span>"
   ],
   "seo": [
    "rocio-alcala-concurso-doma-vaquera-enganches-2027",
    "Doma Vaquera y Enganches en Alcalá: del 5 al 7 de marzo",
    "La Hermandad del Rocío presenta en SICAB el II Concurso de Doma Vaquera y Enganches de Alcalá de Guadaíra, en el recinto ferial del 5 al 7 de marzo.",
    [
     "Hermandad del Rocío de Alcalá",
     "SICAB",
     "doma vaquera",
     "Copa de Andalucía",
     "recinto ferial",
     "Bruno Halcón"
    ]
   ],
   "encuadre": "contain",
   "actualizada": "2026-11-18T22:28"
  },
  {
   "id": "mes-del-pan-2026-record-3000-participantes",
   "sec": "economia",
   "kicker": "Turismo",
   "iso": "2026-11-17",
   "hora": "22:27",
   "src": "Ayuntamiento de Alcalá de Guadaíra (Facebook)",
   "fuente_url": "https://www.facebook.com/1605699894935684/posts/1606842541488086",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "El Mes del Pan supera por primera vez los 3.000 participantes, un 59,3 % más que en 2025",
   "sub": "El Ayuntamiento atribuye a la programación de los sábados de octubre un aumento del consumo en la hostelería y el comercio, sin detallar todavía la cifra exacta",
   "caption": "Presentación del Mes del Pan 2026, en una imagen de archivo.",
   "foto": "mes-del-pan-2026-of.jpg",
   "fotocredito": "Ayuntamiento de Alcalá de Guadaíra",
   "claves": [
    "El Mes del Pan de Alcalá de Guadaíra ha superado en 2026 los 3.000 participantes por primera vez, según el Ayuntamiento.",
    "La participación ha crecido un 59,3 % respecto a la edición de 2025.",
    "Las actividades se concentraron en los sábados de octubre.",
    "El Ayuntamiento no ha detallado la cifra exacta de asistentes ni el coste del programa."
   ],
   "body": [
    "El Mes del Pan de Alcalá de Guadaíra ha superado este año por primera vez los 3.000 participantes, un 59,3 % más que en la edición de 2025. Lo ha comunicado el Ayuntamiento en su perfil de Facebook este martes 17 de noviembre, tras cerrar el balance de la programación celebrada durante los sábados de octubre.",
    "Según la publicación municipal, el programa «llenó Alcalá» todos los sábados del mes. El Ayuntamiento sostiene que la cita ha generado «dinamismo económico» y consumo en la hostelería y el comercio de la ciudad, y que contribuye a situar el turismo como «un sector productivo en crecimiento» para el municipio.",
    "## Un récord sin cifra exacta",
    "El anuncio habla de «más de 3.000 participantes», pero el Ayuntamiento no ha dado en su comunicación la cifra exacta, ni cuántas actividades se programaron, cuántas plazas había disponibles o cuál ha sido el coste de la campaña. Tampoco ha aportado datos que permitan medir el gasto en los negocios locales, más allá de la valoración del propio gobierno municipal.",
    "## El pan como reclamo",
    "El Mes del Pan gira en torno a la tradición panadera de Alcalá, que durante siglos abasteció de pan a Sevilla, un papel que la Universidad Pablo de Olavide ha estudiado en sus trabajos sobre los panaderos alcalareños del siglo XVII.",
    "El oficio sigue teniendo peso en el empleo local: a finales de octubre se conocieron las nuevas tablas salariales del convenio de panadería de Sevilla para 2026, que fijan lo que cobran los trabajadores del sector en la provincia.",
    "<span class='howto'><b>Mes del Pan 2026.</b> Celebrado los sábados de octubre en Alcalá de Guadaíra. Participantes: más de 3.000, según el Ayuntamiento (+59,3 % sobre 2025). Información de próximas ediciones: web y redes del Ayuntamiento.</span>"
   ],
   "seo": [
    "mes-del-pan-alcala-record-participantes-2026",
    "Mes del Pan de Alcalá: récord de más de 3.000 participantes",
    "El Mes del Pan de Alcalá de Guadaíra supera por primera vez los 3.000 participantes en 2026, un 59,3 % más que el año pasado, según el Ayuntamiento.",
    [
     "Mes del Pan",
     "Ayuntamiento de Alcalá de Guadaíra",
     "turismo",
     "pan de Alcalá",
     "hostelería",
     "comercio local"
    ]
   ]
  },
  {
   "id": "atropello-mortal-autobus-cabeza-hermosa",
   "sec": "sucesos",
   "kicker": "Sucesos",
   "iso": "2026-11-17",
   "hora": "22:27",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=r6oOtDHZnHU&t=1s",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "Muere un peatón atropellado por un autobús en la urbanización Cabeza Hermosa",
   "sub": "La víctima quedó atrapada en una zanja de difícil acceso y los bomberos tuvieron que intervenir para llegar hasta ella; la investigación deberá aclarar cómo ocurrió",
   "caption": "Imagen de archivo de El Panadero.",
   "foto": "generica-sucesos.jpg",
   "fotocredito": "Archivo El Panadero",
   "claves": [
    "Un peatón murió en la tarde del lunes 16 de noviembre tras ser atropellado por un autobús en la urbanización Cabeza Hermosa, en Alcalá de Guadaíra.",
    "El accidente ocurrió poco después de las 19.00 en la calle Cuchipanda.",
    "La víctima quedó atrapada en una zanja de difícil acceso y los bomberos tuvieron que intervenir para llegar hasta ella.",
    "No han trascendido la identidad de la víctima ni las circunstancias del atropello."
   ],
   "body": [
    "Un peatón murió en la tarde del lunes 16 de noviembre tras ser atropellado por un autobús en la urbanización Cabeza Hermosa, en Alcalá de Guadaíra. El accidente se produjo poco después de las 19.00 en la calle Cuchipanda, y la víctima quedó atrapada en una zanja de difícil acceso, según la información facilitada por los servicios de emergencias.",
    "Ante la gravedad del aviso, la sala coordinadora de emergencias activó un dispositivo en el que participaron agentes de Tráfico de la Guardia Civil, la Policía Local, el Centro de Emergencias Sanitarias 061 y los bomberos. La intervención de estos últimos fue necesaria para acceder a la zona en la que se encontraba la persona atropellada.",
    "Fuentes de los bomberos confirmaron que la víctima había fallecido en el mismo lugar del accidente.",
    "## Sin datos sobre las causas",
    "Por el momento no han trascendido la identidad ni la edad de la víctima, ni tampoco detalles sobre cómo se produjo el atropello ni sobre el autobús implicado. La investigación deberá esclarecer las causas del accidente.",
    "El Panadero ampliará esta información cuando las autoridades faciliten nuevos datos sobre las circunstancias del accidente."
   ],
   "seo": [
    "atropello-mortal-autobus-cabeza-hermosa-alcala",
    "Muere un peatón atropellado por un autobús en Alcalá",
    "Un peatón muere atropellado por un autobús en la urbanización Cabeza Hermosa de Alcalá de Guadaíra; quedó atrapado en una zanja de difícil acceso.",
    [
     "Cabeza Hermosa",
     "atropello",
     "Guardia Civil de Tráfico",
     "Policía Local de Alcalá",
     "Emergencias 112",
     "bomberos"
    ]
   ]
  },
  {
   "id": "jornada-infancia-xii-paz-y-bien-20-noviembre",
   "sec": "alcala",
   "kicker": "Infancia",
   "iso": "2026-11-17",
   "hora": "22:27",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=r6oOtDHZnHU",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "La XII Jornada por la Infancia reúne el viernes 20 a cientos de escolares en el Polideportivo Distrito Sur",
   "sub": "La Asociación Paz y Bien organiza la cita con el Ayuntamiento bajo el lema «Ninguna historia crece sola, necesita una red de apoyos»",
   "caption": "Presentación del cartel de la XII Jornada por la Infancia de la Asociación Paz y Bien.",
   "foto": "jornada-infancia-xii-paz-y-bien-20-noviembre-tv.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "La Asociación Paz y Bien celebra el viernes 20 de noviembre la XII Jornada por la Infancia en el Polideportivo Distrito Sur, de 9.30 a 13.30.",
    "El lema de este año es «Ninguna historia crece sola, necesita una red de apoyos».",
    "El Ayuntamiento habla de más de 350 menores participantes; la organización cifró en más de 250 los escolares de cinco centros educativos.",
    "La jornada coincide con el Día Mundial de los Derechos de la Infancia."
   ],
   "body": [
    "La Asociación Paz y Bien celebrará el viernes 20 de noviembre la XII Jornada por la Infancia de Alcalá de Guadaíra, una cita con talleres, actividades culturales y deporte en el Polideportivo Distrito Sur, de 9.30 a 13.30. La jornada coincide con el Día Mundial de los Derechos de la Infancia y este año lleva por lema «Ninguna historia crece sola, necesita una red de apoyos».",
    "La organizan Paz y Bien y el Ayuntamiento con la colaboración de la Fundación Azvi. Se presentó este martes 17 de noviembre en el Complejo Social San Buenaventura, la instalación de la asociación en Alcalá, con el presidente de Paz y Bien, Israel Montes; la delegada municipal de Servicios Sociales, Rocío Bastida, y la directora de la Fundación Azvi, Pilar Kraan.",
    "## Cuántos niños participan",
    "Las cifras de participación no coinciden. El Ayuntamiento ha informado en sus redes de que tomarán parte «más de 350 menores». Desde la organización, en cambio, se habló en la presentación de «más de 250 escolares» de cinco centros educativos del municipio, cuyo compromiso calificaron de «fundamental» para la jornada.",
    "Los participantes irán pasando por distintas actividades en las que se trabajarán aspectos que la entidad considera claves en esa red de apoyo: la protección, la identidad, el crecimiento, la familia, la seguridad y los sueños propios. Paz y Bien quiere poner el acento en el acompañamiento del entorno para que los niños y adolescentes crezcan «en condiciones de igualdad».",
    "## Una cita con doce ediciones",
    "La jornada forma parte de las acciones de sensibilización y defensa de los derechos de la infancia que impulsa Paz y Bien, entidad que trabaja con niños y adolescentes en situación de protección. En la presentación, sus responsables recordaron la frase del pedagogo José Antonio Marina según la cual «para educar a un niño hace falta la tribu entera».",
    "La asociación es también una de las entidades que participan en <a href='#mesa-capacidades-diez-anos-gala'>la Mesa de las Capacidades</a>, que este mes ha cumplido diez años de trabajo por la inclusión en Alcalá.",
    "<span class='howto'><b>XII Jornada por la Infancia.</b> Viernes 20 de noviembre, de 9.30 a 13.30. Polideportivo Distrito Sur. Organizan: Asociación Paz y Bien y Ayuntamiento de Alcalá de Guadaíra, con la Fundación Azvi. Dirigida a escolares de centros educativos del municipio.</span>"
   ],
   "seo": [
    "jornada-infancia-paz-y-bien-alcala-2026",
    "XII Jornada por la Infancia en Alcalá el viernes 20",
    "Paz y Bien y el Ayuntamiento celebran el 20 de noviembre la XII Jornada por la Infancia en el Polideportivo Distrito Sur de Alcalá con escolares.",
    [
     "Asociación Paz y Bien",
     "Jornada por la Infancia",
     "Polideportivo Distrito Sur",
     "Fundación Azvi",
     "derechos de la infancia",
     "Rocío Bastida"
    ]
   ]
  },
  {
   "id": "arbolado-colegios-115-arboles-16-centros",
   "sec": "alcala",
   "kicker": "Medio ambiente",
   "iso": "2026-11-17",
   "hora": "22:27",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=vfa9QI5-D1o",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "El Ayuntamiento plantará 115 árboles en 16 colegios públicos para dar sombra a los patios",
   "sub": "El proyecto, de 39.800 euros como máximo y en licitación, prevé almeces, moreras, jacarandas y algarrobos, y llega en plena polémica por las talas en el entorno del Castillo",
   "caption": "Presentación del proyecto de plantación de árboles en los centros escolares.",
   "foto": "arbolado-colegios-presentacion-tv.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "La Delegación de Medio Ambiente de Alcalá de Guadaíra plantará 115 árboles en 16 colegios públicos de la ciudad.",
    "El proyecto tiene un presupuesto máximo de 39.800 euros, está en licitación y se ejecutará en tres meses, con la previsión de terminar en marzo.",
    "El colegio Antonio Machado recibirá 20 árboles, y Antonio Rodríguez Almodóvar, Oromana y Cervantes, 10 cada uno.",
    "Vox denunció esta semana la tala de árboles en el entorno del Castillo y pide reponerlos con ejemplares de mayor porte."
   ],
   "body": [
    "El Ayuntamiento de Alcalá de Guadaíra plantará 115 árboles en 16 colegios públicos de la ciudad para dar sombra a sus patios, con un presupuesto máximo de 39.800 euros. El proyecto de la Delegación de Medio Ambiente, anunciado el martes 17 de noviembre, está en licitación y tendrá un plazo de ejecución de tres meses una vez formalizado el contrato.",
    "El gobierno municipal explicó a El Panadero que la previsión es que todos los colegios tengan los árboles plantados en primavera, hacia marzo. La plantación repone ejemplares perdidos, algunos por las danas de los últimos inviernos y otros que habían cumplido su ciclo, ocupa alcorques vacíos y crea nuevas zonas de sombra, sobre todo en los espacios de Infantil. Según el Ayuntamiento, el proyecto responde a las necesidades que plantearon los propios directores de los centros.",
    "## Colegios y especies",
    "El colegio Antonio Machado recibirá 20 árboles, y los centros Antonio Rodríguez Almodóvar, Oromana y Cervantes, 10 cada uno; el resto se repartirá entre otros 12 colegios. Se plantarán 63 almeces, 43 moreras sin fruto, seis jacarandas y tres algarrobos. Los trabajos incluyen la preparación del terreno, la plantación, los tutores y el primer riego. La actuación se suma al plan Alcalá + Verde, que prevé plantar más de 5.000 árboles entre 2024 y 2027 y que, según el Ayuntamiento, lleva ya 4.300.",
    "## En plena polémica por las talas",
    "El anuncio llega en medio de la controversia por la retirada de árboles en el entorno del Castillo y del santuario de la Virgen del Águila. Vox ha denunciado <a href='#vox-tala-arboles-castillo-ayuntamiento-88-ejemplares'>la tala de ejemplares en esa zona</a> y su portavoz municipal, Pedro Navarro, responsabiliza a la alcaldesa, Ana Isabel Jiménez, y a la delegada de Medio Ambiente, Luisa Campos.",
    "En declaraciones a El Panadero, Navarro sostuvo que en el lugar «faltan 15 árboles sanos» y que, según le han trasladado los vecinos, en todo el entorno se han cortado 35. También criticó el estado de los naranjos de la plaza del Cabildo y de las palmeras de la plazuela y de la plaza del Duque durante las obras. Vox reclama que el Ayuntamiento haga público el inventario técnico que justifica las talas y que reponga los árboles con ejemplares de mayor porte, porque considera que los jóvenes no compensan la pérdida.",
    "Según los datos que facilitó el Ayuntamiento cuando Vox presentó su denuncia, en esa zona se han retirado 18 árboles en distintos momentos, la mayoría por roturas o caídas causadas por fenómenos meteorológicos; el inventario municipal cuenta hoy 88 árboles en el entorno, 40 de ellos plantados en los últimos años, y el gobierno local prevé un proyecto de revegetación cuando terminen los trabajos pendientes.",
    "<span class='howto'><b>Plantación en colegios.</b> 115 árboles en 16 colegios públicos de Alcalá de Guadaíra. Presupuesto máximo: 39.800 euros. Estado: en licitación. Plazo: tres meses desde la formalización; previsión, marzo de 2027. Especies: almez, morera sin fruto, jacaranda y algarrobo.</span>"
   ],
   "seo": [
    "arboles-colegios-publicos-alcala-115",
    "Alcalá plantará 115 árboles en 16 colegios públicos",
    "El Ayuntamiento de Alcalá de Guadaíra plantará 115 árboles en 16 colegios públicos para dar sombra a los patios, en plena polémica por las talas.",
    [
     "arbolado",
     "colegios públicos",
     "Delegación de Medio Ambiente",
     "Luisa Campos",
     "Vox Alcalá",
     "patios escolares"
    ]
   ],
   "actualizada": "2026-11-18T22:28"
  },
  {
   "id": "paseo-matematico-al-andalus-dia-bandera-alba-molina",
   "sec": "cultura",
   "kicker": "Día de la Bandera",
   "iso": "2026-11-17",
   "hora": "22:27",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=r6oOtDHZnHU",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "La Casa de la Cultura abre «Paseo matemático al-Ándalus» y Alba Molina cerrará el Día de la Bandera",
   "sub": "La exposición de la Fundación Descubre podrá verse hasta el 8 de diciembre; el concierto del 4 de diciembre en el Auditorio tiene entradas a 5 euros",
   "caption": "Paneles de la exposición sobre las matemáticas del legado andalusí.",
   "foto": "paseo-matematico-al-andalus-tv.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "La Casa de la Cultura de Alcalá de Guadaíra acoge desde el lunes 16 de noviembre hasta el 8 de diciembre la exposición «Paseo matemático al-Ándalus».",
    "La muestra, de la Fundación Descubre y la Junta de Andalucía, tiene 24 paneles sobre la ciencia en la arquitectura andalusí.",
    "Alba Molina dará un concierto el viernes 4 de diciembre en el Auditorio Riberas del Guadaíra, con entradas a 5 euros.",
    "El programa incluye el documental «Ellas en la ciudad» el 3 de diciembre y la ruta de Blas Infante el 5 de diciembre."
   ],
   "body": [
    "La Casa de la Cultura de Alcalá de Guadaíra acoge desde el lunes 16 de noviembre la exposición itinerante «Paseo matemático al-Ándalus», un proyecto de la Fundación Descubre y la Junta de Andalucía que explica la arquitectura monumental andalusí desde la ciencia. Es el primer acto de la programación municipal por el Día de la Bandera de Andalucía, que culminará el 4 de diciembre con un concierto de Alba Molina.",
    "La muestra puede visitarse hasta el 8 de diciembre en el salón Talavera y en el patio de la Casa de la Cultura. Está formada por 24 paneles que recorren edificios como el Alcázar de Sevilla, la Mezquita de Córdoba y la Alhambra de Granada para explicar conceptos como la simetría, la proporción, la jerarquía y el orden.",
    "La exposición analiza también las influencias entre el arte andalusí y el mudéjar cristiano, y cómo se transmitieron formas, técnicas constructivas y motivos decorativos a lo largo del tiempo. La Fundación Descubre es una entidad sin ánimo de lucro promovida por la Junta de Andalucía que trabaja desde 2010 para acercar la ciencia a la comunidad educativa y a la ciudadanía.",
    "## Documental, concierto y ruta",
    "El programa municipal sigue el jueves 3 de diciembre, a las 18.00, con la proyección en la Casa de la Cultura del documental «Ellas en la ciudad», dirigido por la arquitecta y urbanista sevillana Reyes Gallego. La película cuenta la historia de mujeres que lucharon desde los barrios populares de Sevilla por servicios como colegios, institutos, centros de salud o parques.",
    "El viernes 4 de diciembre, Día de la Bandera, el Auditorio Riberas del Guadaíra acogerá a partir de las 20.30 la entrega de los reconocimientos de la jornada y, a continuación, el concierto de Alba Molina, acompañada por el músico alcalareño Álvaro Gandul. Las entradas cuestan 5 euros y están a la venta en el portal de entradas del Ayuntamiento.",
    "La programación terminará el sábado 5 de diciembre, a las 11.00, con la ruta de Blas Infante por las calles de Alcalá. La ciudad se ha sumado este año a esta ruta turística, que reúne a una decena de municipios vinculados con la figura de Blas Infante o con la construcción política y cultural de la autonomía andaluza. Las reservas se hacen en el portal municipal.",
    "La fecha recuerda las manifestaciones del 4 de diciembre de 1977, cuando cientos de miles de andaluces salieron a la calle para reclamar la autonomía.",
    "<span class='howto'><b>Programa del Día de la Bandera en Alcalá.</b> Exposición «Paseo matemático al-Ándalus»: Casa de la Cultura, del 16 de noviembre al 8 de diciembre. Documental «Ellas en la ciudad»: jueves 3 de diciembre, 18.00, Casa de la Cultura. Reconocimientos y concierto de Alba Molina con Álvaro Gandul: viernes 4 de diciembre, 20.30, Auditorio Riberas del Guadaíra; 5 euros. Ruta de Blas Infante: sábado 5 de diciembre, 11.00; reserva en el portal municipal.</span>"
   ],
   "seo": [
    "paseo-matematico-al-andalus-alba-molina-alcala",
    "Alcalá: Paseo matemático al-Ándalus y Alba Molina",
    "La Casa de la Cultura de Alcalá acoge hasta el 8 de diciembre «Paseo matemático al-Ándalus» y Alba Molina actuará el 4 por el Día de la Bandera.",
    [
     "Día de la Bandera de Andalucía",
     "Fundación Descubre",
     "Casa de la Cultura de Alcalá",
     "Alba Molina",
     "Álvaro Gandul",
     "Blas Infante",
     "Auditorio Riberas del Guadaíra"
    ]
   ]
  },
  {
   "id": "jornadas-diabetes-federacion-al-guadaira-19-noviembre",
   "sec": "alcala",
   "kicker": "Salud",
   "iso": "2026-11-17",
   "hora": "22:27",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=r6oOtDHZnHU",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "Las jornadas sobre diabetes en los barrios terminan el jueves 19 en el Centro Cívico Silos-Zacatín",
   "sub": "El Centro de Salud Don Paulino García Donas y la Federación de Asociaciones de Vecinos Al-Guadaíra acercan a los vecinos consejos de prevención y autocuidado",
   "caption": "Profesionales sanitarias atienden a MiGuadaíraTV en la presentación de las jornadas sobre diabetes en los barrios.",
   "foto": "jornadas-diabetes-federacion-al-guadaira-19-novi-tv.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "Las jornadas sobre diabetes que se celebran en noviembre en Alcalá de Guadaíra terminan el jueves 19 a las 9.30 en el Centro Cívico Silos-Zacatín.",
    "Las organizan el Área de Gestión Sanitaria Sur de Sevilla y el Centro de Salud Don Paulino García Donas, con la Federación Local de Asociaciones de Vecinos Al-Guadaíra y el Ayuntamiento.",
    "Ya se han celebrado sesiones los días 9, 12 y 16 de noviembre.",
    "Están abiertas a personas con diabetes, a sus familiares y a cualquier vecino interesado."
   ],
   "body": [
    "Las jornadas sobre diabetes que se celebran este mes en los barrios de Alcalá de Guadaíra terminan el jueves 19 de noviembre con una última sesión a las 9.30 en el Centro Cívico Silos-Zacatín, sede de la Federación Local de Asociaciones de Vecinos Al-Guadaíra. El objetivo es acercar a los vecinos información sobre la prevención, el diagnóstico precoz y el control de la enfermedad.",
    "La iniciativa la organizan el Área de Gestión Sanitaria Sur de Sevilla y el Centro de Salud Don Paulino García Donas, con la colaboración de la Federación Al-Guadaíra y del Ayuntamiento. Antes de la sesión de cierre se celebraron encuentros los días 9, 12 y 16 de noviembre, en torno al Día Mundial de la Diabetes, que fue el sábado 14.",
    "## Autocuidado y hábitos saludables",
    "En las sesiones, los profesionales sanitarios resuelven dudas y dan pautas para mejorar la alimentación, incorporar hábitos saludables y entender la importancia del control de la enfermedad. La diabetes es una enfermedad crónica que afecta a la regulación de la glucosa en la sangre y exige un seguimiento continuado para evitar complicaciones.",
    "Uno de los sanitarios participantes explicó a El Panadero que la enfermedad afecta a «uno de cada ocho pacientes» y que en la consulta conviven pacientes «volcados en su autocuidado» con otros que lo están menos. Por eso, señaló, las sesiones intentan acercar esos conocimientos también a quienes acaban de recibir el diagnóstico, para que aprendan a cuidarse, que considera «una de las partes más importantes» del tratamiento. La atención primaria, con sus equipos de médicos y enfermeros, es la que hace el seguimiento habitual de estos pacientes.",
    "## Una asociación por reactivar",
    "Entre los asistentes también hay quien plantea que la experiencia no se quede aquí. Uno de los participantes recordó a El Panadero que Alcalá tiene una asociación de personas con diabetes que lleva tiempo sin actividad y expresó su intención de reactivarla, con el apoyo de los profesionales sanitarios, y de que haya nuevas sesiones en el futuro.",
    "Las jornadas están abiertas tanto a personas con diabetes como a sus familiares y a cualquier vecino que quiera conocer mejor la enfermedad y sus factores de riesgo.",
    "<span class='howto'><b>Última jornada sobre diabetes.</b> Jueves 19 de noviembre, 9.30. Centro Cívico Silos-Zacatín (sede de la Federación de Asociaciones de Vecinos Al-Guadaíra). Abierta a pacientes, familiares y vecinos.</span>"
   ],
   "seo": [
    "jornadas-diabetes-alcala-silos-zacatin",
    "Jornadas sobre diabetes en Alcalá: cierre el jueves 19",
    "La última jornada sobre diabetes para vecinos de Alcalá de Guadaíra será el jueves 19 de noviembre a las 9.30 en el Centro Cívico Silos-Zacatín.",
    [
     "diabetes",
     "Centro de Salud Don Paulino García Donas",
     "Federación Al-Guadaíra",
     "Área de Gestión Sanitaria Sur de Sevilla",
     "Centro Cívico Silos-Zacatín",
     "salud"
    ]
   ]
  },
  {
   "id": "amargura-exposicion-cristo-desamparados-18-noviembre",
   "sec": "hermandades",
   "kicker": "Patrimonio",
   "iso": "2026-11-17",
   "hora": "22:27",
   "src": "Hermandad de la Amargura (Facebook)",
   "fuente_url": "https://www.facebook.com/1491046389785408/posts/1492289582994422",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "El lienzo restaurado del Cristo de los Desamparados se expone en el Museo de la Ciudad hasta el domingo 22",
   "sub": "Las pinturas restauradas del Cristo de los Desamparados y del Santo Cristo de Burgos se pueden ver en el Museo de la Ciudad hasta el domingo 22 de noviembre",
   "caption": "Una sala de exposiciones del Museo de Alcalá de Guadaíra, donde estaba prevista la presentación aplazada, en una imagen de archivo.",
   "foto": "museo-tv.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "El acto, aplazado a finales de octubre por el luto oficial tras el accidente de Urda, forma parte del Ciclo de Conservación Preventiva del Consejo de Hermandades.",
    "La pintura pertenece al patrimonio de la Hermandad de la Amargura.",
    "El Consejo de Hermandades precisó que la exposición incluye también el «Santo Cristo de Burgos» y que la conferencia, a las 20.00, sería en el Museo de la Ciudad.",
    "Las dos pinturas restauradas se exponen en la sala de arte religioso del Museo de la Ciudad hasta el domingo 22 de noviembre."
   ],
   "body": [
    "La Hermandad de la Amargura de Alcalá de Guadaíra anunció que el miércoles 18 de noviembre, a las 19.30, se inauguraría la exposición y se celebraría la conferencia dedicada, entre otras obras, al lienzo restaurado del Santísimo Cristo de los Desamparados, una pintura de su patrimonio. Lo ha comunicado la hermandad en su perfil de Facebook este martes 17.",
    "La presentación se celebró finalmente el miércoles 18 en el Museo de la Ciudad, y las dos pinturas pueden visitarse en su sala de arte religioso hasta el domingo 22 de noviembre. El conservador Alejandro Redondo explicó a El Panadero que la tabla del Cristo de los Desamparados, procedente del antiguo cementerio de San Rafael y colocada después en la fachada de la parroquia de San Sebastián, exigió un trabajo «bastante meticuloso» sobre todo en el soporte, muy alterado. La hermandad la recuperó y la guarda desde hace unos años. Del Santo Cristo de Burgos, cubierto casi por completo de repintes y capas de barniz, destacó que la limpieza ha devuelto detalles como la llaga del pecho y la definición del rostro.",
    "El acto forma parte del Ciclo de Conservación Preventiva del Patrimonio que organiza el Consejo General de Hermandades y Cofradías de Alcalá, y llega después de su aplazamiento a finales de octubre.",
    "El Consejo General de Hermandades y Cofradías completó el miércoles 18 en su perfil de Facebook los detalles del acto: a las 19.30 se inauguraba la exposición de la restauración de las pinturas «Santo Cristo de Burgos» y «Cristo de los Desamparados», y a las 20.00, en el Museo de la Ciudad, el vicepresidente del Consejo y conservador de obras de arte Alejandro Redondo y su equipo ofrecían una conferencia sobre el proceso de intervención.",
    "## Aplazado por el luto",
    "La presentación estaba prevista para el jueves 29 de octubre en el Museo de la Ciudad, pero el Consejo la suspendió por los tres días de luto oficial decretado tras el accidente ferroviario de Urda (Toledo). Entonces, el acto incluía la exposición de dos pinturas restauradas, el «Cristo de los Desamparados» de la Amargura y el «Santo Cristo de Burgos» de la parroquia de San Sebastián, y una conferencia sobre su intervención.",
    "Esa conferencia iba a correr a cargo del conservador de obras de arte Alejandro Redondo, vicepresidente del Consejo y autor de la restauración, y de su equipo: Victoria Fernández Espejo, José Ángel del Valle Serrano y el historiador del arte Enrique Ruiz Portillo.",
    "## Un ciclo sobre cómo cuidar el patrimonio",
    "El ciclo, que organizan el Consejo de Hermandades y el Ayuntamiento, busca que las cofradías aprendan a conservar sus bienes antes de tener que restaurarlos. En una de sus sesiones de octubre, el restaurador Pedro Manzano pidió a las hermandades de Alcalá cuidar cómo manipulan su patrimonio. Redondo, por su parte, defendió entonces que cada hermandad tenga un responsable de conservación preventiva.",
    "La Amargura vive además un año de proyectos patrimoniales: prepara para la próxima Cuaresma la primera fase de su nuevo retablo.",
    "<span class='howto'><b>Presentación de las pinturas restauradas del Cristo de los Desamparados y del Santo Cristo de Burgos.</b> Miércoles 18 de noviembre. Inauguración de la exposición, 19.30; conferencia de Alejandro Redondo y su equipo, 20.00, en el Museo de la Ciudad de Alcalá de Guadaíra. Ciclo de Conservación Preventiva del Consejo General de Hermandades y Cofradías.</span>"
   ],
   "seo": [
    "cristo-desamparados-lienzo-restaurado-amargura-alcala",
    "Lienzo restaurado del Cristo de los Desamparados, el 18",
    "La Hermandad de la Amargura presenta el miércoles 18 en Alcalá el lienzo restaurado del Cristo de los Desamparados, aplazado por el luto de Urda.",
    [
     "Hermandad de la Amargura",
     "Cristo de los Desamparados",
     "Consejo de Hermandades de Alcalá",
     "conservación preventiva",
     "Alejandro Redondo",
     "restauración"
    ]
   ],
   "actualizada": "2026-11-19T22:34"
  },
  {
   "id": "cautivo-triduo-cristo-rey-19-22-noviembre",
   "sec": "hermandades",
   "kicker": "Cultos",
   "iso": "2026-11-17",
   "hora": "22:27",
   "src": "Hermandad Servita de Jesús Cautivo (Facebook)",
   "fuente_url": "https://www.facebook.com/1160162549992960/posts/1161589559850259",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "El Cautivo presidirá el altar mayor de San Sebastián en el triduo de Cristo Rey, del 19 al 22 de noviembre",
   "sub": "La Hermandad Servita celebra sus primeros cultos con la nueva junta de gobierno de José David Cobos; la función del domingo será a las 11.00",
   "caption": "Cartel de los cultos de Cristo Rey de la Hermandad Servita, con Nuestro Padre Jesús Cautivo y Rescatado.",
   "foto": "cautivo-triduo-cristo-rey-19-22-noviembre-cartel-of.jpg",
   "fotocredito": "Facebook de la Hermandad Servita de Jesús Cautivo",
   "claves": [
    "La Hermandad Servita de Jesús Cautivo celebra los días 19, 20 y 21 de noviembre, a las 20.00, un triduo por la festividad de Cristo Rey del Universo.",
    "Nuestro Padre Jesús Cautivo y Rescatado presidirá el altar mayor de la parroquia de San Sebastián.",
    "La función solemne será el domingo 22 de noviembre a las 11.00, con el Coro de Nuestra Señora del Dulce Nombre de María.",
    "Son los primeros cultos tras la toma de posesión, el 14 de noviembre, de la junta de gobierno de José David Cobos."
   ],
   "body": [
    "La Hermandad Servita de Jesús Cautivo de Alcalá de Guadaíra celebrará los días 19, 20 y 21 de noviembre, a las 20.00, un solemne triduo con motivo de la festividad de Cristo Rey del Universo, en el que Nuestro Padre Jesús Cautivo y Rescatado presidirá el altar mayor de la parroquia de San Sebastián. Lo ha anunciado la hermandad en su perfil de Facebook.",
    "Los cultos terminarán el domingo 22 de noviembre, a las 11.00, con la función solemne en honor a Cristo Rey, presidida por la misma imagen. La música correrá a cargo del Coro de Nuestra Señora del Dulce Nombre de María. La hermandad invita a sus hermanos y a los fieles a participar.",
    "## Primeros cultos de la nueva junta",
    "Será el primer gran culto de la hermandad tras el relevo en su gobierno. El sábado 14 de noviembre tomó posesión, tras la misa de las 20.00 en su capilla, la nueva junta de gobierno encabezada por el hermano mayor José David Cobos Martínez, en un acto al que asistió el párroco y director espiritual, Álvaro Montilla González.",
    "Cobos ganó el cabildo de elecciones del 25 de octubre frente a la candidatura de Juan Carlos Navarro, lo que supone una renovación completa de la junta, como contó este periódico al informar de <a href='#cautivo-soberano-poder-toma-posesion-juntas'>las tomas de posesión del Cautivo y del Soberano Poder</a>. La hermandad ha agradecido la presencia en el acto del vicepresidente del Consejo General de Hermandades y Cofradías, Alejandro Redondo.",
    "La Hermandad Servita da culto a Nuestro Padre Jesús Cautivo y Rescatado, María Santísima de los Dolores y Nuestra Señora de la Esperanza, y hace estación de penitencia el Miércoles Santo, que en 2027 será el 24 de marzo.",
    "<span class='howto'><b>Cultos de Cristo Rey del Universo.</b> Triduo: 19, 20 y 21 de noviembre, 20.00. Función solemne: domingo 22 de noviembre, 11.00. Parroquia de San Sebastián, Alcalá de Guadaíra. Música: Coro de Nuestra Señora del Dulce Nombre de María.</span>"
   ],
   "seo": [
    "cautivo-triduo-cristo-rey-san-sebastian-alcala",
    "El Cautivo, en el triduo de Cristo Rey de San Sebastián",
    "La Hermandad Servita de Jesús Cautivo de Alcalá celebra del 19 al 22 de noviembre el triduo y la función de Cristo Rey en la parroquia de San Sebastián.",
    [
     "Hermandad del Cautivo",
     "Jesús Cautivo y Rescatado",
     "parroquia de San Sebastián",
     "Cristo Rey",
     "José David Cobos",
     "cultos"
    ]
   ],
   "encuadre": "contain"
  },
  {
   "id": "tenis-oromana-subcampeonas-andalucia-dobles-sub13",
   "sec": "deportes",
   "kicker": "Tenis",
   "iso": "2026-11-17",
   "hora": "22:27",
   "src": "Alcalá+Deporte",
   "fuente_url": "https://www.alcalamasdeporte.com/noticias/8438/irene-torres-y-claudia-gavira-subcampeonas-de-andalucia-de-dobles-sub-13",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "Irene Torres y Claudia Gavira, del Club de Tenis Oromana, subcampeonas de Andalucía de dobles sub-13",
   "sub": "Las dos jugadoras alcalareñas llegaron a la final del Campeonato de Andalucía disputado en Córdoba",
   "caption": "Irene Torres y Claudia Gavira, del Club de Tenis Oromana, en el Campeonato de Andalucía.",
   "foto": "tenis-oromana-subcampeonas-andalucia-dobles-sub1-of.jpg",
   "fotocredito": "Alcalá+Deporte",
   "claves": [
    "Irene Torres Gómez y Claudia Gavira Pecino, del Club de Tenis Oromana, son subcampeonas de Andalucía de dobles en la categoría sub-13.",
    "El campeonato se disputó en Córdoba.",
    "El club alcalareño acoge esta semana el XVI Senior International Champion MT200."
   ],
   "body": [
    "Las tenistas Irene Torres Gómez y Claudia Gavira Pecino, jugadoras del Club de Tenis Oromana de Alcalá de Guadaíra, se han proclamado subcampeonas de Andalucía de dobles en la categoría sub-13, en el campeonato autonómico disputado en Córdoba. Lo ha informado Alcalá+Deporte, el portal deportivo del Ayuntamiento, este martes 17 de noviembre.",
    "La pareja alcalareña alcanzó la final del torneo y se hizo con el segundo puesto de Andalucía en su categoría. El portal municipal destaca el resultado como un reconocimiento al trabajo de cantera que desarrolla el club de Oromana.",
    "## Una semana intensa en Oromana",
    "El éxito llega en una semana de mucha actividad para el Club de Tenis Oromana, que acoge del 16 al 21 de noviembre el XVI Senior International Champion MT200, una prueba del circuito internacional de veteranos de la Federación Internacional de Tenis (ITF).",
    "El club dedicó además la jornada de menores del XXII Torneo Ciudad de Alcalá a la Cabalgata de Reyes Magos, según ha agradecido la propia Cabalgata en su perfil de Facebook.",
    "El tenis de base suma así otro resultado a una temporada de buenos datos para el deporte femenino alcalareño, después de que <a href='#cp-aguila-femenino-campeon-espana-petanca-2026'>el equipo femenino del C.P. Águila se proclamara campeón de España de petanca</a> y de que <a href='#milu-luchas-olimpicas-subcampeon-liga-iberdrola-2026'>el Club de Luchas Olímpicas Milu cerrara la temporada como subcampeón de la Liga Iberdrola</a>."
   ],
   "seo": [
    "tenis-oromana-subcampeonas-andalucia-dobles-sub13",
    "Tenis Oromana: subcampeonas de Andalucía sub-13 de dobles",
    "Irene Torres y Claudia Gavira, del Club de Tenis Oromana de Alcalá de Guadaíra, logran el subcampeonato de Andalucía de dobles sub-13 en Córdoba.",
    [
     "Club de Tenis Oromana",
     "tenis",
     "Campeonato de Andalucía",
     "sub-13",
     "deporte femenino",
     "Alcalá+Deporte"
    ]
   ],
   "encuadre": "contain"
  },
  {
   "id": "medina-de-haro-mobiliario-equipamiento-adjudicado",
   "sec": "alcala",
   "kicker": "Equipamientos",
   "iso": "2026-11-17",
   "hora": "07:30",
   "src": "El Panadero",
   "fuente_url": "https://www.youtube.com/watch?v=NopNuWU4Rvw",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "El Ayuntamiento adjudica el mobiliario del Centro Cívico Medina de Haro, último trámite antes de abrirlo",
   "sub": "El suministro, adjudicado por algo más de 67.000 euros, completa un proyecto de casi dos millones cofinanciado con fondos Next Generation; el gobierno municipal no ha dado todavía fecha de apertura",
   "caption": "Responsables municipales revisan la documentación del equipamiento.",
   "foto": "medina-de-haro-mobiliario-of.jpg",
   "fotocredito": "Ayuntamiento de Alcalá de Guadaíra",
   "claves": [
    "El Ayuntamiento de Alcalá de Guadaíra ha adjudicado el mobiliario y el equipamiento del nuevo Centro Cívico Medina de Haro, en el Distrito Este.",
    "La Junta de Gobierno Local trató el equipamiento del centro en su sesión del viernes 13 de noviembre.",
    "El edificio, ya rehabilitado y recepcionado, tendrá uso administrativo y social dentro del plan municipal de descentralización de servicios.",
    "La adjudicación asciende a algo más de 67.000 euros, según el gobierno municipal, que no ha fijado todavía la fecha de apertura."
   ],
   "body": [
    "El Ayuntamiento de Alcalá de Guadaíra ha adjudicado el mobiliario y el equipamiento del nuevo Centro Cívico Medina de Haro, el equipamiento del Distrito Este que acaba de terminar sus obras de rehabilitación integral. Lo ha anunciado el propio Ayuntamiento en sus perfiles de Facebook e Instagram este lunes 16 de noviembre.",
    "Según la publicación municipal, estas dotaciones permitirán que los vecinos usen el edificio para trámites administrativos y actividades sociales. El Ayuntamiento enmarca el centro en lo que llama su proyecto de descentralización de servicios y convivencia ciudadana, que busca acercar la atención municipal a los barrios.",
    "El asunto pasó por la Junta de Gobierno Local del viernes 13 de noviembre. La alcaldesa, Ana Isabel Jiménez, incluyó en su resumen de esa sesión, publicado en su perfil de Instagram, el «equipamiento del nuevo Distrito Este, Centro Cívico Medina de Haro», junto a otros acuerdos como el servicio de comidas a domicilio y el mantenimiento del Centro Deportivo Distrito Sur.",
    "## El último paso para abrir",
    "El mobiliario era lo único que faltaba. A finales de octubre, el gobierno municipal explicó que el Centro Cívico Medina de Haro ya estaba recepcionado y que solo quedaba equiparlo para abrirlo, como recogió este periódico al repasar el calendario de las obras municipales.",
    "La portavoz del gobierno municipal precisó al dar cuenta de los acuerdos de la Junta de Gobierno Local que el suministro se ha adjudicado por algo más de 67.000 euros e incluye mobiliario para puestos de trabajo y aulas de formación, además de elementos de ajardinamiento para el interior y el exterior del edificio. Esta compra completa un proyecto global de casi dos millones de euros cofinanciado con fondos europeos Next Generation.",
    "Según explicó, el centro y la nueva Jefatura de la Policía Local abrirán «en breve», con atención a la ciudadanía, registro y espacios para formación y actividades, aunque el Ayuntamiento no ha fijado todavía la fecha de inauguración ni ha detallado las empresas adjudicatarias.",
    "## Un entorno en obras",
    "El centro cívico forma parte de una transformación más amplia de esta zona del Distrito Este. En el mismo entorno se construye la nueva Jefatura de la Policía Local, que el gobierno municipal prevé poner en servicio en el primer trimestre de 2027. La plaza junto al centro estrenó además una nueva área de juegos infantiles dentro del plan municipal de renovación de parques, el mismo que ahora llega a la barriada de La Paz.",
    "La Jefatura de Medina de Haro figura entre las inversiones que el gobierno municipal quiere terminar con el presupuesto de 2027, el último del mandato.",
    "<span class='howto'><b>Centro Cívico Medina de Haro.</b> Distrito Este de Alcalá de Guadaíra. Uso previsto: servicios administrativos y actividades sociales y vecinales. Fecha de apertura: pendiente de anunciar por el Ayuntamiento.</span>"
   ],
   "seo": [
    "centro-civico-medina-de-haro-mobiliario-adjudicado",
    "Centro Cívico Medina de Haro: adjudicado el mobiliario",
    "Alcalá de Guadaíra adjudica por algo más de 67.000 euros el mobiliario del Centro Cívico Medina de Haro, en el Distrito Este, aún sin fecha de apertura.",
    [
     "Centro Cívico Medina de Haro",
     "Distrito Este",
     "Ayuntamiento de Alcalá de Guadaíra",
     "Junta de Gobierno Local",
     "equipamientos municipales",
     "descentralización"
    ]
   ],
   "actualizada": "2026-11-17T22:27"
  },
  {
   "id": "adelante-andalucia-vivienda-protegida-solar-santa-lucia",
   "sec": "politica",
   "kicker": "Elecciones generales",
   "iso": "2026-11-17",
   "hora": "07:30",
   "src": "El Panadero",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "Adelante Andalucía pide medidas sobre vivienda ante el solar de Santa Lucía donde se proyectaron cien VPO",
   "sub": "Luis de los Santos, candidato al Congreso por Sevilla, acusa a PP y PSOE de no frenar la especulación inmobiliaria",
   "caption": "Representantes de Adelante Andalucía, en Alcalá de Guadaíra.",
   "foto": "adelante-andalucia-vivienda-santa-lucia-tv.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "Adelante Andalucía ha visitado en Alcalá de Guadaíra el solar vacío de la avenida de Santa Lucía, donde se proyectaron más de cien viviendas de protección oficial que nunca se construyeron.",
    "Su candidato al Congreso por Sevilla, Luis de los Santos, sostiene que ni el PP ni el PSOE han actuado contra la especulación inmobiliaria.",
    "La visita forma parte de la campaña de Adelante Andalucía para las elecciones generales del domingo 29 de noviembre."
   ],
   "body": [
    "Adelante Andalucía ha llevado su campaña de las elecciones generales del 29 de noviembre al solar vacío de la avenida de Santa Lucía, en Alcalá de Guadaíra, donde se proyectaron más de cien viviendas de protección oficial (VPO) que nunca se construyeron, para reclamar medidas contra la especulación.",
    "En la visita participaron Luis de los Santos, candidato de Adelante Andalucía al Congreso de los Diputados por la provincia de Sevilla, y la diputada de la formación Begoña Iza. Para el partido, el solar sin edificar es un ejemplo de la falta de respuestas al problema de la vivienda.",
    "## La posición del partido",
    "De los Santos sostuvo que ni el PP ni el PSOE han abordado de forma efectiva la especulación inmobiliaria. «No podemos permitir que tener una casa dependa de cuánto dinero tengas en el banco o de la ayuda de tu familia», afirmó el candidato.",
    "Iza centró su intervención en la emancipación de los jóvenes y en los vecinos que, según la formación, se ven obligados a plantearse dejar sus municipios por el precio del alquiler. Adelante Andalucía pide que el derecho a la vivienda sea efectivo y que figure entre las prioridades de las administraciones. La visita se enmarca en su campaña, que el partido presenta con el lema «Coraje y esperanza».",
    "La formación no ha precisado quién promovía las viviendas previstas en el solar ni en qué año se proyectaron.",
    "## Qué hace el Ayuntamiento",
    "El gobierno municipal tiene en marcha dos promociones públicas a través de la empresa VIVE Alcalá: las 84 viviendas de alquiler de la Cornisa del Zacatín, a 350 euros al mes, cuyo <a href='#zacatin-84-viviendas-alquiler-adjudicacion-31-diciembre'>proceso de adjudicación está abierto hasta el 31 de diciembre</a>, y las 107 viviendas protegidas en venta de la avenida Mar Mediterráneo, que se sortearán próximamente.",
    "Begoña Iza ya llevó a la agenda de la formación otro asunto alcalareño este mes, cuando <a href='#adelante-andalucia-tranvia-retraso-explicaciones'>pidió a la Junta una fecha definitiva para el tranvía</a>.",
    "<span class='howto'><b>Elecciones generales.</b> Domingo 29 de noviembre. Los integrantes de las mesas electorales de Alcalá se sortearon en el pleno del 30 de octubre.</span>"
   ],
   "seo": [
    "adelante-andalucia-vivienda-protegida-santa-lucia",
    "Adelante Andalucía pide vivienda en Alcalá ante el 29N",
    "Adelante Andalucía visita el solar de la avenida de Santa Lucía de Alcalá de Guadaíra, donde se proyectaron más de cien VPO, y pide frenar la especulación.",
    [
     "Adelante Andalucía",
     "Luis de los Santos",
     "Begoña Iza",
     "vivienda protegida",
     "avenida de Santa Lucía",
     "elecciones generales 2026"
    ]
   ]
  },
  {
   "id": "rocio-xliii-aniversario-pregonero-2027-nuevas-reglas",
   "sec": "hermandades",
   "kicker": "Rocío",
   "iso": "2026-11-17",
   "hora": "07:30",
   "src": "Hermandad del Rocío de Alcalá de Guadaíra (Facebook)",
   "fuente_url": "https://www.facebook.com/permalink.php?story_fbid=pfbid0tU9Y11kEHHUruWiZT3vSX9UwUBXcY6zA65BzNve7WMf2ejaYzr5DqvedrzsyNKsEl&id=61567806238125",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "La Hermandad del Rocío celebra su 43 aniversario el sábado 21 y proclamará al pregonero de 2027",
   "sub": "La hermandad, que acaba de aprobar sus nuevas Reglas en cabildo, homenajeará en la cena a los hermanos que cumplen 25 años",
   "caption": "Cartel de la cena del XLIII aniversario de la Hermandad del Rocío.",
   "foto": "rocio-xliii-aniversario-cena-cartel-of.jpg",
   "fotocredito": "Facebook de la Hermandad del Rocío de Alcalá de Guadaíra",
   "claves": [
    "La Hermandad del Rocío de Alcalá de Guadaíra celebra el sábado 21 de noviembre su XLIII aniversario con una misa a las 19.30 en la parroquia de San Agustín.",
    "En la cena posterior, a las 21.00 en el Salón de Celebraciones Zambra, se proclamará al pregonero de la hermandad para 2027 y se reconocerá a los hermanos con 25 años de pertenencia.",
    "El cabildo general extraordinario del 7 de noviembre aprobó por amplia mayoría las nuevas Reglas, que deberá sancionar el Arzobispado de Sevilla."
   ],
   "body": [
    "La Hermandad de Nuestra Señora del Rocío de Alcalá de Guadaíra celebra el sábado 21 de noviembre su XLIII aniversario con una misa en la parroquia de San Agustín, su sede, a las 19.30, y una cena en la que proclamará al pregonero de la hermandad para 2027. Lo ha anunciado la propia hermandad en su perfil de Facebook.",
    "La misa contará con la participación del coro de la hermandad y de su coro infantil. Después, a las 21.00, los hermanos están convocados a la tradicional cena de aniversario en el Salón de Celebraciones Zambra, para la que la hermandad ya ha difundido el menú.",
    "Durante la cena, según la corporación, se dará a conocer oficialmente quién pronunciará el pregón de la hermandad en 2027. También habrá un reconocimiento a los hermanos que cumplen 25 años de pertenencia. La hermandad no ha adelantado el nombre del pregonero.",
    "## Nuevas Reglas",
    "El aniversario llega dos semanas después de un cabildo importante para la vida interna de la hermandad. En el cabildo general extraordinario del sábado 7 de noviembre, celebrado en San Agustín, los hermanos aprobaron por amplia mayoría el proyecto de nuevas Reglas, según comunicó la corporación el domingo 15.",
    "El nuevo texto adapta el funcionamiento de la hermandad a las normas diocesanas vigentes de la Archidiócesis de Sevilla y al Código de Derecho Canónico. Según la hermandad, moderniza su organización interna e incorpora a los estatutos su título de Hospitalaria. El expediente se enviará a la Delegación Episcopal para los Asuntos Jurídicos de las Hermandades y Cofradías del Arzobispado de Sevilla, que debe darle la sanción definitiva para que entre en vigor.",
    "Ese mismo día 7, la hermandad tenía previsto celebrar su encuentro «Vivencias del camino», que había aplazado, como recogió este periódico en su agenda cofrade de principios de mes.",
    "<span class='howto'><b>XLIII aniversario de la Hermandad del Rocío.</b> Sábado 21 de noviembre. Misa: 19.30, parroquia de San Agustín, con el coro de la hermandad y el coro infantil. Cena de aniversario: 21.00, Salón de Celebraciones Zambra, con la proclamación del pregonero de 2027 y el reconocimiento a los hermanos con 25 años de antigüedad.</span>"
   ],
   "seo": [
    "hermandad-rocio-alcala-aniversario-pregonero-2027",
    "Rocío de Alcalá: 43 aniversario y pregonero de 2027",
    "La Hermandad del Rocío de Alcalá de Guadaíra celebra su XLIII aniversario el 21 de noviembre en San Agustín y proclamará en la cena al pregonero de 2027.",
    [
     "Hermandad del Rocío de Alcalá",
     "parroquia de San Agustín",
     "pregonero 2027",
     "Reglas",
     "Arzobispado de Sevilla",
     "aniversario"
    ]
   ],
   "encuadre": "contain"
  },
  {
   "id": "juan-rodriguez-oromana-entrena-primer-equipo-betis",
   "sec": "deportes",
   "kicker": "Fútbol",
   "iso": "2026-11-17",
   "hora": "07:30",
   "src": "Atlético Oromana (Facebook)",
   "fuente_url": "https://www.facebook.com/1836656725129079/posts/1837546255040126",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "Juan Rodríguez, del Atlético Oromana, entrena con el primer equipo del Betis a las órdenes de Pellegrini",
   "sub": "El delantero centro compite esta temporada entre el Juvenil de División de Honor y el Betis C",
   "caption": "Juan Rodríguez, en una imagen difundida por el Atlético Oromana.",
   "foto": "juan-rodriguez-oromana-of.jpg",
   "fotocredito": "Facebook del Atlético Oromana",
   "claves": [
    "El delantero Juan Rodríguez, al que el Atlético Oromana presenta como «uno de los nuestros», ha entrenado con el primer equipo del Real Betis a las órdenes de Manuel Pellegrini.",
    "Esta temporada compite entre el Juvenil de División de Honor y el Betis C.",
    "El mismo lunes, la Hermandad del Soberano Poder recibió en su capilla a Jesús Rodríguez Caraballo, jugador del Como 1907, a su hermano Juan Rodríguez y a Miguel Cuevas, ambos de la cantera bética."
   ],
   "body": [
    "El futbolista Juan Rodríguez, delantero centro al que el Atlético Oromana de Alcalá de Guadaíra presenta como «uno de los nuestros», ha entrenado con el primer equipo del Real Betis Balompié a las órdenes de Manuel Pellegrini. Lo ha contado el club alcalareño en su perfil de Facebook la noche del lunes 16 de noviembre.",
    "Según el Atlético Oromana, Juan Rodríguez compite esta temporada entre el Juvenil de División de Honor y el Betis C, dos de los escalones de la cantera verdiblanca. El club le ha felicitado por la oportunidad de participar en una sesión del primer equipo y le anima a «seguir trabajando y disfrutando de cada oportunidad».",
    "## Visita al Soberano Poder",
    "El nombre de Juan Rodríguez apareció ese mismo lunes en otra publicación alcalareña. La Hermandad del Soberano Poder, del barrio de Pablo VI, contó en sus redes sociales que había recibido por la mañana en su capilla a Jesús Rodríguez Caraballo, hermano de la corporación y jugador del Como 1907 italiano, acompañado de su hermano Juan Rodríguez y de Miguel Cuevas, a los que describió como futbolistas de la cantera del Real Betis.",
    "La hermandad agradeció a los tres la visita a Nuestro Padre Jesús del Soberano Poder y a María Santísima de la Caridad y deseó a Jesús Rodríguez una pronta recuperación. La corporación acaba de <a href='#cautivo-soberano-poder-toma-posesion-juntas'>estrenar junta de gobierno</a>, presidida por Antonio J. León.",
    "## Cantera alcalareña",
    "El Atlético Oromana es uno de los clubes de fútbol base de Alcalá y suele difundir en sus redes los pasos de sus jugadores, desde los debuts de sus categorías inferiores hasta los saltos a clubes profesionales. Ese mismo lunes celebró también el debut de un jugador con su equipo alevín de tercera.",
    "El club no ha precisado en qué día se celebró el entrenamiento con el primer equipo bético ni si habrá nuevas convocatorias."
   ],
   "seo": [
    "juan-rodriguez-atletico-oromana-betis-pellegrini",
    "Juan Rodríguez, del Oromana al primer equipo del Betis",
    "El delantero Juan Rodríguez, al que el Atlético Oromana de Alcalá presenta como uno de los suyos, entrena con el primer equipo del Betis de Pellegrini.",
    [
     "Atlético Oromana",
     "Juan Rodríguez",
     "Real Betis",
     "Manuel Pellegrini",
     "Hermandad del Soberano Poder",
     "fútbol base Alcalá"
    ]
   ],
   "encuadre": "center 22%"
  },
  {
   "id": "perdon-reyes-magos-visitan-casas-5-enero-2027",
   "sec": "hermandades",
   "kicker": "Navidad",
   "iso": "2026-11-17",
   "hora": "07:30",
   "src": "Hermandad del Perdón (Facebook)",
   "fuente_url": "https://www.facebook.com/1653440960158738/posts/1653496803486487",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "El Grupo Joven del Perdón abre las citas para que los Reyes Magos visiten casas la noche del 5 de enero",
   "sub": "La iniciativa de la hermandad franciscana llega a su decimosexta edición; las familias pueden pedir la visita por teléfono",
   "caption": "Cartel de la visita de los Reyes Magos a domicilio del grupo joven de la Hermandad del Perdón.",
   "foto": "perdon-reyes-magos-cartel-of.jpg",
   "fotocredito": "Facebook de la Hermandad del Perdón",
   "claves": [
    "El Grupo Joven de la Hermandad del Perdón organiza por decimosexto año la visita de los Reyes Magos a las casas de las familias que lo soliciten la noche del 5 de enero de 2027.",
    "Las citas se piden en los teléfonos 619 33 21 47 y 667 89 17 07.",
    "La hermandad no ha detallado el precio ni el número de visitas disponibles."
   ],
   "body": [
    "El Grupo Joven de la Hermandad del Perdón de Alcalá de Guadaíra ha abierto el plazo para que las familias pidan que los Reyes Magos visiten su casa la noche del 5 de enero de 2027. Es la decimosexta edición de esta iniciativa, según ha anunciado la hermandad en su perfil de Facebook este lunes 16 de noviembre.",
    "La propuesta, que la hermandad titula «Los Reyes Magos visitan tu casa», consiste en que Sus Majestades de Oriente acudan a los domicilios de las familias que lo hayan solicitado, en la misma noche de la víspera de Reyes. Para informarse o reservar la cita, la corporación ha habilitado dos teléfonos de contacto: el 619 33 21 47 y el 667 89 17 07.",
    "La hermandad no ha detallado en su anuncio si la visita tiene coste, cuántas citas puede atender ni en qué zonas de la ciudad se realiza, detalles para los que remite a esos teléfonos.",
    "## Una hermandad franciscana",
    "La Hermandad Franciscana del Perdón y Sacramental de la Inmaculada da culto al Santísimo Cristo del Perdón y a Nuestra Señora de las Angustias. Su Grupo Joven reúne a los hermanos más jóvenes de la corporación, que mantienen esta actividad navideña desde hace década y media.",
    "La visita a domicilio se suma a otras citas que preparan la Navidad en Alcalá. La Asociación de la Cabalgata de Reyes ya comunicó a principios de mes quiénes serán Melchor, Gaspar y Baltasar en el desfile del 5 de enero, y recauda fondos para su obra social con el <a href='#cenicienta-musical-solidario-cabalgata-22-noviembre'>musical «Cenicienta, la Leyenda»</a>, que se representa el domingo 22 de noviembre en el Auditorio Riberas del Guadaíra.",
    "<span class='howto'><b>Visita de los Reyes Magos a domicilio.</b> Noche del martes 5 de enero de 2027. Organiza: Grupo Joven de la Hermandad del Perdón. Información y citas: 619 33 21 47 y 667 89 17 07.</span>"
   ],
   "seo": [
    "reyes-magos-visitan-tu-casa-hermandad-perdon",
    "Reyes Magos a domicilio en Alcalá con el Perdón",
    "El Grupo Joven de la Hermandad del Perdón de Alcalá de Guadaíra organiza por 16.º año la visita de los Reyes Magos a casas la noche del 5 de enero de 2027.",
    [
     "Hermandad del Perdón",
     "Grupo Joven",
     "Reyes Magos",
     "Navidad",
     "5 de enero",
     "Alcalá de Guadaíra"
    ]
   ],
   "encuadre": "contain"
  },
  {
   "id": "zacatin-84-viviendas-alquiler-adjudicacion-31-diciembre",
   "sec": "alcala",
   "kicker": "Vivienda",
   "iso": "2026-11-16",
   "src": "Ayuntamiento de Alcalá de Guadaíra (Facebook)",
   "fuente_url": "https://www.facebook.com/1605699894935684/posts/1604771005028573",
   "title": "Abierto el proceso para adjudicar las 84 viviendas de alquiler del Zacatín, a 350 euros al mes",
   "sub": "Los inscritos en el registro municipal de demandantes en modalidad de alquiler participan directamente; quienes aún no hayan entregado la documentación tienen hasta el 31 de diciembre",
   "caption": "Representantes municipales y provinciales, en la parcela de la Cornisa del Zacatín junto a los paneles del proyecto de VIVE Alcalá, en una imagen de archivo.",
   "foto": "zacatin-obras-alquiler-of.jpg",
   "fotocredito": "Ayuntamiento de Alcalá de Guadaíra",
   "claves": [
    "El Ayuntamiento de Alcalá de Guadaíra ha abierto el proceso para adjudicar las 84 viviendas de alquiler que VIVE Alcalá construye en la Cornisa del Zacatín.",
    "El alquiler previsto es de 350 euros al mes.",
    "Quienes ya figuran en el Registro Municipal de Demandantes de Vivienda en la modalidad de alquiler participan de forma directa.",
    "Las personas que todavía no han presentado la documentación tienen de plazo hasta el 31 de diciembre."
   ],
   "body": [
    "El Ayuntamiento de Alcalá de Guadaíra ha abierto el proceso para adjudicar las 84 viviendas protegidas de alquiler que la empresa pública VIVE Alcalá construye en la Cornisa del Zacatín, con un alquiler de 350 euros al mes. Así lo ha anunciado el Ayuntamiento en su perfil de Facebook este domingo, 15 de noviembre. La puerta de entrada es el registro municipal de demandantes de vivienda.",
    "Según la publicación municipal, las personas que ya están inscritas en el Registro Municipal de Demandantes de Vivienda en la modalidad de alquiler participan directamente en el proceso, sin tener que hacer ningún trámite más. Quienes todavía no han presentado la documentación tienen hasta el 31 de diciembre para hacerlo.",
    "## Quién puede optar",
    "La web de <a href='https://vivealcaladeguadaira.es/promociones/cornisa-del-zacatin/'>VIVE Alcalá</a> explica que para participar en esta promoción es necesario estar inscrito en el registro de demandantes de vivienda protegida y cumplir las condiciones económicas, familiares y personales que se fijen para ella. Las viviendas se adjudicarán, según la empresa pública, conforme a la normativa de vivienda protegida y a las bases específicas que apruebe el Ayuntamiento.",
    "Para inscribirse en el registro, la empresa pública pide con carácter general ser mayor de edad o estar emancipado, no tener una vivienda en propiedad, salvo las excepciones que recoge la normativa, tener vinculación con Alcalá por empadronamiento, trabajo o arraigo familiar y cumplir los requisitos económicos. La documentación básica es el DNI o NIE, el certificado de empadronamiento y la justificación de los ingresos.",
    "El Ayuntamiento no ha detallado todavía el sistema con el que se ordenará a los solicitantes ni la fecha en la que se conocerán los adjudicatarios.",
    "## Cómo son las viviendas",
    "Las 84 viviendas se reparten en tres bloques en la calle Castillo de Marchenilla. Según VIVE Alcalá, todas tienen dos dormitorios, plaza de garaje y trastero, y se levantan con madera contralaminada, una técnica de construcción industrializada.",
    "Las obras empezaron en octubre, adjudicadas a BILBA Construcción e Infraestructuras por 12,2 millones de euros, con un plazo anunciado de 14 meses. La promoción tiene una inversión total de 15,9 millones, de los que la Diputación de Sevilla aporta 7,97 millones y los fondos europeos Next Generation EU, 3,79 millones. La financiación municipal del proyecto ha sido objeto de debate: Izquierda Alcalareña pidió un informe público sobre cómo afecta a las cuentas del Ayuntamiento.",
    "<span class='howto'><b>Cómo participar.</b> Si ya está inscrito en el Registro Municipal de Demandantes de Vivienda en modalidad de alquiler, participa directamente. Si no ha presentado la documentación, tiene hasta el 31 de diciembre. Inscripción: por vía telemática en la sede electrónica o con cita presencial en la oficina de VIVE Alcalá (plaza de la Plazuela, 10; teléfono 854 52 62 32). Más información en <a href='https://vivealcaladeguadaira.es/'>vivealcaladeguadaira.es</a>.</span>"
   ],
   "seo": [
    "84-viviendas-alquiler-zacatin-alcala-adjudicacion",
    "84 viviendas de alquiler del Zacatín: plazo hasta el 31",
    "Alcalá de Guadaíra abre el proceso para adjudicar las 84 viviendas de alquiler del Zacatín a 350 euros al mes. Documentación hasta el 31 de diciembre.",
    [
     "Alcalá de Guadaíra",
     "vivienda",
     "alquiler asequible",
     "VIVE Alcalá",
     "Cornisa del Zacatín",
     "vivienda protegida"
    ]
   ],
   "elaboracion": "ia",
   "hora": "12:07"
  },
  {
   "id": "alcala-actua-violencia-genero-25n-2026",
   "sec": "alcala",
   "kicker": "Igualdad",
   "iso": "2026-11-16",
   "src": "Ayuntamiento de Alcalá de Guadaíra (Facebook)",
   "fuente_url": "https://www.facebook.com/1605699894935684/posts/1605821044923569",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "Alcalá arranca «Alcalá Actúa contra la Violencia de Género», su programa de actividades en torno al 25N",
   "sub": "Los talleres y actos se celebrarán sobre todo en el Centro de la Igualdad durante noviembre y diciembre; las entradas para el teatro se recogen allí y en la Casa de la Cultura",
   "caption": "Cartel del programa municipal «Alcalá actúa» contra la violencia de género.",
   "foto": "alcala-actua-25n-programa-cartel-of.jpg",
   "fotocredito": "Ayuntamiento de Alcalá de Guadaíra",
   "encuadre": "contain",
   "claves": [
    "El Ayuntamiento de Alcalá de Guadaíra ha puesto en marcha el programa «Alcalá Actúa contra la Violencia de Género» con motivo del 25 de noviembre.",
    "Las actividades se celebrarán principalmente en el Centro de la Igualdad durante noviembre y diciembre.",
    "Se dirigen a la ciudadanía en general y a grupos concretos como la comunidad educativa, las entidades sociales, las mujeres, los hombres y los jóvenes.",
    "Las entradas para la obra de teatro del programa están disponibles en el Centro de la Igualdad y en la Casa de la Cultura."
   ],
   "body": [
    "El Ayuntamiento de Alcalá de Guadaíra ha puesto en marcha este lunes 16 de noviembre de 2026 el programa «Alcalá Actúa contra la Violencia de Género», una serie de actividades de sensibilización organizadas en torno al 25 de noviembre, Día Internacional de la Eliminación de la Violencia contra las Mujeres, que se celebrarán en noviembre y diciembre.",
    "Así lo ha comunicado el Ayuntamiento en su perfil de Facebook, donde explica que la mayor parte de las actividades tendrán lugar en el Centro de la Igualdad. Según la nota municipal, el programa reúne acciones que promueven la igualdad de oportunidades y la prevención de la violencia de género.",
    "Las actividades están dirigidas a la ciudadanía alcalareña en general y también a grupos concretos: la comunidad educativa, las entidades sociales, las mujeres, los hombres y los jóvenes, entre otros, según detalla el Ayuntamiento.",
    "La alcaldesa, Ana Isabel Jiménez, ha difundido también el programa en sus redes sociales. En su publicación menciona talleres para mujeres, jóvenes, familias y colectivos sociales, y sostiene que «frente a la violencia machista, la respuesta tiene que ser colectiva».",
    "## Teatro con entrada en dos puntos",
    "El programa incluye una representación teatral. Las entradas pueden recogerse en el Centro de la Igualdad y en la Casa de la Cultura. En la información difundida este lunes, el Ayuntamiento no ha detallado el calendario completo de actividades ni la fecha de la obra; remite a la nota publicada en la web municipal.",
    "En la edición de 2024, según el <a href='https://alcaladeguadaira.es/contenidos/web/1/584-cartel-25-n-programacion-(1).pdf'>cartel que el Ayuntamiento publicó entonces</a>, el programa del 25N incluyó talleres en el Centro de la Igualdad con servicio de ludoteca, un acto institucional con lectura de manifiesto el mismo 25 de noviembre, marchas escolares hasta los parques de la ciudad y una obra de teatro en el Teatro Gutiérrez de Alba.",
    "<span class='howto'>Programa: «Alcalá Actúa contra la Violencia de Género», noviembre y diciembre de 2026. Lugar principal: Centro de la Igualdad. Entradas para el teatro: Centro de la Igualdad y Casa de la Cultura. Información: alcaladeguadaira.es. Atención a víctimas de violencia de género: teléfono 016, gratuito y disponible las 24 horas.</span>"
   ],
   "seo": [
    "alcala-actua-violencia-genero-25n-programa",
    "Alcalá Actúa contra la Violencia de Género: programa 25N",
    "El Ayuntamiento de Alcalá de Guadaíra pone en marcha su programa del 25N con talleres y actos en el Centro de la Igualdad en noviembre y diciembre.",
    [
     "25N",
     "violencia de género",
     "Centro de la Igualdad",
     "Ayuntamiento de Alcalá de Guadaíra",
     "igualdad",
     "Casa de la Cultura"
    ]
   ],
   "hora": "22:24"
  },
  {
   "id": "milu-luchas-olimpicas-subcampeon-liga-iberdrola-2026",
   "sec": "deportes",
   "kicker": "Luchas olímpicas",
   "iso": "2026-11-16",
   "src": "Alcalá+Deporte",
   "fuente_url": "https://www.alcalamasdeporte.com/noticias/8437/el-club-de-luchas-olimpicas-milu-cierra-una-brillante-temporada-como-subcampeon-de-la-liga-iberdrola",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "El Club de Luchas Olímpicas Milu cierra la temporada como subcampeón de la Liga Iberdrola por equipos",
   "sub": "Yasmin Alonso se cuelga el oro como primera de la Liga en su peso y África Sánchez logra el bronce en su categoría",
   "caption": "Deportistas y técnicos del Club Milu, con la bandera del club.",
   "foto": "milu-luchas-of.jpg",
   "fotocredito": "Alcalá+Deporte",
   "claves": [
    "El equipo femenino del Club de Luchas Olímpicas Milu, de Alcalá de Guadaíra, ha terminado subcampeón de la Liga Iberdrola por equipos.",
    "Yasmin Alonso ha ganado el oro como primera de la Liga en su peso y África Sánchez, el bronce en su categoría.",
    "En la misma temporada el club ha sido subcampeón de la Copa de la Reina y campeón de España por equipos."
   ],
   "body": [
    "El equipo femenino del Club de Luchas Olímpicas Milu, de Alcalá de Guadaíra, ha cerrado la temporada como subcampeón de la Liga Iberdrola por equipos y con dos medallas individuales: el oro de Yasmin Alonso y el bronce de África Sánchez, según ha informado este lunes 16 de noviembre de 2026 Alcalá+Deporte, el portal deportivo del Ayuntamiento.",
    "Yasmin Alonso ha terminado como primera de la Liga en su peso, lo que le da la medalla de oro individual. África Sánchez se ha hecho con el bronce en su categoría. El portal municipal no ha detallado los pesos en los que compitieron ni los resultados de cada combate.",
    "## Tres podios por equipos",
    "El segundo puesto en la Liga Iberdrola completa una temporada con tres podios por equipos para el club alcalareño. Según el balance de Alcalá+Deporte, las luchadoras del Milu han sido subcampeonas de la Copa de la Reina, campeonas de España por equipos y, ahora, subcampeonas de la Liga Iberdrola.",
    "El portal deportivo municipal ha felicitado a las deportistas y al cuerpo técnico del club por la temporada, y presenta el resultado como un nuevo éxito del deporte alcalareño en competiciones de ámbito nacional.",
    "No es el único éxito nacional reciente del deporte femenino alcalareño. Este fin de semana, <a href='#cp-aguila-femenino-campeon-espana-petanca-2026'>el equipo femenino del C.P. Águila se proclamó campeón de España de petanca</a> en la Liga Nacional de Clubes de Primera Categoría.",
    "Las luchas olímpicas agrupan las modalidades de lucha libre y lucha grecorromana, ambas en el programa de los Juegos Olímpicos; en categoría femenina solo se compite en lucha libre. La Liga Iberdrola es la denominación que reciben las competiciones femeninas de varias federaciones españolas por el patrocinio de esa compañía."
   ],
   "seo": [
    "club-luchas-olimpicas-milu-subcampeon-liga-iberdrola",
    "El Milu de Alcalá, subcampeón de la Liga Iberdrola de lucha",
    "El equipo femenino del Club de Luchas Olímpicas Milu de Alcalá de Guadaíra acaba segundo en la Liga Iberdrola, con oro de Yasmin Alonso y bronce de África.",
    [
     "Club de Luchas Olímpicas Milu",
     "Liga Iberdrola",
     "luchas olímpicas",
     "Yasmin Alonso",
     "África Sánchez",
     "deporte femenino"
    ]
   ],
   "hora": "22:24"
  },
  {
   "id": "cenicienta-musical-solidario-cabalgata-22-noviembre",
   "sec": "cultura",
   "kicker": "Musical solidario",
   "iso": "2026-11-16",
   "src": "Cabalgata de Reyes Magos de Alcalá de Guadaíra (Facebook)",
   "fuente_url": "https://www.facebook.com/1852796172875241/posts/1853377882817070",
   "firma": "Redacción El Panadero",
   "elaboracion": "ia",
   "title": "El musical «Cenicienta, la Leyenda» llega el domingo 22 al Auditorio a beneficio de la obra social de la Cabalgata",
   "sub": "La función familiar empieza a las 12.00 en el Auditorio Riberas del Guadaíra y las entradas se venden en giglon.com",
   "caption": "Una escena del musical «Cenicienta, la Leyenda».",
   "foto": "cenicienta-musical-of.jpg",
   "fotocredito": "Facebook de la Cabalgata de Reyes Magos de Alcalá",
   "claves": [
    "El musical «Cenicienta, la Leyenda» se representa el domingo 22 de noviembre de 2026 a las 12.00 en el Auditorio Riberas del Guadaíra.",
    "La recaudación es a beneficio de la obra social de la Cabalgata de Reyes Magos de Alcalá de Guadaíra.",
    "El espectáculo es apto para todos los públicos y las entradas se venden en giglon.com."
   ],
   "body": [
    "El musical «Cenicienta, la Leyenda» se representa el domingo 22 de noviembre de 2026, a las 12.00, en el Auditorio Riberas del Guadaíra, en una función familiar a beneficio de la obra social de la Cabalgata de Reyes Magos de Alcalá de Guadaíra.",
    "Así lo ha anunciado la Cabalgata en su perfil de Facebook, donde presenta el espectáculo como un musical con música y fantasía para disfrutar en familia y señala que es apto para todos los públicos. La asociación anima a los vecinos a acudir para colaborar con su labor solidaria.",
    "Las entradas se venden en la plataforma giglon.com. La Cabalgata no ha detallado en su publicación el precio de las localidades ni la compañía que pone en escena el musical.",
    "La función ya figuraba en la programación de noviembre del Auditorio, junto a los conciertos de Joana Jiménez y de Rancapino Chico. Lo que añade ahora la Cabalgata es el destino de la recaudación, que irá a su obra social.",
    "## La Cabalgata suma apoyos",
    "Ese mismo lunes, la Cabalgata ha agradecido en sus redes al Club de Tenis Oromana que haya dedicado a la asociación la jornada de menores del XXII Torneo Ciudad de Alcalá, un gesto con el que, según la asociación, el club contribuye a mantener viva la ilusión de los niños.",
    "La asociación ya trabaja en la cabalgata de 2027. A comienzos de noviembre comunicó por sorpresa quiénes serán los Reyes Magos de la próxima edición, que recorrerá la ciudad la tarde del 5 de enero.",
    "<span class='howto'>«Cenicienta, la Leyenda»: domingo 22 de noviembre de 2026, 12.00. Lugar: Auditorio Riberas del Guadaíra. Público: todos los públicos. Entradas: giglon.com. A beneficio de la obra social de la Cabalgata de Reyes Magos de Alcalá de Guadaíra.</span>"
   ],
   "seo": [
    "cenicienta-la-leyenda-musical-auditorio-cabalgata",
    "Cenicienta, la Leyenda: musical solidario en Alcalá",
    "El musical «Cenicienta, la Leyenda» llega el 22 de noviembre a las 12.00 al Auditorio Riberas del Guadaíra a beneficio de la obra social de la Cabalgata.",
    [
     "Cabalgata de Reyes Magos",
     "Auditorio Riberas del Guadaíra",
     "musical",
     "Cenicienta",
     "obra social",
     "teatro familiar"
    ]
   ],
   "hora": "22:24"
  },
  {
   "id": "cautivo-soberano-poder-toma-posesion-juntas",
   "sec": "hermandades",
   "kicker": "Hermandades",
   "iso": "2026-11-16",
   "src": "Consejo General de Hermandades y Cofradías",
   "fuente_url": "https://www.consejohermandadesalcala.es/2026/11/15/nueva-junta-de-la-hermandad-de-jesus-cautivo/",
   "title": "El Cautivo y el Soberano Poder estrenan juntas de gobierno con José David Cobos y Antonio J. León",
   "sub": "Las dos hermandades celebraron este fin de semana la toma de posesión de sus nuevos hermanos mayores, que sustituyen a Juan Carlos Navarro y Jaime Otero",
   "caption": "Una de las imágenes marianas de la Hermandad del Cautivo, en una imagen de archivo.",
   "foto": "cautivo-elecciones-david-cobos.jpg",
   "fotocredito": "MiGuadaíraTV",
   "claves": [
    "José David Cobos Martínez y su junta tomaron posesión el sábado 14 de noviembre al frente de la Hermandad del Cautivo.",
    "Antonio J. León Donoso hizo lo propio el domingo 15 en la Hermandad del Soberano Poder, durante la eucaristía en la parroquia de San Mateo.",
    "El Consejo de Hermandades asistió a los dos actos y agradeció a los hermanos mayores salientes, Juan Carlos Navarro y Jaime Otero, su trabajo en la Junta Superior.",
    "La Hermandad de Jesús organiza el jueves 19 una conferencia sobre donación y trasplantes."
   ],
   "body": [
    "Dos hermandades de penitencia de Alcalá de Guadaíra han cambiado de gobierno este fin de semana. La Hermandad del Cautivo celebró el sábado 14 de noviembre la toma de posesión de la junta que encabeza José David Cobos Martínez, y la del Soberano Poder hizo lo mismo el domingo 15 con la de Antonio J. León Donoso. Así lo han informado las propias hermandades y el Consejo General de Hermandades y Cofradías de la ciudad.",
    "## El Cautivo, tras la misa del sábado",
    "Según ha publicado la Hermandad del Cautivo en su perfil de Facebook, la nueva Junta de Gobierno juró sus cargos tras la misa de las 20.00 horas en su capilla, con la presencia del párroco y director espiritual, Álvaro Montilla González. La hermandad encomendó la nueva etapa a sus titulares: María Santísima de los Dolores, Nuestro Padre Jesús Cautivo y Rescatado y Nuestra Señora de la Esperanza.",
    "Cobos ganó el cabildo de elecciones del 25 de octubre con 335 votos frente a los 252 de la candidatura del hermano mayor saliente, Juan Carlos Navarro. Al acto asistió el vicepresidente del Consejo de Hermandades, Alejandro Redondo, que según la <a href='https://www.consejohermandadesalcala.es/2026/11/15/nueva-junta-de-la-hermandad-de-jesus-cautivo/'>nota del Consejo</a> deseó a la nueva junta un mandato fructífero y agradeció a Navarro su trabajo en la Junta Superior.",
    "## El Soberano Poder, en San Mateo",
    "La Hermandad del Soberano Poder, con sede en la barriada de Pablo VI, celebró la toma de posesión el domingo 15 durante la eucaristía en la parroquia de San Mateo. Según ha publicado la hermandad en Facebook, Antonio J. León, como hermano mayor, y los miembros de la nueva Junta de Gobierno asumieron sus cargos ante Nuestro Padre Jesús del Soberano Poder y María Santísima de la Caridad.",
    "En este caso acudió el presidente del Consejo, Enrique Ruiz, que, según la <a href='https://www.consejohermandadesalcala.es/2026/11/16/nueva-junta-de-la-hermandad-de-jesus-del-soberano-poder/'>nota del Consejo</a>, agradeció al hermano mayor saliente, Jaime Otero, su labor en la Junta Superior. La alcaldesa, Ana Isabel Jiménez, felicitó a las dos nuevas juntas en sus redes sociales.",
    "## Agenda cofrade de la semana",
    "La Hermandad de Jesús celebra el próximo jueves, 19 de noviembre, dentro de sus jornadas culturales, la conferencia «Trasplantes, el gran milagro de la generosidad», con testimonios de donantes y trasplantados y moderada por José Pérez Bernal, según ha anunciado la hermandad en Facebook.",
    "El Consejo de Hermandades ha puesto a la venta los décimos del número 41500 de la Lotería de Navidad, cuyos beneficios van a su obra social; se pueden comprar en las hermandades y en comercios colaboradores. Y el grupo joven de la Hermandad del Perdón ha abierto por decimosexto año las peticiones para que los Reyes Magos visiten los hogares la noche del 5 de enero, en los teléfonos 619 33 21 47 y 667 89 17 07."
   ],
   "seo": [
    "cautivo-soberano-poder-toma-posesion-alcala",
    "Cautivo y Soberano Poder estrenan juntas de gobierno",
    "José David Cobos y Antonio J. León toman posesión como hermanos mayores del Cautivo y del Soberano Poder en Alcalá de Guadaíra el fin de semana.",
    [
     "Alcalá de Guadaíra",
     "hermandades",
     "Hermandad del Cautivo",
     "Soberano Poder",
     "Consejo de Hermandades",
     "Semana Santa"
    ]
   ],
   "elaboracion": "ia",
   "hora": "12:07"
  },
  {
   "id": "dia-flamenco-auditorio-lleno-encuentro-penas-2026",
   "sec": "cultura",
   "kicker": "Flamenco",
   "iso": "2026-11-16",
   "src": "Ayuntamiento de Alcalá de Guadaíra (Facebook)",
   "fuente_url": "https://www.facebook.com/1605699894935684/posts/1605726984932975",
   "title": "El Auditorio se llena para el Día del Flamenco con María Terremoto, Caracafé y El Petete",
   "sub": "Alcalá cerró el domingo el ciclo «Sevilla Flamenca» de la Diputación y acogió el Encuentro Provincial de Peñas, con representantes de entidades flamencas de la provincia",
   "caption": "Presentación de la gala del Día Internacional del Flamenco, con el cartel de la clausura de «Sevilla Flamenca» en Alcalá, en una imagen de archivo.",
   "foto": "dia-flamenco-2026-of.jpg",
   "fotocredito": "Ayuntamiento de Alcalá de Guadaíra",
   "encuadre": "contain",
   "claves": [
    "El Auditorio Riberas del Guadaíra se llenó el domingo 15 de noviembre para la gala del Día Internacional del Flamenco, según el Ayuntamiento.",
    "Actuaron María Terremoto, Emilio Caracafé, El Petete y Jóvenes de las 3.000.",
    "La gala cerró el ciclo «Sevilla Flamenca» de la Diputación de Sevilla y coincidió con el Encuentro Provincial de Peñas."
   ],
   "body": [
    "Alcalá de Guadaíra celebró el domingo 15 de noviembre el Día Internacional del Flamenco con el Auditorio Riberas del Guadaíra completamente lleno, según ha publicado el Ayuntamiento en su perfil de Facebook. Sobre el escenario actuaron María Terremoto, Emilio Caracafé, El Petete y Jóvenes de las 3.000, en la gala que cerró el ciclo «Sevilla Flamenca» de la Diputación de Sevilla.",
    "La jornada sirvió también para celebrar el Encuentro Provincial de Peñas, que organiza la Federación Provincial de Entidades Flamencas y que este año ha terminado en Alcalá. Representantes de peñas de distintos municipios sevillanos pasaron el día en la ciudad. El Ayuntamiento no ha facilitado una cifra de asistentes.",
    "## Cómo fue el día",
    "Tal y como anunció El Panadero, el programa empezó a las 10.00 horas con la recepción de las entidades flamencas, cuyos representantes hicieron una visita turístico-cultural guiada por la ciudad. La gala comenzó a las 13.00 horas, con entrada mediante invitación gratuita, que se repartió desde el 5 de noviembre.",
    "El cartel unió a artistas consagrados con una formación joven. María Terremoto, cantaora jerezana de la saga de los Terremoto, encabezó la gala junto al cantaor Emilio Caracafé y El Petete. Jóvenes de las 3.000 completó el programa.",
    "La víspera, el viernes 13, la Peña Flamenca El Arrabal acogió la actuación de Gloria del Rosario, la cita alcalareña dentro del mismo ciclo.",
    "## Un ciclo provincial",
    "«Sevilla Flamenca» es la programación de la Diputación de Sevilla para el Día Internacional del Flamenco, que se celebra cada 16 de noviembre desde que la UNESCO declaró el flamenco Patrimonio Cultural Inmaterial de la Humanidad en 2010. El ciclo se impulsa a través de Prodetur, la sociedad de promoción de la Diputación, y en Alcalá ha contado con la participación de las delegaciones municipales de Cultura y de Turismo.",
    "El delegado de Cultura, Christopher Rivas, había defendido en la presentación del programa el papel de las peñas como espacios para mantener vivo el flamenco. La agenda cultural de noviembre sigue en el Auditorio con otras citas de música y artes escénicas."
   ],
   "seo": [
    "dia-flamenco-alcala-2026-auditorio-lleno",
    "Día del Flamenco en Alcalá: lleno en el Auditorio",
    "María Terremoto, Caracafé, El Petete y Jóvenes de las 3.000 llenan el Auditorio de Alcalá de Guadaíra en la clausura del ciclo Sevilla Flamenca 2026.",
    [
     "Alcalá de Guadaíra",
     "flamenco",
     "Día Internacional del Flamenco",
     "María Terremoto",
     "Sevilla Flamenca",
     "peñas flamencas"
    ]
   ],
   "elaboracion": "ia",
   "hora": "12:07"
  },
  {
   "id": "vox-tala-arboles-castillo-ayuntamiento-88-ejemplares",
   "sec": "politica",
   "kicker": "Arbolado",
   "iso": "2026-11-16",
   "src": "VOX Alcalá de Guadaíra (Facebook)",
   "fuente_url": "https://www.facebook.com/reel/2202732623641455/",
   "title": "Vox denuncia la tala de árboles en el entorno del Castillo y el Ayuntamiento habla de 18 retiradas",
   "sub": "El grupo pide el informe técnico y una reposición con árboles de mayor porte; según los datos municipales, la zona tiene hoy 88 árboles y ha sumado 40 en los últimos años",
   "caption": "Copas de árboles. Imagen de recurso",
   "foto": "arbolado-stock.jpg",
   "fotocredito": "Unsplash",
   "claves": [
    "Vox denuncia la tala de árboles de más de 50 años en el entorno del Castillo y del Santuario de la Virgen del Águila y pide el informe técnico que la respalde.",
    "Según los datos facilitados por el Ayuntamiento, en esa zona se han retirado 18 árboles en distintos momentos, la mayoría por roturas o caídas por fenómenos meteorológicos.",
    "El inventario municipal cuenta hoy 88 árboles en el entorno y 40 plantados en los últimos años.",
    "El Ayuntamiento prevé un proyecto de revegetación cuando terminen los trabajos pendientes."
   ],
   "body": [
    "Vox ha denunciado la tala de árboles de más de 50 años en el entorno del Castillo de Alcalá de Guadaíra y del Santuario de la Virgen del Águila. Según ha publicado el grupo municipal en su perfil de Facebook, su portavoz, Pedro Navarro, exige que se paralicen esas actuaciones, que se entregue el informe técnico que las respalda y que se repongan los ejemplares de forma digna.",
    "El Ayuntamiento, por su parte, sostiene que los árboles retirados en esa zona lo fueron en distintos momentos y, en la mayoría de los casos, por roturas o caídas causadas por fenómenos meteorológicos o por el mal estado de los ejemplares, según los datos que ha facilitado la Delegación de Medio Ambiente.",
    "## La posición de Vox",
    "En su publicación, Vox califica de «masacre» lo ocurrido en el entorno del Castillo y lo compara con lo sucedido en la plaza del Cabildo y en otras zonas de la ciudad. El grupo responsabiliza a la alcaldesa, Ana Isabel Jiménez, y a sus socios de gobierno de Andalucía Por Sí, y también a la delegada de Medio Ambiente, Luisa Campos. Vox reprocha al gobierno municipal que utilice el número de nuevas plantaciones para justificar la pérdida de árboles adultos y reclama que la reposición se haga con ejemplares de mayor porte.",
    "No es la primera vez que el grupo plantea el asunto: en agosto pidió explicaciones por los naranjos de la plaza del Cabildo durante las obras de remodelación, como recogió El Panadero en su información sobre el plan director del arbolado.",
    "## Las cifras del Ayuntamiento",
    "Según el inventario municipal, el entorno del Castillo y del Santuario del Águila tiene hoy 88 árboles: 45 naranjos, 17 paraísos, 14 moreras, diez jacarandas, una palmera y un olmo. En los últimos años se han plantado 40: 14 dentro del programa Alcalá Más Verde y 26 naranjos en la reciente intervención junto al Centro de Interpretación del Castillo.",
    "Los retirados suman 18, siempre según los datos municipales: diez paraísos, seis moreras, una jacaranda y una palmera. El Ayuntamiento no ha precisado en qué fechas se quitó cada uno.",
    "## Lo que viene",
    "La Delegación de Medio Ambiente prevé revisar el estado de los árboles de la zona y preparar un proyecto de revegetación cuando terminen los trabajos pendientes en el entorno. En la plaza del Cabildo está prevista la reposición de los naranjos afectados por las obras.",
    "El Ayuntamiento trabaja además en el primer Plan Director del Arbolado, que la Junta de Gobierno Local sacó a licitación por 72.539 euros y que deberá analizar unos 90.000 árboles de titularidad y gestión municipal para fijar cómo conservarlos, mejorarlos y ampliarlos."
   ],
   "seo": [
    "vox-tala-arboles-castillo-alcala-ayuntamiento",
    "Vox denuncia talas junto al Castillo de Alcalá",
    "Vox denuncia la tala de árboles en el entorno del Castillo de Alcalá de Guadaíra. El Ayuntamiento cifra en 18 las retiradas y en 88 los árboles actuales.",
    [
     "Alcalá de Guadaíra",
     "Vox",
     "arbolado",
     "Castillo de Alcalá",
     "Medio Ambiente",
     "Santuario del Águila"
    ]
   ],
   "elaboracion": "ia",
   "hora": "12:07"
  },
  {
   "id": "afar-almuerzo-benefico-2026-cuarenta-anos",
   "sec": "alcala",
   "kicker": "Solidaridad",
   "iso": "2026-11-16",
   "src": "Ayuntamiento de Alcalá de Guadaíra (Facebook)",
   "fuente_url": "https://www.facebook.com/1605699894935684/posts/1605018591670481",
   "title": "AFAR celebra su almuerzo benéfico y abre la cuenta atrás de sus 40 años, que cumplirá en 2027",
   "sub": "La cita, en la Hacienda de La Andrada, reunió a representantes municipales, hermandades y entidades; el sacerdote alcalareño Adrián Sanabria será padrino del aniversario",
   "caption": "Asistentes al almuerzo benéfico de AFAR, ante el photocall de la asociación.",
   "foto": "afar-almuerzo-2026-of.jpg",
   "fotocredito": "Ayuntamiento de Alcalá de Guadaíra",
   "claves": [
    "La Asociación AFAR celebró el domingo 15 de noviembre su tradicional almuerzo benéfico para recaudar fondos con los que ayudar a personas necesitadas.",
    "La cita marcó el inicio de la celebración de los 40 años de la asociación, que se cumplen en 2027.",
    "El sacerdote alcalareño Adrián Sanabria será el padrino del aniversario.",
    "AFAR participó además este fin de semana en la Gran Recogida de Alimentos."
   ],
   "body": [
    "La Asociación AFAR celebró el domingo 15 de noviembre su tradicional almuerzo benéfico en Alcalá de Guadaíra, con el que recauda fondos para ayudar a personas necesitadas. Así lo ha informado el Ayuntamiento en su perfil de Facebook. La cita tuvo lugar en la Hacienda de La Andrada, según el Consejo de Hermandades, que participó y colaboró en la organización.",
    "Este año el almuerzo tuvo un significado añadido. Según ha explicado la alcaldesa, Ana Isabel Jiménez, en sus redes sociales, la cita marca el inicio de la celebración de los 40 años de AFAR, que se cumplen en 2027. El padrino del aniversario será Adrián Sanabria, sacerdote alcalareño.",
    "## Una cita con la ciudad",
    "Al almuerzo acudieron representantes del gobierno municipal y de distintas entidades. La alcaldesa destacó el trabajo de Manuel Ángel Cano y de su equipo en favor de la inclusión y la dignidad de las personas. Además del Consejo de Hermandades, hermandades como la del Perdón estuvieron representadas, según han publicado en sus redes.",
    "AFAR es una asociación con sede en Alcalá que trabaja con personas en situación de vulnerabilidad. Durante el mismo fin de semana, según ha publicado la entidad en Facebook, su equipo y personas usuarias de sus distintos recursos participaron como voluntarios en la Gran Recogida de Alimentos, la campaña anual a beneficio del Banco de Alimentos.",
    "El Ayuntamiento no ha facilitado la cantidad recaudada en el almuerzo ni el número de asistentes.",
    "## Otras citas solidarias",
    "El almuerzo de AFAR se suma a otras iniciativas solidarias de estas semanas en la ciudad, como la primera San Silvestre Solidaria, prevista para el 27 de diciembre, y la convocatoria municipal de <a href='#subvenciones-sedes-entidades-sociales-2026-63400'>ayudas para equipar las sedes de las entidades sociales</a>, dotada con 63.400 euros, cuyo plazo sigue abierto hasta el 26 de noviembre, según ha recordado el Ayuntamiento."
   ],
   "seo": [
    "afar-almuerzo-benefico-alcala-2026",
    "AFAR celebra su almuerzo benéfico en Alcalá",
    "La Asociación AFAR celebra en Alcalá de Guadaíra su almuerzo benéfico, que abre la celebración de sus 40 años en 2027 con Adrián Sanabria como padrino.",
    [
     "Alcalá de Guadaíra",
     "AFAR",
     "solidaridad",
     "almuerzo benéfico",
     "asociaciones",
     "Banco de Alimentos"
    ]
   ],
   "elaboracion": "ia",
   "hora": "12:07"
  },
  {
   "id": "cp-aguila-femenino-campeon-espana-petanca-2026",
   "sec": "deportes",
   "kicker": "Petanca",
   "iso": "2026-11-16",
   "src": "Alcalá+Deporte",
   "fuente_url": "https://www.alcalamasdeporte.com/noticias/8436/el-equipo-femenino-del-cp-aguila-se-proclama-campeon-de-espana-de-petanca",
   "title": "El equipo femenino del C.P. Águila, campeón de España de petanca",
   "sub": "Las alcalareñas ganan la Liga Nacional de Clubes de Primera Categoría, disputada del 13 al 15 de noviembre",
   "caption": "El equipo femenino del C.P. Águila, con las medallas de campeón de España.",
   "foto": "cp-aguila-petanca-of.jpg",
   "fotocredito": "Alcalá+Deporte",
   "claves": [
    "El equipo femenino del Club de Petanca Águila se ha proclamado campeón de España de la Liga Nacional de Clubes de Primera Categoría.",
    "La competición se disputó los días 13, 14 y 15 de noviembre.",
    "El equipo lo forman Gemma María Romero, Cristina García, Rocío Román, Leire Romero, Estefanía Sánchez, Adriana Sánchez, Laura Villaecija y María Esmeralda Espinosa, con Jorge Fernández en la dirección técnica."
   ],
   "body": [
    "El equipo femenino del Club de Petanca Águila de Alcalá de Guadaíra se ha proclamado campeón de España de la Liga Nacional de Clubes de Primera Categoría, según ha informado Alcalá+Deporte, el portal deportivo del Ayuntamiento. La competición se disputó los días 13, 14 y 15 de noviembre.",
    "Con este título, el club alcalareño se sitúa en lo más alto de la competición femenina por clubes de la petanca española esta temporada.",
    "## Las campeonas",
    "El equipo campeón lo forman Gemma María Romero, Cristina García, Rocío Román, Leire Romero, Estefanía Sánchez, Adriana Sánchez, Laura Villaecija y María Esmeralda Espinosa. La dirección técnica corresponde a Jorge Fernández.",
    "Alcalá+Deporte ha felicitado a las jugadoras, al cuerpo técnico y al resto del club por el campeonato. El portal municipal no ha detallado los resultados de cada eliminatoria ni la clasificación final del resto de equipos.",
    "## Una temporada de títulos",
    "El triunfo del C.P. Águila se suma a otros éxitos recientes del deporte alcalareño que ha recogido El Panadero, como las <a href='#cd-qalat-copa-diputacion-granada-kickboxing-siete-medallas'>siete medallas del CD Qalat en la Copa Diputación de Granada de kickboxing</a>. Alcalá acogerá además los días 21 y 22 de noviembre la <a href='#copa-andalucia-escalada-bloque-wiseclimb-21-22-noviembre'>segunda prueba de la Copa de Andalucía de Escalada en Bloque</a>."
   ],
   "seo": [
    "cp-aguila-campeon-espana-petanca-femenino-alcala",
    "El C.P. Águila femenino, campeón de España de petanca",
    "El equipo femenino del Club de Petanca Águila de Alcalá de Guadaíra gana la Liga Nacional de Clubes de Primera Categoría, disputada del 13 al 15 de noviembre.",
    [
     "Alcalá de Guadaíra",
     "petanca",
     "C.P. Águila",
     "campeonas de España",
     "deporte femenino",
     "Alcalá+Deporte"
    ]
   ],
   "elaboracion": "ia",
   "hora": "12:07"
  }
 ]
};
