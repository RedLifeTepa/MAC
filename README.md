# MAC Store 1.9.0 · Corte diario en ticket

## Novedades 1.9.0

- En **Corte / Turnos**, el administrador pulsa **Corte diario** y selecciona la fecha dentro del ticket. Puede imprimirlo o guardarlo como PDF.
- El ticket reúne ventas netas, cobros de apartados, total cobrado, formas de pago, descuentos, costo de ventas, utilidad bruta estimada y ventas anuladas.
- Muestra subtotales por caja y por cajero, cada venta con productos, cada anticipo/abono/liquidación, entradas y salidas de efectivo y los turnos cerrados ese día.
- El día se calcula con la zona horaria configurada de la tienda, incluso si un turno atraviesa la medianoche. Los apartados creados sin cobro no se agregan a los ingresos; los importes de turnos cerrados son informativos y tampoco se duplican.
- Es una consulta del estado actual: el ticket se genera al solicitarlo y no cierra turnos ni crea un corte contable persistente. Las ventas anuladas antes del cierre aparecen separadas.

**Actualización desde 1.8.0:** sustituye los archivos del sitio y recarga con Ctrl+F5. Este cambio no modifica las reglas de Firebase. Conserva las reglas de 1.8.0 publicadas para el catálogo y los pedidos.

## Novedades 1.8.0

- `web/catalogomac.html`: catálogo público independiente con fotos, precios, búsqueda, categorías y carrito adaptable a móvil.
- En **Catálogo / Pedidos**, el administrador publica u oculta productos y decide si se muestra la cantidad exacta o solo la disponibilidad.
- El cliente registra nombre, teléfono, entrega, dirección opcional y notas; el pedido queda en Firestore con folio antes de ofrecer el enlace de WhatsApp con mensaje prellenado. El cliente pulsa Enviar en WhatsApp.
- Panel para consultar pedidos, cambiar estado y guardar notas internas. El pedido no reserva stock ni cobra dinero; la tienda confirma disponibilidad y precio.
- Los documentos públicos solo incluyen foto, nombre, categoría, precio y disponibilidad. Costos, proveedores, inventario interno y teléfonos de clientes siguen restringidos al personal autorizado.
- La disponibilidad pública se sincroniza después de operaciones de inventario y ventas; por ser una copia de consulta, puede demorarse si falla la conexión. El administrador puede volver a guardar la publicación para actualizarla.

**Para activar esta versión:** publica `REGLAS_FIRESTORE.txt` en Firebase, sustituye los archivos web, entra como administrador en **Catálogo / Pedidos**, configura el WhatsApp con código de país y publica los productos deseados. La ruta pública será `catalogomac.html` en el mismo dominio donde alojas la tienda.

## Novedades 1.7.3

- Filtros combinables en Turnos y cortes: búsqueda por caja, cajero, corte o nota; periodo de fechas; estado; cajero y caja.
- El historial siempre se ordena por la apertura más reciente, independientemente del orden recibido desde Firebase.
- Se muestra el número de resultados y un botón permite limpiar todos los filtros.
- Las fechas respetan la zona horaria configurada de la tienda.

## Novedades 1.7.2

- En Almacén / Productos, pulsa directamente la imagen o el nombre para abrir la ficha flotante.
- La ficha reúne imagen, SKU, código, categoría, proveedor, existencias, costos y precio.
- Desde la misma ficha puedes editar el producto, ajustar inventario, consultar movimientos o darlo de baja.
- Los controles se acomodan automáticamente en pantallas pequeñas.

## Novedades 1.7.1

- El ticket de abono muestra el total original del apartado.
- Muestra el abono recibido en esa operación, el total abonado acumulado y el saldo restante.
- Al consultar un abono anterior, conserva los importes que correspondían a ese momento.
- El ticket de liquidación utiliza el mismo desglose y muestra saldo pendiente en cero.

## Novedades 1.7.0

