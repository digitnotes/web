// DigitNotes Inštruktor – tema (svetla / temna / samodejno) brez utripanja
(function () {
  var t = 'auto'; try { t = localStorage.getItem('dn2_theme') || 'auto'; } catch (e) { }
  if (t === 'light' || t === 'dark') document.documentElement.setAttribute('data-theme', t);
  var dark = t === 'dark' || (t === 'auto' && window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches);
  var m = document.querySelector('meta[name=theme-color]'); if (m) m.setAttribute('content', dark ? '#0b1020' : '#f4f5f8');
})();
