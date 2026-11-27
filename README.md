# LOOK TO WINDWARD — SLEEP TOKEN

Experiencia web 3D interactiva inspirada en la canción **“Look To Windward”** de Sleep Token y en el género **Progressive Metal**. Proyecto académico construido a partir de la arquitectura de la práctica S13-La-Cueva.

## Tarjeta 1 — Mi carta en una frase

Mi carta es **Progressive Metal**, y quien la abra va a encontrarse en un mundo 3D, bajo una interpretación de la sucesión de eventos que suceden en una canción específica.

## Tarjeta 2 — Ficha del género

Lo que hace reconocible al Metal Progresivo es su variación de ritmos y uso de muchos géneros: desde música electrónica, hip hop, metal pesado, entre otros.

## Tarjeta 3 — Historia de la landing

Mi landing construirá escenarios basados en las letras poéticas interpretados en una canción y gradualmente va a escalar desde una escena de suspenso hasta un momento de clímax con un mundo 3D fantástico.

**Desafío:** modelar casi todo o todo el escenario y los elementos visibles, y dar continuidad visual entre los escenarios.

## Tarjeta 4 — Tipografía y paleta de colores

La selección visual toma como referencia la identidad gráfica y la atmósfera de **Sleep Token**: una combinación de tonos oscuros, vino, rosa apagado y grises que evocan su universo visual.

| Color | Hex | Uso |
|---|---|---|
| Carbón | `#3B3C40` | Piedra, sombras y estructura arquitectónica. |
| Vino | `#8C4D5E` | Acentos de interfaz y atmósfera oscura. |
| Rosa profundo | `#A64E6E` | Halo del eclipse y puntos de luz. |
| Malva grisáceo | `#735862` | Transiciones y tonos secundarios. |
| Gris humo | `#545559` | Materiales de piedra y fondos. |

**Cinzel** se utiliza en títulos por su carácter clásico, monumental y epigráfico, relacionado con la arquitectura del escenario. **Futura** se utiliza en la interfaz y los textos funcionales para contrastar con una tipografía geométrica y contemporánea. Ambas familias fueron seleccionadas para traducir visualmente el contraste presente en el universo de Sleep Token; no se presentan como tipografías oficiales del grupo.

## Tarjeta 5 — Assets

Se utilizará la canción **“Look To Windward”** de Sleep Token. Los modelos 3D serán hechos por mí mismo, como el ángel central, y el eclipse funcionará como visualizador de la música.

- **Modelo 3D:** `public/models/angel3dmodel.gltf`, figura angelical modelada por el autor en Cinema 4D.
- **Escenario:** suelo, columnas, bases, capiteles, altar, eclipse y partículas generados con Three.js.
- **Texturas y materiales:** materiales de piedra y superficies creados con materiales PBR de Three.js; se pueden añadir texturas optimizadas en `public/textures/`.
- **Música:** “Look To Windward” — Sleep Token. El archivo de audio debe añadirse localmente para sincronizar el visualizador; no se incluye en este repositorio.
- **SFX:** ambiente de viento, reverberación y transiciones atmosféricas, pendientes de integrar.

## Storyboard de 3 cuadros

Las imágenes de referencia están en `storyboard/`.

1. **Postal:** título “Look To Windward”, artista y botón «Entrar».
2. **Entrar:** el usuario activa la experiencia; la portada se desvanece y revela la misma escena 3D.
3. **Landing:** el usuario explora el templo, el ángel central y el eclipse.

## Interacción

- **Mouse:** mueve la cámara suavemente para observar el santuario desde distintos ángulos.
- **W / A / S / D:** desplaza la cámara por el espacio, dentro de límites definidos.
- **E:** muestra información contextual de los elementos principales (ángel, eclipse y templo); al presionar de nuevo avanza al siguiente punto.
- **Esc:** cierra el texto informativo.
- **Botón «Entrar»:** oculta la postal y permite explorar la escena.

## Ejecutar el proyecto

Requiere Node.js instalado. Desde la carpeta del proyecto:

```bash
npm install
npm run dev
```

Abre la URL local que indique Vite, normalmente `http://localhost:5173`. Para generar la versión de producción:

```bash
npm run build
```

## Estructura del repositorio

```text
index.html
package.json
README.md
CREDITOS.md
vite.config.js
public/
  models/
    angel3dmodel.gltf
  textures/
src/
  main.js
  config/
    assets.js
    calidad.js
  core/
    gpu.js
    Cargador.js
    Mundo.js
    Reloj.js
    Precalentar.js
  views/
    PantallaCarga.js
    Cueva.js
  components/
    _Plantilla.js
    Pasillo.js
    HazDeSol.js
    Cristales.js
  shaders/
    haz.vert.glsl
    haz.frag.glsl
  style.css
storyboard/
  01-postal.png
  02-entrar.png
  03-landing.png
```

La carpeta `core/` conserva la maquinaria de La Cueva; `views/Cueva.js` contiene la experiencia, la escena y sus controles. Los componentes originales se conservan como referencia de la estructura de partida, mientras que la escena actual utiliza geometría procedural en la vista.

## Créditos y referencias

- Sleep Token — “Look To Windward” (referencia musical y conceptual).
- Three.js: https://threejs.org/
- Proyecto base académico: S13-La-Cueva.
- Modelo angelical: modelado por el autor en Cinema 4D y exportado a glTF.