- Filtros combinables en Ventas / Reportes: búsqueda por folio, producto o código, fechas, estado, forma de pago, cajero y caja.
- Los resultados filtrados también se utilizan al exportar CSV e imprimir el reporte.
- El rol Cajero puede consultar, crear y editar categorías.
- El rol Cajero conserva acceso al flujo completo de apartados, abonos y liquidaciones.

## Novedades 1.6.0

- Descuento opcional por producto desde la venta (0% a 99%).
- Descuento general aplicado únicamente a los productos que no tengan porcentaje propio.
- Ticket y apartados con porcentaje, origen y descuento de cada renglón.
- Miniatura en Almacén / Productos y ficha completa con imagen, códigos, inventario, costos y precio.

Inventario, POS, notas posventa, descuentos, apartados, abonos, liquidaciones, cortes, usuarios, reportes e imágenes con **Firebase Authentication + Cloud Firestore**, sin Cloud Functions, Cloud Storage ni backend propio. Conserva la interfaz clásica azul y la conexión funcional directa a Firestore.

La configuración pública apunta a **mac-store-eba30**. Conserva tu cuenta de Authentication. Para entrar debes publicar las nuevas reglas y crear el perfil inicial: Authentication valida la contraseña; Firestore determina el rol.

No hay demo, catálogo de ejemplo ni una base operativa local. El SDK está incluido en web/vendor y no necesita compilarse para publicar.

## Activar el acceso sin terminal

Sigue LEEME_PRIMERO.txt:

1. En Authentication habilita Email/Password y conserva o crea tu usuario.
2. Crea la base Firestore **(default)** en modo nativo si aún no existe.
3. En Firestore > Reglas reemplaza el contenido por **REGLAS_FIRESTORE.txt** y pulsa **Publicar**. Es idéntico a firestore.rules.
4. Copia el **UID** de tu cuenta en Authentication > Users.
5. En Firestore > Datos crea **users/{ese UID}**:

| Campo | Tipo | Valor |
|---|---|---|
| name | string | Bryan Delgadillo |
| email | string | redlifetepa@gmail.com |
| role | string | admin |
| active | boolean | true |
| openShiftId | null | null |

El ID es el UID, no el correo ni un ID automático. active es boolean, no texto. No guardes contraseñas. Para otra cuenta, sustituye UID, nombre y correo.

Al entrar como administrador se crean la configuración y dos cajas. El catálogo empieza vacío. La primera autorización se hace desde consola con la cuenta de Google administradora del proyecto; nadie puede registrarse como admin desde el sitio.

**No se necesitan Functions, Storage, BOOTSTRAP_ADMIN_EMAIL, custom claims, claves privadas ni cuenta de servicio.** Puede utilizar las cuotas de Spark; no es uso ilimitado. Revisa Uso en Firestore.

## Publicar en GitHub Pages

1. Sube TODO el contenido de MAC-Store-v1.9.0-Corte-Diario a la raíz del repositorio, incluyendo .github, .gitignore y .firebaserc.
2. En Settings > Pages > Source selecciona **GitHub Actions**.
3. Usa la rama main. El workflow Publicar MAC Store en GitHub Pages publica al hacer push; también permite ejecución manual.
4. Espera a que termine en verde y abre la URL que muestra Pages.
5. Autoriza `TU-USUARIO.github.io` en Authentication > Settings > Authorized domains, sin https ni ruta. Autoriza también tu dominio propio si lo usas.
6. Recarga con **Ctrl+F5** después de reemplazar la versión anterior.

El workflow publica solo web/, sin pruebas ni herramientas. Las rutas relativas permiten usar una URL de repositorio. Publicar la web no publica las reglas: debes completar Firestore > Reglas. Esta modalidad no necesita GitHub Secrets.

Ajusta el alojamiento a los términos del proveedor elegido. También puedes publicar web/ en un servidor HTTPS propio o Firebase Hosting.

## Prueba de funcionamiento

