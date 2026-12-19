# BI Abierto · Inteligencia de Negocios e Ingeniería de Datos

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.18967207.svg)](https://doi.org/10.5281/zenodo.18967207) [![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

Aprende a transformar registros en decisiones de negocio. Sigue la ruta a tu ritmo o empieza por una pregunta concreta. Para explorar los simuladores solo necesitas un navegador.

**[Abrir BI Abierto](https://juliopez.github.io/Taller-Inteligencia-de-Negocios-BI/)**　·　[18 simuladores](https://juliopez.github.io/Taller-Inteligencia-de-Negocios-BI/Inicio.html#lab)　·　[Galería de videos](https://juliopez.github.io/Taller-Inteligencia-de-Negocios-BI/galeria.html)　·　[Biblioteca](https://juliopez.github.io/Taller-Inteligencia-de-Negocios-BI/biblioteca.html)　·　[Autoevaluación](https://juliopez.github.io/Taller-Inteligencia-de-Negocios-BI/retos/banco.html)

## ¿Por dónde empiezo?

| Quiero… | Primera práctica |
|---|---|
| Empezar desde cero | [Reconstruye una venta en una hoja de cálculo](https://juliopez.github.io/Taller-Inteligencia-de-Negocios-BI/ruta/01.html) |
| Practicar SQL | [Descubre por qué 900 ventas generan 2.250 filas al unir tablas](https://juliopez.github.io/Taller-Inteligencia-de-Negocios-BI/ruta/03.html) |
| Automatizar una carga | [Procesa dos veces el mismo archivo sin duplicar ventas](https://juliopez.github.io/Taller-Inteligencia-de-Negocios-BI/lab/cargas.html) |
| Analizar datos en Power BI | [Construye un tablero de productividad científica](https://juliopez.github.io/Taller-Inteligencia-de-Negocios-BI/guias/tablero.html) |
| Desarrollar un proyecto | [Analiza la matrícula escolar en Chile](https://juliopez.github.io/Taller-Inteligencia-de-Negocios-BI/retos/edubi.html) o [modela el mantenimiento de una flota](https://juliopez.github.io/Taller-Inteligencia-de-Negocios-BI/retos/flota.html) |

## BI Visual Lab

Cada simulador incluye una demostración de 18 segundos. Puedes pausarla, repetirla, avanzar paso a paso o probar otros escenarios.

| [Consultas SQL](https://juliopez.github.io/Taller-Inteligencia-de-Negocios-BI/lab/join.html) | [Modelo estrella](https://juliopez.github.io/Taller-Inteligencia-de-Negocios-BI/lab/estrella.html) | [Cubo OLAP](https://juliopez.github.io/Taller-Inteligencia-de-Negocios-BI/lab/cubo.html) |
|---|---|---|
| [![Dos líneas de producto para una venta](docs/lab/join.jpg)](https://juliopez.github.io/Taller-Inteligencia-de-Negocios-BI/lab/join.html) | [![Conexiones entre las dimensiones y la tabla de hechos](docs/lab/estrella.jpg)](https://juliopez.github.io/Taller-Inteligencia-de-Negocios-BI/lab/estrella.html) | [![Selección de celdas del cubo de ventas](docs/lab/cubo.jpg)](https://juliopez.github.io/Taller-Inteligencia-de-Negocios-BI/lab/cubo.html) |
| ¿Qué filas coinciden? | ¿Qué representa cada importe? | ¿Qué se vendió en cada zona? |

**Prueba con NovaMarket.** Abre [INNER JOIN](https://juliopez.github.io/Taller-Inteligencia-de-Negocios-BI/lab/join.html), selecciona la venta 1001 y anticipa el resultado. ¿Cuántas filas devolverá la consulta? ¿Cuántas ventas distintas representan?

<details>
<summary>Comprobar la respuesta</summary>

La consulta devuelve **dos filas y una venta**. Cada fila corresponde a un producto de la misma compra. `COUNT(*)` cuenta las filas y `COUNT(DISTINCT v.id_venta)` cuenta las ventas distintas.

</details>

## Ruta de aprendizaje

1. [Fundamentos de BI](https://juliopez.github.io/Taller-Inteligencia-de-Negocios-BI/ruta/01.html) · ¿Cuál fue el importe de la venta 1001?
2. [Modelo relacional](https://juliopez.github.io/Taller-Inteligencia-de-Negocios-BI/ruta/02.html) · ¿Cómo reconstruirías una compra sin repetir los datos del cliente?
3. [SQL y consultas](https://juliopez.github.io/Taller-Inteligencia-de-Negocios-BI/ruta/03.html) · ¿Por qué aumentan las filas al unir tablas?
4. [Modelo dimensional](https://juliopez.github.io/Taller-Inteligencia-de-Negocios-BI/ruta/04.html) · ¿Cómo conservar el precio histórico?
5. [Integración y ETL](https://juliopez.github.io/Taller-Inteligencia-de-Negocios-BI/ruta/05.html) · ¿Se perdió información al integrar las fuentes?
6. [Automatización](https://juliopez.github.io/Taller-Inteligencia-de-Negocios-BI/ruta/06.html) · ¿Qué pasa si el mismo archivo llega dos veces?
7. [Análisis OLAP](https://juliopez.github.io/Taller-Inteligencia-de-Negocios-BI/ruta/07.html) · ¿Cómo se explica el importe anual por zona?
8. [Power BI](https://juliopez.github.io/Taller-Inteligencia-de-Negocios-BI/ruta/08.html) · ¿Cómo explorar publicaciones sin duplicar proyectos?
9. [Indicadores y decisiones](https://juliopez.github.io/Taller-Inteligencia-de-Negocios-BI/ruta/09.html) · ¿Qué decisión justifica el indicador?
10. [Proyecto integrador](https://juliopez.github.io/Taller-Inteligencia-de-Negocios-BI/ruta/10.html) · ¿Puede alguien reproducir tu conclusión?

## Material para practicar

- [16 guías prácticas](https://juliopez.github.io/Taller-Inteligencia-de-Negocios-BI/Inicio.html#guias) y [preparación de herramientas](https://juliopez.github.io/Taller-Inteligencia-de-Negocios-BI/preparacion.html).
- [22 presentaciones, 10 lecturas y 5 fichas](https://juliopez.github.io/Taller-Inteligencia-de-Negocios-BI/biblioteca.html) organizadas por etapa.
- [123 preguntas con retroalimentación](https://juliopez.github.io/Taller-Inteligencia-de-Negocios-BI/retos/banco.html) para comprobar lo aprendido.
- [Datos en CSV](docs/datos/README.md) y [scripts de Oracle y SQL Server](docs/sql/README.md) para reproducir los ejemplos.

<details>
<summary>Consultar las guías directamente en GitHub</summary>

- [Extraer y cargar datos](docs/guias/etl-4.md)
- [Calcular columnas derivadas](docs/guias/etl-5.md)
- [Cargas incrementales](docs/guias/etl-6.md)
- [Servicios web con Pentaho](docs/guias/etl-7.md)
- [Extracción web con Pentaho](docs/guias/etl-8.md)
- [Flujos con Power Automate](docs/guias/etl-9.md)
- [De los datos al modelo relacional](docs/guias/sql-1.md)
- [Crear una base de datos](docs/guias/sql-2.md)
- [Consultar y modificar registros](docs/guias/sql-3.md)
- [Unir tablas con JOIN](docs/guias/sql-4.md)
- [Agregaciones e indicadores](docs/guias/sql-5.md)
- [Resolver preguntas con SQL](docs/guias/sql-6.md)
- [Diseñar un almacén de datos](docs/guias/sql-7.md)
- [Construir el flujo ETL](docs/guias/sql-8.md)
- [Explorar datos con OLAP](docs/guias/sql-9.md)
- [Productividad científica en Power BI](docs/guias/tablero.md)

</details>

## Uso sin conexión

[Descarga el repositorio en ZIP](https://github.com/juliopez/Taller-Inteligencia-de-Negocios-BI/archive/refs/heads/main.zip), descomprímelo y abre `docs/Inicio.html`. Mantén las carpetas juntas para que se carguen los videos, las imágenes y los PDF. Los enlaces externos y la descarga de datos de EduBI Chile requieren conexión.

### Laboratorio opcional con Python 3

Desde la carpeta `docs`, ejecuta [laboratorio.py](docs/laboratorio.py). Utiliza SQLite en memoria y solo requiere la biblioteca estándar de Python.

| Sistema | Comando |
|---|---|
| Linux o macOS | `python3 laboratorio.py` |
| Windows con el lanzador de Python | `py laboratorio.py` |

La primera carga incorpora **2.250 líneas**. Al repetirla, se agregan **0 líneas nuevas**. Ambas conservan 900 ventas, 4.603 unidades y un importe total de 178.347.030.

## Autoría y citación

**Dr. Julio López Núñez** · [Licencia MIT](LICENSE) · [Archivo de citación](CITATION.cff)

El [DOI 10.5281/zenodo.18967207](https://doi.org/10.5281/zenodo.18967207) identifica el recurso original. Para citar esta adaptación, incluye también el enlace a la versión del repositorio que consultaste.
