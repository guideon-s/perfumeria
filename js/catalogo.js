import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  updateDoc,
  doc,
  onSnapshot,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { db } from "./firebase-config.js";

const WHATSAPP_NUM = "526634579244";
const GMAIL_ADMIN = "ederm7817@gmail.com";

const PERFUMES_RESPALDO_AGOTADOS = [
  {
    id: "seed-jpg-le-beau-le-parfum-100",
    nombre: "Jean Paul Gaultier Le Beau Le Parfum 100ml",
    marca: "Jean Paul Gaultier",
    img: "https://media.ulta.com/i/ulta/2646384cm_alt02?w=800&h=800&fmt=auto",
    precio: 0,
    categorias: ["dulces", "hombre"],
    aroma: "Piña, coco, haba tonka y sándalo",
    temporada: "Primavera / Verano / Noches cálidas",
    ocasion: "Citas, fiestas y salidas nocturnas",
    estilo: "Dulce tropical seductor",
    disponible: false
  },
  {
    id: "seed-jpg-le-male-elixir-100",
    nombre: "Jean Paul Gaultier Le Male Elixir 100ml",
    marca: "Jean Paul Gaultier",
    img: "https://static.sweetcare.com/img/prd/488/v-638515557162261532/jean-paul-gaultier-021207jg-4.webp",
    precio: 0,
    categorias: ["dulces", "hombre"],
    aroma: "Miel, lavanda, vainilla y tabaco suave",
    temporada: "Otoño / Invierno / Noche",
    ocasion: "Antro, citas y clima frío",
    estilo: "Ámbar dulce intenso",
    disponible: false
  },
  {
    id: "seed-jpg-le-male-le-parfum-100",
    nombre: "Jean Paul Gaultier Le Male Le Parfum 100ml",
    marca: "Jean Paul Gaultier",
    img: "https://resources.sanborns.com.mx/imagenes-sanborns-ii/1200/8435415032315_4.jpg?scale=500&qlty=75",
    precio: 0,
    categorias: ["amaderados", "hombre"],
    aroma: "Cardamomo, iris, lavanda y vainilla",
    temporada: "Otoño / Invierno",
    ocasion: "Eventos formales, cenas y noche",
    estilo: "Elegante amaderado especiado",
    disponible: false
  },
  {
    id: "seed-scandal-100",
    nombre: "Scandal 100ml",
    marca: "Jean Paul Gaultier",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnehvGJ5zFjhpP_-yOdR-Er44QszFGMDezirhYKemrOtE-LhFo__fbnFgd&s=10",
    precio: 0,
    categorias: ["dulces", "mujer"],
    aroma: "Miel dorada, gardenia, naranja sanguina y pachulí",
    temporada: "Otoño / Invierno / Noche",
    ocasion: "Fiestas, citas y salidas nocturnas",
    estilo: "Dulce sensual llamativo",
    disponible: false
  },
  {
    id: "seed-xerjoff-erba-pura-100",
    nombre: "Xerjoff Erba Pura 100ml",
    marca: "Xerjoff",
    img: "https://m.media-amazon.com/images/I/81d8jvPAwfL.jpg",
    precio: 0,
    categorias: ["dulces", "frescos", "unisex"],
    aroma: "Cítricos mediterráneos, frutas dulces, almizcle y ámbar",
    temporada: "Primavera / Verano",
    ocasion: "Salidas de día, brunch y eventos",
    estilo: "Frutal unisex de alta proyección",
    disponible: false
  },
  {
    id: "seed-dior-sauvage-elixir-100",
    nombre: "Dior Sauvage Elixir 100ml",
    marca: "Dior",
    img: "https://elektra.vtexassets.com/arquivos/ids/33791386-800-auto?v=639265803158870000&width=800&height=auto&aspect=true",
    precio: 0,
    categorias: ["amaderados", "hombre"],
    aroma: "Canela, nuez moscada, lavanda, regaliz y maderas",
    temporada: "Otoño / Invierno",
    ocasion: "Noche, reuniones y clima fresco",
    estilo: "Especiado amaderado potente",
    disponible: false
  },
  {
    id: "seed-santal-33-100",
    nombre: "Santal 33 100ml",
    marca: "Le Labo",
    img: "https://veronnaperfumeria.com/cdn/shop/files/57a0e56b-86c4-496d-9e12-78a5a7b53470_1080x.jpg?v=1767935864",
    precio: 0,
    categorias: ["amaderados", "unisex"],
    aroma: "Sándalo, cedro, cardamomo, violeta y cuero suave",
    temporada: "Todo el año (ideal otoño/primavera)",
    ocasion: "Oficina, estudio y diario minimalista",
    estilo: "Amaderado seco de autor",
    disponible: false
  },
  {
    id: "seed-valentino-born-in-roma-edt-100",
    nombre: "Valentino Uomo Born In Roma EDT 100ml",
    marca: "Valentino",
    img: "https://http2.mlstatic.com/D_NQ_NP_603583-MLU72847393442_112023-O-valentino-uomo-born-in-roma-edt-100ml-hombre.webp",
    precio: 0,
    categorias: ["amaderados", "hombre"],
    aroma: "Hojas de violeta, jengibre, salvia y vetiver ahumado",
    temporada: "Todo el año",
    ocasion: "Diario, citas y salidas casuales",
    estilo: "Urbano aromático moderno",
    disponible: false
  },
  {
    id: "seed-valentino-coral-fantasy-100",
    nombre: "Valentino Coral Fantasy 100ml",
    marca: "Valentino",
    img: "https://www.ulta.com.mx/p/media_16dae89f5ac535f8a332954fc5f05c88c499e41c9.webp?width=750&format=webp&optimize=medium",
    precio: 0,
    categorias: ["frescos", "hombre"],
    aroma: "Manzana roja, tabaco ligero, salvia y pachulí",
    temporada: "Primavera / Verano / Tardes",
    ocasion: "Paseos, citas informales y diario",
    estilo: "Frutal fresco con toque cálido",
    disponible: false
  },
  {
    id: "seed-valentino-purple-100",
    nombre: "Valentino Purple 100ml",
    marca: "Valentino",
    img: "https://cazanovaonline.mx/cdn/shop/files/ANUNNCIOS_Amazon_-_2026-02-18T181128.340.jpg?v=1772303393&width=2045",
    precio: 0,
    categorias: ["dulces", "unisex"],
    aroma: "Acordes florales avainillados y fondo dulce",
    temporada: "Otoño / Noche",
    ocasion: "Eventos, fiestas y salidas nocturnas",
    estilo: "Dulce llamativo",
    disponible: false
  },
  {
    id: "seed-valentino-ivory-100",
    nombre: "Valentino Uomo Born in Roma Ivory 100ml",
    marca: "Valentino",
    img: "https://acdn-us.mitiendanube.com/stores/008/095/905/products/rn-image_picker_lib_temp_eb8f4053-3869-411a-9e94-1f91c52c62fe-e019b5177e70bee5ae17876206380733-1024-1024.webp",
    precio: 0,
    categorias: ["amaderados", "hombre"],
    aroma: "Notas cremosas, especias suaves y fondo amaderado",
    temporada: "Otoño / Invierno / Tardes frescas",
    ocasion: "Citas, reuniones y uso diario",
    estilo: "Suave y sofisticado",
    disponible: false
  },
  {
    id: "seed-valentino-donna-born-in-roma-100",
    nombre: "Valentino Donna Born in Roma 100ml",
    marca: "Valentino",
    img: "https://resources.sears.com.mx/medios-plazavip/t1/175709563824b564ef56b04b339f9e3c0a6375ad9e",
    precio: 0,
    categorias: ["dulces", "mujer"],
    aroma: "Grosella negra, jazmín sambac, vainilla Bourbon y cachemira",
    temporada: "Todo el año / Tardes y noche",
    ocasion: "Citas, eventos y uso diario elegante",
    estilo: "Floral avainillado moderno",
    disponible: false
  },
  {
    id: "seed-valentino-donna-purple-100",
    nombre: "Valentino Donna Purple 100ml",
    marca: "Valentino",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnsrFHboAerPFQqfZq8HiiVwZGCTquynatwwUuxHIZuPlM5rcKwtNrLGQ&s=10",
    precio: 0,
    categorias: ["dulces", "mujer"],
    aroma: "Frutas rojas, flores luminosas y fondo dulce cremoso",
    temporada: "Otoño / Invierno / Noche",
    ocasion: "Fiestas, cenas y salidas especiales",
    estilo: "Dulce femenino sofisticado",
    disponible: false
  },
  {
    id: "seed-creed-aventus-100",
    nombre: "Creed Aventus 100ml",
    marca: "Creed",
    img: "https://parfumcentral.com/cdn/shop/files/creed-aventus_s1_sq_9015a498-e94b-4827-8f55-04be3cebb68f.jpg?v=1790457945&width=1946",
    precio: 0,
    categorias: ["frescos", "amaderados", "hombre"],
    aroma: "Piña ahumada, bergamota, abedul, almizcle y musgo de roble",
    temporada: "Todo el año / Primavera / Verano",
    ocasion: "Eventos, oficina, citas y salidas especiales",
    estilo: "Frutal ahumado de lujo",
    disponible: false
  },
  {
    id: "seed-supremacy-incense-100",
    nombre: "Supremacy Incense 100ml",
    marca: "Afnan",
    img: "https://www.perfume-empire.com/cdn/shop/files/supremacy-incense-by-afnan-cologne-for-men-edp-3-3-3-4-oz-new-in-box-1261559471.jpg?v=1791451930&width=2048",
    precio: 0,
    categorias: ["amaderados", "unisex"],
    aroma: "Incienso, especias cálidas, ámbar y maderas oscuras",
    temporada: "Otoño / Invierno / Noche",
    ocasion: "Cenas, reuniones y clima frío",
    estilo: "Resinoso especiado intenso",
    disponible: false
  },
  {
    id: "seed-afnan-9pm-100",
    nombre: "Afnan 9pm 100ml",
    marca: "Afnan",
    img: "https://aromahouseus.com/cdn/shop/files/9pmBottleandBottle4.png?v=1785211312",
    precio: 0,
    categorias: ["dulces", "hombre"],
    aroma: "Manzana, canela, vainilla, haba tonka y ámbar",
    temporada: "Otoño / Invierno / Noche",
    ocasion: "Antro, fiestas y citas nocturnas",
    estilo: "Dulce juvenil de alta proyección",
    disponible: false
  },
  {
    id: "seed-afnan-9am-100",
    nombre: "Afnan 9am 100ml",
    marca: "Afnan",
    img: "https://pappos.mx/cdn/shop/files/9066effb-f359-47ad-8856-1932dcae5d39.png?v=1798041991&width=1400",
    precio: 0,
    categorias: ["frescos", "unisex"],
    aroma: "Mandarina, cidra, pimienta rosa, lavanda y almizcle limpio",
    temporada: "Primavera / Verano / Día",
    ocasion: "Escuela, oficina y uso diario",
    estilo: "Cítrico fresco energético",
    disponible: false
  },
  {
    id: "seed-afnan-9pm-rebel-100",
    nombre: "9pm Rebel 100ml",
    marca: "Afnan",
    img: "https://www.isramorenoperfumes.com/cdn/shop/files/Afnan9pmRebel_2586672a-7986-4201-83c1-7d820bd6016a.jpg?v=1782164739&width=1445",
    precio: 0,
    categorias: ["dulces", "amaderados", "hombre"],
    aroma: "Piña, mandarina, caramelo, maderas secas y ámbar",
    temporada: "Todo el año / Noche",
    ocasion: "Fiestas, citas y salidas urbanas",
    estilo: "Frutal amaderado dulce",
    disponible: false
  },
  {
    id: "seed-afnan-9pm-night-out-100",
    nombre: "9pm Night Out 100ml",
    marca: "Afnan",
    img: "https://acdn-us.mitiendanube.com/stores/008/095/905/products/rn-image_picker_lib_temp_fad6816d-c822-4539-a14f-892bcf2faf76-49083fede1d10fd3e517876197809085-1024-1024.webp",
    precio: 0,
    categorias: ["dulces", "hombre"],
    aroma: "Especias dulces, vainilla cálida y fondo ambarado",
    temporada: "Otoño / Invierno / Noche",
    ocasion: "Antro, eventos nocturnos y citas",
    estilo: "Nocturno intenso",
    disponible: false
  },
  {
    id: "seed-212-vip-black-100",
    nombre: "212 VIP Black 100ml",
    marca: "Carolina Herrera",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8JSZq789qiegJrlMRc6vWEXoSm8Syj4CdmB__MLi7P_ghITo6BFwyaUQ&s=10",
    precio: 0,
    categorias: ["dulces", "hombre"],
    aroma: "Absenta, anís, lavanda, vainilla negra y almizcle",
    temporada: "Otoño / Invierno / Noche",
    ocasion: "Antro, fiestas y salidas nocturnas",
    estilo: "Nocturno dulce especiado",
    disponible: false
  },
  {
    id: "seed-212-vip-rose-100",
    nombre: "212 VIP Rosé 100ml",
    marca: "Carolina Herrera",
    img: "https://static.sweetcare.com/img/prd/488/v-638592450863709907/carolina-herrera-003694cr-1.webp",
    precio: 0,
    categorias: ["frescos", "dulces", "mujer"],
    aroma: "Champagne rosado, flor de duraznero, almizcle y maderas suaves",
    temporada: "Primavera / Verano / Tardes",
    ocasion: "Brunch, fiestas de día y citas",
    estilo: "Floral frutal chispeante",
    disponible: false
  },
  {
    id: "seed-good-girl-elixir-100",
    nombre: "Good Girl Elixir 100ml",
    marca: "Carolina Herrera",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7pnCu0yOjR8b6qOOOA_F-VmV_NCiz8BcyFjlJic6wFg&s=10",
    precio: 0,
    categorias: ["dulces", "mujer"],
    aroma: "Almendra, cacao, haba tonka, vainilla y flores blancas",
    temporada: "Otoño / Invierno / Noche",
    ocasion: "Eventos de noche, cenas y citas",
    estilo: "Dulce intenso seductor",
    disponible: false
  },
  {
    id: "seed-very-good-girl-glam-100",
    nombre: "Very Good Girl Glam 100ml",
    marca: "Carolina Herrera",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQM8tDbHezWXLHgucI8yAF2HhQY3yumUDT8rofO2sL0YQ&s=10",
    precio: 0,
    categorias: ["dulces", "mujer"],
    aroma: "Cereza negra, almendra amarga, rosa y vainilla Bourbon",
    temporada: "Otoño / Invierno / Noche",
    ocasion: "Fiestas, citas y salidas especiales",
    estilo: "Frutal avainillado glam",
    disponible: false
  },
  {
    id: "seed-good-girl-dazzling-garden-100",
    nombre: "Good Girl Dazzling Garden 100ml",
    marca: "Carolina Herrera",
    img: "https://acdn-us.mitiendanube.com/stores/008/095/905/products/img-2165-c6e40d9a2c6c3fb08a17876191776990-1024-1024.webp",
    precio: 0,
    categorias: ["dulces", "mujer"],
    aroma: "Almendra, nardos, jazmín sambac, cacao y haba tonka",
    temporada: "Otoño / Invierno / Noche",
    ocasion: "Cenas, eventos formales y citas",
    estilo: "Floral oriental elegante",
    disponible: false
  },
  {
    id: "seed-good-girl-glorious-gold-100",
    nombre: "Good Girl Glorious Gold 100ml",
    marca: "Carolina Herrera",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2E076jN3uaBRkvsfUBVttnR09dh2knWide-O3dSGaBQ&s=10",
    precio: 0,
    categorias: ["dulces", "mujer"],
    aroma: "Cacao tostado, café, jazmín, praliné y vainilla",
    temporada: "Otoño / Invierno / Noche",
    ocasion: "Galas, fiestas y noche",
    estilo: "Gourmand floral lujoso",
    disponible: false
  },
  {
    id: "seed-good-girl-fantastic-pink-100",
    nombre: "Good Girl Fantastic Pink 100ml",
    marca: "Carolina Herrera",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRURUQprKD30cD1R9FXP6VYo52FPn2KITg3vJSiKKTpA&s",
    precio: 0,
    categorias: ["dulces", "mujer"],
    aroma: "Almendra, jazmín, nardos, haba tonka y cacao dulce",
    temporada: "Todo el año / Noche",
    ocasion: "Citas, fiestas y salidas especiales",
    estilo: "Dulce femenino icónico",
    disponible: false
  },
  {
    id: "seed-la-bomba-100",
    nombre: "La Bomba 100ml",
    marca: "Carolina Herrera",
    img: "https://http2.mlstatic.com/D_NQ_NP_817410-MLM121868653840_122026-O-perfume-carolina-herrera-la-bomba-eau-de-parfum-100-ml.webp",
    precio: 0,
    categorias: ["dulces", "mujer"],
    aroma: "Notas florales intensas, frutas dulces y fondo avainillado",
    temporada: "Otoño / Invierno / Noche",
    ocasion: "Fiestas, antro y salidas nocturnas",
    estilo: "Floral dulce explosivo",
    disponible: false
  },
  {
    id: "seed-lattafa-asad-elixir-100",
    nombre: "Lattafa Asad Elixir 100ml",
    marca: "Lattafa",
    img: "https://http2.mlstatic.com/D_NQ_NP_920952-CBT120121151858_112026-O.webp",
    precio: 0,
    categorias: ["dulces", "amaderados", "hombre"],
    aroma: "Especias orientales, vainilla, ámbar y maderas cálidas",
    temporada: "Otoño / Invierno",
    ocasion: "Noche, citas y uso diario en frío",
    estilo: "Árabe cálido con estela marcada",
    disponible: false
  },
  {
    id: "seed-khamrah-lattafa-100",
    nombre: "Khamrah Lattafa 100ml",
    marca: "Lattafa",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTA8Yu5wkdq3cSpHJIBlL-N8cCsZzzyX9LI2p6B_H2_rg&s=10",
    precio: 0,
    categorias: ["dulces", "unisex"],
    aroma: "Canela, nuez moscada, dátiles, praliné y vainilla",
    temporada: "Otoño / Invierno / Noche",
    ocasion: "Citas, cenas y clima frío",
    estilo: "Gourmand especiado cálido",
    disponible: false
  },
  {
    id: "seed-wacha-lattafa-100",
    nombre: "Wacha Lattafa 100ml",
    marca: "Lattafa",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9hoBW1cNc_DxyE2JA3ssQXY4bqVy_Pju78KAKDFDgHw&s",
    precio: 0,
    categorias: ["dulces", "amaderados", "unisex"],
    aroma: "Acordes orientales dulces, especias suaves y fondo amaderado",
    temporada: "Otoño / Invierno / Noche",
    ocasion: "Salidas nocturnas y reuniones",
    estilo: "Oriental moderno envolvente",
    disponible: false
  },
  {
    id: "seed-nautica-voyage-100",
    nombre: "Nautica Voyage 100ml",
    marca: "Nautica",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-Nc-XZRcKl1bVzuANYO2UHIODhtuBaYWEMDs24pVNwA&s=10",
    precio: 0,
    categorias: ["frescos", "hombre"],
    aroma: "Manzana verde, hojas verdes, flor de loto y almizcle limpio",
    temporada: "Primavera / Verano / Calor",
    ocasion: "Gym, diario, escuela y tardes calurosas",
    estilo: "Acuático fresco casual",
    disponible: false
  },
  {
    id: "seed-calvin-klein-one-100",
    nombre: "Calvin Klein One 100ml",
    marca: "Calvin Klein",
    img: "https://static.sweetcare.com/img/prd/488/v-638672377188560095/calvin-klein-011598ck-1.webp",
    precio: 0,
    categorias: ["frescos", "unisex"],
    aroma: "Limón, bergamota, té verde, jazmín y almizcle",
    temporada: "Todo el año / Primavera / Verano",
    ocasion: "Diario, trabajo y uso relajado",
    estilo: "Cítrico limpio clásico",
    disponible: false
  },
  {
    id: "seed-club-de-nuit-urban-man-elixir-100",
    nombre: "Club de Nuit Urban Man Elixir 100ml",
    marca: "Armaf",
    img: "https://http2.mlstatic.com/D_NQ_NP_849178-MLA122968603769_122026-O.webp",
    precio: 0,
    categorias: ["frescos", "amaderados", "hombre"],
    aroma: "Cítricos brillantes, lavanda, ambroxan y fondo amaderado",
    temporada: "Todo el año",
    ocasion: "Oficina, citas y salidas versátiles",
    estilo: "Moderno fresco amaderado",
    disponible: false
  },
  {
    id: "seed-lv-pacific-chill-100",
    nombre: "Louis Vuitton Pacific Chill 100ml",
    marca: "Louis Vuitton",
    img: "https://http2.mlstatic.com/D_NQ_NP_686543-CBT121750688564_122026-O.webp",
    precio: 0,
    categorias: ["frescos", "dulces", "unisex"],
    aroma: "Menta, grosella negra, cilantro, albaricoque y dátiles",
    temporada: "Primavera / Verano",
    ocasion: "Vacaciones, playa, brunch y días soleados",
    estilo: "Frutal herbal refrescante",
    disponible: false
  },
  {
    id: "seed-lv-sur-la-route-100",
    nombre: "Louis Vuitton Sur la Route 100ml",
    marca: "Louis Vuitton",
    img: "https://www.boutiquederoyal.com/cdn/shop/files/2_f4951b93-8987-4db7-a9c4-625d5dc702c6_1080x.jpg?v=1752325069",
    precio: 0,
    categorias: ["frescos", "amaderados", "hombre"],
    aroma: "Cítricos vibrantes, pimienta rosa, cardamomo y cedro",
    temporada: "Primavera / Verano / Tardes",
    ocasion: "Viajes, manejo y salidas de día",
    estilo: "Cítrico especiado dinámico",
    disponible: false
  },
  {
    id: "seed-lv-meteore-100",
    nombre: "Louis Vuitton Meteore 100ml",
    marca: "Louis Vuitton",
    img: "https://http2.mlstatic.com/D_NQ_NP_809650-CBT119285347366_112026-O.webp",
    precio: 0,
    categorias: ["frescos", "amaderados", "hombre"],
    aroma: "Mandarina, bergamota, neroli, pimienta negra y vetiver",
    temporada: "Todo el año",
    ocasion: "Reuniones, oficina y citas elegantes",
    estilo: "Limpio especiado sofisticado",
    disponible: false
  },
  {
    id: "seed-lv-les-sables-roses-100",
    nombre: "Louis Vuitton Les Sables Roses 100ml",
    marca: "Louis Vuitton",
    img: "https://productoschinos.com.mx/wp-content/uploads/2026/10/img_1794.jpeg",
    precio: 0,
    categorias: ["amaderados", "dulces", "unisex"],
    aroma: "Rosa, oud, ámbar gris y pimienta negra",
    temporada: "Otoño / Invierno / Noche",
    ocasion: "Eventos de gala, cenas y clima frío",
    estilo: "Oriental amaderado de autor",
    disponible: false
  },
  {
    id: "seed-hawas-atlantis-100",
    nombre: "Hawas Atlantis 100ml",
    marca: "Rasasi",
    img: "https://fraganciasfiord.com.mx/wp-content/uploads/2025/12/Perfume-Hawas-Atlantis-de-Rasasi-en-Fragancias-Fiord-1.jpg",
    precio: 0,
    categorias: ["frescos", "hombre"],
    aroma: "Acordes marinos, cítricos, especias suaves y almizcle",
    temporada: "Primavera / Verano",
    ocasion: "Diario, gimnasio y salidas casuales",
    estilo: "Fresco acuático juvenil",
    disponible: false
  },
  {
    id: "seed-hawas-ice-100",
    nombre: "Hawas Ice 100ml",
    marca: "Rasasi",
    img: "https://http2.mlstatic.com/D_NQ_NP_871293-MLV120763436339_112026-O.webp",
    precio: 0,
    categorias: ["frescos", "dulces", "hombre"],
    aroma: "Manzana helada, limón, ciruela, canela y ámbar",
    temporada: "Todo el año (destaca en calor y tardes)",
    ocasion: "Citas, antro, escuela y uso diario",
    estilo: "Dulce fresco de alto rendimiento",
    disponible: false
  },
  {
    id: "seed-hawas-verde-100",
    nombre: "Hawas Verde 100ml",
    marca: "Rasasi",
    img: "https://changuito-production-3d4f.up.railway.app/api/files/products/cwgaj801n4io0pm/50e30938_e569_4791_a8ea_79b159819b2b_87a968ba4abdeff3ef17742223314849_640_0_4bwe7bhnro.webp",
    precio: 0,
    categorias: ["frescos", "hombre"],
    aroma: "Notas verdes, cítricos frescos, menta y fondo limpio",
    temporada: "Primavera / Verano / Calor",
    ocasion: "Diario, gym y salidas casuales",
    estilo: "Fresco herbal vibrante",
    disponible: false
  },
  {
    id: "seed-hawas-thunder-100",
    nombre: "Hawas Thunder 100ml",
    marca: "Rasasi",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1Pl3Q9f_KFlmMpQ5Q9k985Vsutpt6TRtj9EU2fH4L7g&s",
    precio: 0,
    categorias: ["frescos", "amaderados", "hombre"],
    aroma: "Cítricos eléctricos, especias suaves, lavanda y maderas",
    temporada: "Todo el año / Tardes",
    ocasion: "Citas, escuela y salidas urbanas",
    estilo: "Aromático fresco con punch",
    disponible: false
  },
  {
    id: "seed-hawas-tropical-100",
    nombre: "Hawas Tropical 100ml",
    marca: "Rasasi",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRbKBdcPyOOz-u8vW_47M0km4ehUnzXbW0poxAMCaULNCHJGbK_6BWrt0Jx&s=10",
    precio: 0,
    categorias: ["dulces", "frescos", "hombre"],
    aroma: "Frutas tropicales, coco suave, cítricos y almizcle",
    temporada: "Primavera / Verano / Playa",
    ocasion: "Fiestas, vacaciones y tardes cálidas",
    estilo: "Frutal dulce veraniego",
    disponible: false
  },
  {
    id: "seed-hawas-fire-100",
    nombre: "Hawas Fire 100ml",
    marca: "Rasasi",
    img: "https://framora.com.mx/wp-content/uploads/2025/08/Hawas-fire.jpg",
    precio: 0,
    categorias: ["dulces", "amaderados", "hombre"],
    aroma: "Especias cálidas, ámbar, resinas y fondo dulce",
    temporada: "Otoño / Invierno / Noche",
    ocasion: "Antro, citas y clima frío",
    estilo: "Cálido especiado intenso",
    disponible: false
  },
  {
    id: "seed-hawas-pink-100",
    nombre: "Hawas Pink 100ml",
    marca: "Rasasi",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQU7co3xnjn0mgsw9WFoy5uNGuPUsh0OJii8PNdqPMk7FK4hT0EW88mA2g&s=10",
    precio: 0,
    categorias: ["dulces", "frescos", "mujer"],
    aroma: "Frutas rojas dulces, flores rosas, vainilla y almizcle suave",
    temporada: "Primavera / Verano / Tardes",
    ocasion: "Citas, salidas con amigas y uso diario",
    estilo: "Frutal floral juvenil",
    disponible: false
  },
  {
    id: "seed-odyssey-nexus-100",
    nombre: "Odyssey Nexus 100ml",
    marca: "Armaf",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSf29sG8YG3FLpDEZoE71MKV1xm1FbG5UcGKmnqPIaYvXz1LM7WM7GrOSCQ&s=10",
    precio: 0,
    categorias: ["amaderados", "dulces", "hombre"],
    aroma: "Acordes especiados, maderas cálidas y dulzor moderno",
    temporada: "Otoño / Invierno / Noche",
    ocasion: "Salidas nocturnas, citas y reuniones",
    estilo: "Dulce amaderado versátil",
    disponible: false
  },
  {
    id: "seed-odyssey-mega-100",
    nombre: "Odyssey Mega 100ml",
    marca: "Armaf",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQd6P4kRJJc3ZJOHBTyNR1pqD4im0b6zuzQ6GhumwABrw&s",
    precio: 0,
    categorias: ["frescos", "amaderados", "hombre"],
    aroma: "Cítricos aromáticos, jengibre, salvia y fondo limpio",
    temporada: "Todo el año / Primavera / Verano",
    ocasion: "Oficina, diario y salidas casuales",
    estilo: "Fresco aromático con presencia",
    disponible: false
  },
  {
    id: "seed-odyssey-aqua-100",
    nombre: "Odyssey Aqua 100ml",
    marca: "Armaf",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrbr3KdsEJkxSg4f1ozbwM2bxt9aWcHj-k6Ur-DupndK_jUTIsWg0ag_Y&s=10",
    precio: 0,
    categorias: ["frescos", "hombre"],
    aroma: "Acordes marinos, menta, cítricos y almizcle",
    temporada: "Primavera / Verano / Calor",
    ocasion: "Gym, diario y días soleados",
    estilo: "Acuático refrescante",
    disponible: false
  },
  {
    id: "seed-odyssey-mandarin-sky-elixir-100",
    nombre: "Armaf Odyssey Mandarin Sky Elixir 100ml",
    marca: "Armaf",
    img: "https://veronnaperfumeria.com/cdn/shop/files/WhatsApp_Image_2026-02-10_at_12.30.38_AM_4_1080x.jpg?v=1770701543",
    precio: 0,
    categorias: ["dulces", "hombre"],
    aroma: "Mandarina caramelizada, haba tonka, ámbar y vainilla",
    temporada: "Otoño / Invierno / Noches frescas",
    ocasion: "Citas, fiestas y salidas nocturnas",
    estilo: "Cítrico dulce adictivo",
    disponible: false
  },
  {
    id: "seed-odyssey-toffee-coffee-100",
    nombre: "Odyssey Toffee Coffee 100ml",
    marca: "Armaf",
    img: "https://http2.mlstatic.com/D_NQ_NP_990160-MLA108911942016_032026-O.webp",
    precio: 0,
    categorias: ["dulces", "unisex"],
    aroma: "Café tostado, caramelo toffee, vainilla y ámbar",
    temporada: "Otoño / Invierno / Noche",
    ocasion: "Citas, frío y salidas casuales",
    estilo: "Gourmand dulce intenso",
    disponible: false
  },
  {
    id: "seed-azzaro-forever-wanted-elixir-100",
    nombre: "Azzaro Forever Wanted Elixir 100ml",
    marca: "Azzaro",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXrXr7Wj9NxkTY8XDHdofChOmQ2gCs-O_WB2NYyuqrSg&s=10",
    precio: 0,
    categorias: ["dulces", "amaderados", "hombre"],
    aroma: "Frutas rojas oscuras, cuero suave, especias y ámbar",
    temporada: "Otoño / Invierno / Noche",
    ocasion: "Antro, citas y eventos nocturnos",
    estilo: "Dulce especiado seductor",
    disponible: false
  },
  {
    id: "seed-bharara-niche-100",
    nombre: "Bharara Niche 100ml",
    marca: "Bharara",
    img: "https://http2.mlstatic.com/D_NQ_NP_676887-MLA118064437264_102026-O-perfume-bharara-niche-femme-edp-100ml-floral-intenso-spray-larga-duracion.webp",
    precio: 0,
    categorias: ["frescos", "amaderados", "unisex"],
    aroma: "Cítricos brillantes, notas amaderadas, especias y almizcle",
    temporada: "Todo el año",
    ocasion: "Oficina, citas y salidas elegantes",
    estilo: "Fresco amaderado de alta estela",
    disponible: false
  },
  {
    id: "seed-bharara-onyx-100",
    nombre: "Bharara Onyx 100ml",
    marca: "Bharara",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-t-WizYc2KTylkJD2n90TRVKfIgtgdYmTiegU0ROlZXtRQAl4uhf54fhc&s=10",
    precio: 0,
    categorias: ["amaderados", "dulces", "hombre"],
    aroma: "Especias oscuras, ámbar, maderas nobles y vainilla suave",
    temporada: "Otoño / Invierno / Noche",
    ocasion: "Eventos nocturnos, citas y clima frío",
    estilo: "Amaderado intenso elegante",
    disponible: false
  },
  {
    id: "seed-bharara-rose-100",
    nombre: "Bharara Rose 100ml",
    marca: "Bharara",
    img: "https://http2.mlstatic.com/D_NQ_NP_635864-MLA109740428805_032026-O.webp",
    precio: 0,
    categorias: ["dulces", "mujer"],
    aroma: "Pétalos de rosa, frutas dulces, almizcle blanco y vainilla",
    temporada: "Primavera / Otoño / Noche",
    ocasion: "Citas, fiestas y salidas especiales",
    estilo: "Floral dulce romántico",
    disponible: false
  },
  {
    id: "seed-versace-eros-100",
    nombre: "Versace Eros 100ml",
    marca: "Versace",
    img: "https://perfumegallery.com.mx/cdn/shop/files/80110038612241.png?v=1779486246&width=1946",
    precio: 0,
    categorias: ["frescos", "dulces", "hombre"],
    aroma: "Menta, manzana verde, limón, haba tonka y vainilla",
    temporada: "Todo el año / Noche",
    ocasion: "Antro, fiestas y citas",
    estilo: "Fresco dulce llamativo",
    disponible: false
  },
  {
    id: "seed-dg-light-blue-100",
    nombre: "Dolce y Gabbana Light Blue 100ml",
    marca: "Dolce & Gabbana",
    img: "https://http2.mlstatic.com/D_NQ_NP_706670-MLA85814448057_062025-O.webp",
    precio: 0,
    categorias: ["frescos", "mujer"],
    aroma: "Limón siciliano, manzana verde, bambú, jazmín y cedro",
    temporada: "Primavera / Verano / Calor",
    ocasion: "Diario, playa, oficina y días soleados",
    estilo: "Cítrico fresco icónico",
    disponible: false
  },
  {
    id: "seed-billie-eilish-100",
    nombre: "Billie Eilish 100ml",
    marca: "Billie Eilish",
    img: "https://http2.mlstatic.com/D_NQ_NP_693287-MLA120412549631_102026-O-billie-eilish-eau-de-parfum-100-ml.webp",
    precio: 0,
    categorias: ["dulces", "mujer"],
    aroma: "Vainilla cremosa, cacao, frutos rojos, especias suaves y ámbar",
    temporada: "Otoño / Invierno / Noche",
    ocasion: "Citas, salidas casuales y clima fresco",
    estilo: "Gourmand avainillado acogedor",
    disponible: false
  },
  {
    id: "seed-ariana-grande-ari-100",
    nombre: "Ariana Grande Ari 100ml",
    marca: "Ariana Grande",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyHUFe0OaGPoxpkWIBUcB1s3Lbitdkh61_6ad_Y1qkaYWDQ8HehHKHY-w5&s=10",
    precio: 0,
    categorias: ["dulces", "mujer"],
    aroma: "Pera crujiente, frambuesa, malvavisco, rosa y almizcle",
    temporada: "Primavera / Otoño / Todo el año",
    ocasion: "Diario, escuela, citas y salidas casuales",
    estilo: "Frutal dulce juvenil",
    disponible: false
  },
  {
    id: "seed-ariana-grande-sweet-like-candy-100",
    nombre: "Ariana Grande Sweet Like Candy 100ml",
    marca: "Ariana Grande",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEA8PfhosPuYmBOXpeaT4fc7FU1xGFl6KIdeqUJKNPr0aYwtKGotkGKBP2&s=10",
    precio: 0,
    categorias: ["dulces", "mujer"],
    aroma: "Mora glaseada, pera, crema batida, malvavisco y vainilla",
    temporada: "Todo el año / Tardes",
    ocasion: "Salidas con amigas, citas y uso diario",
    estilo: "Gourmand acaramelado dulce",
    disponible: false
  },
  {
    id: "seed-moschino-toy-2-100",
    nombre: "Moschino Toy 2 100ml",
    marca: "Moschino",
    img: "https://resources.sears.com.mx/medios-plazavip/fotos/productos_sears1/original/2928872.jpg?scale=550",
    precio: 0,
    categorias: ["frescos", "mujer"],
    aroma: "Manzana Granny Smith, mandarina, magnolia, peonía y almizcle limpio",
    temporada: "Primavera / Verano / Día",
    ocasion: "Diario, escuela, oficina y días cálidos",
    estilo: "Floral frutal limpio jabonoso",
    disponible: false
  }
];

