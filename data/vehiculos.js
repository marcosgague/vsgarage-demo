/*
 * Catálogo de ejemplo de VS Garage Premium Cars.
 * Fotos de los anuncios del propio concesionario en coches.net.
 * Único origen de datos: la portada y las fichas se generan desde aquí.
 * Para añadir un coche, copia un bloque y cambia sus valores.
 */
window.VS_GARAGE = {
  telefono: "650 96 40 45",
  whatsapp: "34650964045",
  direccion: "Avenida de A Rúa, Almendralejo",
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
