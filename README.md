# Lotería Primitiva

Ejercicio evaluable de desarrollo web con HTML, CSS y JavaScript.

🌐 **Web publicada:** [http://tarealoteria-teresa.atwebpages.com/](http://tarealoteria-teresa.atwebpages.com/)

La aplicación está publicada en el hosting gratuito de **AwardSpace**; los archivos se subieron al servidor por FTP con **FileZilla**.

## Análisis con Google PageSpeed Insights

Pasé la web publicada por **Google PageSpeed Insights** y corregí los problemas de accesibilidad que señalaba.

### Primer análisis: problemas detectados

| Comentario de PageSpeed | Cambio realizado |
|---|---|
| *El documento no tiene un punto de referencia principal.* | Cambié el `<div class="contenedor">` por una etiqueta `<main class="contenedor">`, que marca el contenido principal de la página. |
| *Los colores de fondo y de primer plano no tienen una relación de contraste adecuada.* | Cambié el color de fondo de la página (`#d5d5d7`) y el del botón (`rgb(8, 8, 43)`), para que el texto blanco contraste más. |

### Resultado

| | Accesibilidad |
|---|---|
| Primer análisis | 86 |
| Segundo análisis (con todos los cambios) | **100** |

Además, añadí el atributo `lang="es"` a la etiqueta `<html>` para indicar que la página está en español.

<!-- Captura del segundo análisis -->

## Enunciado

> **Caso práctico: Aplicación web para el sorteo de la Lotería Primitiva**
>
> El objetivo es desarrollar una aplicación web que permita generar aleatoriamente una combinación de seis números diferentes comprendidos entre el 1 y el 49 sin repetir, simulando el funcionamiento del sorteo de la Lotería Primitiva.

## Diseño (mockups en Balsamiq)

Antes de programar, diseñé la interfaz con mockups hechos en **Balsamiq**, y la aplicación sigue esos diseños. Hice dos versiones: una para móvil y otra para escritorio.

### Móvil
<img width="334" height="524" alt="Captura de pantalla 2026-12-16 a las 1 10 37" src="https://github.com/user-attachments/assets/5328e41d-95d5-4c52-8869-2a8bc5e7bd25" />

### Escritorio
<img width="815" height="428" alt="Captura de pantalla 2026-12-16 a las 1 04 16" src="https://github.com/user-attachments/assets/80ba2f1c-8004-4bc8-83dc-581a8c6c3618" />

## Cómo funciona la aplicación

1. Al abrir la página se muestra el bombo vacío y el botón **"Generar nueva combinacion"**.
2. Al pulsar el botón, el bombo gira durante 2 segundos y va frenando poco a poco hasta pararse.
3. Cuando el bombo se para, aparecen las 6 bolas con la combinación ordenada de menor a mayor.
4. Cada vez que se pulsa el botón se borra la combinación anterior y se genera una nueva.

### Archivos

| Archivo | Contenido |
|---|---|
| `index.html` | Estructura de la página: cabecera, bombo, zona de bolas y botón. |
| `styles.css` | Estilos, animación del bombo y adaptación a móvil y escritorio. |
| `miScript.js` | Lógica: generar la combinación y pintarla en la página. |

### Funciones

- **`f_generarCombinacion()`**: genera 6 números distintos entre 1 y 49 y los devuelve ordenados de menor a mayor.
- **`f_pintarCombinacion()`**: se ejecuta al pulsar el botón. Pide una combinación nueva, borra las bolas anteriores y pone a girar el bombo. Cuando termina el giro, crea una bola por cada número.

## Diagrama de flujo de `f_generarCombinacion()`

```mermaid
flowchart TD
    A([Inicio]) --> B[combinacion = lista vacía]
    B --> C[Generar número aleatorio entre 1 y 49]
    C --> D[encontrado = false]
    D --> E{¿El número ya está<br/>en combinacion?}
    E -- Sí --> F[encontrado = true]
    E -- No --> G{¿encontrado es false?}
    F --> G
    G -- Sí --> H[Añadir número a combinacion]
    G -- No --> I{¿combinacion tiene<br/>menos de 6 números?}
    H --> I
    I -- Sí --> C
    I -- No --> J[Ordenar combinacion de menor a mayor]
    J --> K([Devolver combinacion])
```

La comprobación de si el número ya está se hace recorriendo la lista con un bucle `for`: si algún elemento es igual al número nuevo, `encontrado` pasa a `true` y ese número se descarta. Como el bucle `do...while` se repite hasta tener 6 números, los repetidos se sustituyen por otros nuevos y nunca hay dos iguales.
