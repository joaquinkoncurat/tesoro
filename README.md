# Páginas de los QR

Una página por equipo: `azul.html` y `rojo.html`. Al escanear el QR, el candado se abre solo y cada teléfono elige un número. Ese teléfono recibe esa letra del lugar del premio y ya no puede cambiarla, ni recargando. Para leer el lugar, el equipo tiene que juntar todos los teléfonos en orden.

El lugar está cifrado en `secretos.js`, así que mirando el código no se lee a simple vista.

Lo único que no se puede evitar sin un servidor es que alguien abra la página en otro navegador o en modo incógnito para elegir otro número. En una fiesta alcanza.

## Dónde está publicada

En GitHub Pages, desde el repositorio `joaquinkoncurat/tesoro`:

- Equipo azul: https://joaquinkoncurat.github.io/tesoro/azul.html
- Equipo rojo: https://joaquinkoncurat.github.io/tesoro/rojo.html
- Para vos: https://joaquinkoncurat.github.io/tesoro/armar.html

Ahora está cargado **EN EL ASADOR** (10 letras, 10 teléfonos por equipo).

## Cambiar el lugar del premio

1. Abrí https://joaquinkoncurat.github.io/tesoro/armar.html.
2. Escribí el lugar, corto: cada letra va a un teléfono.
3. Tocá **Generar secretos.js** y después **Descargar secretos.js**.
4. En github.com/joaquinkoncurat/tesoro tocá **Add file → Upload files**, subí el `secretos.js` nuevo (reemplaza al anterior) y tocá **Commit changes**.
5. En uno o dos minutos queda publicado.

## Imprimir los QR

Abrí armar.html desde GitHub (la dirección ya viene cargada) y tocá **Imprimir QR**.

## Probar

Con datos móviles, no con el wifi: escaneá cada QR y elegí un número.

Al elegir, tu teléfono queda con esa letra. Para desbloquearlo, abrí armar.html desde ese teléfono y tocá **Desbloquear este teléfono**. Si cambiás el lugar del premio, todos los teléfonos se desbloquean solos.

## Qué hay en cada archivo

| Archivo | Para qué |
|---|---|
| `azul.html`, `rojo.html` | Las páginas de los QR |
| `secretos.js` | El lugar del premio, cifrado |
| `cifrado.js` | Cifra y descifra el lugar |
| `juego.js` | La elección de número y la letra de cada teléfono |
| `estilo.css` | El diseño de las dos páginas |
| `armar.html` | Para vos: cargar el lugar, desbloquear tu teléfono e imprimir los QR |
| `index.html` | Por si alguien entra a la dirección sin página: "Acá no hay ninguna pista" |
