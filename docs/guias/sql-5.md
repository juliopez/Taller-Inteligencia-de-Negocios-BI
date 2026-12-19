# Agregaciones e indicadores

### 1. De registros a información

Partir de una consulta con JOIN:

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

Supongamos que devuelve cientos o miles de registros.

La consulta es correcta.

Pero ahora la gerencia pregunta:

> ¿Cuántas ventas tenemos?

> ¿Cuántas unidades hemos vendido?

> ¿Cuánto dinero hemos generado?

> ¿Qué producto genera mayores ingresos?

Ya no necesitamos observar cada registro individual.

Necesitamos **resumir los datos**.

---

# 2. Funciones de agregación

| Función   | Pregunta que permite responder |
| --------- | ------------------------------ |
| `COUNT()` | ¿Cuántos?                      |
| `SUM()`   | ¿Cuánto en total?              |
| `AVG()`   | ¿Cuál es el promedio?          |
| `MIN()`   | ¿Cuál es el menor?             |
| `MAX()`   | ¿Cuál es el mayor?             |

---

# 3. COUNT

Primera pregunta:

> ¿Cuántos clientes tenemos?

```sql
SELECT COUNT(*) AS total_clientes
FROM clientes;
```

Luego:

> ¿Cuántas ventas existen?

```sql
SELECT COUNT(*) AS total_ventas
FROM ventas;
```

El concepto de **alias de columna** como parte habitual de los indicadores.

---

# 4. SUM

Ahora:

> ¿Cuántas unidades hemos vendido?

```sql
SELECT SUM(cantidad) AS unidades_vendidas
FROM detalle_ventas;
```

Pero una pregunta más interesante es:

> ¿Cuánto dinero representan esas ventas?

Cada línea contiene:

```text
cantidad × precio_unitario
```

Por tanto:

```sql
SELECT SUM(cantidad * precio_unitario) AS ingresos_totales
FROM detalle_ventas;
```

---

# 5. AVG, MIN y MAX

```sql
SELECT AVG(precio) AS precio_promedio,
       MIN(precio) AS precio_minimo,
       MAX(precio) AS precio_maximo
FROM productos;
```

Esta única consulta permite introducir simultáneamente tres medidas descriptivas.

> Una agregación debe responder una pregunta que tenga sentido.

SQL puede calcular muchas cosas; eso no significa que todas tengan valor analítico.

---

# 6. GROUP BY

Sabemos calcular:

```sql
SELECT SUM(cantidad * precio_unitario)
FROM detalle_ventas;
```

Esto responde:

> ¿Cuánto vendimos en total?

Pero queremos:

> ¿Cuánto vendimos **por producto**?

Necesitamos agrupar.

```sql
SELECT id_producto,
       SUM(cantidad * precio_unitario) AS ingresos
FROM detalle_ventas
GROUP BY id_producto;
```

Resultado conceptual:

| id_producto |  ingresos |
| ----------: | --------: |
|           1 | 1.450.000 |
|           2 |   820.000 |
|           3 |   375.000 |

Pero el usuario no quiere `id_producto`.

Quiere el nombre.

Entonces recuperamos JOIN:

```sql
SELECT p.nombre AS producto,
       SUM(dv.cantidad * dv.precio_unitario) AS ingresos
FROM detalle_ventas dv
INNER JOIN productos p
    ON dv.id_producto = p.id_producto
GROUP BY p.nombre;
```

---

# 7. GROUP BY + ORDER BY

La gerencia pregunta:

> ¿Cuál producto genera mayores ingresos?

```sql
SELECT p.nombre AS producto,
       SUM(dv.cantidad * dv.precio_unitario) AS ingresos
FROM detalle_ventas dv
INNER JOIN productos p
    ON dv.id_producto = p.id_producto
GROUP BY p.nombre
ORDER BY ingresos DESC;
```

---

# 8. WHERE vs HAVING

Tenemos:

```sql
SELECT p.categoria,
       SUM(dv.cantidad * dv.precio_unitario) AS ingresos
FROM detalle_ventas dv
INNER JOIN productos p
    ON dv.id_producto = p.id_producto
GROUP BY p.categoria;
```

Ahora queremos:

> Mostrar solamente categorías cuyos ingresos superen $500.000.

```sql
SELECT p.categoria,
       SUM(dv.cantidad * dv.precio_unitario) AS ingresos
FROM detalle_ventas dv
INNER JOIN productos p
    ON dv.id_producto = p.id_producto
GROUP BY p.categoria
HAVING SUM(dv.cantidad * dv.precio_unitario) > 500000;
```

Diferencia esencial:

| Cláusula | Filtra                     |
| -------- | -------------------------- |
| `WHERE`  | registros antes de agrupar |
| `HAVING` | grupos después de agregar  |

# Taller práctico

## Nivel 1 — Agregaciones básicas

Construir consultas para determinar:

1. cantidad total de clientes;
2. cantidad total de productos;
3. cantidad total de ventas;
4. precio promedio de los productos;
5. precio mínimo y máximo registrado.

---

# Nivel 2 — Indicadores sobre transacciones

### Ejercicio 1

Determinar la cantidad total de unidades vendidas.

### Ejercicio 2

Determinar los ingresos totales generados.

### Ejercicio 3

Determinar el precio unitario promedio de los productos vendidos.

---

# Nivel 3 — GROUP BY

### Ejercicio 4

Cantidad de ventas realizadas por cliente.

### Ejercicio 5

Cantidad de unidades vendidas por producto.

### Ejercicio 6

Ingresos generados por producto.

---

# Nivel 4 — Rankings

### Ejercicio 7

Construir un ranking de productos desde el que genera mayores ingresos hasta el que genera menos.

Resultado:

| Producto | Ingresos |
| -------- | -------: |
| Notebook |      ... |
| Monitor  |      ... |
| Mouse    |      ... |

### Ejercicio 8

Construir un ranking de clientes según el monto total comprado.

---

# Nivel 5 — Indicadores por categoría

Generar un reporte que muestre:

* categoría;
* unidades vendidas;
* ingresos generados;
* precio promedio de venta.

Resultado conceptual:

| Categoría  | Unidades | Ingresos | Precio promedio |
| ---------- | -------: | -------: | --------------: |
| Tecnología |      ... |      ... |             ... |
| Accesorios |      ... |      ... |             ... |

---

# Nivel 6 — HAVING

A partir del reporte anterior:

> Mostrar solamente las categorías cuyos ingresos superen un determinado monto.

---

# Desafío

> **La gerencia comercial solicita identificar los cinco productos que generan mayores ingresos. El reporte debe mostrar el nombre del producto, su categoría, la cantidad total de unidades vendidas y los ingresos generados, ordenados desde el producto con mayor ingreso.**

Determina:

* tablas;
* relaciones;
* agregaciones;
* agrupamientos;
* ordenamiento.

# Producto de la práctica

Al finalizar, comprueba que tienes:

**`04_indicadores_comerciales.sql`**

que incluya evidencia de:

```text
COUNT
SUM
AVG
MIN
MAX
GROUP BY
HAVING
ORDER BY
JOIN + agregaciones
```

# Cierre

### Registro individual

```text
Ana → Venta 101 → Notebook → 1 → $699.990
```

### Agregación

```text
SUM(cantidad × precio)
```

### Agrupamiento

```text
GROUP BY producto
```

### Indicador

```text
Ingresos por producto
```

### Decisión

```text
¿Qué productos generan mayores ingresos?
```

[Volver al inicio](../README.md)
