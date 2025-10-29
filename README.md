\# Projeto ONG - Front-end Web (Entregas I, II, III e IV)



Este é um projeto acadêmico de desenvolvimento front-end que simula o site de uma ONG. O projeto foi construído de forma incremental, abrangendo desde a estruturação básica com HTML5 até a criação de uma Single Page Application (SPA) interativa com JavaScript, focando em boas práticas, acessibilidade e versionamento.



---



\## ✅ Funcionalidades Principais



\* \*\*Navegação SPA (Single Page Application):\*\* O site carrega novos conteúdos (Projetos, Cadastro) dinamicamente, sem recarregar a página, usando JavaScript (Fetch API e DOMParser).

\* \*\*Validação de Formulário (Entrega III):\*\* O formulário de cadastro de voluntários possui validação em tempo real (JavaScript) que impede o envio de dados incorretos e fornece feedback ao usuário.

\* \*\*Acessibilidade (WCAG 2.1 AA - Entrega IV):\*\*

&nbsp;   \* \*\*Alto Contraste:\*\* O site possui um botão para alternar entre "Modo Claro" e "Modo Escuro", com a preferência salva no `localStorage` do navegador.

&nbsp;   \* \*\*Contraste de Cores:\*\* A paleta de cores foi ajustada para atender aos níveis de contraste WCAG AA (mínimo 4.5:1).

&nbsp;   \* \*\*Navegação por Teclado:\*\* Todos os elementos interativos (links, botões, inputs, switch de tema) são acessíveis via teclado.

\* \*\*Design Responsivo (Mobile-First):\*\* O layout utiliza Flexbox e um sistema de Grid de 12 colunas customizado, adaptando-se a celulares, tablets e desktops.



---



\## 🚀 Como Executar o Projeto



\*\*IMPORTANTE:\*\* Este projeto é uma \*\*Single Page Application (SPA)\*\* e utiliza a `Fetch API` do JavaScript para carregar as páginas.



Devido às políticas de segurança dos navegadores (CORS), o `fetch()` é bloqueado quando os arquivos são abertos diretamente do computador (ex: `file:///C:/.../index.html`).



\*\*Para executar o projeto corretamente, você DEVE servi-lo a partir de um servidor local.\*\*



A forma mais fácil de fazer isso é usando o \*\*Visual Studio Code\*\* com a extensão \*\*"Live Server"\*\*:



1\.  Baixe e instale o \[Visual Studio Code](https://code.visualstudio.com/).

2\.  Abra a pasta `projeto-ong` no VS Code.

3\.  Vá até a aba "Extensões" (ícone de blocos).

4\.  Procure e instale a extensão \*\*Live Server\*\* (de Ritwick Dey).

5\.  Clique com o botão direito no arquivo `index.html` e escolha \*\*"Open with Live Server"\*\*.



Isso abrirá o projeto no seu navegador com um endereço como `http://127.0.0.1:5500`, e todas as funcionalidades (SPA, validação) funcionarão perfeitamente.



---



\## 🛠️ Otimização para Produção (Documentação)



Conforme solicitado na Entrega IV, aqui está a documentação sobre otimizações:



\* \*\*Minificação:\*\* Antes de "subir" o site para um servidor de produção, os arquivos `\*.css` e `\*.js` deveriam ser "minificados" (ter todos os espaços em branco e comentários removidos) para reduzir seu tamanho e acelerar o carregamento.

\* \*\*Compressão de Imagens:\*\* As imagens na pasta `/imagens` (como `projeto1.jpg`) deveriam ser comprimidas e, se possível, convertidas para formatos modernos (como `.webp`) para diminuir o tempo de carregamento.



---



\## 💻 Tecnologias Utilizadas



\* \*\*HTML5\*\* (Estrutura Semântica)

\* \*\*CSS3\*\* (Variáveis, Flexbox, Grid, Media Queries)

\* \*\*JavaScript (ES6+)\*\* (DOM, Fetch API, localStorage, SPA)

\* \*\*Git \& GitHub\*\* (Versionamento com GitFlow - Branching e Pull Requests)

