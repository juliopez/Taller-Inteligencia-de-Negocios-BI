# Unir tablas con JOIN

### 1. El problema: los datos están separados

```sql
SELECT *
FROM ventas;
```

Podríamos obtener:

| id_venta | id_cliente | fecha_venta |
| -------: | ---------: | ----------- |
|      101 |          3 | 15/09/2026  |
|      102 |          1 | 16/09/2026  |

Pero el usuario no quiere saber que:

> `id_cliente = 3`

Quiere saber:

> **¿Quién realizó la venta?**

La respuesta se encuentra en otra tabla.

```text
CLIENTES                      VENTAS

id_cliente PK                 id_venta PK
nombre                        id_cliente FK
correo                        fecha_venta
ciudad
```

Tenemos que **relacionar ambas tablas**.

---

# 2. ¿Qué hace JOIN?

`JOIN` permite combinar registros de dos o más tablas utilizando una relación existente entre ellas.

En nuestro modelo:

```text
CLIENTES  1 ───── N  VENTAS
```

La conexión está definida por:

```text
CLIENTES.id_cliente  PK
          ↕
VENTAS.id_cliente    FK
```

Por tanto, el modelamiento del modelo relacional comienza ahora a tener una consecuencia práctica directa.

---

# 3. INNER JOIN

```sql
SELECT columnas
FROM tabla1
INNER JOIN tabla2
    ON tabla1.campo = tabla2.campo;
```

Aplicada al caso:

```sql
SELECT clientes.nombre,
       ventas.id_venta,
       ventas.fecha_venta
FROM clientes
INNER JOIN ventas
    ON clientes.id_cliente = ventas.id_cliente;
```

Resultado:

| nombre      | id_venta | fecha_venta |
| ----------- | -------: | ----------- |
| Ana Pérez   |      101 | 15/09/2026  |
| Carlos Soto |      102 | 16/09/2026  |

La idea conceptual:

> **INNER JOIN muestra registros que poseen coincidencia entre las tablas relacionadas.**

---

# 4. Alias

La consulta anterior funciona, pero podemos escribir:

```sql
SELECT c.nombre,
       v.id_venta,
       v.fecha_venta
FROM clientes c
INNER JOIN ventas v
    ON c.id_cliente = v.id_cliente;
```

Explicar:

```text
c → CLIENTES
v → VENTAS
```

Los alias no cambian los datos ni las tablas.

Son nombres temporales utilizados para simplificar y hacer más legible la consulta.

Desde este momento los utilizaremos como **buena práctica estándar**.

---

# 5. JOIN entre VENTAS y DETALLE_VENTAS

Ahora:

```text
VENTAS 1 ───── N DETALLE_VENTAS
```

Consulta:

```sql
SELECT v.id_venta,
       v.fecha_venta,
       dv.id_producto,
       dv.cantidad
FROM ventas v
INNER JOIN detalle_ventas dv
    ON v.id_venta = dv.id_venta;
```

Pregunta:

> ¿Por qué una misma venta puede aparecer varias veces?

---

# 6. JOIN entre múltiples tablas

Ahora queremos responder:

> ¿Qué productos compró cada cliente?

Necesitamos recorrer:

```text
CLIENTES
   ↓
VENTAS
   ↓
DETALLE_VENTAS
   ↓
PRODUCTOS
```

Consulta:

```sql
SELECT c.nombre AS cliente,
       v.id_venta,
       p.nombre AS producto,
       dv.cantidad,
       dv.precio_unitario
FROM clientes c
INNER JOIN ventas v
    ON c.id_cliente = v.id_cliente
INNER JOIN detalle_ventas dv
    ON v.id_venta = dv.id_venta
INNER JOIN productos p
    ON dv.id_producto = p.id_producto;
```

**A partir de cuatro tablas independientes reconstruimos una visión comprensible:**

| Cliente   | Venta | Producto | Cantidad | Precio |
| --------- | ----: | -------- | -------: | -----: |
| Ana Pérez |   101 | Notebook |        1 | 699990 |
| Ana Pérez |   101 | Mouse    |        2 |  14990 |

---

# 7. Construir JOIN progresivamente

**No construir inmediatamente una consulta de cuatro tablas.**

Primero:

```text
CLIENTES + VENTAS
```

Comprobar.

Luego:

```text
CLIENTES + VENTAS + DETALLE
```

Comprobar.

Finalmente:

```text
CLIENTES + VENTAS + DETALLE + PRODUCTOS
```

Comprobar.

Esto permite detectar mucho más fácilmente:

