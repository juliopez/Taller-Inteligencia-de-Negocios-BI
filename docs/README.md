# Inteligencia de Negocios e Ingeniería de Datos

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.18967207.svg)](https://doi.org/10.5281/zenodo.18967207) [![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

El DOI identifica el recurso original. Para citar esta adaptación indica también la versión del repositorio consultada.

## De los datos a las decisiones

Aprende a convertir registros en una recomendación que puedas defender. Elige una entrada según lo que quieras hacer.

- [Empiezo desde cero](ruta/01.md) · calcula una venta con una hoja de cálculo.
- [Quiero consultar datos](ruta/03.md) · practica SQL con NovaMarket.
- [Quiero integrar y automatizar](ruta/05.md) · compara dos cargas.
- [Quiero crear un tablero](ruta/08.md) · utiliza datos simulados de investigación.
- [Quiero desarrollar un proyecto](ruta/10.md) · elige un problema y verifica tu solución.

## Cómo explorar el portal

Abre [Inicio.html](Inicio.html) con la carpeta completa descomprimida. También puedes servir la raíz como sitio estático. Los recursos externos y la obtención de datos de EduBI Chile requieren conexión.

- [BI Visual Lab](Inicio.html#lab) reúne 18 simuladores con control de reproducción, selección de escenarios y alternativa paso a paso.
- [Galería](galeria.html) permite revisar los 18 videos.
- [Biblioteca](biblioteca.html) organiza 22 presentaciones, 10 lecturas y 5 fichas.
- [Preparación](preparacion.html) orienta sobre los entornos para las prácticas.

## Ruta completa

1. [Fundamentos de BI](ruta/01.md) · ¿Cuánto se vendió en la venta 1001?
2. [Modelo relacional](ruta/02.md) · ¿Cómo reconstruirías una compra sin repetir los datos del cliente?
3. [SQL y consultas](ruta/03.md) · ¿Por qué aumentan las filas al unir tablas?
4. [Modelo dimensional](ruta/04.md) · ¿Cómo conservar el precio histórico?
5. [Integración y ETL](ruta/05.md) · ¿Se perdió información al integrar las fuentes?
6. [Automatización](ruta/06.md) · ¿Qué pasa si el mismo archivo llega dos veces?
7. [Análisis OLAP](ruta/07.md) · ¿Cómo se explica el importe anual por zona?
8. [Power BI](ruta/08.md) · ¿Cómo explorar publicaciones sin duplicar proyectos?
9. [Indicadores y decisiones](ruta/09.md) · ¿Qué decisión justifica el indicador?
10. [Proyecto integrador](ruta/10.md) · ¿Puede alguien reproducir tu conclusión?

## Laboratorio local

Descomprime el paquete completo. Desde la carpeta que contiene [laboratorio.py](laboratorio.py), ejecuta `python3 laboratorio.py` o `py laboratorio.py` en Windows con Python 3 instalado. No requiere paquetes externos. La base temporal se crea en memoria y desaparece al cerrar el programa. Para probar tus propias consultas, añade una línea al final del script, por ejemplo `print(consulta("SELECT COUNT(*) FROM ventas"))`.

Las guías de SQL incluyen ejemplos didácticos con datos propios. Usa esquemas de prueba separados si vas a crear tablas o practicar modificaciones. Para verificar los resultados de la ruta usa los [CSV incluidos](datos/README.md).

## Biblioteca de prácticas

- [Extraer y cargar datos](guias/etl-4.md)
- [Calcular columnas derivadas](guias/etl-5.md)
- [Cargas incrementales](guias/etl-6.md)
- [Servicios web con Pentaho](guias/etl-7.md)
- [Extracción web con Pentaho](guias/etl-8.md)
- [Flujos con Power Automate](guias/etl-9.md)
- [De los datos al modelo relacional](guias/sql-1.md)
- [Crear una base de datos](guias/sql-2.md)
- [Consultar y modificar registros](guias/sql-3.md)
- [Unir tablas con JOIN](guias/sql-4.md)
- [Agregaciones e indicadores](guias/sql-5.md)
- [Resolver preguntas con SQL](guias/sql-6.md)
- [Diseñar un almacén de datos](guias/sql-7.md)
- [Construir el flujo ETL](guias/sql-8.md)
- [Explorar datos con OLAP](guias/sql-9.md)
- [Productividad científica en Power BI](guias/tablero.md)
- [Transición entre motores](sql/README.md)
- [Banco de 123 preguntas](retos/banco.md)

## Autoría

Dr. Julio López Núñez · [Citación](CITATION.cff) · [Licencia MIT](LICENSE) · [DOI](https://doi.org/10.5281/zenodo.18967207)
