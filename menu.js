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
       
      <a href="https://www.instagram.com/manoeljs53/" target="_blank" rel="noopener" class="link-rede instagram"> .
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
    <span>Instagram</span>
      </a>
       <a href="https://www.facebook.com/share/1HeyAJpivz/" target="_blank" rel="noopener">Facebook</a> .
       <a href="https://www.youtube.com/@manoeljoaquim6394" target="_blank" rel="noopener">YouTube</a> .
       <a href="https://wa.me/558193966218" target="_blank" rel="noopener">WhatsApp</a>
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
