import { computed, inject } from "@angular/core";
import { Product } from "./models/product";
import { patchState, signalMethod, signalStore, withComputed, withMethods, withState } from '@ngrx/signals';
import { produce } from 'immer';
import { Toaster } from "./services/toaster";
import { CartItem } from "./models/cart";

export type EcommerceState = {
  products: Product[];
  category: string;
  wishListItems: Product[];
  cartItems: CartItem[]
}

export const EcommerceStore = signalStore(
  {
    providedIn: 'root'
  },
  withState({
    products: [
    {
      "id": '1',
      "name": "Laptop Pro 14",
      "description": "Laptop ligera con 16GB de RAM y SSD de 512GB, ideal para trabajo y estudio.",
      "price": 899.99,
      "imageUrl": "https://laptronic.pe/catalogo/wp-content/uploads/Macbook-Pro-14-M1-2021.jpg",
      "rating": 4.7,
      "reviewCount": 245,
      "inStock": true,
      "category": "Laptops"
    },
    {
      "id": '2',
      "name": "Laptop Gamer X15",
      "description": "Equipo de alto rendimiento con tarjeta gráfica dedicada y pantalla 144Hz.",
      "price": 1299.99,
      "imageUrl": "https://http2.mlstatic.com/D_Q_NP_683869-MPE51137689042_082022-F.webp",
      "rating": 4.8,
      "reviewCount": 318,
      "inStock": true,
      "category": "Laptops"
    },
    {
      "id": '3',
      "name": "Laptop Ultraligera Air 13",
      "description": "Portátil compacto con batería de larga duración y diseño premium.",
      "price": 749.99,
      "imageUrl": "https://www.lacuracao.pe/media/catalog/product/o/r/orig_m5-sky_451816.jpg?quality=85&bg-color=255,255,255&fit=bounds&height=700&width=700&canvas=700:700",
      "rating": 4.6,
      "reviewCount": 198,
      "inStock": true,
      "category": "Laptops"
    },
    {
      "id": '4',
      "name": "Laptop Business 15",
      "description": "Pensada para productividad, con teclado cómodo y lector de huellas.",
      "price": 999.99,
      "imageUrl": "https://m.media-amazon.com/images/I/71DYFAP4RfL._AC_SL1500_.jpg",
      "rating": 4.5,
      "reviewCount": 162,
      "inStock": true,
      "category": "Laptops"
    },
    {
      "id": '5',
      "name": "Laptop Convertible 2 en 1",
      "description": "Pantalla táctil giratoria para usar como laptop o tablet.",
      "price": 849.99,
      "imageUrl": "https://p4-ofp.static.pub//fes/cms/2025/11/25/eft3157vl5zwbj09kapmy1z1com3b0293998.png?width=584&height=584",
      "rating": 4.4,
      "reviewCount": 133,
      "inStock": true,
      "category": "Laptops"
    },
    {
      "id": '6',
      "name": "Laptop Estudiantil 15",
      "description": "Opción económica para clases, navegación y trabajo básico.",
      "price": 549.99,
      "imageUrl": "https://smartbusiness.pe/cdn/shop/files/hp-laptop-hp-15-fd1253la-156-intel-core-ultra-5-125h-con-npu-ia-16gb-ram-ddr5-512gb-ssd-pantalla-fhd-freedos-c2ld3la-first-variant-sku-4012672.png?v=1775825892",
      "rating": 4.2,
      "reviewCount": 87,
      "inStock": true,
      "category": "Laptops"
    },
    {
      "id": '7',
      "name": "Laptop Creator 16",
      "description": "Ideal para diseño y edición, con gran pantalla y alto rendimiento.",
      "price": 1499.99,
      "imageUrl": "https://storage-asset.msi.com/global/picture/product/product_1711525978368274d83bb4af0abbc49d138cb9e367.webp",
      "rating": 4.9,
      "reviewCount": 211,
      "inStock": true,
      "category": "Laptops"
    },
    {
      "id": '8',
      "name": "Laptop Mini 11",
      "description": "Compacta y fácil de transportar para uso básico.",
      "price": 399.99,
      "imageUrl": "https://m.media-amazon.com/images/I/714QOKTTTwL._AC_SY300_SX300_QL70_ML2_.jpg",
      "rating": 4.1,
      "reviewCount": 64,
      "inStock": true,
      "category": "Laptops"
    },
    {
      "id": '9',
      "name": "Laptop Workstation 17",
      "description": "Potencia profesional para tareas exigentes y multitarea avanzada.",
      "price": 1799.99,
      "imageUrl": "https://pe-media.hptiendaenlinea.com/catalog/product/cache/b3b166914d87ce343d4dc5ec5117b502/8/D/8DT73LA-1_T1679072183.png",
      "rating": 4.8,
      "reviewCount": 95,
      "inStock": true,
      "category": "Laptops"
    },
    {
      "id": '10',
      "name": "Laptop Eco 14",
      "description": "Modelo eficiente en consumo energético con buen rendimiento general.",
      "price": 629.99,
      "imageUrl": "https://www.red-dot.org/index.php?f=160136&token=076fb465d1c9b7abde5e69feb041529e155da58a&eID=tx_solr_image&size=large&usage=slider",
      "rating": 4.3,
      "reviewCount": 74,
      "inStock": true,
      "category": "Laptops"
    },

    {
      "id": '11',
      "name": "Smartphone Nova S",
      "description": "Teléfono con cámara triple, pantalla AMOLED y carga rápida.",
      "price": 699.99,
      "imageUrl": "https://www.peru-smart.com/wp-content/uploads/2023/11/CELU654NEGRO-128GB.jpg",
      "rating": 4.7,
      "reviewCount": 388,
      "inStock": true,
      "category": "Smartphones"
    },
    {
      "id": '12',
      "name": "Smartphone Max One",
      "description": "Pantalla grande, batería de larga duración y alto almacenamiento.",
      "price": 799.99,
      "imageUrl": "https://pe.celulares.com/fotos/blackview-max-1-2-80759-g-alt.jpg",
      "rating": 4.6,
      "reviewCount": 266,
      "inStock": true,
      "category": "Smartphones"
    },
    {
      "id": '13',
      "name": "Smartphone Lite 5G",
      "description": "Modelo accesible con conectividad 5G y buen desempeño diario.",
      "price": 459.99,
      "imageUrl": "https://mercury.vtexassets.com/arquivos/ids/11948856-800-800?v=638123849991400000&width=800&height=800&aspect=true",
      "rating": 4.3,
      "reviewCount": 154,
      "inStock": true,
      "category": "Smartphones"
    },
    {
      "id": '14',
      "name": "Smartphone Pro Camera",
      "description": "Enfoque en fotografía móvil con sensor principal de alta resolución.",
      "price": 999.99,
      "imageUrl": "https://static0.pocketlintimages.com/wordpress/wp-content/uploads/wm/2025/09/iphone-17-pro-camera-bump.jpg?q=49&fit=crop&w=750&dpr=2",
      "rating": 4.8,
      "reviewCount": 301,
      "inStock": true,
      "category": "Smartphones"
    },
    {
      "id": '15',
      "name": "Smartphone Compact",
      "description": "Diseño pequeño, cómodo para una mano y rendimiento equilibrado.",
      "price": 599.99,
      "imageUrl": "https://www.stuff.tv/wp-content/uploads/sites/2/2023/06/Asus-Zenfone-10-review-lead.jpg?w=1024",
      "rating": 4.4,
      "reviewCount": 118,
      "inStock": true,
      "category": "Smartphones"
    },
    {
      "id": '16',
      "name": "Smartphone Gamer",
      "description": "Optimizado para juegos con refrigeración avanzada y pantalla rápida.",
      "price": 849.99,
      "imageUrl": "https://http2.mlstatic.com/D_Q_NP_2X_677181-MLA113482092681_062026-T.webp",
      "rating": 4.7,
      "reviewCount": 230,
      "inStock": true,
      "category": "Smartphones"
    },
    {
      "id": '17',
      "name": "Smartphone Dual SIM",
      "description": "Perfecto para trabajo y uso personal en un solo equipo.",
      "price": 529.99,
      "imageUrl": "https://www.crosscall.com/cdn/shop/files/TelDoubleSIM.jpg?v=1752677362&width=1050&height=1181.25",
      "rating": 4.2,
      "reviewCount": 96,
      "inStock": true,
      "category": "Smartphones"
    },
    {
      "id": '18',
      "name": "Smartphone Pro Max",
      "description": "Terminal premium con gran batería y pantalla de alta calidad.",
      "price": 1199.99,
      "imageUrl": "https://i02.appmifile.com/788_item_pe/18/06/2026/d90def3d70f183913773d5df0371b09c.png?thumb=1&w=400&q=85",
      "rating": 4.9,
      "reviewCount": 412,
      "inStock": true,
      "category": "Smartphones"
    },
    {
      "id": '19',
      "name": "Smartphone Youth",
      "description": "Opciones modernas para redes sociales, fotos y streaming.",
      "price": 379.99,
      "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJ8WnGsSUjuLQFlYbhIb1iYYBb_8snyJqPu3f6dP2_Wap24w4lbm62jMQ&s=10",
      "rating": 4.1,
      "reviewCount": 73,
      "inStock": true,
      "category": "Smartphones"
    },
    {
      "id": '20',
      "name": "Smartphone Rugged",
      "description": "Resistente al polvo y a salpicaduras, ideal para uso exigente.",
      "price": 649.99,
      "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQr__xXDAx9a7C0mJ0rDzq8MSYFBOdVo1ELd2SOrwzqtcvC_V8c77vR3xyz&s=10",
      "rating": 4.5,
      "reviewCount": 140,
      "inStock": true,
      "category": "Smartphones"
    },

    {
      "id": '21',
      "name": "Audífonos Bluetooth Flex",
      "description": "Audífonos inalámbricos con buena autonomía y estuche de carga.",
      "price": 59.99,
      "imageUrl": "https://promart.vteximg.com.br/arquivos/ids/7939745-1000-1000/imageUrl_1.jpg?v=638493320978500000",
      "rating": 4.4,
      "reviewCount": 215,
      "inStock": true,
      "category": "Audio"
    },
    {
      "id": '22',
      "name": "Audífonos Gaming Pro",
      "description": "Con micrófono integrado y sonido envolvente para juegos.",
      "price": 89.99,
      "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQMbfyfFE44GLnRhlyjcMwFT_OhJrHA1NRhZt6S07WGo02d8_-yqF1jD7Y&s=10",
      "rating": 4.7,
      "reviewCount": 190,
      "inStock": true,
      "category": "Audio"
    },
    {
      "id": '23',
      "name": "Parlante Bluetooth Mini",
      "description": "Compacto, portátil y con sonido claro para exteriores.",
      "price": 24.99,
      "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRcLDDmiTzg7AUuN4engJ-CRlfRXDawX_CdcR_ZomFzRU3ccMokbqUt_WGz&s=10",
      "rating": 4.2,
      "reviewCount": 88,
      "inStock": true,
      "category": "Audio"
    },
    {
      "id": '24',
      "name": "Parlante Torre Bass",
      "description": "Sistema de sonido potente con graves reforzados.",
      "price": 149.99,
      "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdImdD85HT5EP_3-Ytm2xTkSBodlSbd4vaI-vhON93Zw&s",
      "rating": 4.6,
      "reviewCount": 167,
      "inStock": true,
      "category": "Audio"
    },
    {
      "id": '25',
      "name": "Barra de Sonido Cinema",
      "description": "Mejora el audio del televisor con efecto envolvente.",
      "price": 199.99,
      "imageUrl": "https://www.jbl.com.pe/dw/image/v2/BFND_PRD/on/demandware.static/-/Sites-masterCatalog_Harman/default/dw74567a5a/JBL_CINEMA_SB_580_590_HERO_49110_x3.png?sw=320&sh=320",
      "rating": 4.5,
      "reviewCount": 146,
      "inStock": true,
      "category": "Audio"
    },
    {
      "id": '26',
      "name": "Micrófono USB Studio",
      "description": "Micrófono para streaming, podcasts y videollamadas.",
      "price": 69.99,
      "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTE4oyKlJfonYxVEqLlJu7bgagqXlm2B1_mXKbg3TV-eP-HOkKjACuPsCs&s=10",
      "rating": 4.8,
      "reviewCount": 221,
      "inStock": true,
      "category": "Audio"
    },
    {
      "id": '27',
      "name": "Audífonos Over-Ear Comfort",
      "description": "Diseño acolchado para uso prolongado con sonido balanceado.",
      "price": 79.99,
      "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSUdqGQOdhKL5Ep-MznxWMgWT69S_orn9Hvu56NHA-Dg&s",
      "rating": 4.3,
      "reviewCount": 104,
      "inStock": true,
      "category": "Audio"
    },
    {
      "id": '28',
      "name": "Parlante Inteligente Home",
      "description": "Altavoz con asistente de voz y conectividad Wi-Fi.",
      "price": 129.99,
      "imageUrl": "https://promart.vteximg.com.br/arquivos/ids/10728778/imageUrl_1.jpg?v=639145945697570000",
      "rating": 4.4,
      "reviewCount": 132,
      "inStock": true,
      "category": "Audio"
    },
    {
      "id": '29',
      "name": "Adaptador DAC Hi-Fi",
      "description": "Convertidor de audio para mejorar la calidad de sonido.",
      "price": 49.99,
      "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRSMcBSi9pKqyliu-UivpwNCqmMcpV-0FlxUzq2Ng8qR3pjPulL6mjudK4B&s=10",
      "rating": 4.6,
      "reviewCount": 79,
      "inStock": true,
      "category": "Audio"
    },
    {
      "id": '30',
      "name": "Auriculares Deportivos",
      "description": "Resistentes al sudor y ajustados para entrenamiento.",
      "price": 44.99,
      "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSI9-Ab3onEG7Qy4lBrLxQi2C1B40lSLcuw-DXiJ-YH8ahw56be7CelgA4&s=10",
      "rating": 4.2,
      "reviewCount": 90,
      "inStock": true,
      "category": "Audio"
    },

    {
      "id": '31',
      "name": "Smartwatch Fit X",
      "description": "Reloj inteligente con monitoreo de salud y actividad física.",
      "price": 129.99,
      "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_976131-MLU69631592100_052023-O.webp",
      "rating": 4.5,
      "reviewCount": 240,
      "inStock": true,
      "category": "Wearables"
    },
    {
      "id": '32',
      "name": "Smartwatch Pro Active",
      "description": "Con GPS integrado y modos deportivos avanzados.",
      "price": 179.99,
      "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQFBDXj0GgtPPaVLYYYq376tUOi3Dd8KLTrGH7x0Np_dg&s",
      "rating": 4.7,
      "reviewCount": 188,
      "inStock": true,
      "category": "Wearables"
    },
    {
      "id": '33',
      "name": "Pulsera Smart Band",
      "description": "Pulsera ligera con control de sueño y pasos.",
      "price": 49.99,
      "imageUrl": "https://media.falabella.com/falabellaPE/146051499_01/w=1004,h=1500,fit=pad",
      "rating": 4.2,
      "reviewCount": 133,
      "inStock": true,
      "category": "Wearables"
    },
    {
      "id": '34',
      "name": "Smartwatch Kids",
      "description": "Diseñado para niños con funciones básicas de seguridad.",
      "price": 59.99,
      "imageUrl": "https://www.peru-smart.com/wp-content/uploads/2024/10/SWAT1008ROSADO_0.jpg",
      "rating": 4.1,
      "reviewCount": 76,
      "inStock": true,
      "category": "Wearables"
    },
    {
      "id": '35',
      "name": "Reloj Deportivo GPS",
      "description": "Ideal para corredores y ciclistas.",
      "price": 159.99,
      "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4iqc6yjXeZlehxFdrNxCzGMyde6q5JCPq-hhBNhY4M589uzKpQWMxz08&s=10",
      "rating": 4.6,
      "reviewCount": 149,
      "inStock": true,
      "category": "Wearables"
    },
    {
      "id": '36',
      "name": "Smartwatch Elegant",
      "description": "Diseño premium para uso diario y ocasiones formales.",
      "price": 149.99,
      "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTXhnCRuum8qmYLcxF-9Bs1yRqzTo-QxaxGUywOr5a5Q&s=10",
      "rating": 4.4,
      "reviewCount": 102,
      "inStock": true,
      "category": "Wearables"
    },
    {
      "id": '37',
      "name": "Banda Fitness Slim",
      "description": "Super ligera y cómoda para seguimiento básico de actividad.",
      "price": 39.99,
      "imageUrl": "https://cdn11.bigcommerce.com/s-p89g8w2tc9/products/413/images/1566/Set-de-5-Bandas-Elsticas-de-Resistencia-3__87459.1705499693.1280.1280.jpg?c=1",
      "rating": 4.0,
      "reviewCount": 61,
      "inStock": true,
      "category": "Wearables"
    },
    {
      "id": '38',
      "name": "Smartwatch AMOLED",
      "description": "Pantalla brillante con batería de larga duración.",
      "price": 199.99,
      "imageUrl": "https://promart.vteximg.com.br/arquivos/ids/8811334-1000-1000/imageUrl_1.jpg?v=638815918442230000",
      "rating": 4.8,
      "reviewCount": 210,
      "inStock": true,
      "category": "Wearables"
    },
    {
      "id": '39',
      "name": "Pulsera Running",
      "description": "Monitoreo de entrenamientos y ritmo cardíaco.",
      "price": 54.99,
      "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwwDpTunUvg5uqzlC4Nee458GT7XkTmlwLWJSJAyYEFX67Dcld-rF9iJmK&s=10",
      "rating": 4.3,
      "reviewCount": 88,
      "inStock": true,
      "category": "Wearables"
    },
    {
      "id": '40',
      "name": "Smartwatch Health Plus",
      "description": "Orientado a bienestar con sensores de salud y sueño.",
      "price": 189.99,
      "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSk_Mr1LTqrPgPh2DgsoZINNrpSqVMvGWh_C5VQ8fPp-w&s=10",
      "rating": 4.7,
      "reviewCount": 176,
      "inStock": true,
      "category": "Wearables"
    },

    {
      "id": '41',
      "name": "Router WiFi 6",
      "description": "Router de alta velocidad para hogares y pequeñas oficinas.",
      "price": 119.99,
      "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTP8UcK1jYU2wrfaQ3X7TiWCCe1LtYwia_H9SX1kKTG4UTnZCOgQ7ebmCc&s=10",
      "rating": 4.6,
      "reviewCount": 210,
      "inStock": true,
      "category": "Redes"
    },
    {
      "id": '42',
      "name": "Extensor de Señal",
      "description": "Amplía la cobertura inalámbrica de la red doméstica.",
      "price": 34.99,
      "imageUrl": "https://promart.vteximg.com.br/arquivos/ids/925139-1000-1000/image-c31d8cb042b143a1bec40cbbca31b26a.jpg?v=637563403733730000",
      "rating": 4.2,
      "reviewCount": 97,
      "inStock": true,
      "category": "Redes"
    },
    {
      "id": '43',
      "name": "Switch Gigabit 8 Puertos",
      "description": "Conectividad estable para múltiples dispositivos.",
      "price": 49.99,
      "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQ_y6wnLOeNRQ6Ci-FVGcDtD_zSa8PrG810UZiUr1Nx8PvvfMtEhAyteNc&s=10",
      "rating": 4.4,
      "reviewCount": 121,
      "inStock": true,
      "category": "Redes"
    },
    {
      "id": '44',
      "name": "Adaptador USB WiFi",
      "description": "Solución sencilla para agregar conectividad inalámbrica.",
      "price": 14.99,
      "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStRZswB7IX4bR5oNJz5UIVbk5Gm96E9Zz4UkvHlSwFNA1ZlsIgWVtFsxU&s=10",
      "rating": 4.1,
      "reviewCount": 69,
      "inStock": true,
      "category": "Redes"
    },
    {
      "id": '45',
      "name": "Cable Ethernet 10m",
      "description": "Cable de red resistente y de alto rendimiento.",
      "price": 9.99,
      "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQKCJqIweqQ-RNuIdXp3zKyQ_jFBChHfh7ESFdd-364Fs4BRqUKLKODbKe5&s=10",
      "rating": 4.3,
      "reviewCount": 80,
      "inStock": true,
      "category": "Redes"
    },
    {
      "id": '46',
      "name": "Router Mesh Nodo",
      "description": "Nodo adicional para sistemas de cobertura total.",
      "price": 89.99,
      "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_967929-MPE77410821159_072024-O.webp",
      "rating": 4.5,
      "reviewCount": 111,
      "inStock": true,
      "category": "Redes"
    },
    {
      "id": '47',
      "name": "Firewall Básico",
      "description": "Equipo de seguridad de red para pequeñas empresas.",
      "price": 149.99,
      "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKGus-qQGNkVZQfX8NdKCFuJGyAZn1-FxzmvXcOeoxTYoK6MKKh7CBkO42&s=10",
      "rating": 4.4,
      "reviewCount": 58,
      "inStock": true,
      "category": "Redes"
    },
    {
      "id": '48',
      "name": "Patch Panel 24 Puertos",
      "description": "Organización profesional de cableado de red.",
      "price": 39.99,
      "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSaMJnSxoIqajX4kxI-Yu5ADTwqK-FO_x0VJoUwAa1-HFOF6-hJklwe6mc&s=10",
      "rating": 4.2,
      "reviewCount": 44,
      "inStock": true,
      "category": "Redes"
    },
    {
      "id": '49',
      "name": "Antena WiFi de Largo Alcance",
      "description": "Mejora la recepción en zonas con señal débil.",
      "price": 24.99,
      "imageUrl": "https://m.media-amazon.com/images/I/51zwe9G0MRL._AC_UF1000,1000_QL80_.jpg",
      "rating": 4.0,
      "reviewCount": 51,
      "inStock": true,
      "category": "Redes"
    },
    {
      "id": '50',
      "name": "Modem Cable DOCSIS",
      "description": "Módem confiable para conexiones estables en casa.",
      "price": 129.99,
      "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRB__WpUcR91L5FIvy_-DmpKwGYeSABxu-QjwcCzy4t5g&s=10",
      "rating": 4.1,
      "reviewCount": 63,
      "inStock": true,
      "category": "Redes"
    },

    {
      "id": '51',
      "name": "Impresora Multifuncional",
      "description": "Imprime, copia y escanea con conectividad WiFi.",
      "price": 159.99,
      "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtobejtFr81HCB0vv_g40zDYv9h5U_h18F_JgG0zYWFw&s=10",
      "rating": 4.4,
      "reviewCount": 156,
      "inStock": true,
      "category": "Oficina"
    },
    {
      "id": '52',
      "name": "Escáner Plano",
      "description": "Escaneo rápido y de alta resolución para documentos.",
      "price": 89.99,
      "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4t5VF3EU1uQPqSGKbB5mM57jiFQMIL8JRUazSJQVYZg&s=10",
      "rating": 4.2,
      "reviewCount": 83,
      "inStock": true,
      "category": "Oficina"
    },
    {
      "id": '53',
      "name": "Silla Ergonómica",
      "description": "Diseñada para largas jornadas de trabajo.",
      "price": 249.99,
      "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzVGevYcS5aoF_O2kxBszl0EhTleXs83GsnPY0UcCdag&s=10",
      "rating": 4.7,
      "reviewCount": 204,
      "inStock": true,
      "category": "Oficina"
    },
    {
      "id": '54',
      "name": "Escritorio Compacto",
      "description": "Escritorio funcional para home office.",
      "price": 179.99,
      "imageUrl": "https://media.falabella.com/falabellaPE/153490531_01/w=1500,h=1500,fit=cover",
      "rating": 4.5,
      "reviewCount": 132,
      "inStock": true,
      "category": "Oficina"
    },
    {
      "id": '55',
      "name": "Porta Laptop Ajustable",
      "description": "Base para mejorar postura y ventilación.",
      "price": 29.99,
      "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUZIwGdHRE2YkHU4HAlPmmQoYk1NRyPEopdMfmNyeZvw&s=10",
      "rating": 4.4,
      "reviewCount": 98,
      "inStock": true,
      "category": "Oficina"
    },
    {
      "id": '56',
      "name": "Dock USB-C",
      "description": "Amplía puertos y conectividad en un solo dispositivo.",
      "price": 59.99,
      "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSc9Gey5OYECvdMaf6332ZjP1DaJBk4KLbXxKi6hEKY0Q&s=10",
      "rating": 4.3,
      "reviewCount": 116,
      "inStock": true,
      "category": "Oficina"
    },
    {
      "id": '57',
      "name": "Lámpara de Escritorio LED",
      "description": "Luz regulable para estudio y trabajo.",
      "price": 24.99,
      "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRoOSJruQwTjuPvE6rqxxAxt162ElpyeOW_j6Cx2aC9OQ2CKm5jOelPxHBD&s=10",
      "rating": 4.2,
      "reviewCount": 73,
      "inStock": true,
      "category": "Oficina"
    },
    {
      "id": '58',
      "name": "Calculadora de Oficina",
      "description": "Calculadora de sobremesa con pantalla amplia.",
      "price": 12.99,
      "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSivKbTQCUt6IH0e8PaRGUAJGWl4QdQVoroJrZXYFNKog&s=10",
      "rating": 4.1,
      "reviewCount": 60,
      "inStock": true,
      "category": "Oficina"
    },
    {
      "id": '59',
      "name": "Organizador de Cables",
      "description": "Mantén tu espacio limpio y ordenado.",
      "price": 8.99,
      "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYn52bJVu8aI7lFP6wCtgPDU4zM4TH4ZgnYmIIp-nM_A&s=10",
      "rating": 4.0,
      "reviewCount": 55,
      "inStock": true,
      "category": "Oficina"
    },
    {
      "id": '60',
      "name": "Teclado Inalámbrico Slim",
      "description": "Teclado silencioso y compacto para oficina.",
      "price": 34.99,
      "imageUrl": "https://pamas.com.pe/wp-content/uploads/2024/06/k950-bk-2.jpg",
      "rating": 4.4,
      "reviewCount": 124,
      "inStock": true,
      "category": "Oficina"
    },

    {
      "id": '61',
      "name": "Consola GameBox Series",
      "description": "Consola de videojuegos con almacenamiento interno amplio.",
      "price": 499.99,
      "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIU_ajsRIZWFykYqgS9LBiDUBUbrDiFmHe4SLNpUiKeA&s=10",
      "rating": 4.8,
      "reviewCount": 352,
      "inStock": true,
      "category": "Gaming"
    },
    {
      "id": '62',
      "name": "Control Inalámbrico Pro",
      "description": "Mando ergonómico con vibración y batería recargable.",
      "price": 59.99,
      "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQbaBB5kW_f495iD5MKEKRgCgTTVuD6U7sO6VdM8cfqmjdc-v-A3VYnnYTG&s=10",
      "rating": 4.7,
      "reviewCount": 280,
      "inStock": true,
      "category": "Gaming"
    },
    {
      "id": '63',
      "name": "Silla Gamer RGB",
      "description": "Silla cómoda con soporte lumbar y diseño gamer.",
      "price": 219.99,
      "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUvWGxuAvjxCLFsMSCv-w8gYIG9TKGSGuZmBEThEgEIQ&s=10",
      "rating": 4.6,
      "reviewCount": 190,
      "inStock": true,
      "category": "Gaming"
    },
    {
      "id": '64',
      "name": "Monitor Gaming 27",
      "description": "Monitor de alta tasa de refresco para juegos competitivos.",
      "price": 329.99,
      "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwdWgn_Ic_lLlVLiC-GTy0EnGOiY4LElaV0N05j5-csm3SBcMEmueLK4E&s=10",
      "rating": 4.8,
      "reviewCount": 245,
      "inStock": true,
      "category": "Gaming"
    },
    {
      "id": '65',
      "name": "Teclado Mecánico Gamer",
      "description": "Teclas mecánicas con retroiluminación RGB personalizable.",
      "price": 89.99,
      "imageUrl": "https://example.com/images/teclado-mecanico-gamer.jpg",
      "rating": 4.7,
      "reviewCount": 176,
      "inStock": true,
      "category": "Gaming"
    },
    {
      "id": '66',
      "name": "Mouse Gamer 16000 DPI",
      "description": "Alta precisión para juegos de disparos y estrategia.",
      "price": 49.99,
      "imageUrl": "https://example.com/images/mouse-gamer-16000dpi.jpg",
      "rating": 4.6,
      "reviewCount": 141,
      "inStock": true,
      "category": "Gaming"
    },
    {
      "id": '67',
      "name": "Headset Gamer Surround",
      "description": "Audio envolvente y micrófono de alta claridad.",
      "price": 79.99,
      "imageUrl": "https://example.com/images/headset-gamer-surround.jpg",
      "rating": 4.5,
      "reviewCount": 168,
      "inStock": true,
      "category": "Gaming"
    },
    {
      "id": '68',
      "name": "Soporte para Consola",
      "description": "Base de organización y ventilación para tu consola.",
      "price": 29.99,
      "imageUrl": "https://example.com/images/soporte-consola.jpg",
      "rating": 4.3,
      "reviewCount": 92,
      "inStock": true,
      "category": "Gaming"
    },
    {
      "id": '69',
      "name": "Volante de Carreras",
      "description": "Volante para simuladores con pedales incluidos.",
      "price": 189.99,
      "imageUrl": "https://example.com/images/volante-carreras.jpg",
      "rating": 4.4,
      "reviewCount": 97,
      "inStock": true,
      "category": "Gaming"
    },
    {
      "id": '70',
      "name": "Kit Streaming Gamer",
      "description": "Incluye micrófono, aro de luz y soporte de cámara.",
      "price": 149.99,
      "imageUrl": "https://example.com/images/kit-streaming-gamer.jpg",
      "rating": 4.7,
      "reviewCount": 124,
      "inStock": true,
      "category": "Gaming"
    },

    {
      "id": '71',
      "name": "Cámara de Seguridad WiFi",
      "description": "Vigilancia doméstica con detección de movimiento.",
      "price": 69.99,
      "imageUrl": "https://example.com/images/camara-seguridad-wifi.jpg",
      "rating": 4.5,
      "reviewCount": 180,
      "inStock": true,
      "category": "Seguridad"
    },
    {
      "id": '72',
      "name": "Videoportero Inteligente",
      "description": "Permite ver y hablar con visitantes desde el móvil.",
      "price": 129.99,
      "imageUrl": "https://example.com/images/videoportero-inteligente.jpg",
      "rating": 4.6,
      "reviewCount": 114,
      "inStock": true,
      "category": "Seguridad"
    },
    {
      "id": '73',
      "name": "Alarma para Hogar",
      "description": "Sistema básico con sensor de puertas y ventanas.",
      "price": 89.99,
      "imageUrl": "https://example.com/images/alarma-hogar.jpg",
      "rating": 4.4,
      "reviewCount": 101,
      "inStock": true,
      "category": "Seguridad"
    },
    {
      "id": '74',
      "name": "Sensor de Movimiento",
      "description": "Detector eficiente para interiores y exteriores.",
      "price": 24.99,
      "imageUrl": "https://example.com/images/sensor-movimiento.jpg",
      "rating": 4.2,
      "reviewCount": 76,
      "inStock": true,
      "category": "Seguridad"
    },
    {
      "id": '75',
      "name": "Cerradura Inteligente",
      "description": "Apertura por código, app y llave física.",
      "price": 159.99,
      "imageUrl": "https://example.com/images/cerradura-inteligente.jpg",
      "rating": 4.7,
      "reviewCount": 138,
      "inStock": true,
      "category": "Seguridad"
    },
    {
      "id": '76',
      "name": "Sirena de Alarma",
      "description": "Sirena potente para sistemas de seguridad.",
      "price": 39.99,
      "imageUrl": "https://example.com/images/sirena-alarma.jpg",
      "rating": 4.1,
      "reviewCount": 58,
      "inStock": true,
      "category": "Seguridad"
    },
    {
      "id": '77',
      "name": "Cámara PTZ",
      "description": "Cámara con giro remoto y zoom digital.",
      "price": 119.99,
      "imageUrl": "https://example.com/images/camara-ptz.jpg",
      "rating": 4.5,
      "reviewCount": 122,
      "inStock": true,
      "category": "Seguridad"
    },
    {
      "id": '78',
      "name": "Detector de Humo Smart",
      "description": "Envía alertas al teléfono en caso de humo.",
      "price": 54.99,
      "imageUrl": "https://example.com/images/detector-humo-smart.jpg",
      "rating": 4.6,
      "reviewCount": 89,
      "inStock": true,
      "category": "Seguridad"
    },
    {
      "id": '79',
      "name": "Cámara Exterior Solar",
      "description": "Vigilancia sin cables con panel solar.",
      "price": 149.99,
      "imageUrl": "https://example.com/images/camara-exterior-solar.jpg",
      "rating": 4.4,
      "reviewCount": 104,
      "inStock": true,
      "category": "Seguridad"
    },
    {
      "id": '80',
      "name": "Kit CCTV 4 Cámaras",
      "description": "Sistema completo para monitoreo residencial o comercial.",
      "price": 299.99,
      "imageUrl": "https://example.com/images/kit-cctv-4-camaras.jpg",
      "rating": 4.8,
      "reviewCount": 165,
      "inStock": true,
      "category": "Seguridad"
    },

    {
      "id": '81',
      "name": "Tablet 10 pulgadas",
      "description": "Tablet versátil para entretenimiento, lectura y trabajo ligero.",
      "price": 249.99,
      "imageUrl": "https://example.com/images/tablet-10.jpg",
      "rating": 4.3,
      "reviewCount": 210,
      "inStock": true,
      "category": "Tablets"
    },
    {
      "id": '82',
      "name": "Tablet Pro 11",
      "description": "Pantalla amplia y rendimiento ideal para productividad.",
      "price": 449.99,
      "imageUrl": "https://example.com/images/tablet-pro-11.jpg",
      "rating": 4.6,
      "reviewCount": 176,
      "inStock": true,
      "category": "Tablets"
    },
    {
      "id": '83',
      "name": "Tablet Kids",
      "description": "Diseño resistente y controles parentales.",
      "price": 129.99,
      "imageUrl": "https://example.com/images/tablet-kids.jpg",
      "rating": 4.2,
      "reviewCount": 88,
      "inStock": true,
      "category": "Tablets"
    },
    {
      "id": '84',
      "name": "Tablet Drawing",
      "description": "Ideal para ilustración digital y notas creativas.",
      "price": 319.99,
      "imageUrl": "https://example.com/images/tablet-drawing.jpg",
      "rating": 4.7,
      "reviewCount": 130,
      "inStock": true,
      "category": "Tablets"
    },
    {
      "id": '85',
      "name": "Tablet Business",
      "description": "Pensada para reuniones, documentos y movilidad.",
      "price": 399.99,
      "imageUrl": "https://example.com/images/tablet-business.jpg",
      "rating": 4.5,
      "reviewCount": 99,
      "inStock": true,
      "category": "Tablets"
    },
    {
      "id": '86',
      "name": "Tablet Lite",
      "description": "Ligera y económica para uso diario.",
      "price": 179.99,
      "imageUrl": "https://example.com/images/tablet-lite.jpg",
      "rating": 4.1,
      "reviewCount": 74,
      "inStock": true,
      "category": "Tablets"
    },
    {
      "id": '87',
      "name": "Tablet Premium OLED",
      "description": "Pantalla OLED y gran rendimiento multimedia.",
      "price": 599.99,
      "imageUrl": "https://example.com/images/tablet-premium-oled.jpg",
      "rating": 4.8,
      "reviewCount": 148,
      "inStock": true,
      "category": "Tablets"
    },
    {
      "id": '88',
      "name": "Tablet 8 pulgadas",
      "description": "Compacta para lectura y consumo de contenido.",
      "price": 159.99,
      "imageUrl": "https://example.com/images/tablet-8.jpg",
      "rating": 4.0,
      "reviewCount": 62,
      "inStock": true,
      "category": "Tablets"
    },
    {
      "id": '89',
      "name": "Tablet Educativa",
      "description": "Enfocada en aprendizaje y contenido interactivo.",
      "price": 199.99,
      "imageUrl": "https://example.com/images/tablet-educativa.jpg",
      "rating": 4.2,
      "reviewCount": 81,
      "inStock": true,
      "category": "Tablets"
    },
    {
      "id": '90',
      "name": "Tablet Creator Pen",
      "description": "Compatible con lápiz para escritura y dibujo.",
      "price": 529.99,
      "imageUrl": "https://example.com/images/tablet-creator-pen.jpg",
      "rating": 4.6,
      "reviewCount": 112,
      "inStock": true,
      "category": "Tablets"
    },

    {
      "id": '91',
      "name": "Cargador Rápido 65W",
      "description": "Cargador compacto para laptops y móviles compatibles.",
      "price": 29.99,
      "imageUrl": "https://example.com/images/cargador-65w.jpg",
      "rating": 4.7,
      "reviewCount": 240,
      "inStock": true,
      "category": "Accesorios"
    },
    {
      "id": '92',
      "name": "Cable USB-C Premium",
      "description": "Cable resistente con transferencia rápida de datos.",
      "price": 12.99,
      "imageUrl": "https://example.com/images/cable-usbc-premium.jpg",
      "rating": 4.4,
      "reviewCount": 145,
      "inStock": true,
      "category": "Accesorios"
    },
    {
      "id": '93',
      "name": "Power Bank 20,000mAh",
      "description": "Batería portátil de alta capacidad para viajes.",
      "price": 49.99,
      "imageUrl": "https://example.com/images/powerbank-20000.jpg",
      "rating": 4.6,
      "reviewCount": 190,
      "inStock": true,
      "category": "Accesorios"
    },
    {
      "id": '94',
      "name": "Base Refrigerante",
      "description": "Ayuda a mantener la laptop fresca durante uso prolongado.",
      "price": 24.99,
      "imageUrl": "https://example.com/images/base-refrigerante.jpg",
      "rating": 4.2,
      "reviewCount": 91,
      "inStock": true,
      "category": "Accesorios"
    },
    {
      "id": '95',
      "name": "Funda Protectora 14",
      "description": "Protección ligera contra golpes y rayones.",
      "price": 18.99,
      "imageUrl": "https://example.com/images/funda-protectora-14.jpg",
      "rating": 4.3,
      "reviewCount": 103,
      "inStock": true,
      "category": "Accesorios"
    },
    {
      "id": '96',
      "name": "Mouse Pad Ergonómico",
      "description": "Diseño con apoyo para muñeca y mayor comodidad.",
      "price": 9.99,
      "imageUrl": "https://example.com/images/mousepad-ergonomico.jpg",
      "rating": 4.1,
      "reviewCount": 68,
      "inStock": true,
      "category": "Accesorios"
    },
    {
      "id": '97',
      "name": "Hub USB 7 Puertos",
      "description": "Expande conexiones para múltiples periféricos.",
      "price": 34.99,
      "imageUrl": "https://example.com/images/hub-usb-7.jpg",
      "rating": 4.5,
      "reviewCount": 87,
      "inStock": true,
      "category": "Accesorios"
    },
    {
      "id": '98',
      "name": "Soporte para Celular",
      "description": "Base ajustable para videollamadas y contenido.",
      "price": 7.99,
      "imageUrl": "https://example.com/images/soporte-celular.jpg",
      "rating": 4.0,
      "reviewCount": 59,
      "inStock": true,
      "category": "Accesorios"
    },
    {
      "id": '99',
      "name": "Limpieza para Pantallas",
      "description": "Kit con paño y spray para pantallas y lentes.",
      "price": 6.99,
      "imageUrl": "https://example.com/images/limpieza-pantallas.jpg",
      "rating": 4.2,
      "reviewCount": 72,
      "inStock": true,
      "category": "Accesorios"
    },
    {
      "id": '100',
      "name": "Adaptador HDMI a USB-C",
      "description": "Permite conectar dispositivos modernos a pantallas externas.",
      "price": 21.99,
      "imageUrl": "https://example.com/images/adaptador-hdmi-usbc.jpg",
      "rating": 4.4,
      "reviewCount": 95,
      "inStock": true,
      "category": "Accesorios"
    }

  ],
    category: 'Todos',
    wishListItems: [],
    cartItems: [],
  } as EcommerceState),
  withComputed(({ category, products, wishListItems, cartItems }) => ({
    filteredProducts: computed(()=> {

    if(category() === 'Todos' || category()=== 'all') return products();

    return products().filter(p => p.category == category())
    }),
    wishListCount: computed(() => wishListItems().length),
    cartCount: computed(() => cartItems().length)
  })),
  withMethods((store,toaster = inject(Toaster)) => ({
    setCategory: signalMethod<string>((category: string) => {
      patchState(store, { category })
    }),

    addToWishList: (product: Product) => {
      const updatedWishListItems = produce(store.wishListItems(), (draft) => {
        if (!draft.find(p => p.id === product.id)){
          draft.push(product);
        }
      });
      patchState(store, { wishListItems: updatedWishListItems });
      toaster.success("Producto agregado a la lista de deseos")
    },

    removeFromWishList: (product: Product) => {
      patchState(store, {
        wishListItems: store.wishListItems().filter((p) => p.id !== product.id),
      });
      toaster.success('Producto removido de la lista de deseos')
    },

    clearWishList: () => {
      patchState(store, { wishListItems: [] });
    },

    addToCart:(product: Product, quantity: 1) => {
      const existingItemIndex = store.cartItems().findIndex(i => i.product.id === product.id);

      const updatedCartItems = produce(store.cartItems(), (draft) => {
        if (existingItemIndex !== -1) {
          draft[existingItemIndex].quantity += quantity;
          return;
        }
        draft.push({
          product, quantity
        })
      })
      patchState(store, { cartItems: updatedCartItems });
      toaster.success(existingItemIndex !== -1 ? 'El producto ya se encuentra en el carrito' : 'Producto agregado al carrito')
    },

    setItemQuantity: (params: {productId: string, quantity: number}) => {
      const index = store.cartItems().findIndex(c => c.product.id === params.productId);
      const updated = produce(store.cartItems(), (draft) => {
          draft[index].quantity = params.quantity;
      });
      patchState(store, { cartItems: updated });
    },

    addAllWishListToCart: () => {
      const updateCartItems = produce(store.cartItems(), (draft) => {
        store.wishListItems().forEach(p => {
          if (!draft.find(c=> c.product.id === p.id)) {
            draft.push({product:p, quantity: 1})
          }
        })
      })

      patchState(store, { cartItems: updateCartItems, wishListItems: [] });
    },

    moveToWishList:  (product: Product) => {
      const updateCartItems = store.cartItems().filter((p=> p.product.id !== product.id));
      const updatedWishListItems = produce(store.wishListItems(), (draft) => {
        if (!draft.find(p => p.id === product.id)){
          draft.push(product);
        }
      })

      patchState(store, { cartItems: updateCartItems, wishListItems: updatedWishListItems });
    },

    removeFromCart: (product: Product) => {
      patchState(store, {cartItems: store.cartItems().filter((c) => c.product.id !== product.id) });
    }

    }))
)
