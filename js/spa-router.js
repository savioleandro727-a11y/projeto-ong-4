/* =========================================
   ENTREGA III - SPA BÁSICA (ROTEADOR)
   Arquivo: js/spa-router.js
   ========================================= */

document.addEventListener('DOMContentLoaded', function() {
    
    // Seleciona o container de conteúdo principal
    const contentContainer = document.querySelector('main.container');
    
    // Seleciona todos os links do menu
    const navLinks = document.querySelectorAll('nav .menu-principal a[href$=".html"]');

    // 1. Adiciona o ouvidor de clique a cada link do menu
    navLinks.forEach(link => {
        link.addEventListener('click', function(event) {
            // Previne o recarregamento da página
            event.preventDefault(); 

            const href = link.getAttribute('href');
            
            // Chama a função para carregar o conteúdo
            carregarConteudo(href);
            
            // Atualiza qual link está ativo
            atualizarLinkAtivo(link);
        });
    });

    // 2. Função para carregar o conteúdo da página via fetch()
    async function carregarConteudo(href) {
        try {
            // Busca o arquivo HTML
            const response = await fetch(href);
            if (!response.ok) {
                throw new Error('Não foi possível carregar a página.');
            }
            
            // Converte a resposta para texto (o HTML da página)
            const text = await response.text();
            
            // Usa o DOMParser para transformar o texto HTML em um documento
            const parser = new DOMParser();
            const doc = parser.parseFromString(text, 'text/html');
            
            // Pega o conteúdo de dentro da tag <main> do arquivo que buscamos
            const novoConteudo = doc.querySelector('main.container').innerHTML;
            
            // Injeta o novo conteúdo no <main> da nossa página atual
            contentContainer.innerHTML = novoConteudo;
            
            // ATIVAÇÃO CONDICIONAL:
            // Se a página carregada for o cadastro, chama a validação
            if (href.includes('cadastro.html')) {
                // Chama a função que definimos em 'validation.js'
                inicializarValidacao(); 
            }
            
        } catch (error) {
            console.error('Erro ao carregar página:', error);
            contentContainer.innerHTML = '<div class="alert alert-danger">Erro ao carregar o conteúdo.</div>';
        }
    }

    // 3. Função para atualizar o estilo do link ativo no menu
    function atualizarLinkAtivo(linkAtivo) {
        // Remove a classe 'aria-current' de todos os links
        navLinks.forEach(link => {
            link.removeAttribute('aria-current');
        });
        
        // Adiciona a classe 'aria-current' apenas no link que foi clicado
        linkAtivo.setAttribute('aria-current', 'page');
    }

    // Tenta inicializar a validação na carga inicial (caso a página seja cadastro.html)
    inicializarValidacao();
});