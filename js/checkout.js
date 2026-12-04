const carritoCheckout = new Carrito();
const formulario = document.getElementById('form-checkout');
const cupon = sessionStorage.getItem('aether_cupon') || '';

let pasoActual = 1;

// Actualizar contador del carrito
function actualizarContador() {
  document.getElementById('contador').textContent =
    carritoCheckout.contar();
}

actualizarContador();

// Mostrar el paso correspondiente
function mostrarPaso(numero) {
  pasoActual = numero;

  for (let i = 1; i <= 3; i++) {
    document.getElementById(`paso-${i}`).hidden = i !== numero;

    const indicador = document.getElementById(`indicador-${i}`);

    indicador.style.opacity = i === numero ? '1' : '0.5';

    if (i === numero) {
      indicador.setAttribute('aria-current', 'step');
    } else {
      indicador.removeAttribute('aria-current');
    }
  }
}

// Validar los campos
function validarPaso(numero) {
  const campos = document.querySelectorAll(
    `#paso-${numero} input, #paso-${numero} select`
  );

  for (const campo of campos) {
    campo.value = campo.value.trim();

    if (!campo.reportValidity()) {
      return false;
    }
  }

  return true;
}

// Avanzar al paso 2
document.getElementById('siguiente-1').onclick = () => {
  if (validarPaso(1)) {
    mostrarPaso(2);
  }
};

// Avanzar al paso 3
document.getElementById('siguiente-2').onclick = () => {
  if (validarPaso(2)) {
    mostrarResumen();
    mostrarPaso(3);
  }
};

// Regresar al paso anterior
document.getElementById('anterior-2').onclick = () => {
  mostrarPaso(1);
};

document.getElementById('anterior-3').onclick = () => {
  mostrarPaso(2);
};

// Mostrar resumen del pedido
function mostrarResumen() {
  const resumen = calcularResumenCarrito(
    carritoCheckout.items, productos, cupon
  );

  const detalle = carritoCheckout.items.map(item => {
    const producto = productos.find(p => p.id === item.id);

    return producto
      ? `<p>${producto.nombre} x ${item.cantidad}</p>`
      : '';
  }).join('');

  document.getElementById('resumen-pedido').innerHTML = `
    ${detalle}
    <hr>
    <p>Subtotal: S/ ${resumen.subtotal.toFixed(2)}</p>
    <p>Descuento: S/ ${resumen.descuento.toFixed(2)}</p>
    <p>Envío: S/ ${resumen.envio.toFixed(2)}</p>
    <p>IGV incluido (18%): S/ ${resumen.igv.toFixed(2)}</p>
    <hr>
    <h4 class="text-info">
      Total: S/ ${resumen.total.toFixed(2)}
    </h4>
  `;

  return resumen;
}

// Confirmar compra
formulario.noValidate = true;

formulario.addEventListener('submit', e => {
  e.preventDefault();

  if (pasoActual !== 3) return;

  if (carritoCheckout.items.length === 0) {
    alert('Tu carrito está vacío.');
    return;
  }

  for (let i = 1; i <= 2; i++) {
    mostrarPaso(i);
    if (!validarPaso(i)) return;
  }

  mostrarPaso(3);

  const resumen = mostrarResumen();

  const pedido = {
    id: 'AETHER-' + Date.now(),
    fecha: new Date().toLocaleString('es-PE'),
    productos: carritoCheckout.items.map(item => {
      const producto = productos.find(p => p.id === item.id);

      return {
        id: item.id,
        nombre: producto.nombre,
        precio: producto.precio,
        cantidad: item.cantidad
      };
    }),
    resumen: resumen,
    total: resumen.total,
    estado: 'Confirmado'
  };

  // Guardar pedido
  const pedidos = JSON.parse(
    localStorage.getItem('aether_pedidos')
  ) || [];

  pedidos.push(pedido);

  localStorage.setItem(
    'aether_pedidos', JSON.stringify(pedidos)
  );

  // Vaciar carrito
  carritoCheckout.items = [];
  carritoCheckout.guardar();

  sessionStorage.removeItem('aether_cupon');

  actualizarContador();

  // Mostrar confirmación
  formulario.hidden = true;

  document.getElementById('compra-exitosa').hidden = false;

  document.getElementById('numero-pedido').textContent =
    'Número de pedido: ' + pedido.id;
});

// Validar que existan productos
if (carritoCheckout.items.length === 0) {
  alert('Debes agregar productos al carrito.');
  window.location.replace('carrito.html');
} else {
  mostrarPaso(1);
}