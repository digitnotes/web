// DigitNotes – takoj nastavi temo (svetla / temna / samodejno) in praznični prikaz, da ni utripanja ob nalaganju
(function () {
  var t = 'auto'; try { t = localStorage.getItem('dn2_theme') || 'auto'; } catch (e) { }
  if (t === 'light' || t === 'dark') document.documentElement.setAttribute('data-theme', t);
  var dark = t === 'dark' || (t === 'auto' && window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches);
  var m = document.querySelector('meta[name=theme-color]'); if (m) m.setAttribute('content', dark ? '#08100e' : '#f2f5f4');
  // praznični prikaz: od 29. novembra do 6. januarja (uporabnik ga lahko izklopi v nastavitvah)
  var d = new Date(), mo = d.getMonth() + 1, dy = d.getDate(), on = mo === 12 || (mo === 11 && dy >= 29) || (mo === 1 && dy <= 6);
  try { if (localStorage.getItem('dn2_fest') === '0') on = false; } catch (e) { }
  if (on) {
    document.documentElement.setAttribute('data-fest', '');
    var s = function (sel, href) { var l = document.querySelector(sel); if (l) l.setAttribute('href', href); };
    s('link[rel=icon]', '../favicon-xmas.png'); s('link[rel=apple-touch-icon]', '../apple-touch-icon-xmas.png'); s('link[rel=manifest]', 'manifest-xmas.webmanifest');
  }
})();
