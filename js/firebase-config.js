import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

export const firebaseConfig = {
  apiKey: "AIzaSyCNTi1TTEpFXSFqeW2c4KeDu55:ZBNVyuo",
  authDomain: "perfumes-b244b.firebaseapp.com",
  projectId: "perfumes-b244b",
  storageBucket: "perfumes-b244b.firebasestorage.app",
  messagingSenderId: "784816486115",
  appId: "1:784816486115:web:f89b4241f8303607a237d6"
};

export const CONTACTO_CONFIG = {
  whatsappNumero: "526634579244",
  correoTienda: "tu-correo@ejemplo.com",
  horariosEntrega: "Lunes a sábado de 17:00 a 21:00"
};

export const PERFUMES_INICIALES = [
  {
    id: "miss-dior-parfum-100ml",
    nombre: "Miss Dior Parfum 100ml",
    precio: 0,
    disponible: true,
    categorias: ["dulces", "mujer"],
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRetUTKqgAx2aBt0jyemLzoGS5A71vyKz1ZvmZdMDGrHmZ9CgdTYmF-ypY&s=10",
    aroma: "Jazmín estrellado, fresa silvestre, durazno, ámbar y maderas.",
    temporada: "Primavera, otoño y noches especiales.",
    ocasion: "Citas, eventos elegantes y salidas especiales.",
    estilo: "Floral afrutado, dulce, sofisticado y femenino."
  },
  {
    id: "rasasi-hawas-malibu-100ml",
    nombre: "Rasasi Hawas Malibu 100ml",
    precio: 0,
    disponible: true,
    categorias: ["frescos", "dulces", "hombre"],
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3utUhPiObKo-b17UvZ1pu20Bdh5i-7qys9GHIVNHnLw&s",
    aroma: "Cítricos tropicales, manzana, notas acuáticas, ámbar gris y almizcle.",
    temporada: "Primavera y verano.",
    ocasion: "Playa, salidas de día, calor y uso casual.",
    estilo: "Fresco, tropical, vibrante y juvenil."
  },
  {
    id: "bleu-de-chanel-100ml",
    nombre: "Bleu de Chanel 100ml",
    precio: 0,
    disponible: true,
    categorias: ["frescos", "amaderados", "hombre"],
    img: "https://i5-mx.walmartimages.com/asr/4c5a6ce0-56fe-49ae-987d-08a7868f587a.1dadb59af71f20a2c6fe81d40e551da2.jpeg?odnHeight=612&odnWidth=612&odnBg=FFFFFF",
    aroma: "Toronja, limón, menta, jengibre, incienso, sándalo y cedro.",
    temporada: "Todo el año.",
    ocasion: "Oficina, citas, eventos formales y uso diario.",
    estilo: "Elegante, limpio, amaderado y versátil."
  },
  {
    id: "versace-eros-flame-100ml",
    nombre: "Versace Eros Flame 100ml",
    precio: 0,
    disponible: true,
    categorias: ["dulces", "amaderados", "hombre"],
    img: "https://http2.mlstatic.com/D_NQ_NP_829830-MLA112661409706_062026-O.webp",
    aroma: "Mandarina, pimienta negra, romero, vainilla, haba tonka y sándalo.",
    temporada: "Otoño, invierno y salidas nocturnas.",
    ocasion: "Fiestas, antro, citas y noches frescas.",
    estilo: "Intenso, cálido, seductor y llamativo."
  },
  {
    id: "armaf-odyssey-mandarin-sky-100ml",
    nombre: "Armaf Odyssey Mandarin Sky 100ml",
    precio: 0,
    disponible: true,
    categorias: ["dulces", "hombre"],
    img: "https://comprarenchile.cl/cdn/shop/files/Odyssey-Mandarin-Sky-3.jpg?v=1787240508&width=600",
    aroma: "Mandarina, naranja, caramelo, haba tonka, salvia y vetiver.",
    temporada: "Otoño, invierno y tardes/noches.",
    ocasion: "Salidas casuales, citas y reuniones.",
    estilo: "Dulce acaramelado, moderno y atractivo."
  },
  {
    id: "acqua-di-gio-profondo-125ml",
    nombre: "Acqua di Giò Profondo 125ml",
    precio: 0,
    disponible: true,
    categorias: ["frescos", "hombre"],
    img: "https://www.kalista-parfums.com/239391-thickbox_default/acqua-di-gio-profondo-eau-de-parfum.jpg",
    aroma: "Notas marinas, bergamota, mandarina verde, romero, lavanda y pachulí.",
    temporada: "Primavera, verano y días calurosos.",
    ocasion: "Uso diario, trabajo, gimnasio y salidas de día.",
    estilo: "Acuático, fresco profundo, limpio y masculino."
  },
  {
    id: "212-sexy-men-100ml",
    nombre: "212 Sexy Men EDT 100ml",
    precio: 0,
    disponible: true,
    categorias: ["dulces", "amaderados", "hombre"],
    img: "https://fraganciasfiord.com.mx/wp-content/uploads/2023/04/212-Sexy-Men-100-ml-carolina-herrera-perfume-original-fragancias-fiord-olor.png",
    aroma: "Mandarina, bergamota, pimienta, cardamomo, vainilla, ámbar y sándalo.",
    temporada: "Otoño, invierno y noches.",
    ocasion: "Citas, salidas románticas y fiestas.",
    estilo: "Sensual, dulce especiado y nocturno."
  },
  {
    id: "dior-sauvage-edt-100ml",
    nombre: "Dior Sauvage EDT 100ml",
    precio: 0,
    disponible: true,
    categorias: ["frescos", "hombre"],
    img: "https://http2.mlstatic.com/D_NQ_NP_683242-MLA104012239999_012026-O.webp",
    aroma: "Bergamota de Calabria, pimienta de Sichuan, lavanda y ambroxan.",
    temporada: "Todo el año.",
    ocasion: "Uso diario, escuela, trabajo o salida casual.",
    estilo: "Fresco, potente, versátil y magnético."
  },
  {
    id: "valentino-born-in-roma-intense-100ml",
    nombre: "Valentino Uomo Born in Roma Intense 100ml",
    precio: 0,
    disponible: true,
    categorias: ["dulces", "amaderados", "hombre"],
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKshh_fOTx01qbizZpFkPKX8UVv7d3A4zmEPN3v9JQAg&s=10",
    aroma: "Vainilla Bourbon, lavanda y vetiver ahumado.",
    temporada: "Otoño, invierno y noches.",
    ocasion: "Citas, fiestas y salidas nocturnas.",
    estilo: "Dulce avainillado, elegante y seductor."
  },
  {
    id: "yves-saint-laurent-100ml",
    nombre: "Yves Saint Laurent 100ml",
    precio: 0,
    disponible: true,
    categorias: ["frescos", "amaderados", "hombre"],
    img: "https://http2.mlstatic.com/D_NQ_NP_800868-MLA110698926376_052026-O.webp",
    aroma: "Manzana verde, bergamota, jengibre, salvia, bayas de enebro y cedro.",
    temporada: "Todo el año.",
    ocasion: "Uso diario, citas, escuela y oficina.",
    estilo: "Fresco aromático, limpio y moderno."
  }
];

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);