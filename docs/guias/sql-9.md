# Explorar datos con OLAP

## 1. ¿Dónde estamos?

```text
BASE OPERACIONAL
      │
      │
      ▼
     ETL
      │
      ▼
DATA WAREHOUSE
      │
      ├── DIM_CLIENTE
      ├── DIM_PRODUCTO
      ├── DIM_TIEMPO
      └── FACT_VENTAS
```

Nuestro Data Warehouse contiene información preparada para análisis.

Podemos ejecutar:

```sql
SELECT SUM(importe)
FROM FACT_VENTAS;
```

o:

```sql
SELECT p.categoria,
       SUM(f.importe)
FROM FACT_VENTAS f
INNER JOIN DIM_PRODUCTO p
    ON f.sk_producto = p.sk_producto
GROUP BY p.categoria;
```

SQL continúa funcionando perfectamente.

Entonces planteamos:

> ¿Cómo facilitamos que un usuario pueda analizar esta información repetidamente desde diferentes perspectivas?

---

# 2. Business Intelligence

> Business Intelligence comprende metodologías, procesos y tecnologías destinadas a transformar datos en información útil para apoyar la toma de decisiones. 

<img src="../image/IMG_06.png" width="800">

---

# 3. ¿Qué es OLAP?

Queremos analizar:

**¿Qué?**

```text
VENTAS
```

**¿Cuándo?**

```text
TIEMPO
```

**¿Qué producto?**

```text
PRODUCTO
```

**¿Quién compró?**

```text
CLIENTE
```

Visualmente:

<img src="../image/IMG_03.png" width="800">

---

# 4. Medidas

Nuestro modelo contiene:

```text
cantidad
precio_unitario
importe
```

Pero no todas tienen necesariamente el mismo comportamiento analítico.

Las medidas principales podrían ser:

```text
Unidades vendidas = SUM(cantidad)

Ingresos = SUM(importe)
```

Y podríamos agregar:

```text
Cantidad de transacciones
```

> **Las medidas representan aquello que queremos cuantificar.**

Las dimensiones representan:

> **desde qué perspectiva queremos analizarlo.**

---

# 5. Dimensiones

### DIM_PRODUCTO

```text
Producto
Categoría
```

### DIM_CLIENTE

```text
Cliente
Ciudad
```

### DIM_TIEMPO

```text
Fecha
Mes
Trimestre
Año
```

> Diseñamos dimensiones en el modelo estrella precisamente porque queríamos proporcionar perspectivas de análisis.

---

# 6. Jerarquías

En `DIM_TIEMPO` tenemos:

```text
Año
 ↓
Trimestre
 ↓
Mes
 ↓
Fecha
```

Esto constituye una jerarquía natural, y descender hacia:

```text
2025
 ├── Q1
 ├── Q2
 ├── Q3
 │    ├── Julio
 │    ├── Agosto
 │    └── Septiembre
 └── Q4
```

> **Una jerarquía permite navegar entre distintos niveles de detalle dentro de una dimensión.**

---

# 7. Drill-down y roll-up

### Roll-up

```text
Mes → Trimestre → Año
```

Menor nivel de detalle.

### Drill-down

```text
Año → Trimestre → Mes
```

Mayor nivel de detalle.

---

# 8. Slice y dice

### Slice

> Muéstreme solamente las ventas del año 2025.

Seleccionamos un valor de una dimensión.

### Dice

> Muéstreme ventas de Tecnología y Accesorios durante determinados meses de 2025.

Seleccionamos subconjuntos de diferentes dimensiones.

---

# 9. Del modelo estrella al modelo OLAP

<img src="../image/IMG_07.png" width="800">

---

# Taller práctico

# Etapa 1 — Crear proyecto Analysis Services

En Visual Studio:

1. crear proyecto de Analysis Services;
2. establecer conexión con `DW_COMERCIAL`;
3. crear Data Source;
4. verificar conexión.

---

# Etapa 2 — Data Source View

Incorporar:

```text
DIM_CLIENTE
DIM_PRODUCTO
DIM_TIEMPO
FACT_VENTAS
```

> ¿Por qué SSAS reconoce estas relaciones?

Porque las estructuras fueron diseñadas previamente.

---

# Etapa 3 — Construcción de dimensiones

Crear:

```text
DIM CLIENTE
DIM PRODUCTO
DIM TIEMPO
```

Incorporar atributos.

### Cliente

```text
Nombre
Ciudad
```

### Producto

```text
Nombre Producto
Categoría
```

### Tiempo

```text
Fecha
Mes
Trimestre
Año
```

---

# Etapa 4 — Jerarquía temporal

Construir:

```text
Año
 ↓
Trimestre
 ↓
Mes
 ↓
Fecha
```

---

# Etapa 5 — Construcción del cubo

Crear:

**`CUBO_VENTAS`**

Seleccionar la tabla:

```text
FACT_VENTAS
```

Definir medidas:

```text
Ingresos
Unidades Vendidas
```

y, si la configuración lo permite sin complicaciones innecesarias:

```text
Cantidad de registros / transacciones
```

Verificar relaciones con:

```text
DIM_CLIENTE
DIM_PRODUCTO
DIM_TIEMPO
```

---

# Etapa 6 — Procesar

Ejecutar procesamiento.

> **Que el proceso termine correctamente no significa todavía que el modelo sea correcto.**

Necesitamos validarlo.

---

# Etapa 7 — Primera exploración

Construir:

**Ingresos por categoría**

```text
Categoría             Ingresos
Tecnología             ...
Accesorios             ...
...
```

Luego:

**Ingresos por año**

```text
Año                    Ingresos
2024                    ...
2025                    ...
```

Comparar al menos una medida con SQL:

```sql
SELECT SUM(importe)
FROM FACT_VENTAS;
```

---

# Etapa 8 — Análisis multidimensional

Construir una matriz:

```text
                    2024       2025
Tecnología           ...        ...
Accesorios           ...        ...
Hogar                ...        ...
```

Estamos cruzando:

```text
DIM_PRODUCTO
      ×
DIM_TIEMPO
      ×
MEDIDA INGRESOS
```

# Desafío integrador

> **La gerencia necesita analizar la evolución de los ingresos y unidades vendidas por categoría de producto durante los distintos períodos disponibles. Además, necesita poder descender desde el año hasta el mes y filtrar los resultados según ciudad del cliente.**

# Producto de la práctica

Comprueba que tienes un modelo OLAP que incluya:

* fuente de datos;
* Data Source View;
* `DIM_CLIENTE`;
* `DIM_PRODUCTO`;
* `DIM_TIEMPO`;
* jerarquía temporal;
* `CUBO_VENTAS`;
* medida de ingresos;
* medida de unidades vendidas;
* evidencia de procesamiento;
* evidencia de análisis multidimensional.

**`07_modelo_olap_comercial`**

[Volver al inicio](../README.md)
