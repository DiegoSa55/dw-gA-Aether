Bitácora de Desarrollo y Registro de Decisiones
Proyecto: AETHER Studio — E-Commerce de Periféricos

Asignatura: Diseño Web — Universidad Continental

Integrantes: Diego Salazar | Airton Gutierrez Palomino

Período: 2026

Registro de Sesiones de Trabajo y Avances:
Sesión 1: Maquetación Semántica, Branding y Variables CSS:
- Integrantes: Diego Salazar, Airton Gutierrez Palomino.

- Objetivo: Definir la estructura HTML5 y la paleta de colores del sitio web.

- Acciones realizadas:

- Creación del archivo css/variables.css centralizando los colores en    modo oscuro (--color-fondo: #0f172a, --color-superficie: #1e293b) y tonos cian (--color-primario: #06b6d4).

- Maquetación de la estructura base de index.html, catalogo.html, carrito.html y contacto.html usando etiquetas semánticas (header, nav, main, section, footer).

- Decisión técnica: Se empezó con CSS propio para definir la identidad visual base antes de integrar componentes externos.

Sesión 2: Programación del Carrito y Persistencia en Navegador
- Integrantes: Airton Gutierrez Palomino, Diego Salazar.

- Objetivo: Construir la lógica de gestión de productos y guardado de sesión.

- Acciones realizadas:

- Creación de js/datos.js con el arreglo de productos, precios, categorías, descripciones y stock disponible.

- Implementación de la clase Carrito en js/carrito.js con los métodos agregar(), quitar(), cambiarCantidad(), contar() y guardar().

- Uso de localStorage con JSON.stringify() y JSON.parse() para conservar los productos del carrito al recargar o cambiar de página.

Sesión 3: Cálculos Comerciales, Cupones y Envío
- Integrantes: Diego Salazar, Airton Gutierrez Palomino.

- Objetivo: Separar las operaciones matemáticas del carrito en funciones independientes del DOM.

- Acciones realizadas:

 -Creación de js/calculos.js con las funciones calcularSubtotal(), calcularDescuento(), calcularEnvio(), calcularIGV() y calcularResumenCarrito().

- Implementación de los cupones AETHER10 (10% de descuento) y AETHER20 (20% en compras desde S/ 500.00).

- Regla de envío gratuito para pedidos iguales o mayores a S/ 300.00 (S/ 15.00 para montos menores).

Sesión 4: Integración de Bootstrap 5, Catálogo Dinámico y Validación Accesible
- Integrantes: Diego Salazar, Airton Gutierrez Palomino.

- Objetivo: Mejorar el diseño responsivo, agregar filtros en el catálogo y validar el formulario de contacto.

- Acciones realizadas:

- Incorporación local de Bootstrap 5 y Bootstrap Icons en el proyecto para la grilla de tarjetas, modales de detalle, barra de navegación y avisos Toast.

- Programación en js/app.js del buscador por nombre en tiempo real, filtro por categoría y ordenamiento por precio o nombre.

- Validación del formulario en contacto.html mediante js/formulario.js con expresiones regulares (por ejemplo, celular de 9 dígitos empezando en 9) y atributos de accesibilidad aria-invalid.

- Publicación del avance intermedio (v0.6) en GitHub Pages.

Sesión 5: Flujo de Checkout, Historial de Pedidos y Correcciones Finales
- Integrantes: Airton Gutierrez Palomino, Diego Salazar.

- Objetivo: Completar el flujo de compra y corregir las observaciones realizadas por el docente en la revisión previa.

- Acciones realizadas:

- Creación de checkout.html y js/checkout.js para simular el proceso de pago en 3 pasos validados y registrar el pedido confirmado en localStorage (aether_pedidos).

- Creación de pedidos.html y js/pedidos.js para visualizar y gestionar el historial de compras realizadas.

- Corrección del cálculo de IGV: Se modificó calcularIGV() en js/calculos.js aplicando monto - (monto / 1.18), ya que los precios del catálogo tienen el IGV incluido y antes se estaba sumando aparte al total.

- Control estricto de stock: Se reforzó la validación tanto en carrito.js como en el evento input de carrito.html dentro de app.js, bloqueando cantidades superiores al stock disponible y mostrando una notificación al usuario.

- Actualización de documentación: Se corrigió el README.md para reflejar el uso real de Bootstrap 5 y todas las vistas finales del proyecto.