1. Crea una categoría y un proveedor.
2. Crea un producto: costo real $100, recargo 50%, stock 5. Precio $150.
3. Abre turno con $1,000.
4. Aplica 10% de descuento y vende dos unidades: subtotal $300, descuento $30 y total $270.
5. Agrega otra unidad y crea un apartado con nombre, teléfono y abono inicial. Comprueba que el stock disponible baje inmediatamente.
6. En Apartados registra otro abono y después liquida el saldo; imprime los tres tipos de ticket.
7. Recarga: la venta, el apartado, los abonos y las existencias deben conservarse en Firestore.
8. Cierra el turno y comprueba que el efectivo esperado incluya ventas y abonos en efectivo.
9. Crea un cajero desde Usuarios y comprueba sus restricciones.

Estas operaciones son reales en tu proyecto. No existe borrado completo de tienda. Las bajas son lógicas y las ventas se anulan con motivo durante un turno abierto.

## Ventas y seguridad

Las ventas, stock, movimientos, turno y auditoría se guardan en transacciones. El cliente prepara la operación y Firestore Rules valida las escrituras: precios y costos del catálogo, cantidades, totales, pago, cambio, stock no negativo y turno abierto. Las fechas de los documentos se asignan mediante serverTimestamp.

Se admiten **8 productos distintos por recibo**, con cantidades repetidas. Para más tipos genera otro recibo. Es un límite explícito para respetar los límites de evaluación y acceso de Rules. No se divide un cobro en escrituras parciales.

Los reintentos usan el mismo requestId, evitando duplicar ventas o descuentos. El mismo ID con otro contenido se rechaza. Solo se confirma una venta con conexión; no existe cola de ventas offline.

## Apartados y SKU consecutivo

- El botón **Crear apartado** usa el carrito actual y el descuento seleccionado.
- Nombre completo y teléfono son obligatorios. El abono inicial es opcional y genera ticket.
- Al crear el apartado, las unidades se descuentan del stock disponible como reserva; al liquidar no se descuentan nuevamente.
- Cada abono conserva importe, forma de pago, cajero, turno, fecha y saldo posterior.
- El último abono cambia el estado a **Liquidado** y genera ticket de liquidación.
- Un apartado sin abonos puede cancelarse por un administrador y devuelve las unidades al inventario.
- El corte separa ventas y cobros de apartados; ambos cuentan para el efectivo esperado cuando se cobran en efectivo.
- Los productos nuevos reciben automáticamente `MAC-033`, `MAC-034`, `MAC-035`… tomando como referencia el mayor SKU existente. El campo no se edita manualmente.

Para esta actualización es obligatorio volver a publicar **REGLAS_FIRESTORE.txt** antes de usar descuentos o apartados en GitHub Pages.

## Notas posventa

- El botón **Notas** aparece únicamente en cada operación de **Ventas / Reportes**.
- La nota puede relacionarse con un producto de esa venta o con la venta en general.
- Cada registro conserva comentario, producto, responsable y fecha del servidor.
- Las notas son acumulativas: agregar una nueva no sobrescribe las anteriores.
- El administrador puede anotar cualquier venta; un cajero únicamente sus propias ventas.
- Las notas no cambian precios, inventario, corte ni ticket del cliente.
- La exportación CSV de ventas incluye el historial de notas posventa.

Para habilitar las notas también es obligatorio publicar nuevamente **REGLAS_FIRESTORE.txt**.

control/revision coordina los cambios. Los catálogos y reportes administrativos se leen completos y se filtran/paginan en cliente. Esta versión es para una tienda de volumen pequeño: las lecturas crecen con el historial y cuentan en las cuotas. Para alto volumen se necesita paginación y consultas selectivas.

## Usuarios sin backend privilegiado

Los roles admin/cashier se leen de users/{uid}, sin custom claims.

- Crear cajero usa una instancia secundaria de Auth en memoria, conservando la sesión del administrador.
- Puede vincular una cuenta Auth existente sin perfil si se conoce su contraseña actual.
- Admin modifica nombre, rol y estado del perfil. Desactivarlo bloquea los datos aunque Auth conserve la cuenta.
- No puedes desactivarte ni degradar tu propio rol; otro administrador debe hacerlo.
- Cierra el turno antes de desactivar o cambiar el rol de un usuario.
- Contraseñas existentes se recuperan por correo. Cambiar correo o deshabilitar/eliminar la cuenta Auth se hace desde Firebase Console. No se simulan permisos administrativos de Authentication en el navegador.

