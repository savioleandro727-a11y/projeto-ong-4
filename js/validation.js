/* =========================================
   ENTREGA III - VALIDAÇÃO DE FORMULÁRIO (MODULAR)
   Arquivo: js/validation.js
   Contém a função inicializarValidacao()
   ========================================= */

// Esta função será chamada pelo roteador (spa-router.js)
function inicializarValidacao() {
    
    // 1. Seleciona os elementos do formulário
    const form = document.querySelector('form');
    const nomeInput = document.querySelector('#nome');
    const emailInput = document.querySelector('#email');
    const cpfInput = document.querySelector('#cpf');
    
    // Pega o container de feedback
    const feedbackContainer = document.querySelector('#form-feedback');

    // Se não houver formulário nesta página, não faz nada.
    if (!form) {
        return;
    }

    // 2. Adiciona um "ouvidor" para o evento de SUBMIT (envio)
    form.addEventListener('submit', function(event) {
        
        // 3. IMPEDE o envio padrão do formulário
        event.preventDefault(); 
        
        // Limpa mensagens de erro/sucesso antigas
        feedbackContainer.innerHTML = '';
        
        let erros = []; 

        // --- Início das Validações ---
        if (nomeInput.value.trim() === '') {
            erros.push('O campo "Nome Completo" é obrigatório.');
        }
        if (emailInput.value.trim() === '') {
            erros.push('O campo "E-mail" é obrigatório.');
        } else if (!isValidEmail(emailInput.value)) {
            erros.push('Por favor, insira um e-mail válido.');
        }
        if (cpfInput.value.trim() === '') {
            erros.push('O campo "CPF" é obrigatório.');
        }
        // --- Fim das Validações ---

        // 5. Mostra os resultados
        if (erros.length > 0) {
            let erroMsg = '<strong>Ops! Verifique os erros abaixo:</strong><br><ul>';
            erros.forEach(function(erro) {
                erroMsg += `<li>${erro}</li>`;
            });
            erroMsg += '</ul>';
            mostrarFeedback(erroMsg, 'alert-danger');
        } else {
            mostrarFeedback('Cadastro enviado com sucesso! Entraremos em contato.', 'alert-success');
            form.reset(); 
        }
    });

    // --- Funções Auxiliares ---
    function mostrarFeedback(mensagem, tipo) {
        const alertDiv = document.createElement('div');
        alertDiv.className = `alert ${tipo}`;
        alertDiv.innerHTML = mensagem;
        feedbackContainer.appendChild(alertDiv);
    }

    function isValidEmail(email) {
        const regex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
        return regex.test(email);
    }
}