/* =========================================
   SCRIPT PARA MENU HAMBURGER (ENTREGA II)
   ========================================= */

// Espera o documento HTML carregar antes de rodar o script
document.addEventListener('DOMContentLoaded', function() {
    
    // 1. Encontra o botão (toggle) e o menu (principal)
    const menuToggle = document.querySelector('.menu-toggle');
    const menuPrincipal = document.querySelector('.menu-principal');

    // 2. Verifica se ambos existem na página
    if (menuToggle && menuPrincipal) {
        
        // 3. Adiciona um "ouvidor" de clique no botão
        menuToggle.addEventListener('click', function() {
            
            // 4. Adiciona ou remove a classe 'menu-aberto' do <ul>
            menuPrincipal.classList.toggle('menu-aberto');

            // 5. Atualiza o atributo 'aria-expanded' para acessibilidade
            const isAberto = menuPrincipal.classList.contains('menu-aberto');
            menuToggle.setAttribute('aria-expanded', isAberto);
        });
    }
});