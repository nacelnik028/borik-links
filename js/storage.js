/* Společné úložiště pro portfolio i observatoř. */
window.siteStorage = {
  get(key) {
    try { return localStorage.getItem(key); } catch { return null; }
  },
  set(key, value) {
    try { localStorage.setItem(key, value); } catch { /* Úložiště může být blokované. */ }
  },
};
