# Diseñar un almacén de datos

> El esquema conceptual utiliza ID de origen. En el script físico creacion_dw.sql las relaciones usan sk_cliente, sk_producto y sk_tiempo. La línea se identifica mediante id_detalle_origen.

## 1. Nuestro modelo funciona

```text
CLIENTES
   │
   ▼
VENTAS
   │
   ▼
DETALLE_VENTAS
   │
   ▼
PRODUCTOS
```

Podemos:

* registrar clientes;
* registrar productos;
* almacenar ventas;
* consultar transacciones;
* construir indicadores.

Por tanto:

> **¿Qué problema tenemos?**

En principio, ninguno.

El modelo funciona correctamente para el propósito para el cual fue diseñado.

Y ese punto es fundamental.

**No introducimos Data Warehouse porque el modelo relacional esté "mal".**

Introducimos Data Warehouse porque aparece **otro propósito**.

---

# 2. Operar y analizar no son exactamente lo mismo

Nuestro sistema responde muy bien preguntas operacionales:

> ¿Qué compró el cliente 15?

> ¿Qué productos pertenecen a la venta 203?

> ¿Cuál es el stock actual del producto 8?

Pero imaginemos que la empresa crece.

Ahora la gerencia solicita:

> ¿Cómo han evolucionado las ventas durante los últimos cinco años?

> ¿Qué categorías crecen más?

> ¿Qué meses presentan mayores ingresos?

> ¿Qué ciudades concentran nuestras ventas?

> ¿Cómo se comportan las categorías por período y ubicación?

La necesidad ha cambiado.

Visualmente:

```text
SISTEMA OPERACIONAL
Registrar lo que ocurre
        ↓
CLIENTES
PRODUCTOS
VENTAS
DETALLE
```

frente a:

```text
SISTEMA ANALÍTICO
Comprender lo que ocurrió
        ↓
Tiempo
Cliente
Producto
Ubicación
Ventas
```

---

# 3. OLTP y Data Warehouse

| Base operacional                 | Data Warehouse           |
| -------------------------------- | ------------------------ |
| Orientada a transacciones        | Orientado al análisis    |
| Estado actual                    | Información histórica    |
| Muchas operaciones INSERT/UPDATE | Principalmente consultas |
| Modelo normalizado               | Modelo dimensional       |
| Procesos operacionales           | Toma de decisiones       |
| Consultas específicas            | Análisis agregado        |

Una precisión importante:

> **Un Data Warehouse no reemplaza necesariamente la base operacional.**

Ambos cumplen funciones distintas.

---

# 4. Del modelo relacional al modelo dimensional

Presentar el cambio:

### Modelo operacional

```text
CLIENTES
VENTAS
DETALLE_VENTAS
PRODUCTOS
```

### Modelo dimensional

<img src="../image/IMG_02.png" width="800">



No estamos simplemente cambiando nombres.

Estamos **reorganizando los datos según las preguntas que queremos responder**.

---

# 5. ¿Qué es un hecho?

> ¿Qué evento del negocio queremos analizar?

Respuesta:

**La venta.**

Más específicamente, podríamos analizar cada producto contenido en una venta.

La tabla central podría ser:

```text
FACT_VENTAS
```

Contendrá las observaciones cuantificables del proceso.

Por ejemplo:

```text
cantidad
precio_unitario
importe
```

Introducir entonces:

> **Un hecho representa un evento medible del negocio.**

---

# 6. ¿Qué es una medida?

> ¿Qué podemos medir sobre las ventas?

Por ejemplo:

```text
cantidad
importe
```

Podemos calcular:

```text
importe = cantidad × precio_unitario
```

Estas medidas posteriormente permitirán:

```text
SUM(importe)
SUM(cantidad)
AVG(importe)
```

---

# 7. ¿Qué es una dimensión?

> ¿Desde qué perspectivas queremos analizar las ventas?

Podemos preguntar:

**¿Cuándo?**

```text
DIM_TIEMPO
```

**¿Quién compró?**

```text
DIM_CLIENTE
```

**¿Qué compró?**

```text
DIM_PRODUCTO
```

Conceptualmente:

```text
                 TIEMPO
                   │
                   │
CLIENTE ─────── VENTA ─────── PRODUCTO
```

> **Las dimensiones describen el contexto desde el cual analizamos los hechos.**

---

# 8. Granularidad

Este concepto merece atención especial.

> ¿Qué representa exactamente una fila de `FACT_VENTAS`?

**una venta completa**

o:

**un producto dentro de una venta.**

No es lo mismo.

> **Una fila de FACT_VENTAS representa un producto incluido en una venta determinada.**

Esta decisión permitirá analizar:

* productos;
* categorías;
* clientes;
* fechas;
* unidades;
* ingresos.

> **Antes de diseñar una tabla de hechos debemos definir su granularidad.**

---

