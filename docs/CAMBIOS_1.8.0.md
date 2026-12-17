# Cambios 1.8.0 · Catálogo público

El catálogo independiente vive en `web/catalogomac.html`. Solo lee la colección `catalogProducts` para publicaciones visibles y `catalogSettings/store` para el WhatsApp de la tienda. La ficha pública contiene nombre, categoría, precio, foto, disponibilidad y cantidad opcional; no incluye costos, proveedor ni movimientos.

Un pedido público en `catalogOrders` conserva folio, cliente, teléfono, artículos, total estimado, modalidad de entrega y nota. El cliente no puede leer pedidos ni alterar su estado. Administración puede revisar el historial, cambiar estado y agregar notas internas. El pedido no cobra ni aparta stock.

El enlace `wa.me` se prepara después de confirmar el registro en Firestore. WhatsApp requiere que el cliente pulse Enviar. Configura primero el número con código de país en Catálogo / Pedidos.

Las nuevas reglas de Firestore son obligatorias. Se validaron lecturas públicas limitadas, creación de pedido, rechazo de precios manipulados y acceso administrativo con emuladores de Auth y Firestore.
