// Scary Mummy Museum: el video de YouTube solo se carga al pulsar (pagina rapida y sin cookies hasta entonces)
document.querySelectorAll('.pantalla[data-yt]').forEach(p => p.addEventListener('click', () => {
  const f = document.createElement('iframe');
  f.src = 'https://www.youtube-nocookie.com/embed/' + p.dataset.yt + '?autoplay=1&rel=0';
  f.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture'; f.allowFullscreen = true;
  f.title = p.querySelector('img').alt; p.innerHTML = ''; p.appendChild(f);
}, { once: true }));
// niebla baja
const n = document.createElement('div'); n.className = 'niebla'; n.setAttribute('aria-hidden', 'true'); document.body.appendChild(n);
// salas programadas: se abren solas a la hora del estreno
function abrirSalas() {
  const ahora = Date.now();
  document.querySelectorAll('.programada[data-abre]').forEach(e => { if (ahora >= Date.parse(e.dataset.abre)) e.classList.add('abierta'); });
}
abrirSalas(); setInterval(abrirSalas, 60000);
// contador: suma una vez por navegador y dia; las demas paginas solo leen el numero
const marco = document.querySelector('.contador');
if (marco && location.hostname === 'scarymummy.github.io') {
  const hoy = new Date().toISOString().slice(0, 10);
  let nueva = true;
  try { nueva = localStorage.getItem('visita') !== hoy; } catch (e) {}
  fetch('https://abacus.jasoncameron.dev/' + (nueva ? 'hit' : 'get') + '/scarymummy-github-io/visitas')
    .then(r => r.ok ? r.json() : Promise.reject())
    .then(d => { marco.querySelector('b').textContent = d.value; marco.hidden = false; try { localStorage.setItem('visita', hoy); } catch (e) {} })
    .catch(() => {});
}
