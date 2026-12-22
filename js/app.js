const lista = document.getElementById('proyectos');
const ficha = document.getElementById('ficha');

PROYECTOS.forEach(p => {
  const boton = document.createElement('button');
  boton.className = 'tarjeta';
  boton.textContent = p.nombre;
  boton.onclick = () => {
    ficha.innerHTML = `
      <form method="dialog"><button>Cerrar</button></form>
      <h2>${p.nombre}</h2>
            ${p.propaganda ? `<video class="propaganda" src="${p.propaganda}" controls preload="metadata"></video>` : ''}
      <h3>Problema</h3><p>${p.problema}</p>
      <h3>Arquitectura</h3><p>${p.arquitectura}</p>
      <h3>Tecnologías</h3><p>${p.tecnologias}</p>
      ${p.videos.map(v => `<iframe src="${v}" title="Video" allowfullscreen></iframe>`).join('')}
      ${p.capturas.map(c => `<img src="${c}" alt="Captura">`).join('')}
      <p><a href="${p.repo}">Ver código</a></p>`;
    ficha.showModal();
  };
  lista.appendChild(boton);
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