# 9. Esquema estrella

Nuestro primer diseño:

<img src="../image/IMG_03.png" width="800">

### FACT_VENTAS

```text
id_tiempo
id_cliente
id_producto
id_venta
cantidad
precio_unitario
importe
```

### DIM_TIEMPO

```text
id_tiempo
fecha
dia
mes
nombre_mes
trimestre
anio
```

### DIM_CLIENTE

```text
id_cliente
nombre
ciudad
```

### DIM_PRODUCTO

```text
id_producto
nombre_producto
categoria
```

---

# 10. ¿Por qué DIM_TIEMPO?

En `VENTAS` teníamos:

```text
fecha_venta
```

Pero analíticamente queremos:

```text
día
mes
trimestre
año
```

Esto permitirá posteriormente preguntas como:

> ¿Cuánto vendimos por mes?

> ¿Qué trimestre tuvo mayores ingresos?

> ¿Cómo evolucionaron las ventas por año?

---

# 11. Estrella vs copo de nieve

<img src="../image/IMG_04.png" width="800">

Comparación muy breve:

| Estrella               | Snowflake         |
| ---------------------- | ----------------- |
| Más simple             | Más normalizado   |
| Menos JOIN             | Más relaciones    |
| Fácil para análisis    | Mayor complejidad |
| Dimensiones más anchas | Menor redundancia |

# Taller práctico

## Etapa 1

Requisitos:

> La gerencia necesita analizar las ventas históricas por año, trimestre y mes.

> Necesita comparar ingresos entre categorías de productos.

> Necesita determinar qué clientes generan mayores ingresos.

> Necesita analizar ventas según ciudad del cliente.

**¿Qué queremos medir?**

y:

**¿Desde qué perspectivas queremos analizarlo?**

---

# Etapa 2 — Identificar el proceso de negocio

Preguntas:

> ¿Cuál es el proceso que estamos analizando?

> ¿Qué evento concreto registrará una fila de nuestra tabla de hechos?

---

# Etapa 3 — Definir la granularidad

Cada grupo deberá redactar una frase:

> **Una fila de FACT_VENTAS representa...**

Resultado esperado:

> Una línea de producto asociada a una venta, realizada por un cliente en una fecha determinada.

Esta frase debe quedar escrita antes de continuar.

---

# Etapa 4 — Identificar medidas

A partir del modelo operacional:

```text
cantidad
precio_unitario
```

determinar qué medidas requiere el análisis.

Propuesta:

```text
cantidad
precio_unitario
impuesto
```

> ¿`nombre_producto` es una medida?

> ¿`categoria` es una medida?

> ¿`impuesto` es una medida?

---

# Etapa 5 — Identificar dimensiones

Identifica las dimensiones necesarias para responder los requerimientos.

---

# Etapa 6 — Construcción del modelo estrella

Cada grupo construye gráficamente:

```text
                    DIM_TIEMPO
                         │
                         │
                         ▼
DIM_CLIENTE ─────── FACT_VENTAS ─────── DIM_PRODUCTO
```

Indicando:

* claves;
* atributos;
* medidas;
* relaciones.

---

# Etapa 7 — Validación mediante preguntas

Ahora probamos el modelo.

### Pregunta 1

> ¿Podemos calcular ingresos por año?

Necesitamos:

```text
FACT_VENTAS + DIM_TIEMPO
```

### Pregunta 2

> ¿Podemos calcular ingresos por categoría?

### Pregunta 3

> ¿Podemos calcular ingresos por ciudad?

### Pregunta 4

> ¿Podemos analizar categoría por mes?

Si el modelo no puede responder alguna pregunta requerida, debemos revisar el diseño.

---

# Etapa 8 — Estrella vs snowflake

> ¿Cuál utilizarían para nuestro caso y por qué?

# Desafío final

> **La gerencia informa que próximamente abrirá varias sucursales y necesitará comparar ventas por sucursal, ciudad y región.**

> ¿Nuestro modelo actual puede responder completamente ese requerimiento?

> ¿Cómo modificarían el modelo dimensional?

# Producto de la práctica

El producto será:

**`06_modelo_dimensional`**

compuesto por:

1. definición del proceso de negocio;
2. declaración explícita de granularidad;
3. identificación de medidas;
4. identificación de dimensiones;
5. modelo estrella;
6. breve justificación de las decisiones de diseño.

# Cierre

### Modelo operacional

```text
CLIENTES
VENTAS
DETALLE_VENTAS
PRODUCTOS
```

Diseñado fundamentalmente para:

**registrar transacciones.**

### Modelo dimensional

```text
                 DIM_TIEMPO
                      │
                      ▼
DIM_CLIENTE ─── FACT_VENTAS ─── DIM_PRODUCTO
```

Diseñado fundamentalmente para:

**analizar el negocio.**

[Volver al inicio](../README.md)
