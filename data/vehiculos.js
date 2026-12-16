/*
 * Catálogo de ejemplo de VS Garage Premium Cars.
 * Fotos y datos de los anuncios del propio concesionario en coches.net (consultados el 16/12/2026).
 * Los campos opcionales (cambio, equipamiento…) solo se muestran si están rellenos.
 * Único origen de datos: la portada y las fichas se generan desde aquí.
 * Para añadir un coche, copia un bloque y cambia sus valores.
 */
window.VS_GARAGE = {
  telefono: "650 96 40 45",
  whatsapp: "34650964045",
  direccion: "Av. de a Rúa, 7, 06200 Almendralejo, Badajoz",
  correo: "vscarsalmendralejo@gmail.com",
  redes: [
    { nombre: "Instagram", usuario: "@vsgaragealmendralejo", url: "https://www.instagram.com/vsgaragealmendralejo/" },
    { nombre: "TikTok", usuario: "@vsgaragepremiumcars", url: "https://www.tiktok.com/@vsgaragepremiumcars" }
  ],

  /* Reseñas reales de su ficha de Google (consultada el 16/12/2026).
     Se citan literalmente; los textos largos se cortan en una frase completa. */
  google: {
    nota: "5,0",
    total: 52,
    url: "https://www.google.com/search?q=VS+Garage+Premium+Cars+Almendralejo+rese%C3%B1as"
  },
  opiniones: [
    { autor: "Jose Maria R.", cuando: "Hace un mes",
      texto: "Excelente. Profesionales al 100%. El trato es excelente. Atentos en todo momento, te ayudan ante cualquier duda o pregunta que tengas. Contentísimos con la compra de nuestro vehículo." },
    { autor: "Jacinta N.", cuando: "Hace un mes",
      texto: "Mi experiencia con este concesionario ha sido excelente. Desde el primer momento, el trato ha sido de 10, con mucha amabilidad, profesionalidad y atención en todo momento." },
    { autor: "Juanma M.", cuando: "Hace 4 meses",
      texto: "Gran compra, el coche va fenomenal, todo fue muy rápido, grandes profesionales, tienen un buen stock de vehículos. Lo recomiendo." }
  ],

  vehiculos: [
    {
      id: "mercedes-clase-a-200d",
      marca: "Mercedes-Benz",
      modelo: "Clase A A 200 d",
      precio: 19900,
      anio: 2022,
      km: 138000,
      combustible: "Diésel",
      cv: 150,
      cambio: "Automático",
      etiqueta: "C (verde)",
      cilindrada: "1.950 cc",
      carroceria: "Berlina",
      puertas: 5,
      plazas: 5,
      color: "Gris / Plata",
      medidas: { largo: 4419, ancho: 1796, alto: 1440 },
      garantia: "1 año",
      ivaIncluido: true,
      equipamiento: [
        "Asientos en cuero negro con regulación lumbar",
        "Climatizador bizona",
        "Navegador con pantalla multimedia de 12,3 pulgadas",
        "Sistema de control por voz MBUX",
        "Apple CarPlay y Android Auto",
        "Bluetooth",
        "Control de crucero adaptativo",
        "Limitador de velocidad",
        "Asistente de mantenimiento de carril y trayectoria",
        "Frenado anticolisión",
        "Detector de ángulo muerto",
        "Información de tráfico en vivo",
        "Cámara y sensores de estacionamiento",
        "Varios modos de conducción, con modo Sport",
        "Arranque por botón",
        "Freno de estacionamiento eléctrico",
        "Luces y limpiaparabrisas automáticos",
        "Retrovisores eléctricos abatibles",
        "Volante multifunción",
        "Cierre centralizado y elevalunas eléctrico",
        "Isofix",
        "Conexión USB en las plazas traseras",
        "Airbag de pasajero desconectable, de cabeza y pélvicos delanteros",
        "Capó activo para protección de peatones"
      ],
      imagenes: [
        { src: "img/mercedes-1.jpg", alt: "Mercedes-Benz Clase A, vista delantera" },
        { src: "img/mercedes-2.jpg", alt: "Mercedes-Benz Clase A, vista lateral delantera" },
        { src: "img/mercedes-3.jpg", alt: "Mercedes-Benz Clase A, vista trasera" },
        { src: "img/mercedes-4.jpg", alt: "Mercedes-Benz Clase A, vista lateral" },
        { src: "img/mercedes-5.jpg", alt: "Mercedes-Benz Clase A, interior, puesto de conducción" },
        { src: "img/mercedes-6.jpg", alt: "Mercedes-Benz Clase A, interior, salpicadero" }
      ]
    },
    {
      id: "audi-a3-sportback-16-tdi",
      marca: "Audi",
      modelo: "A3 1.6 TDI S tronic Sportback",
      precio: 15900,
      anio: 2017,
      km: 147000,
      combustible: "Diésel",
      cv: 116,
      cambio: "Automático (S tronic)",
      etiqueta: "C (verde)",
      cilindrada: "1.598 cc",
      carroceria: "Berlina",
      puertas: 5,
      plazas: 5,
      color: "Gris / Plata",
      medidas: { largo: 4313, ancho: 1785, alto: 1426 },
      garantia: "1 año",
      ivaIncluido: true,
      equipamiento: [
        "Asientos mixtos en cuero y tela",
        "Climatizador bizona",
        "Navegador",
        "Sistema multimedia con Bluetooth",
        "Control por voz",
        "Puerto USB",
        "Control de velocidad y limitador",
        "Aviso de velocidad",
        "Detector de fatiga",
        "Sensores de estacionamiento",
        "Luces automáticas y sensor de lluvia",
        "Retrovisores eléctricos abatibles",
        "Volante multifunción",
        "Cierre centralizado y elevalunas eléctrico",
        "Isofix"
      ],
      imagenes: [
        { src: "img/audi-1.jpg", alt: "Audi A3 Sportback, vista delantera" },
        { src: "img/audi-2.jpg", alt: "Audi A3 Sportback, vista lateral delantera" },
        { src: "img/audi-3.jpg", alt: "Audi A3 Sportback, frontal" },
        { src: "img/audi-4.jpg", alt: "Audi A3 Sportback, vista trasera" },
        { src: "img/audi-5.jpg", alt: "Audi A3 Sportback, vista lateral trasera" },
        { src: "img/audi-6.jpg", alt: "Audi A3 Sportback, interior, puesto de conducción" }
      ]
    },
    {
      id: "ford-mustang-23-ecoboost-convertible",
      marca: "Ford",
      modelo: "Mustang 2.3 EcoBoost Convertible",
      precio: 28900,
      anio: 2018,
      km: 112000,
      combustible: "Gasolina",
      cv: 290,
      // Equipamiento y condiciones: https://www.milanuncios.com/tiendas-profesionales/vs-garage-528182
      carroceria: "Descapotable",
      garantia: "1 año",
      ivaIncluido: true,
      precioFinanciado: 28500,
      equipamiento: [
        "Asientos deportivos eléctricos de cuero negro con ajuste lumbar",
        "Calefacción y ventilación en los asientos",
        "Acabados en Alcántara",
        "Climatizador bizona",
        "Volante multifunción con levas",
        "Dirección ajustable y modos de conducción, incluido Sport",
        "Cronómetro digital para circuito",
        "Arranque por botón",
        "Control y limitador de velocidad",
        "Apple CarPlay y Android Auto",
        "Bluetooth, USB y comandos de voz",
        "Cámara y sensores de aparcamiento",
        "Luces y limpiaparabrisas automáticos",
        "Retrovisores eléctricos abatibles",
        "Portón trasero automático",
        "Cierre centralizado y elevalunas eléctricos",
        "Anclajes Isofix",
        "Aviso automático de emergencia SYNC"
      ],
      imagenes: [
        { src: "img/mustang-1.jpg", alt: "Ford Mustang Convertible, vista delantera" },
        { src: "img/mustang-2.jpg", alt: "Ford Mustang Convertible, frontal" },
        { src: "img/mustang-3.jpg", alt: "Ford Mustang Convertible, vista delantera cercana" },
        { src: "img/mustang-4.jpg", alt: "Ford Mustang Convertible, vista lateral con capota abierta" },
        { src: "img/mustang-5.jpg", alt: "Ford Mustang Convertible, vista lateral" },
        { src: "img/mustang-6.jpg", alt: "Ford Mustang Convertible, interior" }
      ]
    }
  ]
};
