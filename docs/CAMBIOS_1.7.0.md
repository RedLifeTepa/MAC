# Cambios 1.7.0

## Ventas y reportes

- Búsqueda por folio, nombre del producto o código de barras.
- Filtros combinables por rango de fechas, estado, forma de pago, cajero y caja.
- Indicadores, tabla, CSV e impresión respetan los filtros activos.
- Botón único para limpiar todos los filtros.

## Permisos del cajero

- Puede abrir el apartado de Categorías.
- Puede crear y editar categorías activas o inactivas.
- Puede crear apartados, registrar abonos y liquidarlos desde su turno.
- No obtiene acceso a productos, proveedores, usuarios, configuración ni auditoría administrativa.

## Despliegue

Esta versión requiere publicar el archivo `firestore.rules` incluido para habilitar la creación de categorías por cajeros.