const IMAGENES_FORZADAS = {
  "dior sauvage edt 100ml": "https://static.sweetcare.com/img/prd/488/v-638569986229037666/dior-004957di-1.webp",
  "hawas verde 100ml": "https://changuito-production-3d4f.up.railway.app/api/files/products/cwgaj801n4io0pm/50e30938_e569_4791_a8ea_79b159819b2b_87a968ba4abdeff3ef17742223314849_640_0_4bwe7bhnro.webp",
  "bharara niche 100ml": "https://http2.mlstatic.com/D_NQ_NP_676887-MLA118064437264_102026-O-perfume-bharara-niche-femme-edp-100ml-floral-intenso-spray-larga-duracion.webp",
  "good girl dazzling garden 100ml": "https://acdn-us.mitiendanube.com/stores/008/095/905/products/img-2165-c6e40d9a2c6c3fb08a17876191776990-1024-1024.webp",
  "wacha lattafa 100ml": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9hoBW1cNc_DxyE2JA3ssQXY4bqVy_Pju78KAKDFDgHw&s"
};

const gridEl = document.getElementById("catalogo-grid");
const filtrosCatEl = document.getElementById("filtros-categoria");
const filtroDispBtn = document.getElementById("filtro-disponibles");

const modalInfo = document.getElementById("modal-info");
const cerrarInfoBtn = document.getElementById("cerrar-info");
const infoImg = document.getElementById("info-img");
const infoTitulo = document.getElementById("info-titulo");
const infoPrecio = document.getElementById("info-precio");
const infoAroma = document.getElementById("info-aroma");
const infoTemporada = document.getElementById("info-temporada");
const infoOcasion = document.getElementById("info-ocasion");
const infoEstilo = document.getElementById("info-estilo");
const infoEstado = document.getElementById("info-estado");
const infoComprarBtn = document.getElementById("info-comprar-btn");

