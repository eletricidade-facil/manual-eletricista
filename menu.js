(function () {
  const nomeSite = 'Eletricidade Fácil';

  const itensMenu = [
    { arquivo: 'index.html', titulo: 'Início' },
    { arquivo: 'ohm.html', titulo: 'Lei de Ohm' },
    { arquivo: 'circuitos.html', titulo: 'Circuitos e Cabos' },
    { arquivo: 'quadro.html', titulo: 'Quadro (QDC)' },
    { arquivo: 'consulta.html', titulo: 'Consulta Técnica' },
    { arquivo: 'ferramentas-indicadas.html', titulo: 'Indicações' }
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
        <a href="https://wa.me/558193966218" target="_blank" rel="noopener" class="ef-link-rede">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
            <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824z"></path>
          </svg>
          <span>WhatsApp</span>
        </a>
      </div>
      <p style="font-size: 0.8rem; color: #94a3b8;">Cálculos e consultas têm caráter orientativo; valide sempre a segurança e as normas NBR 5410 / NR-10.</p>
    `;
  }

  const destino = document.getElementById('menu-principal');
  if (!destino) return;

  const caminhoAtual = window.location.pathname.split('/').pop() || 'index.html';

  // Evita duplicar o menu se o script rodar mais de uma vez
  if (destino.querySelector('.menu-sistema')) return;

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

  // Só injeta a marca no topo se a página ainda não tiver uma marca ou título no header
  const jaTemMarca = destino.querySelector('h1, h2, .marca, .logo, .ef-marca-topo');
  if (!jaTemMarca && destino.children.length === 0) {
    const topoInner = document.createElement('div');
    topoInner.className = 'ef-topo-inner';

    const marca = document.createElement('a');
    marca.href = 'index.html';
    marca.className = 'ef-marca-topo';
    marca.innerHTML = `
      <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
        <path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z"></path>
      </svg>
      <span>${nomeSite}</span>
    `;

    topoInner.appendChild(marca);
    topoInner.appendChild(nav);
    destino.appendChild(topoInner);
  } else {
    destino.appendChild(nav);
  }
})();
