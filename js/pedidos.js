const listaPedidos = document.getElementById('lista-pedidos');

// Recuperar los pedidos almacenados
const pedidos = JSON.parse(
  localStorage.getItem('aether_pedidos') || '[]'
);

// Formato de moneda
function moneda(valor) {
  return 'S/ ' + Number(valor).toFixed(2);
}

// Mostrar historial
function mostrarPedidos() {

  if (pedidos.length === 0) {
    listaPedidos.innerHTML = `
      <div class="card bg-dark text-white p-5 text-center">
        <i class="bi bi-receipt fs-1 text-info"></i>
        <h3 class="mt-3">Aún no tienes pedidos</h3>
        <p>Explora nuestro catálogo y realiza tu primera compra.</p>
      </div>
    `;
    return;
  }

  listaPedidos.innerHTML = '';

  [...pedidos].reverse().forEach(pedido => {

    const tarjeta = document.createElement('article');

    tarjeta.className =
      'card bg-dark text-white border-secondary p-4 mb-4';

    tarjeta.innerHTML = `
      <div class="d-flex justify-content-between flex-wrap">
        <h2 class="h5 text-info numero"></h2>
        <span class="badge bg-success align-self-start">
          Confirmado
        </span>
      </div>

      <p class="fecha"></p>

      <hr>

      <div class="productos-pedido"></div>

      <hr>

      <p class="subtotal"></p>
      <p class="descuento"></p>
      <p class="envio"></p>
      <p class="igv"></p>

      <hr>

      <h3 class="h4 text-info total"></h3>
    `;

    tarjeta.querySelector('.numero').textContent =
      'Pedido: ' + pedido.id;

    tarjeta.querySelector('.fecha').textContent =
      'Fecha: ' + pedido.fecha;

    const contenedor = tarjeta.querySelector('.productos-pedido');

    pedido.productos.forEach(producto => {
      const fila = document.createElement('p');

      fila.textContent =
        producto.nombre + ' × ' + producto.cantidad +
        ' — ' + moneda(producto.precio * producto.cantidad);

      contenedor.appendChild(fila);
    });

    tarjeta.querySelector('.subtotal').textContent =
      'Subtotal: ' + moneda(pedido.resumen.subtotal);

    tarjeta.querySelector('.descuento').textContent =
      'Descuento: - ' + moneda(pedido.resumen.descuento);

    tarjeta.querySelector('.envio').textContent =
      'Envío: ' + moneda(pedido.resumen.envio);

    tarjeta.querySelector('.igv').textContent =
      'IGV (18%): ' + moneda(pedido.resumen.igv);

    tarjeta.querySelector('.total').textContent =
      'Total del pedido: ' + moneda(pedido.total);

    listaPedidos.appendChild(tarjeta);

  });
}

mostrarPedidos();
const btnEliminarHistorial = document.getElementById(
  'btn-eliminar-historial'
);

btnEliminarHistorial.disabled = pedidos.length === 0;

btnEliminarHistorial.addEventListener('click', () => {

  const confirmar = confirm(
    '¿Deseas eliminar todo el historial de pedidos?'
  );

  if (confirmar) {
    localStorage.removeItem('aether_pedidos');

    pedidos.length = 0;

    mostrarPedidos();

    btnEliminarHistorial.disabled = true;
  }

});

const carritoPedidos = new Carrito();

document.getElementById('contador').textContent =
  carritoPedidos.contar();