const modalCompra = document.getElementById("modal-compra");
const cerrarCompraBtn = document.getElementById("cerrar-compra");
const compraTitulo = document.getElementById("compra-titulo");
const compraSub = document.getElementById("compra-sub");
const formCompra = document.getElementById("form-compra");
const clienteNombreInput = document.getElementById("cliente-nombre");
const clienteTelefonoInput = document.getElementById("cliente-telefono");
const compraConfirmacion = document.getElementById("compra-confirmacion");
const btnWaPedido = document.getElementById("btn-wa-pedido");
const btnMailPedido = document.getElementById("btn-mail-pedido");

let perfumes = [];
let categoriaActiva = "todos";
let soloDisponibles = false;
let perfumeSeleccionado = null;

function normalizarNombre(nombre) {
  return String(nombre || "").trim().toLowerCase().replace(/\s+/g, " ");
}

function detectarMarca(p) {
  if (p.marca && String(p.marca).trim() && String(p.marca).trim().toLowerCase() !== "otras") {
    return String(p.marca).trim();
  }
  const n = normalizarNombre(p.nombre);
  if (n.includes("valentino")) return "Valentino";
  if (n.includes("hawas") || n.startsWith("rasasi")) return "Rasasi";
  if (n.startsWith("louis vuitton") || n.startsWith("lv ")) return "Louis Vuitton";
  if (n.startsWith("jean paul gaultier") || n.startsWith("jpg ") || n.startsWith("scandal")) return "Jean Paul Gaultier";
  if (n.includes("dior")) return "Dior";
  if (n.startsWith("creed")) return "Creed";
  if (n.includes("club de nuit") || n.includes("armaf") || n.includes("odyssey") || n.includes("hodisey")) return "Armaf";
  if (n.includes("lattafa") || n.startsWith("khamrah") || n.startsWith("wacha")) return "Lattafa";
  if (n.startsWith("supremacy") || n.startsWith("afnan") || n.startsWith("9pm") || n.startsWith("9am")) return "Afnan";
  if (n.startsWith("212") || n.includes("carolina herrera") || n.includes("good girl") || n.startsWith("la bomba")) return "Carolina Herrera";
  if (n.startsWith("nautica")) return "Nautica";
  if (n.startsWith("calvin klein")) return "Calvin Klein";
  if (n.startsWith("xerjoff")) return "Xerjoff";
  if (n.startsWith("santal 33")) return "Le Labo";
  if (n.startsWith("azzaro")) return "Azzaro";
  if (n.startsWith("bharara")) return "Bharara";
  if (n.includes("acqua di gio") || n.includes("acqua di giò") || n.includes("armani")) return "Giorgio Armani";
  if (n.includes("chanel")) return "Chanel";
  if (n.includes("versace")) return "Versace";
  if (n.includes("yves saint laurent") || n.startsWith("ysl")) return "Yves Saint Laurent";
  if (n.includes("dolce")) return "Dolce & Gabbana";
  if (n.includes("billie eilish")) return "Billie Eilish";
  if (n.includes("ariana grande")) return "Ariana Grande";
  if (n.includes("moschino")) return "Moschino";
  return p.nombre ? p.nombre.split(" ")[0] : "Catálogo";
}

