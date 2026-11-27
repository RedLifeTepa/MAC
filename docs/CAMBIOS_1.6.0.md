# Cambios 1.6.0

## Descuentos mixtos

- Cada producto del carrito acepta un porcentaje propio entre 0% y 99%.
- Si el campo queda vacío, el producto utiliza el descuento general del ticket.
- Si se captura un porcentaje propio, incluso 0%, el descuento general no vuelve a aplicarse a ese producto.
- Ventas y apartados guardan por renglón el porcentaje aplicado, su origen, el descuento y el subtotal neto.
- Los tickets muestran los descuentos combinados y el detalle por producto.

## Almacén / Productos

- La tabla muestra una miniatura de la imagen, nombre, SKU y código de barras.
- El botón **Ficha** abre la imagen y los datos completos del artículo.

## Compatibilidad

Las ventas históricas siguen visibles. Las operaciones nuevas usan el cálculo por renglón y requieren publicar las reglas de Firestore incluidas en esta versión.
