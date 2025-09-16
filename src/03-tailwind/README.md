# 03 - Tailwind CSS

Esta versão implementa a interface da loja utilizando a abordagem **utility-first** do Tailwind CSS.

## Características

- **Utility-First**: Os estilos são construídos diretamente no JSX através da composição de classes utilitárias de propósito único (ex: `p-4`, `flex`, `text-lg`). Quase nenhum CSS customizado foi escrito.
- **Configuração Centralizada**: Todos os tokens de design (cores, espaçamentos, e os breakpoints exatos do projeto) são definidos no arquivo `tailwind.config.js`.
- **Dark Mode**: O tema escuro é controlado pela estratégia `darkMode: 'class'`, que aplica estilos diferentes quando o elemento `<html>` possui a classe `dark`. A lógica é gerenciada pelo hook `useTheme`.
- **Design Responsivo**: A responsividade é feita de forma declarativa no JSX, usando prefixos de breakpoint (ex: `xs:grid-cols-2`, `sm:grid-cols-3`).
- **JIT (Just-In-Time) Compiler**: Apenas as classes que são realmente usadas no projeto são incluídas no arquivo CSS final, resultando em um bundle de produção extremamente pequeno.
