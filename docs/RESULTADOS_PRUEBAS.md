# Validación de MAC Store 1.9.0

Fecha: 17 de diciembre de 2026.

## Aprobado

- 40 pruebas de dominio: precios/margen, descuentos generales y por producto, notas posventa, inventario, permisos, categorías de cajero, idempotencia, turnos, apartados, abonos, liquidación, cancelación, SKU consecutivo y corte diario en zona horaria local.
- Ticket diario en navegador: botón de administrador, resumen por caja y cajero, cambio a fecha anterior y día sin ventas comprobados con Auth y Firestore emulados.
- Validación del frontend: Auth + Firestore, sin SDK de Functions/Storage ni credenciales de ejemplo.
- Cuenta Auth sin perfil: devuelve instrucción con el UID. Un usuario no puede crearse un perfil admin por API.
- Perfil admin habilitado desde consola: inicializa cajas y tienda vacía.
- Cajero sin claims: abre turno, vende, registra entradas/retiros y cierra corte.
- Venta de 8 productos en la misma transacción: aprobada dentro de los límites de Rules.
- Manipulación de precios en una transacción completa: rechazada por las reglas, sin guardar venta.
- Escritura directa de stock/rol/totales y cierre incompleto por cajero: rechazada.
- Última unidad en dos compras concurrentes: una confirmada y una rechazada; stock cero.
- Reintento de venta: una venta y un único descuento.
- Anulación por admin: venta conservada con estado voided, stock repuesto.
- Imagen en Firestore: admin puede crear; cajero puede leer y tiene prohibido crear.
- Navegador Chromium: admin crea cajero sin perder sesión; crea producto con imagen, abre la ficha al pulsar la miniatura o el nombre y comprueba sus cuatro acciones internas; el cajero inicia sesión, abre caja, cobra, ve cambio y conserva datos al recargar.
- Descuentos mixtos 30% por producto y 10% general: total validado en dominio, Firestore Rules, corte y ticket, sin aplicar dos veces el descuento general.
- Descuento propio de 0%: excluye correctamente al producto del porcentaje general.
- Apartado: stock reservado atómicamente; abono inicial, abono posterior y liquidación aprobados sin doble descuento de inventario.
- SKU nuevo: asignación automática desde MAC-033 y continuidad consecutiva.
- Nota posventa: producto relacionado, comentario, responsable y fecha conservados; un cajero no puede anotar ventas ajenas.
- Tablet y móvil: sin desbordamiento horizontal en el escenario probado.
- Filtros combinados de ventas: búsqueda, estado y forma de pago comprobados en navegador.
- Turnos y cortes: orden descendente por apertura y filtros combinados por caja y estado comprobados en navegador; limpiar filtros restaura todos los resultados.
- Catálogo público: un visitante sin cuenta puede consultar solo los productos publicados, ver su foto y registrar un pedido; no puede leer inventario interno ni pedidos ajenos.
- Reglas del pedido: un precio alterado y la modificación pública del catálogo son rechazados; el administrador puede actualizar el estado del pedido.
- Navegador Chromium: publicación, carrito, pedido con folio, enlace de WhatsApp y aparición en el panel administrativo comprobados en vista de escritorio y móvil.
- Cajero: creación de categorías aprobada en dominio, Firestore Rules e interfaz; proveedores y funciones administrativas permanecen bloqueados.
- Ticket de abono: total del apartado, abono recibido, acumulado abonado y saldo pendiente comprobados en navegador.

Pruebas con Auth y Firestore emulados, sin Cloud Functions ni Storage. Los errores PERMISSION_DENIED que aparecen en la salida corresponden a los intentos maliciosos que la prueba espera rechazar.

## A verificar por el propietario

Publicar reglas, habilitar el perfil de su cuenta y publicar el sitio real. No se accedió ni modificó el proyecto mac-store-eba30. Verificar correo de recuperación, cámara y papel/impresora del equipo final. Vigilar cuotas y latencia con el volumen esperado.
