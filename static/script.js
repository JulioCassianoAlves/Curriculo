//* Glow do fundo

const random = (min, max) => Math.floor(Math.random() * (max - min + 1) + min);

function randomizeGlows() {
  // Define a posição do GLOW AZUL (g1) aleatoriamente
  // Mantém margem de 10% a 90% para não cortar nas bordas
  const x1 = random(10, 90);
  const y1 = random(10, 90);

  // Define a posição do GLOW DOURADO (g2) espelhada do primeiro
  let x2 = 100 - x1;
  let y2 = 100 - y1;

  // Aplica as coordenadas
  document.body.style.setProperty('--g1-x', `${x1}%`);
  document.body.style.setProperty('--g1-y', `${y1}%`);

  document.body.style.setProperty('--g2-x', `${x2}%`);
  document.body.style.setProperty('--g2-y', `${y2}%`);
}

randomizeGlows();

// Troca as posições toda vez que der o fim da animação
document.body.addEventListener('animationiteration', () => {
  randomizeGlows();
});


//* Glow do mouse

const cards = document.querySelectorAll('.glow');

document.addEventListener('mousemove', e => {
  cards.forEach(card => {
    // Pega as coordenadas do mouse em relação ao elemento
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);

    // Lê a margem do atributo HTML ou usa 100 como padrão
    const configMargin = card.getAttribute('data-glow-margin');
    const margin = configMargin ? parseInt(configMargin) : 100;

    // Verifica se o mouse está perto do elemento
    const isNear =
      e.clientX > rect.left - margin &&
      e.clientX < rect.right + margin &&
      e.clientY > rect.top - margin &&
      e.clientY < rect.bottom + margin;

    // Se estiver perto, opacidade 1, se não, 0
    card.style.setProperty('--glow-opacity', isNear ? '1' : '0');
  });
});