function formatoPrecio(precio) {
  const num = Number(precio || 0);
  return num > 0 ? `$${num.toLocaleString("es-MX")} MXN` : "Consultar precio";
}

function construirLinksPedido({ nombre, telefono, perfume }) {
  const mensaje =
    `Hola, soy "${nombre}" (tel: ${telefono}). ` +
    `¿Aún sigue disponible el perfume "${perfume}"? ` +
    `¿Cuáles son los días, hora que puedes entregar y en dónde podrías?`;

  const esPc = document.body.classList.contains("vista-pc");
  const waUrl = `https://wa.me/${WHATSAPP_NUM}?text=${encodeURIComponent(mensaje)}`;
  const mailUrl = esPc
    ? `https://mail.google.com/mail/?view=cm&fs=1` +
      `&to=${encodeURIComponent(GMAIL_ADMIN)}` +
      `&su=${encodeURIComponent(`Pedido: ${perfume}`)}` +
      `&body=${encodeURIComponent(mensaje)}`
    : `mailto:${encodeURIComponent(GMAIL_ADMIN)}` +
      `?subject=${encodeURIComponent(`Pedido: ${perfume}`)}` +
      `&body=${encodeURIComponent(mensaje)}`;

  return { waUrl, mailUrl, esPc };
}

function renderTarjeta(p) {
  const disp = Boolean(p.disponible);
  const catsTexto = Array.isArray(p.categorias) && p.categorias.length ? p.categorias.join(" • ") : "General";
  const imgSrc = p.img || "";
  return `
    <article class="producto-card" data-id="${p.id}">
      <div class="producto-img-wrap">
        <span class="estado-tag ${disp ? "disponible" : "agotado"}">
          ${disp ? "Disponible" : "Agotado"}
        </span>
        ${
          imgSrc
            ? `<img src="${imgSrc}" alt="${p.nombre || "Perfume"}" loading="lazy" />`
            : `<div class="sin-imagen" style="height:100%;display:flex;align-items:center;justify-content:center;background:#1b2030;color:#9aa4bd;font-size:0.85rem;padding:12px;text-align:center;">Sin foto asignada</div>`
        }
      </div>
      <div class="producto-body">
        <div>
          <h2 class="producto-nombre">${p.nombre || "Perfume"}</h2>
          <p class="producto-meta">${catsTexto}</p>
          <p class="producto-precio">${formatoPrecio(p.precio)}</p>
        </div>
        <div class="producto-acciones">
          <button type="button" class="btn btn-info btn-ver-info" data-id="${p.id}">Ver información</button>
          <button type="button" class="btn btn-comprar btn-adquirir" data-id="${p.id}" ${disp ? "" : "disabled"}>
            ${disp ? "Adquirir producto" : "Agotado"}
          </button>
        </div>
      </div>
    </article>
  `;
}

