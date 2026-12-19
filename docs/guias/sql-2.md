# Crear una base de datos

> Los ejemplos de creación de tablas usan un esquema de práctica separado del script completo de NovaMarket.

## 1. Del modelo a la implementación

<img src="../image/IMG_01.png" width="800">

Hasta ahora tenemos una **representación del problema**.

Pero todavía no existe ninguna base de datos.

El siguiente paso consiste en traducir:

**Entidad → Tabla**

**Atributo → Columna**

**PK → PRIMARY KEY**

**FK → FOREIGN KEY**

**Cardinalidad → Restricción entre tablas**

---

# 2. ¿Qué es DDL?

SQL no es solamente un lenguaje para consultar datos.

Existen diferentes familias de instrucciones.

| Categoría | Función             | Ejemplos                     |
| --------- | ------------------- | ---------------------------- |
| DDL       | Definir estructuras | `CREATE`, `ALTER`, `DROP`    |
| DML       | Manipular datos     | `INSERT`, `UPDATE`, `DELETE` |
| DQL       | Consultar datos     | `SELECT`                     |

En esta práctica trabajaremos fundamentalmente con:

```sql
CREATE TABLE
```

y comenzaremos a utilizar:

```sql
INSERT
```

La manipulación y consulta de datos se profundizará en la Guía 3.

---

# 3. Conociendo Oracle APEX

https://youtu.be/le0TFfD1DtA

### SQL Scripts

Para ejecutar conjuntos de instrucciones.

### SQL Commands

Para probar instrucciones individuales.

### Object Browser

Para inspeccionar tablas, columnas, claves y datos.

Practica con una tabla de ejemplo. Usa Oracle APEX como **el laboratorio**.

---

# 4. CREATE TABLE

```sql
CREATE TABLE clientes (
    id_cliente NUMBER,
    nombre VARCHAR2(100),
    correo VARCHAR2(150),
    ciudad VARCHAR2(100)
);
```

```text
clientes        → tabla
id_cliente      → columna
NUMBER          → tipo de dato
VARCHAR2(100)   → tipo y longitud
```

---

# 5. Tipos de datos

| Tipo          | Uso     |
| ------------- | ------- |
| `NUMBER`      | números |
| `VARCHAR2(n)` | texto   |
| `DATE`        | fechas  |

Ejemplos del modelo:

```sql
precio NUMBER(10,2)
```

```sql
nombre VARCHAR2(100)
```

```sql
fecha_venta DATE
```

---

# 6. PRIMARY KEY

```sql
CREATE TABLE clientes (
    id_cliente NUMBER PRIMARY KEY,
    nombre VARCHAR2(100) NOT NULL,
    correo VARCHAR2(150),
    ciudad VARCHAR2(100)
);
```

> ¿Qué ocurriría si intentamos ingresar dos clientes con el mismo `id_cliente`?

---

# 7. FOREIGN KEY

Ahora vamos a introducir `VENTAS`.

```sql
CREATE TABLE ventas (
    id_venta NUMBER PRIMARY KEY,
    id_cliente NUMBER NOT NULL,
    fecha_venta DATE NOT NULL,

    CONSTRAINT fk_ventas_cliente
        FOREIGN KEY (id_cliente)
        REFERENCES clientes(id_cliente)
);
```

Visualmente:

```text
CLIENTES
id_cliente PK
     │
     │ 1:N
     ▼
VENTAS
id_venta   PK
id_cliente FK
```

---

# 8. Integridad referencial

Supongamos que no existe el cliente 99:

```sql
INSERT INTO ventas
(id_venta, id_cliente, fecha_venta)
VALUES
(1, 99, SYSDATE);
```

La operación debería ser rechazada.

> ¿Es esto un problema de Oracle o es precisamente lo que queremos que ocurra?

La respuesta:

**La base de datos está protegiendo la consistencia del modelo.**

---

---

# Taller práctico

Esta vez la práctica tendrá un producto muy concreto:

> **Transformar el modelo relacional en una base de datos funcional.**

---

# Etapa 1 — Preparación de Oracle APEX

Tu objetivo

1. ingresar a Oracle APEX;
2. acceder a su Workspace;
3. ingresar a `SQL Workshop`;
4. localizar `SQL Scripts`;
5. localizar `Object Browser`.

Crear un script denominado:

```text
01_modelo_comercial
```

---

# Etapa 2 — Crear CLIENTES

Implementar:

```text
CLIENTES
---------------------
id_cliente
nombre
correo
ciudad
```

Determina:

* tipos de datos;
* PK;
* campos obligatorios.

---

# Etapa 3 — Crear PRODUCTOS

Implementar:

```text
PRODUCTOS
---------------------
id_producto
nombre
categoria
precio
stock
```

---

# Etapa 4 — Crear VENTAS

```text
VENTAS
---------------------
id_venta
id_cliente
fecha_venta
```

---

# Etapa 5 — Crear DETALLE_VENTAS

```text
DETALLE_VENTAS
---------------------
id_detalle
id_venta
id_producto
cantidad
precio_unitario
```

Debe contener dos claves foráneas:

```text
id_venta
     ↓
VENTAS.id_venta
```

y:

```text
id_producto
     ↓
PRODUCTOS.id_producto
```

Al finalizar, el modelo físico deberá representar:

```text
CLIENTES
   1
   │
   N
VENTAS
   1
   │
   N
DETALLE_VENTAS
   N
   │
   1
PRODUCTOS
```

---

# Etapa 6 — Inspeccionar el modelo

Ingresar a:

```text
SQL Workshop
→ Object Browser
→ Tables
```

Comprobar:

* cuatro tablas;
* columnas;
* tipos;
* PK;
* FK.

---

# Etapa 7 — Primera carga de datos

### CLIENTES

3 clientes.

### PRODUCTOS

5 productos.

### VENTAS

3 ventas.

### DETALLE_VENTAS

al menos 6 registros.

---

# Etapa 8 — Provocar un error

Intenta insertar un detalle con un producto inexistente.

Por ejemplo:

```sql
INSERT INTO detalle_ventas
(id_detalle, id_venta, id_producto, cantidad, precio_unitario)
VALUES
(100, 1, 9999, 2, 1500);
```

Observar el error.

Luego responder:

**¿Por qué Oracle rechazó el registro?**

---

# Cierre

```sql
SELECT * FROM clientes;

SELECT * FROM productos;

SELECT * FROM ventas;

SELECT * FROM detalle_ventas;
```

Al final de esta práctica usted deberá tener:

* cuatro tablas creadas;
* PK correctamente definidas;
* FK correctamente definidas;
* relaciones funcionando;
* datos iniciales cargados;
* comprensión básica de integridad referencial.

---

# Producto de la práctica

**Script `01_modelo_comercial.sql`**

que contendrá:

```text
CREATE TABLE CLIENTES
CREATE TABLE PRODUCTOS
CREATE TABLE VENTAS
CREATE TABLE DETALLE_VENTAS

+ carga inicial mediante INSERT
```

---

[Volver al inicio](../README.md)
