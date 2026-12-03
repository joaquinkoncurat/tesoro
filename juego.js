// Lógica de azul.html y rojo.html:
// 1) piden la clave, 2) cada teléfono elige un número, 3) ese teléfono muestra su letra y no puede cambiarla.
(function () {
  const equipo = document.body.dataset.equipo;
  const main = document.querySelector('main');
  const $ = function (id) { return document.getElementById(id); };
  const form = $('form');
  const input = $('clave');
  const error = $('error');
  const titulo = $('titulo');
  const ayuda = $('ayuda');
  const elegir = $('elegir');
  const botones = $('botones');
  const confirmar = $('confirmar');
  const pantallaLetra = $('letra');

  const secreto = (window.SECRETOS || {})[equipo] || '';
  const KEY = 'tesoro-' + equipo;
  // Si se genera un secretos.js nuevo, las elecciones viejas dejan de valer.
  const firma = secreto.slice(0, 24);

  const errores = [
    'Clave incorrecta. El cumpleañero no aprueba esa respuesta.',
    'Frío, frío. Revisen la nota de la botella.',
    'Nop. Y el otro equipo sigue avanzando.',
    'Esa no es. ¿Seguro que es la nota de su botella?'
  ];
  let intentos = 0;
  let chars = [];  // la frase, letra por letra (con espacios)
  let slots = [];  // posición de cada letra en chars, sin contar espacios
  let clave = '';
  let elegido = 0;

  function leer() {
    try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { return null; }
  }
  function guardar(v) {
    try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) { /* sin localStorage no se bloquea, pero anda */ }
  }

  function preparar(texto) {
    chars = Array.from(texto.normalize('NFC').toUpperCase().trim().replace(/\s+/g, ' '));
    slots = [];
    chars.forEach(function (c, i) { if (c !== ' ') slots.push(i); });
    document.querySelectorAll('[data-total]').forEach(function (el) { el.textContent = slots.length; });
  }

  function abrir() {
    main.classList.add('abierto');
    form.hidden = true;
    ayuda.hidden = true;
  }

  function mostrarElegir() {
    abrir();
    titulo.textContent = '¡Clave correcta!';
    botones.innerHTML = '';
    slots.forEach(function (_, k) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'num';
      b.textContent = String(k + 1);
      b.addEventListener('click', function () {
        elegido = k + 1;
        $('conf-num').textContent = String(elegido);
        botones.hidden = true;
        confirmar.hidden = false;
        $('si').focus();
      });
      botones.appendChild(b);
    });
    botones.hidden = false;
    confirmar.hidden = true;
    elegir.hidden = false;
  }

  function mostrarLetra(n) {
    abrir();
    elegir.hidden = true;
    titulo.textContent = 'Sos la letra ' + n + ' de ' + slots.length;
    const pos = slots[n - 1];
    $('grande').textContent = chars[pos];

    // La frase con casilleros vacíos y solo esta letra a la vista.
    const patron = $('patron');
    patron.innerHTML = '';
    let palabra = document.createElement('span');
    palabra.className = 'palabra';
    let k = 0;
    chars.forEach(function (c, i) {
      if (c === ' ') {
        patron.appendChild(palabra);
        palabra = document.createElement('span');
        palabra.className = 'palabra';
        return;
      }
      k++;
      const caja = document.createElement('span');
      caja.className = i === pos ? 'caja mia' : 'caja';
      const letra = document.createElement('b');
      letra.textContent = i === pos ? c : '';
      const num = document.createElement('small');
      num.textContent = String(k);
      caja.appendChild(letra);
      caja.appendChild(num);
      palabra.appendChild(caja);
    });
    patron.appendChild(palabra);
    pantallaLetra.hidden = false;
  }

  $('si').addEventListener('click', function () {
    guardar({ firma: firma, clave: clave, n: elegido });
    mostrarLetra(elegido);
  });
  $('no').addEventListener('click', function () {
    confirmar.hidden = true;
    botones.hidden = false;
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!Cifrado.norm(input.value)) {
      input.focus();
      return;
    }
    if (!secreto) {
      error.textContent = 'Todavía no cargaste el lugar del premio: generalo con armar.html.';
      return;
    }

    const texto = Cifrado.descifrar(secreto, input.value);
    if (texto === null) {
      error.textContent = errores[intentos % errores.length];
      intentos++;
      main.classList.remove('mal');
      void main.offsetWidth; // reinicia la animación
      main.classList.add('mal');
      input.select();
      return;
    }

    clave = Cifrado.norm(input.value);
    input.blur();
    error.textContent = '';
    preparar(texto);
    mostrarElegir();
  });

  // Si este teléfono ya eligió, va directo a su letra: no se puede volver a elegir.
  const previo = leer();
  if (secreto && previo && previo.firma === firma) {
    const texto = Cifrado.descifrar(secreto, previo.clave);
    if (texto !== null) {
      clave = previo.clave;
      preparar(texto);
      if (previo.n >= 1 && previo.n <= slots.length) mostrarLetra(previo.n);
    }
  }
})();
