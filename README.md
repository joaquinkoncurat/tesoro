# Páginas de los QR

Una página por equipo: `azul.html` y `rojo.html`. Cada una pide la clave que está en la botella de ese equipo. Con la clave correcta se abre el candado y cada teléfono elige un número: ese teléfono recibe esa letra del lugar del premio y ya no puede cambiarla, ni recargando. Para leer el lugar, el equipo tiene que juntar todos los teléfonos en orden.

El lugar está cifrado con la clave. Aunque alguien mire el código de la página o el repositorio, no lo puede leer sin la clave.

Lo único que no se puede evitar sin un servidor es que alguien abra la página en otro navegador o en modo incógnito para elegir otro número. En una fiesta alcanza.

## 1. Cargar el lugar del premio

1. Abrí `armar.html` con doble clic.
2. Revisá las claves y escribí el lugar del premio, corto: cada letra va a un teléfono. "BAJO LA MESA" son 10 letras, así que cada equipo necesita 10 teléfonos.
3. Tocá **Generar secretos.js** y después **Descargar secretos.js**.
4. Reemplazá el `secretos.js` de esta carpeta por el que descargaste.
5. Abrí `azul.html` y `rojo.html` y probá una clave equivocada y la correcta.

## 2. Dónde está publicada

En GitHub Pages, desde el repositorio `joaquinkoncurat/tesoro`:

- Equipo azul: https://joaquinkoncurat.github.io/tesoro/azul.html
- Equipo rojo: https://joaquinkoncurat.github.io/tesoro/rojo.html
- Para vos: https://joaquinkoncurat.github.io/tesoro/armar.html

## 3. Imprimir los QR

1. Abrí https://joaquinkoncurat.github.io/tesoro/armar.html. La dirección ya viene cargada.
2. Tocá **Imprimir QR**.

## 4. Probar desde el patio

Con datos móviles, no con el wifi: escaneá cada QR y probá una clave equivocada y la correcta.

Cuando elegís un número para probar, tu teléfono queda con esa letra. Para desbloquearlo, abrí `armar.html` desde ese teléfono (en la dirección de GitHub) y tocá **Desbloquear este teléfono**. Si generás un `secretos.js` nuevo, todos los teléfonos se desbloquean solos.

## Si cambiás algo

Generá un `secretos.js` nuevo con `armar.html` y subilo al repositorio desde github.com/joaquinkoncurat/tesoro con **Add file → Upload files** (reemplaza al anterior). GitHub tarda unos minutos en actualizar.

## Qué hay en cada archivo

| Archivo | Para qué |
|---|---|
| `azul.html`, `rojo.html` | Las páginas de los QR |
| `secretos.js` | El lugar del premio, cifrado con cada clave |
| `cifrado.js` | Cifra y descifra el lugar |
| `juego.js` | La clave, la elección de número y la letra de cada teléfono |
| `estilo.css` | El diseño de las dos páginas |
| `armar.html` | Para vos: generar `secretos.js`, probar claves, desbloquear tu teléfono e imprimir los QR |
| `index.html` | Por si alguien entra a la dirección sin página: "Acá no hay ninguna pista" |