function renderCatalogo() {
  if (!gridEl) return;

  const filtrados = perfumes.filter((p) => {
    const cats = Array.isArray(p.categorias) ? p.categorias.map((c) => String(c).toLowerCase()) : [];
    const cumpleCat = categoriaActiva === "todos" || cats.includes(categoriaActiva);
    const cumpleDisp = !soloDisponibles || Boolean(p.disponible);
    return cumpleCat && cumpleDisp;
  });

  if (!filtrados.length) {
    gridEl.innerHTML = `<p style="grid-column:1/-1;text-align:center;color:var(--muted);">No hay perfumes que coincidan con este filtro.</p>`;
    return;
  }

  const grupos = new Map();
  for (const p of filtrados) {
    const marca = detectarMarca(p);
    if (!grupos.has(marca)) grupos.set(marca, []);
    grupos.get(marca).push(p);
  }

  const marcasOrdenadas = Array.from(grupos.entries()).sort((a, b) => {
    if (b[1].length !== a[1].length) return b[1].length - a[1].length;
    return a[0].localeCompare(b[0], "es");
  });

  gridEl.innerHTML = marcasOrdenadas
    .map(([marca, items]) => {
      const dispCount = items.filter((x) => Boolean(x.disponible)).length;
      const header = `
        <div class="marca-grupo-header" style="grid-column:1/-1;display:flex;align-items:baseline;justify-content:space-between;gap:12px;margin-top:14px;padding-bottom:6px;border-bottom:1px solid rgba(255,255,255,0.12);">
          <h3 style="margin:0;font-size:1.05rem;">${marca} <span style="opacity:0.7;font-weight:500;">(${items.length})</span></h3>
          <span style="font-size:0.85rem;opacity:0.75;">${dispCount} disponibles</span>
        </div>
      `;
      return header + items.map(renderTarjeta).join("");
    })
    .join("");
}

