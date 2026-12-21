(function () {
  const nomeSite = 'Eletricidade Fácil';

  const itensMenu = [
    { arquivo: 'index.html', titulo: 'Início' },
    { arquivo: 'ohm.html', titulo: 'Lei de Ohm' },
    { arquivo: 'circuitos.html', titulo: 'Circuitos e Cabos' },
    { arquivo: 'quadro.html', titulo: 'Quadro (QDC)' },
    { arquivo: 'consulta.html', titulo: 'Consulta Técnica' },
    { arquivo: 'ferramentas-indicadas.html', titulo: 'Indicações' },
    { arquivo: 'mapa-do-site.html', titulo: 'Mapa do Site' }
  ];

  // Injeta o estilo do topo, menu e rodapé uma única vez
  if (!document.getElementById('estilo-rodape-ef')) {
    const style = document.createElement('style');
    style.id = 'estilo-rodape-ef';
    style.textContent = `
      .ef-topo-inner {
        max-width: 960px;
        margin: 0 auto;
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        align-items: center;
        gap: 12px 20px;
      }
      .ef-marca-topo {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        color: #f59e0b;
        text-decoration: none;
        font-size: 1.15rem;
        font-weight: 700;
        letter-spacing: 0.2px;
      }
      .ef-marca-topo:hover {
        color: #fbbf24;
      }
      .ef-redes-sociais {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        align-items: center;
        gap: 14px;
        margin-top: 8px;
      }
      .ef-link-rede {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        color: #f59e0b;
        text-decoration: none;
        font-size: 0.95rem;
        font-weight: 500;
        transition: color 0.2s ease, transform 0.2s ease;
      }
      .ef-link-rede:hover {
        color: #fbbf24;
        text-decoration: none;
        transform: translateY(-1px);
      }
      .ef-link-rede svg {
        flex-shrink: 0;
      }
    `;
    document.head.appendChild(style);
  }

  // Monta o rodapé padrão em todas as páginas
  const containerRodape = document.getElementById('rodape-principal');
  if (containerRodape) {
    containerRodape.innerHTML = `
      <p><strong>${nomeSite}</strong> — Ferramentas práticas para consulta no dia a dia.</p>
      <p>
        <a href="index.html" style="color: #f59e0b; text-decoration: none;">Início</a> ·
        <a href="ferramentas-indicadas.html" style="color: #f59e0b; text-decoration: none;">Indicações</a> ·
        <a href="privacidade.html" style="color: #f59e0b; text-decoration: none;">Política de Privacidade</a>
      </p>
      <p>
        <a href="sobre.html" style="color: #f59e0b; text-decoration: none;">Quem Somos</a>
      </p>
      <div class="ef-redes-sociais">
        <a href="https://www.instagram.com/manoeljs53/" target="_blank" rel="noopener" class="ef-link-rede">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
          </svg>
          <span>Instagram</span>
        </a>
        <a href="https://www.facebook.com/share/1HeyAJpivz/" target="_blank" rel="noopener" class="ef-link-rede">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
            <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
          </svg>
          <span>Facebook</span>
        </a>
        <a href="https://www.youtube.com/@manoeljoaquim6394" target="_blank" rel="noopener" class="ef-link-rede">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
            <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"></path>
          </svg>
          <span>YouTube</span>
        </a>
       
      </div>
      <p style="font-size: 0.8rem; color: #94a3b8;">Cálculos e consultas têm caráter orientativo; valide sempre a segurança e as normas NBR 5410 / NR-10.</p>
    `;
  }

  // Monta apenas o menu de links dentro de #menu-principal
  const destino = document.getElementById('menu-principal');
  if (!destino) return;

  if (destino.querySelector('.menu-sistema')) return;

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
