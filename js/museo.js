// Scary Mummy Museum: el video de YouTube solo se carga al pulsar (pagina rapida y sin cookies hasta entonces)
document.querySelectorAll('.pantalla[data-yt]').forEach(p => p.addEventListener('click', () => {
  const f = document.createElement('iframe');
  f.src = 'https://www.youtube-nocookie.com/embed/' + p.dataset.yt + '?autoplay=1&rel=0';
  f.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture'; f.allowFullscreen = true;
  f.title = p.querySelector('img').alt; p.innerHTML = ''; p.appendChild(f);
}, { once: true }));
// niebla baja
const n = document.createElement('div'); n.className = 'niebla'; n.setAttribute('aria-hidden', 'true'); document.body.appendChild(n);
