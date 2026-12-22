const lista = document.getElementById('proyectos');
const ficha = document.getElementById('ficha');

PROYECTOS.forEach(p => {
  const boton = document.createElement('button');
  boton.className = 'tarjeta';
    const imagen = p.imagen ? `<img src="${p.imagen}" alt="">` : '';
  boton.innerHTML = `${imagen}<h3>${p.nombre}</h3><p>${p.resumen || ''}</p>`;
  boton.onclick = () => {
        const logos = (p.logos || []).map(n => `
      <span class="logo">
        <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@2.16.0/icons/${n}/${n}-original.svg" alt="">
        ${n}
      </span>`).join('');
    const beneficios = [].concat(p.beneficios || []).map(b => `<li>${b}</li>`).join('');

    ficha.innerHTML = `
      <form method="dialog"><button class="cerrar" aria-label="Cerrar">✕</button></form>
      <h2>${p.nombre}</h2>
      ${p.propaganda ? `<video class="propaganda" src="${p.propaganda}" controls preload="metadata"></video>` : ''}
      <h3>Problema</h3><p>${p.problema}</p>
            <h3>Solución</h3><ul>${[].concat(p.solucion || 'Por completar').map(s => `<li>${s}</li>`).join('')}</ul>
      <h3>Arquitectura</h3><p>${p.arquitectura}</p>
      ${beneficios ? `<h3>Beneficios</h3><ul>${beneficios}</ul>` : ''}
      <h3>Tecnologías</h3><p>${p.tecnologias}</p>
      <div class="logos">${logos}</div>
      ${(p.videos || []).map(v => `<iframe src="${v}" title="Video" allowfullscreen></iframe>`).join('')}
            ${(p.capturas || []).length ? `<h4>Capturas</h4><div class="capturas">${p.capturas.map(c =>
        `<a href="${c}" target="_blank"><img src="${c}" alt="Captura de ${p.nombre}"></a>`).join('')}</div>` : ''}
      ${p.url ? `<p><a class="probar" href="${p.url}" target="_blank" rel="noopener">Probar la app</a></p>` : ''}
      ${p.nota ? `<small class="nota">${p.nota}</small>` : ''}
      ${p.repoFront ? `<p><a href="${p.repoFront}" target="_blank" rel="noopener">Ver código front</a></p>` : ''}
      ${p.repo ? `<p><a href="${p.repo}" target="_blank" rel="noopener">${p.repoFront ? 'Ver código back' : 'Ver código'}</a></p>` : ''}`;
    ficha.showModal();
  };
    if (p.estado === 'proximas') boton.onclick = null;
  (document.getElementById(p.estado) || lista).appendChild(boton);
});

ficha.onclose = () => ficha.innerHTML = '';

for (let i = 0; i < 80; i++) {
  const e = document.createElement('span');
  e.className = 'estrella';
  e.style.left = Math.random() * 100 + '%';
  e.style.top = Math.random() * 100 + '%';
  e.style.animationDelay = Math.random() * 3 + 's';
  document.body.appendChild(e);
}