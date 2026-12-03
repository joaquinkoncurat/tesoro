// Cifra y descifra el mensaje con la clave, para que nadie pueda leerlo
// mirando el código de la página o el repositorio de GitHub.
(function () {
  // Mayúsculas, sin tildes ni espacios: "pingüino " y "PINGUINO" son la misma clave.
  function norm(s) {
    return String(s || '')
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, '');
  }

  function semilla(str) {
    let h1 = 0xdeadbeef ^ str.length;
    let h2 = 0x41c6ce57 ^ str.length;
    for (let i = 0; i < str.length; i++) {
      const c = str.charCodeAt(i);
      h1 = Math.imul(h1 ^ c, 2654435761);
      h2 = Math.imul(h2 ^ c, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (h1 ^ h2) >>> 0;
  }

  function flujo(seed) {
    let a = seed >>> 0;
    return function () {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) & 255;
    };
  }

  function mezclar(bytes, clave) {
    const r = flujo(semilla('tesoro:' + norm(clave)));
    return bytes.map(function (b) { return b ^ r(); });
  }

  function cifrar(texto, clave) {
    const bytes = Array.from(new TextEncoder().encode('OK|' + texto));
    return btoa(String.fromCharCode.apply(null, mezclar(bytes, clave)));
  }

  // Devuelve el mensaje, o null si la clave no es la correcta.
  function descifrar(secreto, clave) {
    try {
      const bytes = Array.from(atob(secreto), function (c) { return c.charCodeAt(0); });
      const texto = new TextDecoder('utf-8', { fatal: true }).decode(new Uint8Array(mezclar(bytes, clave)));
      return texto.indexOf('OK|') === 0 ? texto.slice(3) : null;
    } catch (e) {
      return null;
    }
  }

  window.Cifrado = { norm: norm, cifrar: cifrar, descifrar: descifrar };
})();