function abrirModal(modal) {
  if (!modal) return;
  modal.classList.add("abierto");
  modal.setAttribute("aria-hidden", "false");
}

function cerrarModal(modal) {
  if (!modal) return;
  modal.classList.remove("abierto");
  modal.setAttribute("aria-hidden", "true");
}

function abrirInfo(perfume) {
  perfumeSeleccionado = perfume;
  infoImg.src = perfume.img || "";
  infoImg.style.display = perfume.img ? "" : "none";
  infoImg.alt = perfume.nombre || "Perfume";
  infoTitulo.textContent = perfume.nombre || "Perfume";
  infoPrecio.textContent = formatoPrecio(perfume.precio);
  infoAroma.textContent = perfume.aroma || "No especificado";
  infoTemporada.textContent = perfume.temporada || "Todo el año";
  infoOcasion.textContent = perfume.ocasion || "Diario / Citas";
  infoEstilo.textContent = perfume.estilo || "Clásico";
  infoEstado.textContent = perfume.disponible ? "Disponible" : "Agotado";
  infoComprarBtn.disabled = !perfume.disponible;
  abrirModal(modalInfo);
}

function abrirCompra(perfume) {
  perfumeSeleccionado = perfume;
  compraTitulo.textContent = `Adquirir: ${perfume.nombre || "Perfume"}`;
  compraSub.textContent = formatoPrecio(perfume.precio);
  formCompra.reset();
  formCompra.hidden = false;
  compraConfirmacion.hidden = true;
  abrirModal(modalCompra);
}

