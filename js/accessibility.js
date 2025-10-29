/* =========================================
   ENTREGA IV - ACESSIBILIDADE (MODO ESCURO)
   Arquivo: js/accessibility.js
   ========================================= */

document.addEventListener('DOMContentLoaded', function() {
    
    // 1. Verifica se o usuário JÁ TEM uma preferência salva
    const preferenciaSalva = localStorage.getItem('theme');
    
    // 2. Se a preferência for 'dark', aplica o modo escuro imediatamente
    if (preferenciaSalva === 'dark') {
        document.body.classList.add('dark-mode');
    }

    // 3. Esta função será chamada quando o botão for adicionado ao DOM
    // (O roteador SPA precisa chamar isso)
    window.inicializarThemeSwitch = function() {
        const themeSwitch = document.querySelector('.theme-switch');

        if (themeSwitch) {
            // Atualiza o estado visual do botão (se for dark)
            if (document.body.classList.contains('dark-mode')) {
                themeSwitch.setAttribute('aria-checked', 'true');
            }

            // 4. Adiciona o "ouvidor" de clique
            themeSwitch.addEventListener('click', function() {
                // Inverte a classe no body
                document.body.classList.toggle('dark-mode');

                // 5. Salva a nova preferência no localStorage
                if (document.body.classList.contains('dark-mode')) {
                    localStorage.setItem('theme', 'dark');
                    themeSwitch.setAttribute('aria-checked', 'true');
                } else {
                    localStorage.setItem('theme', 'light');
                    themeSwitch.setAttribute('aria-checked', 'false');
                }
            });
        }
    }
    
    // 6. Chama a função na carga inicial da página
    window.inicializarThemeSwitch();
});