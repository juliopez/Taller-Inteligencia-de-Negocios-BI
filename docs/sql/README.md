# De Oracle a SQL Server

Puedes trabajar con el [laboratorio local](../laboratorio.py) o construir el almacén con herramientas de base de datos. El laboratorio reproduce los controles con SQLite y una tabla plana en memoria. Para practicar el modelo estrella sigue estos pasos en un entorno de pruebas vacío.

## Origen operacional

En un esquema vacío de Oracle ejecuta [novamarket_completo.sql](novamarket_completo.sql) como script. Si ya creaste tablas en los ejercicios, usa un esquema distinto. Verifica 120 clientes, 60 productos, 900 ventas y 2.250 detalles. El maestro geográfico está en un CSV independiente.

## Destino analítico

1. En SQL Server, abre [creacion_dw.sql](creacion_dw.sql) con SQL Server Management Studio. Comprueba los permisos para crear la base y que no exista un despliegue anterior. Ejecútalo una vez. Crea el esquema vacío de DW_NovaMarket.
2. Para evitar un conector entre motores, usa los cinco [CSV de NovaMarket](../datos/README.md) como instantánea equivalente del origen. Crea en SSIS cinco orígenes de archivo plano con encabezado, UTF-8 y coma. Importa a tablas auxiliares con prefijo stg_. Usa enteros para claves y cantidades, fecha ISO para fecha_venta y decimal para precios.
3. Une clientes con maestro_geografico por ciudad. Carga DIM_CLIENTE y DIM_PRODUCTO conservando las claves de origen. Deja que SQL Server genere las claves IDENTITY. Crea DIM_TIEMPO con una fila por fecha, clave entera AAAAMMDD y atributos de calendario.
4. Une detalles con ventas por id_venta. Busca las claves sustitutas de cliente, producto y fecha en sus dimensiones. Separa las búsquedas fallidas para revisarlas. Calcula importe con el precio del detalle. Inserta las líneas nuevas en FACT_VENTAS, omitiendo su clave IDENTITY.
5. En la siguiente ejecución compara las claves de origen en cada destino. Solo inserta las ausentes. Los cambios de registros previos requieren una política de actualización adicional.

~~~sql
SELECT COUNT(*) AS lineas, COUNT(DISTINCT id_venta_origen) AS ventas,
       SUM(cantidad) AS unidades, SUM(importe) AS total
FROM dbo.FACT_VENTAS;
~~~

Debes obtener 2.250 líneas, 900 ventas, 4.603 unidades y 178.347.030 de importe. Si los conteos bajan, revisa las filas rechazadas. Si aumentan, revisa si alguna búsqueda devolvió más de una coincidencia.

[Volver al inicio](../README.md)