## Imágenes en Firestore

JPG/PNG/WebP de hasta 5 MB se reducen a 480 px y comprimen en el navegador. Se guardan en images con máximo **150,000 caracteres de data URL**, aproximadamente 110 KB binarios. Una imagen que no pueda reducirse suficientemente se rechaza.

Se leen autenticadas desde Firestore, sin bucket ni CORS. Al reemplazarlas se crea un documento nuevo; los antiguos pueden limpiarse desde consola cuando ya no estén referenciados. Sus lecturas y almacenamiento consumen cuota. Imágenes antiguas alojadas en Storage deben cargarse nuevamente.

## Otros módulos

Productos, categorías, proveedores y ajustes de inventario con motivo; recargo, margen o precio manual; costos e historial; códigos de barras/SKU únicos; POS por nombre, código, teclado/lector USB o cámara compatible; recibos imprimibles/PDF vía impresión; efectivo, tarjeta y transferencia; entradas, retiros, cortes, diferencias; dashboard, reportes, CSV y auditoría.

Los códigos de barras/SKU permiten letras, números, guion y guion bajo. Los códigos históricos permanecen reservados al producto. El cajero puede ver costos; el recibo del cliente no los muestra.

Tarjeta/transferencia se confirman externamente. No integra terminal bancaria ni facturación fiscal. Moneda MXN, precios finales y cantidades enteras. La cámara requiere soporte BarcodeDetector, HTTPS/localhost y permiso; siempre hay captura manual.

## Ejecutar localmente

Node.js 22 LTS recomendado:

```bash
npm start
```

Abre http://localhost:8080. No hacen falta dependencias para el servidor. Windows puede usar INICIAR_WINDOWS.bat; Mac/Linux, INICIAR_MAC_LINUX.sh. No abras index.html directamente. Las operaciones se guardan en el mismo proyecto real.

## Firebase Hosting opcional

```bash
npm install -g firebase-tools
firebase login
firebase deploy --project mac-store-eba30 --only firestore,hosting
```

No inicialices Functions ni Storage. Puedes utilizar las cuotas de los servicios de tu plan.

## Desarrollo y pruebas

```bash
npm ci
npm run check
```

Para integración necesitas Firebase CLI y Java (21+ recomendado):

```bash
npm run test:firebase
```

Para navegador:

```bash
npx playwright install chromium
npm run test:ui
```

Las pruebas exigen emuladores y el proyecto aislado demo-mac-store. No modifican el proyecto real. firebase-admin es una dependencia exclusiva de pruebas para preparar documentos equivalentes a los creados desde consola: no forma parte del sitio ni se despliega como backend.

build:sdk reconstruye el SDK Auth + Firestore. prepare:pages genera site/ con los archivos publicables. Los fixtures están únicamente en tests/.

## Diagnóstico

- **Falta tu perfil users/UID**: la contraseña fue aceptada; crea ese documento con role y active.
- **Firestore rechazó la operación**: publica las reglas nuevas y verifica role/active.
- **Credenciales incorrectas**: revisa Authentication o usa Recuperar contraseña.
- **Cuota alcanzada**: revisa Uso. La operación fallida no se informa como confirmada.
- Si sigue apareciendo el error genérico de la versión anterior, comprueba que publicaste todo el frontend y recarga sin caché.

No se modificó ni publicó el proyecto real desde esta entrega. Se verificó con emuladores; la primera conexión a tu cuenta depende de que publiques reglas y habilites el perfil.

## Fuentes oficiales

- https://firebase.google.com/docs/firestore/security/rules-conditions
- https://firebase.google.com/docs/firestore/quotas
- https://firebase.google.com/docs/auth/web/manage-users

Creado por Altos Film — https://altosfilm.com
