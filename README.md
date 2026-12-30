# E70: rendimiento de la alianza en R2

Gráficas y datos de los miembros de la alianza en los periodos R2.1, R2.2 y R2.3.

**Ver las gráficas:** https://danmal11-alt.github.io/e70-rendimiento-r2/

## Contenido

- `index.html`: la página con las gráficas. Elige tu nombre en «Trayectoria de un jugador».
- `datos/datos.csv`: una fila por jugador y periodo, para abrir en Excel o Google Sheets.
- `datos/datos.json`: los mismos datos en JSON.
- `datos/compacto.json`: versión ligera que lee la página.
- `lib/`: las partes de D3 que se usan, el código que carga los datos y las traducciones (`i18n.js`).

## Idiomas

Español, inglés, francés, portugués y chino simplificado. La página usa el idioma del navegador y se puede cambiar arriba a la derecha. Para compartirla en un idioma, agrega `?lang=en`, `es`, `fr`, `pt` o `zh` al enlace.

## Variables

| Columna | Qué es |
|---|---|
| `poder_ini`, `poder_fin`, `poder_gan` | Poder al abrir, al cerrar y diferencia |
| `gi` | Crecimiento: poder ganado como % del poder inicial, redondeado |
| `merito_ini`, `merito_fin`, `merito_gan` | Mérito al abrir, al cerrar y diferencia |
| `ci` | Contribución: mérito ganado como % del poder inicial, redondeado |
| `eventos`, `participacion` | Wonders/BoD en que participó y su porcentaje |
| `rating` | `ci / 42 × 65 + participacion / 100 × 20 + gi / 22 × 15` |
| `tier` | Legend 95, S+ 75, S 55, A 35, B 20, C 10; menos de 10, D |
| `lugar` | Posición por rating dentro del periodo |
| `id` | Identificador para seguir a un jugador aunque cambie de nombre |

42 y 22 son los máximos de contribución y crecimiento de R2.1, y se usan en los tres periodos.

## Limitaciones

- Los datos son una copia del 30 de diciembre de 2026 y no se actualizan solos.
- Quien no tiene poder final aparece con `poder_fin`, `poder_gan` y `gi` vacíos. Su `rating` conserva el castigo de −100 de crecimiento que aplica la hoja original.
- Una participación vacía cuenta como 0 en el rating.
- El seguimiento entre periodos usa el nombre o, si cambió, cifras idénticas de poder o mérito. Algún cambio de nombre pudo quedar sin enlazar.

## Ver la página en tu computadora

```
python3 -m http.server
```

Luego abre http://localhost:8000.

D3 se distribuye con licencia ISC (`lib/d3-LICENSE`). Las fuentes Big Shoulders Display y Archivo usan la SIL Open Font License.
