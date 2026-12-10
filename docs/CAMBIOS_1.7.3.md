# Cambios 1.7.3

## Filtros en Turnos y cortes

- Búsqueda por identificador del corte, caja, cajero o notas.
- Periodo por fecha de apertura, respetando la zona horaria de la tienda.
- Filtros por estado abierto/cerrado, cajero y caja.
- Todos los filtros se pueden combinar y limpiar con un solo botón.
- El contador indica cuántos resultados coinciden.

## Orden cronológico

El historial se ordena explícitamente por la fecha de apertura, del turno más reciente al más antiguo. El resultado ya no depende del orden de lectura de Firebase.

Este cambio es de consulta e interfaz; no modifica datos ni reglas de Firestore.
