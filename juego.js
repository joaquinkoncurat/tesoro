// Lógica de azul.html y rojo.html:
// al entrar, cada teléfono elige un número y recibe esa letra del lugar del premio, sin poder cambiarla.
(function () {
  const equipo = document.body.dataset.equipo;
  const main = document.querySelector('main');
  const $ = function (id) { return document.getElementById(id); };
  const titulo = $('titulo');
  const aviso = $('aviso');
  const elegir = $('elegir');
  const botones = $('botones');
  const confirmar = $('confirmar');
  const pantallaLetra = $('letra');

  const secreto = (window.SECRETOS || {})[equipo] || '';
  const KEY = 'tesoro-' + equipo;
  // Si se genera un secretos.js nuevo, las elecciones viejas dejan de valer.
  const firma = secreto.slice(0, 24);

  let chars = [];  // la frase, letra por letra (con espacios)
  let slots = [];  // posición de cada letra en chars, sin contar espacios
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

  // El candado se abre un instante después de cargar, para que se vea la animación.
  function abrir() {
    setTimeout(function () { main.classList.add('abierto'); }, 250);
  }

  function mostrarElegir() {
    titulo.textContent = 'Elegí tu número';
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
    abrir();
  }

  function mostrarLetra(n) {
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
    abrir();
  }

  $('si').addEventListener('click', function () {
    guardar({ firma: firma, n: elegido });
    mostrarLetra(elegido);
  });
  $('no').addEventListener('click', function () {
    confirmar.hidden = true;
    botones.hidden = false;
  });

  // Arranque: sin clave, entra directo.
  const texto = secreto ? Cifrado.descifrar(secreto, equipo) : null;
  if (texto === null) {
    titulo.textContent = 'Falta cargar el premio';
    aviso.hidden = false;
    return;
  }
  preparar(texto);
  const previo = leer();
  if (previo && previo.firma === firma && previo.n >= 1 && previo.n <= slots.length) {
    mostrarLetra(previo.n);  // este teléfono ya eligió: no puede volver a elegir
  } else {
    mostrarElegir();
  }
})();