* relaciones incorrectas;
* columnas equivocadas;
* resultados inesperados;
* errores en `ON`.

---

# 8. INNER JOIN vs LEFT JOIN

> Queremos saber qué clientes han realizado compras.

`INNER JOIN` funciona perfectamente.

Pero:

> ¿Qué ocurre si queremos saber **todos los clientes**, incluso quienes nunca han comprado?

Introducir:

```sql
SELECT c.nombre,
       v.id_venta
FROM clientes c
LEFT JOIN ventas v
    ON c.id_cliente = v.id_cliente;
```

La diferencia:

| Tipo         | Resultado                                 |
| ------------ | ----------------------------------------- |
| `INNER JOIN` | Solo registros relacionados               |
| `LEFT JOIN`  | Todos los registros de la tabla izquierda |

Si un cliente no tiene ventas:

```text
CLIENTE       ID_VENTA
------------- --------
Pedro Díaz    NULL
```

Esto nos permitirá posteriormente detectar información faltante.

---

# Taller práctico

## Nivel 1 — Comprender la relación

### Ejercicio 1

Mostrar:

* nombre del cliente;
* identificador de venta;
* fecha de venta.

Tablas:

```text
CLIENTES
VENTAS
```

Utilizar `INNER JOIN`.

### Ejercicio 2

Modificar la consulta anterior utilizando alias:

```text
c → CLIENTES
v → VENTAS
```

---

# Nivel 2 — Relacionar productos y ventas

### Ejercicio 3

Mostrar:

* identificador de venta;
* identificador del producto;
* cantidad;
* precio unitario.

Tablas:

```text
VENTAS
DETALLE_VENTAS
```

### Ejercicio 4

Modificar la consulta para mostrar el **nombre del producto** en lugar de solamente `id_producto`.

Ahora necesitarán:

```text
VENTAS
     ↓
DETALLE_VENTAS
     ↓
PRODUCTOS
```

Aquí comienza el JOIN múltiple.

---

# Nivel 3 — Reconstruir una transacción

### Ejercicio 5

Construir una consulta que muestre:

* cliente;
* fecha de venta;
* producto;
* cantidad;
* precio unitario.

---

# Nivel 4 — LEFT JOIN

### Ejercicio 6

Mostrar **todos los clientes**, tengan o no ventas.

Visualizar:

* nombre;
* id_venta;
* fecha.

Utilizar:

```sql
LEFT JOIN
```

### Ejercicio 7

Mostrar todos los productos, incluso aquellos que nunca hayan sido vendidos.

Visualizar:

* producto;
* id_detalle;
* cantidad.

---

# Nivel 5 — Detectar ausencia de relaciones

### Ejercicio 8

Identificar exclusivamente los clientes que **nunca han realizado una compra**.

Pista:

```text
LEFT JOIN
+
IS NULL
```

---

# Nivel 6 — Desafío

> **El área comercial necesita un reporte que permita revisar todas las líneas de venta registradas. Para cada registro debe visualizarse el cliente, número de venta, fecha, producto, categoría, cantidad y precio unitario.**

El resultado debería conceptualmente aproximarse a:

| Cliente | Venta | Fecha | Producto | Categoría | Cantidad | Precio |
| ------- | ----: | ----- | -------- | --------- | -------: | -----: |

Aquí ya estamos dejando de preguntar:

> "Escriba un INNER JOIN".

y comenzamos a preguntar:

> "La organización necesita esta información. **Obténgala.**"

# Producto de la práctica

Al finalizar, comprueba que tienes:

**`03_consultas_join.sql`**

incluyendo:

* `INNER JOIN`;
* alias;
* JOIN de dos tablas;
* JOIN de tres tablas;
* JOIN de cuatro tablas;
* `LEFT JOIN`;
* detección de registros sin relación.

---

# Cierre

### 1. JOIN depende del modelo

No estamos relacionando tablas arbitrariamente:

```text
PK ↔ FK
```

### 2. INNER JOIN y LEFT JOIN responden preguntas diferentes

```text
INNER → coincidencias

LEFT → todos los de la izquierda
       + coincidencias cuando existan
```

### 3. Una mayor cantidad de filas no significa necesariamente duplicidad

La **granularidad** de las tablas determina el resultado.

Este concepto será extremadamente útil cuando lleguemos a Data Warehouse.

### 4. Construir consultas progresivamente

```text
2 tablas
   ↓
validar
   ↓
3 tablas
   ↓
validar
   ↓
4 tablas
```

[Volver al inicio](../README.md)
