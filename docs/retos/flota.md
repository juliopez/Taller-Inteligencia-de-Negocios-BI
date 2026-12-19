# Diseña una solución para una flota

  
## Gestión de mantenimiento de una flota de vehículos

Una organización dispone de una flota de vehículos que utiliza diariamente para apoyar sus distintas actividades operacionales. Debido al uso permanente de estos vehículos, la organización necesita registrar y controlar los mantenimientos que se realizan sobre ellos.

Actualmente, la información relacionada con los vehículos y sus mantenimientos se encuentra distribuida en diferentes registros, lo que dificulta consultar el historial de intervenciones, identificar los servicios realizados y analizar los costos asociados al mantenimiento de la flota.

De cada **vehículo** se requiere mantener información que permita identificarlo y caracterizarlo, considerando al menos su patente, marca, modelo y año.

Los vehículos ingresan periódicamente a **mantenimiento**, ya sea por razones preventivas o correctivas. Para cada mantenimiento se necesita conocer la fecha en que fue realizado, el vehículo intervenido y el técnico responsable del trabajo.

La organización dispone de diferentes **técnicos**, de quienes se requiere registrar información básica de identificación y su especialidad. Un técnico puede ser responsable de múltiples mantenimientos a lo largo del tiempo, mientras que cada mantenimiento queda asignado a un técnico responsable.

Durante un mantenimiento pueden realizarse uno o varios **servicios**, tales como cambio de aceite, revisión de frenos, alineación, diagnóstico electrónico o cambio de neumáticos. Cada tipo de servicio posee una descripción y un valor de referencia.

Un mismo tipo de servicio puede ser realizado en diferentes mantenimientos y, a su vez, un mantenimiento puede incorporar varios servicios. Para cada servicio efectivamente realizado se requiere conservar el costo aplicado en esa intervención, ya que este puede diferir de su valor de referencia.

La organización espera que el sistema permita consultar el historial de mantenimiento de sus vehículos y responder posteriormente preguntas como:

> **¿Qué servicios se han realizado a cada vehículo?**

> **¿Cuál es el costo total acumulado de mantenimiento de cada vehículo?**

Además de apoyar la operación cotidiana, la organización desea utilizar en el futuro la información histórica acumulada para analizar el comportamiento de los mantenimientos desde distintas perspectivas, tales como vehículos, servicios, técnicos y períodos de tiempo.

---

# Cinco desafíos

## Desafío 1. Modelamiento relacional

A partir del caso de estudio, diseñe un **Diagrama Entidad-Relación (DER)** que permita representar adecuadamente la información y las reglas de negocio descritas.

Su modelo deberá identificar:

- entidades y sus atributos;
- claves primarias (PK) y claves foráneas (FK);
- relaciones entre las entidades;
- cardinalidades correspondientes.

Cuando sea necesario resolver relaciones de muchos a muchos (N:M), deberá hacerlo mediante una estructura apropiada dentro del modelo relacional.

**Evidencia:** Diagrama Entidad-Relación completo y legible incorporado en el PDF.

---

## Desafío 2. Implementación del modelo y preparación de datos

Implemente mediante SQL el modelo relacional desarrollado en la pregunta anterior.

Construya las instrucciones `CREATE TABLE` necesarias, considerando:

- tipos de datos apropiados;
- claves primarias;
- claves foráneas;
- restricciones necesarias para preservar la integridad de los datos.

Posteriormente, incorpore mediante instrucciones `INSERT` los datos necesarios para probar su solución.

**No existe una cantidad mínima fija de registros.** Los datos deberán ser acotados, coherentes con el caso y suficientes para que las operaciones y consultas solicitadas en las preguntas 3 y 4 puedan ejecutarse y producir resultados significativos.

**Evidencia:** Código SQL correspondiente a la creación de las tablas y carga de los datos.

---

## Desafío 3. Operaciones CRUD

Utilizando el modelo y los datos implementados, realice las siguientes operaciones sobre **un nuevo vehículo**:

**a)** Incorpore un nuevo vehículo mediante una instrucción `INSERT`.

**b)** Consulte mediante `SELECT` el registro recién incorporado.

**c)** Modifique mediante `UPDATE` uno de sus atributos.

**d)** Elimine posteriormente el registro mediante `DELETE`.

En las operaciones que corresponda, utilice una condición `WHERE` que permita identificar específicamente el registro afectado.

El vehículo utilizado para esta pregunta deberá ser un registro adicional destinado a demostrar las operaciones CRUD. Su posterior eliminación **no deberá afectar los datos necesarios para resolver las consultas de la Pregunta 4**.

**Evidencia:** Las cuatro instrucciones SQL, presentadas en el orden solicitado.

---

## Desafío 4. Consultas SQL orientadas al negocio

Utilizando los datos incorporados en su solución, construya las consultas SQL necesarias para responder las siguientes preguntas de negocio.

### a) ¿Qué servicios se han realizado a cada vehículo?

La consulta deberá integrar la información almacenada en las tablas correspondientes mediante operaciones `JOIN` y presentar información que permita identificar tanto el vehículo como los servicios realizados.

### b) ¿Cuál es el costo total acumulado de mantenimiento de cada vehículo?

La consulta deberá integrar las tablas necesarias mediante `JOIN`, utilizar una función de agregación y `GROUP BY`, y presentar los vehículos **ordenados de mayor a menor según su costo total acumulado de mantenimiento**.

**Evidencia:** Código SQL correspondiente a las dos consultas.

---

## Desafío 5. Modelamiento dimensional

La organización desea utilizar la información histórica de los mantenimientos para apoyar procesos de análisis y toma de decisiones.

A partir del modelo operacional desarrollado en las preguntas anteriores, diseñe un **modelo dimensional** que permita analizar los mantenimientos realizados desde distintas perspectivas.

Su propuesta deberá:

- definir la **granularidad** del modelo;
- identificar la **tabla de hechos**;
- identificar las **medidas** relevantes;
- identificar las **dimensiones** necesarias para el análisis;
- representar gráficamente las relaciones entre los componentes del modelo.

Puede utilizar un **esquema estrella o copo de nieve**, justificando brevemente las decisiones adoptadas.

**Evidencia:** Diagrama del modelo dimensional y una explicación de **máximo 150 palabras**, indicando la granularidad, las medidas principales y las decisiones fundamentales de diseño.

---

## Prueba de control

Crea dos vehículos. Asigna al primero una intervención con dos servicios de 20.000 y 35.000, y otra de 10.000. Deja el segundo sin intervenciones. Usa valores de catálogo distintos.

- [ ] El historial del primero muestra dos intervenciones y tres líneas de servicio.
- [ ] El costo acumulado es 65.000 aunque cambie el catálogo.
- [ ] Tu informe de toda la flota incluye el segundo vehículo con costo cero. Prueba LEFT JOIN y COALESCE.
- [ ] Un servicio sin intervención válida falla por la clave foránea.

[Volver al inicio](../README.md)
