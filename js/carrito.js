
class Carrito {
  constructor(clave = 'carrito_aether') {
    this.clave = clave;
    this.items = JSON.parse(localStorage.getItem(this.clave)) ?? [];
  }

  agregar(id) {
  const producto = productos.find(p => p.id === id);
  const item = this.items.find(i => i.id === id);

  if (!producto) return false;

  const cantidadActual = item ? item.cantidad : 0;

  if (cantidadActual >= producto.stock) {
    return false;
  }

  if (item) {
    item.cantidad++;
  } else {
    this.items.push({ id: id, cantidad: 1 });
  }

  this.guardar();
  return true;
}

  quitar(id) {
    this.items = this.items.filter(i => i.id !== id);
    this.guardar();
  }

  cambiarCantidad(id, nuevaCantidad) {
  const item = this.items.find(i => i.id === id);
  const producto = productos.find(p => p.id === id);

  if (!item || !producto) return false;

  if (!Number.isInteger(nuevaCantidad) || nuevaCantidad < 1) {
    return false;
  }

  if (nuevaCantidad > producto.stock) {
    return false;
  }

  item.cantidad = nuevaCantidad;
  this.guardar();

  return true;
}

  contar() {
    return this.items.reduce((acc, item) => acc + item.cantidad, 0);
  }

  guardar() {
    localStorage.setItem(this.clave, JSON.stringify(this.items));
  }
}