filtrosCatEl?.addEventListener("click", (e) => {
  const btn = e.target.closest(".filtro-btn[data-cat]");
  if (!btn) return;
  categoriaActiva = btn.dataset.cat;
  filtrosCatEl.querySelectorAll(".filtro-btn").forEach((b) => b.classList.remove("activo"));
  btn.classList.add("activo");
  renderCatalogo();
});

filtroDispBtn?.addEventListener("click", () => {
  soloDisponibles = !soloDisponibles;
  filtroDispBtn.classList.toggle("activo", soloDisponibles);
  renderCatalogo();
});

gridEl?.addEventListener("click", (e) => {
  const btnInfo = e.target.closest(".btn-ver-info");
  const btnCompra = e.target.closest(".btn-adquirir");
  const id = btnInfo?.dataset.id || btnCompra?.dataset.id;
  if (!id) return;

  const perfume = perfumes.find((item) => item.id === id);
  if (!perfume) return;

  if (btnInfo) abrirInfo(perfume);
  if (btnCompra && perfume.disponible) abrirCompra(perfume);
});

infoComprarBtn?.addEventListener("click", () => {
  if (!perfumeSeleccionado || !perfumeSeleccionado.disponible) return;
  cerrarModal(modalInfo);
  abrirCompra(perfumeSeleccionado);
});

