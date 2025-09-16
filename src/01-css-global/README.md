# 01 - CSS Global

Esta versão implementa a interface da loja utilizando a abordagem de **CSS Global**.

## Características

- **Metodologia**: Os estilos são definidos em arquivos CSS globais e aplicados aos componentes através de classes. Utiliza-se uma convenção similar ao BEM (`bloco__elemento--modificador`) para evitar conflitos.
- **Tokens de Design**: As variáveis de design (cores, sombras, espaçamentos) estão centralizadas em `styles/variables.css` e são consumidas com `var()`.
- **Dark Mode**: O tema escuro é ativado através do seletor de atributo `[data-theme="dark"]` no `<body>`, que sobrescreve os tokens definidos em `:root`.
- **Responsividade**: Os breakpoints do grid são controlados por media queries tradicionais em `styles/components.css`.
