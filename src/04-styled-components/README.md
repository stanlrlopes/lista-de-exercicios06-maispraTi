# 04 - Styled-Components

Esta versão implementa a interface da loja utilizando a abordagem **CSS-in-JS** com a popular biblioteca `styled-components`.

## Características

- **CSS-in-JS**: Os estilos são escritos em JavaScript, dentro dos arquivos de componente, usando template literals. Isso permite a criação de componentes verdadeiramente encapsulados e reutilizáveis.
- **Estilização Dinâmica com Props**: A aparência dos componentes pode ser alterada dinamicamente com base nas props que eles recebem (ex: `<Button $variant="outline">`). Isso elimina a necessidade de dezenas de classes CSS modificadoras.
- **Theming Centralizado**: Um sistema de temas robusto é implementado através do `ThemeProvider`. Um objeto de tema JavaScript (`theme/theme.js`) contém todos os tokens de design, que são facilmente acessados por qualquer componente estilizado, facilitando a implementação do dark mode.
- **Semântica no JSX**: Como os estilos são abstraídos em componentes (ex: `<Title>`, `<Price>`), o JSX do componente final se torna muito mais limpo, semântico e legível.
