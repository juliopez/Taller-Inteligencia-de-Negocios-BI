# Inteligencia de Negocios e Ingeniería de Datos

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.18967207.svg)](https://doi.org/10.5281/zenodo.18967207) [![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

El DOI identifica el recurso original. Para citar esta adaptación indica también la versión del repositorio consultada.

[**Abrir el portal BI Abierto**](https://juliopez.github.io/Taller-Inteligencia-de-Negocios-BI/) · [Simuladores](https://juliopez.github.io/Taller-Inteligencia-de-Negocios-BI/Inicio.html#lab) · [Videos](https://juliopez.github.io/Taller-Inteligencia-de-Negocios-BI/galeria.html)

## De los datos a las decisiones

Aprende a convertir registros en una recomendación que puedas defender. Elige una entrada según lo que quieras hacer.

- [Empiezo desde cero](docs/ruta/01.md) · calcula una venta con una hoja de cálculo.
- [Quiero consultar datos](docs/ruta/03.md) · practica SQL con NovaMarket.
- [Quiero integrar y automatizar](docs/ruta/05.md) · compara dos cargas.
- [Quiero crear un tablero](docs/ruta/08.md) · utiliza datos simulados de investigación.
- [Quiero desarrollar un proyecto](docs/ruta/10.md) · elige un problema y verifica tu solución.

## Cómo explorar el portal

Para usarlo sin conexión, descarga el repositorio y abre `docs/Inicio.html`. En línea, abre [Inicio.html](https://juliopez.github.io/Taller-Inteligencia-de-Negocios-BI/Inicio.html). También puedes servir la carpeta `docs` como sitio estático. Los recursos externos y la obtención de datos de EduBI Chile requieren conexión.

- [BI Visual Lab](https://juliopez.github.io/Taller-Inteligencia-de-Negocios-BI/Inicio.html#lab) reúne 18 simuladores con control de reproducción, selección de escenarios y alternativa paso a paso.
- [Galería](https://juliopez.github.io/Taller-Inteligencia-de-Negocios-BI/galeria.html) permite revisar los 18 videos.
- [Biblioteca](https://juliopez.github.io/Taller-Inteligencia-de-Negocios-BI/biblioteca.html) organiza 22 presentaciones, 10 lecturas y 5 fichas.
- [Preparación](https://juliopez.github.io/Taller-Inteligencia-de-Negocios-BI/preparacion.html) orienta sobre los entornos para las prácticas.

## Ruta completa

1. [Fundamentos de BI](docs/ruta/01.md) · ¿Cuánto se vendió en la venta 1001?
2. [Modelo relacional](docs/ruta/02.md) · ¿Cómo reconstruirías una compra sin repetir los datos del cliente?
3. [SQL y consultas](docs/ruta/03.md) · ¿Por qué aumentan las filas al unir tablas?
4. [Modelo dimensional](docs/ruta/04.md) · ¿Cómo conservar el precio histórico?
5. [Integración y ETL](docs/ruta/05.md) · ¿Se perdió información al integrar las fuentes?
6. [Automatización](docs/ruta/06.md) · ¿Qué pasa si el mismo archivo llega dos veces?
7. [Análisis OLAP](docs/ruta/07.md) · ¿Cómo se explica el importe anual por zona?
8. [Power BI](docs/ruta/08.md) · ¿Cómo explorar publicaciones sin duplicar proyectos?
9. [Indicadores y decisiones](docs/ruta/09.md) · ¿Qué decisión justifica el indicador?
10. [Proyecto integrador](docs/ruta/10.md) · ¿Puede alguien reproducir tu conclusión?

## Laboratorio local

Descomprime el paquete completo. Desde la carpeta `docs` que contiene [laboratorio.py](docs/laboratorio.py), ejecuta `python3 laboratorio.py` o `py laboratorio.py` en Windows con Python 3 instalado. No requiere paquetes externos. La base temporal se crea en memoria y desaparece al cerrar el programa. Para probar tus propias consultas, añade una línea al final del script, por ejemplo `print(consulta("SELECT COUNT(*) FROM ventas"))`.

Las guías de SQL incluyen ejemplos didácticos con datos propios. Usa esquemas de prueba separados si vas a crear tablas o practicar modificaciones. Para verificar los resultados de la ruta usa los [CSV incluidos](docs/datos/README.md).

## Biblioteca de prácticas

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
- [Transición entre motores](docs/sql/README.md)
- [Banco de 123 preguntas](docs/retos/banco.md)

## Autoría

Dr. Julio López Núñez · [Citación](CITATION.cff) · [Licencia MIT](LICENSE) · [DOI](https://doi.org/10.5281/zenodo.18967207)
