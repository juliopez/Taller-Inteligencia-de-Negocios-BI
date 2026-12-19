"""Laboratorio local NovaMarket. Usa una base temporal en memoria."""
import sqlite3, csv
from pathlib import Path
db=sqlite3.connect(':memory:')
for table in ['clientes','productos','ventas','detalle_ventas','maestro_geografico']:
    with (Path(__file__).parent/'datos'/(table+'.csv')).open(encoding='utf-8-sig',newline='') as f:
        rows=csv.reader(f)
        names=next(rows)
        if not all(n.isidentifier() for n in names):
            raise ValueError("Encabezado no válido")
        db.execute(f"CREATE TABLE {table} ({','.join(names)})")
        db.executemany(f"INSERT INTO {table} VALUES ({','.join('?'*len(names))})",rows)
def consulta(sql):
    return db.execute(sql).fetchall()
def comprobar(actual,esperado):
    if actual!=esperado:
        raise ValueError(f"Se esperaba {esperado} y se obtuvo {actual}")
print("Venta 1001 · producto, cantidad, precio e importe")
print(consulta("SELECT id_producto,cantidad,precio_unitario,cantidad*precio_unitario FROM detalle_ventas WHERE id_venta='1001'"))
db.executescript("""
CREATE VIEW origen AS
 SELECT d.id_detalle, v.id_venta, c.id_cliente, p.id_producto, v.fecha_venta,
 g.zona, d.cantidad*1 AS unidades, d.cantidad*d.precio_unitario AS importe
 FROM detalle_ventas d JOIN ventas v USING(id_venta)
 JOIN clientes c USING(id_cliente) JOIN productos p USING(id_producto)
 JOIN maestro_geografico g USING(ciudad);
CREATE TABLE hechos AS SELECT * FROM origen WHERE 0;
CREATE UNIQUE INDEX detalle_unico ON hechos(id_detalle);
""")
for paso in (1,2):
    db.execute("""INSERT INTO hechos SELECT * FROM origen o
    WHERE NOT EXISTS (SELECT 1 FROM hechos h WHERE o.id_detalle=h.id_detalle)""")
    nuevas=consulta("SELECT changes()")[0][0]
    comprobar(nuevas,2250 if paso==1 else 0)
    control=consulta("SELECT COUNT(*), COUNT(DISTINCT id_venta), SUM(unidades), SUM(importe) FROM hechos")[0]
    comprobar(control,(2250,900,4603,178347030))
    print(f"Carga {paso} · {nuevas} altas · líneas, ventas, unidades, importe",control)
print("Año, zona, importe")
for fila in consulta("SELECT substr(fecha_venta,1,4), zona, SUM(importe) FROM hechos GROUP BY 1,2 ORDER BY 1,2"):
    print(fila)
print("Ticket medio", round(control[3]/control[1],2))
