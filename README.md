# 🍰 La Casita de Ginger

Sitio web de **La Casita de Ginger**, pastelería y cafetería temática de Chillán, donde la Navidad se vive todo el año. Muestra la carta completa, las tortas por encargo y permite hacer pedidos por WhatsApp o correo.

🔗 **Sitio en línea:** https://lacasitadegingerchillan.netlify.app/

---

## ✨ Características

- **Indicador «Abierto / Cerrado»** en tiempo real según el horario del local (lunes a sábado, 9:30 a 20:30) y horario del día destacado en el pie de página.
- **Carta con filtros y buscador:** 38 productos filtrables por categoría y buscables por nombre o ingrediente, sin importar tildes ni mayúsculas.
- **Tortas por encargo:** 11 tortas de la casa y una galería con 19 creaciones personalizadas.
- **Botón «Pedir esta torta»:** lleva al formulario de pedidos con la torta ya seleccionada.
- **Formulario de pedidos con validación:** revisa los datos, muestra campos según lo elegido y genera un resumen listo para enviar por **WhatsApp** o **correo**.
- **Diseño responsivo:** pensado para celular, tablet y escritorio, con menú móvil, carruseles y galería con ampliación de fotos.
- **Accesible:** textos alternativos, foco visible para teclado y animaciones reducidas si el usuario lo prefiere.

## 📄 Páginas

| Página | Archivo | Contenido |
| --- | --- | --- |
| Inicio | `index.html` | Bienvenida, historia, vistazo a la carta, galería, testimonios, horarios y ubicación |
| Productos | `productos.html` | Creaciones, tortas con botón de pedido y carta de la cafetería |
| Contacto | `contacto.html` | Formulario de pedidos, mapa y redes sociales |

## 🛠️ Tecnologías

- HTML5, CSS3 y JavaScript (sin librerías en el código propio)
- Template *Classic Restaurant* del kit [Assan 3.8](https://themeforest.net/) (Bootstrap 4, Owl Carousel, Magnific Popup, WOW)
- Font Awesome y Themify Icons
- Google Fonts: *Mountains of Christmas* y *Caveat*
- Imágenes en formato WebP
- Desplegado en Netlify

## 📁 Estructura

```
├── index.html
├── productos.html
├── contacto.html
└── assets/
    ├── plantilla/             # Archivos del template Assan
    │   ├── css/plugins/plugins.css
    │   ├── css/style-restaurant.css
    │   ├── js/plugins/plugins.js
    │   └── bower_components/  # Fuentes de íconos
    ├── css/casita.css         # Estilos propios de la marca
    ├── js/plantilla.js        # Configuración de los componentes del template
    ├── js/casita.js           # Funcionalidades propias
    └── img/                   # Imágenes WebP
```

Los archivos del template se mantienen separados en `assets/plantilla/`; las adaptaciones de la marca están en `casita.css`, que se carga al final.

## 🚀 Cómo ejecutarlo

No requiere instalación ni compilación. Descarga o clona el repositorio y abre `index.html` en el navegador, o usa una extensión como *Live Server* en VS Code.

## 👥 Equipo de desarrollo

- **Tatiana Gutiérrez Olivares**
- **Pedro Torrent Carvajal**
- **Donnovan Riquelme Astete**

## 📞 Contacto

- Sitio web: [lacasitadegingerchillan.netlify.app](https://lacasitadegingerchillan.netlify.app/)
- Instagram: [@lacasitadeginger_](https://www.instagram.com/lacasitadeginger_)
- TikTok: [@lacasitadeginger](https://www.tiktok.com/@lacasitadeginger)
- Facebook: [La Casita de Ginger](https://www.facebook.com/p/La-Casita-de-Ginger-61571654724195/)

## 📝 Créditos

El template Assan pertenece a sus autores y se usa bajo su licencia. El contenido, las imágenes y la marca pertenecen a La Casita de Ginger.