cerrarInfoBtn?.addEventListener("click", () => cerrarModal(modalInfo));
cerrarCompraBtn?.addEventListener("click", () => cerrarModal(modalCompra));

[modalInfo, modalCompra].forEach((modal) => {
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) cerrarModal(modal);
  });
});

formCompra?.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!perfumeSeleccionado) return;

  const nombre = clienteNombreInput.value.trim();
  const telefono = clienteTelefonoInput.value.trim();
  if (!nombre || !telefono) return;

  const submitBtn = formCompra.querySelector('button[type="submit"]');
  if (submitBtn) submitBtn.disabled = true;

  try {
    await addDoc(collection(db, "pedidos_perfumes"), {
      nombre,
      telefono,
      perfume: perfumeSeleccionado.nombre || "",
      perfumeId: perfumeSeleccionado.id || "",
      precio: Number(perfumeSeleccionado.precio || 0),
      creadoEn: serverTimestamp()
    });

    const { waUrl, mailUrl, esPc } = construirLinksPedido({
      nombre,
      telefono,
      perfume: perfumeSeleccionado.nombre || "Perfume"
    });

    btnWaPedido.href = waUrl;
    btnMailPedido.href = mailUrl;
    if (esPc) {
      btnMailPedido.target = "_blank";
      btnMailPedido.rel = "noopener";
    } else {
      btnMailPedido.removeAttribute("target");
      btnMailPedido.removeAttribute("rel");
    }
    btnMailPedido.textContent = "Enviar por Gmail";

    formCompra.hidden = true;
    compraConfirmacion.hidden = false;
  } finally {
    if (submitBtn) submitBtn.disabled = false;
  }
});

// Manual: agrega a Firestore los perfumes de respaldo que aún no existan
window.seedPerfumesAgotados = async function seedPerfumesAgotados() {
  const colRef = collection(db, "perfumes");
  const snap = await getDocs(colRef);
  const existentes = new Set(snap.docs.map((d) => normalizarNombre(d.data().nombre)));

  let agregados = 0;
  for (const item of PERFUMES_RESPALDO_AGOTADOS) {
    if (existentes.has(normalizarNombre(item.nombre))) continue;
    const { id: _ignore, ...payload } = item;
    await addDoc(colRef, {
      ...payload,
      disponible: false,
      creadoEn: serverTimestamp()
    });
    agregados += 1;
  }
  console.log(`Seed terminado: ${agregados} perfumes agregados como agotados.`);
  return agregados;
};

// Sincroniza marcas, fichas e imágenes hacia Firestore (incluyendo los ya existentes)
window.actualizarFichasPerfumes = async function actualizarFichasPerfumes() {
  const snap = await getDocs(collection(db, "perfumes"));
  const mapaSeed = new Map(
    PERFUMES_RESPALDO_AGOTADOS.map((p) => [normalizarNombre(p.nombre), p])
  );

  let actualizados = 0;
  for (const d of snap.docs) {
    const data = d.data();
    const norm = normalizarNombre(data.nombre);
    const seed = mapaSeed.get(norm);
    const marcaDetectada = detectarMarca({ ...data, marca: seed?.marca || data.marca });

    const patch = {
      marca: marcaDetectada
    };

    if (seed) {
      patch.aroma = data.aroma || seed.aroma;
      patch.temporada = data.temporada || seed.temporada;
      patch.ocasion = data.ocasion || seed.ocasion;
      patch.estilo = data.estilo || seed.estilo;
      if (seed.img && data.img !== seed.img) {
        patch.img = seed.img;
      }
    }

    if (IMAGENES_FORZADAS[norm] && data.img !== IMAGENES_FORZADAS[norm]) {
      patch.img = IMAGENES_FORZADAS[norm];
    }

    await updateDoc(doc(db, "perfumes", d.id), patch);
    actualizados += 1;
  }
  console.log(`Marcas, fichas e imágenes actualizadas en Firestore: ${actualizados}`);
  return actualizados;
};

window.limpiarDuplicadosPerfumes = async function limpiarDuplicadosPerfumes() {
  const snap = await getDocs(collection(db, "perfumes"));
  const grupos = new Map();

  for (const d of snap.docs) {
    const key = normalizarNombre(d.data().nombre);
    if (!grupos.has(key)) grupos.set(key, []);
    grupos.get(key).push({ id: d.id, ...d.data() });
  }

  let borrados = 0;
  for (const [, docs] of grupos.entries()) {
    if (docs.length <= 1) continue;
    docs.sort((a, b) => {
      const scoreA = (a.disponible ? 2 : 0) + (Number(a.precio || 0) > 0 ? 1 : 0);
      const scoreB = (b.disponible ? 2 : 0) + (Number(b.precio || 0) > 0 ? 1 : 0);
      return scoreB - scoreA;
    });
    for (const extra of docs.slice(1)) {
      await deleteDoc(doc(db, "perfumes", extra.id));
      borrados += 1;
    }
  }
  console.log(`Listo: ${borrados} duplicados borrados.`);
  return borrados;
};

onSnapshot(
  collection(db, "perfumes"),
  (snap) => {
    const mapa = new Map();
    for (const d of snap.docs) {
      const item = { id: d.id, ...d.data() };
      const key = normalizarNombre(item.nombre);
      const prev = mapa.get(key);
      if (!prev) {
        mapa.set(key, item);
      } else {
        const scorePrev = (prev.disponible ? 2 : 0) + (Number(prev.precio || 0) > 0 ? 1 : 0);
        const scoreItem = (item.disponible ? 2 : 0) + (Number(item.precio || 0) > 0 ? 1 : 0);
        if (scoreItem > scorePrev) mapa.set(key, item);
      }
    }
    perfumes = Array.from(mapa.values());
    renderCatalogo();
  },
  (err) => {
    console.error("Error leyendo perfumes:", err);
    perfumes = [...PERFUMES_RESPALDO_AGOTADOS];
    renderCatalogo();
  }
);