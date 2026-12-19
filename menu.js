(function () {
  const itensMenu = [
    { arquivo: 'index.html', titulo: 'Início' },
    { arquivo: 'ohm.html', titulo: 'Lei de Ohm' },
    { arquivo: 'circuitos.html', titulo: 'Circuitos e Cabos' },
    { arquivo: 'quadro.html', titulo: 'Quadro (QDC)' },
    { arquivo: 'consulta.html', titulo: 'Consulta Técnica' },
    { arquivo: 'ferramentas-indicadas.html', titulo: 'Indicações' }
  ];

  // Monta o rodapé padrão em todas as páginas
  const containerRodape = document.getElementById('rodape-principal');
  if (containerRodape) {
    containerRodape.innerHTML = `
      <p><strong>Elétricidade Fácil</strong> — Ferramentas práticas para consulta no dia a dia.</p>
      <p>
        <a href="index.html" style="color: #f59e0b; text-decoration: none;">Início</a> ·
        <a href="ferramentas-indicadas.html" style="color: #f59e0b; text-decoration: none;">Indicações</a> ·
        <a href="privacidade.html" style="color: #f59e0b; text-decoration: none;">Política de Privacidade</a>
      </p>
      <p>
      <a href="sobre.html" style="color: #f59e0b; text-decoration: none;">Quem Somos</a> ·
       <a href="sobre.html" style="color: #f59e0b; text-decoration: none;">Quem Somos</a> ·
       <a href="https://www.instagram.com/manoeljs53/" target="_blank" rel="noopener">Instagram</a>
       <a href="https://www.facebook.com/share/1HeyAJpivz/" target="_blank" rel="noopener">Facebook</a>
       <a href="https://www.youtube.com/@manoeljoaquim6394" target="_blank" rel="noopener">YouTube</a>
       <a href="https://wa.me/558193966218" target="_blank" rel="noopener">WhatsApp</a> noreferrer" style="color: #f59e0b; text-decoration: none;">WhatsApp</a>
      </p>
       
      <p style="font-size: 0.8rem; color: #94a3b8;">Cálculos e consultas têm caráter orientativo; valide sempre a segurança e as normas NBR 5410 / NR-10.</p>
    `;
  }

  const destino = document.getElementById('menu-principal');
  if (!destino) return;

  const caminhoAtual = window.location.pathname.split('/').pop() || 'index.html';

  const nav = document.createElement('nav');
  nav.className = 'menu-sistema';

  itensMenu.forEach(function (item) {
    const link = document.createElement('a');
    link.href = item.arquivo;
    link.textContent = item.titulo;
    if (caminhoAtual === item.arquivo) {
      link.className = 'ativo';
    }
    nav.appendChild(link);
  });

  destino.appendChild(nav);
})();
