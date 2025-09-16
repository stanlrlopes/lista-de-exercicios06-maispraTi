# 02 - CSS Modules

Esta versão implementa a interface da loja utilizando a abordagem de **CSS Modules**.

## Características

- **Escopo Local**: Cada componente importa seu próprio arquivo `.module.css`. As classes definidas nesses arquivos são transformadas em nomes únicos durante o build, garantindo que os estilos de um componente nunca afetem outro.
- **Tokens de Design**: As variáveis de design globais (tokens) ainda são definidas em um arquivo central (`styles/globals.css`) e acessadas em cada módulo com `var()`.
- **Co-location**: Os estilos de um componente residem na mesma pasta que o arquivo JSX do componente (ex: `components/Button/Button.jsx` e `components/Button/Button.module.css`), melhorando a organização e a manutenibilidade.
- **Composição**: É possível importar e compor classes de diferentes módulos de estilo, se necessário.
