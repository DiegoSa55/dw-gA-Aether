AETHER Studio — Tienda Online de Periféricos
Proyecto web desarrollado para la asignatura de Diseño Web en la Universidad Continental. Consiste en una tienda virtual de periféricos y accesorios para gaming y setups de escritorio.

Integrantes:

- Diego Salazar

- Airton Gutierrez Palomino

Enlace desplegado: https://diegosa55.github.io/dw-gA-Aether/

Tecnologías y herramientas utilizadas:
- HTML5: Estructura semántica en todas las vistas (header, nav, main,   section, article, footer).

- CSS3: Estilos personalizados divididos en variables de color (variables.css), identidad visual (marca.css) y ajustes generales (estilos.css).

- Bootstrap 5 e Iconos de Bootstrap: Integrados localmente en las carpetas bootstrap/ y bootstrap-icons/ para la grilla responsiva, tarjetas de productos, barra de navegación, modales y notificaciones tipo Toast.

- JavaScript (ES6+): Programación orientada a objetos para el carrito, funciones puras para cálculos financieros, manipulación del DOM y persistencia en el navegador mediante localStorage y sessionStorage.

- Git y GitHub Pages: Control de versiones y publicación del sitio web.

Estructura del proyecto:
- index.html: Página de inicio con presentación de la tienda y productos destacados.

- catalogo.html: Catálogo completo con buscador en tiempo real, filtro por categoría, ordenamiento por precio o nombre y ventana modal de detalle.

- carrito.html: Vista del carrito con control de cantidades limitado al stock disponible, aplicación de cupones (AETHER10 y AETHER20) y resumen de compra.

- checkout.html: Proceso de pago dividido en 3 pasos (datos del cliente, método de pago y confirmación final) con validación de campos.

- pedidos.html: Historial de compras confirmadas guardadas en el navegador.

- contacto.html: Formulario de contacto con validación mediante expresiones regulares y mensajes accesibles.

- js/: Módulos separados por responsabilidad (datos.js, carrito.js, calculos.js, app.js, checkout.js, pedidos.js, formulario.js).

- docs/: Documentación del desarrollo (bitacora.md y declaracion-ia.md).

Reglas de negocio implementadas:
- Precios con IGV incluido: Los precios mostrados en el catálogo ya incluyen el 18% de IGV. En el resumen del carrito y del pedido se desglosa el impuesto incluido usando la fórmula monto - (monto / 1.18) sin sumarlo nuevamente al total.

- Control de stock: Cada producto tiene un límite de unidades disponibles definido en datos.js. Tanto en el catálogo como en el carrito se impide superar esa cantidad.

- Envío y descuentos: El envío es gratuito para compras desde S/ 300.00 (caso contrario cuesta S/ 15.00). Se admiten los cupones AETHER10 (10% de descuento) y AETHER20 (20% en compras mayores o iguales a S/ 500.00).