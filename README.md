# Atividade 6 - Mini Loja com Estilização em React

> Projeto desenvolvido como parte da Atividade 6 do curso **Dev. Full Stack Jr.**, uma parceria entre **+praTi** e **Codifica**.
>
> **Autor:** Stanlr Lopes

---

## 📖 Sobre o Projeto

Este projeto consiste na criação de uma interface de e-commerce ("Mini Loja") implementada de **quatro maneiras diferentes**, cada uma utilizando uma abordagem de estilização distinta no ecossistema React. O objetivo é demonstrar e comparar na prática as vantagens e características de cada metodologia, desde o CSS tradicional até soluções modernas de CSS-in-JS.

A aplicação exibe uma grade de produtos responsiva com funcionalidades essenciais como tema claro/escuro, estados de carregamento e interações de usuário.

---

## ✨ Funcionalidades Implementadas

* **⚛️ Quatro Versões de Estilização:** A mesma interface foi construída com:
    1.  **CSS Global:** Utilizando a metodologia BEM e variáveis CSS.
    2.  **CSS Modules:** Com estilos escopados localmente para cada componente.
    3.  **Tailwind CSS:** Uma abordagem utility-first para desenvolvimento rápido.
    4.  **Styled-Components:** A popular biblioteca de CSS-in-JS.
* **📱 Grid Responsivo:** A grade de produtos se adapta a diferentes tamanhos de tela, seguindo breakpoints específicos.
* **🌙 Dark Mode com Persistência:** Um seletor de tema (claro/escuro) que salva a preferência do usuário no navegador (`localStorage`).
* **🃏 Card de Produto Completo:** Exibe imagem, título, preço, avaliação (estrelas), e tags promocionais.
* **💨 Carregamento com Skeletons:** Simula o carregamento de dados com placeholders para evitar "saltos" de layout (*layout shift*).
* **♿ Acessibilidade:** Foco na navegação por teclado, uso de atributos `aria-*` e bom contraste de cores.

---

## 🛠️ Tecnologias Utilizadas

![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)

* **Estilização:**
    * CSS3 (Variáveis CSS, Media Queries)
    * CSS Modules
    * Tailwind CSS
    * Styled-Components

---

## 🚀 Como Executar o Projeto

Siga os passos abaixo para rodar o projeto localmente.

1.  **Clone o repositório**
    ```bash
    git clone [https://github.com/seu-usuario/seu-repositorio.git](https://github.com/seu-usuario/seu-repositorio.git)
    ```
2.  **Navegue até a pasta do projeto**
    ```bash
    cd nome-do-projeto
    ```
3.  **Instale as dependências**
    ```bash
    npm install
    ```
4.  **Inicie o servidor de desenvolvimento**
    ```bash
    npm run dev
    ```
    A aplicação estará disponível em `http://localhost:5173` (ou outra porta indicada no terminal).

---

## 🔄 Como Alternar Entre as Versões de Estilo

O controle para visualizar cada uma das quatro implementações está centralizado em um único arquivo, tornando a comparação muito simples.

1.  **Abra o arquivo:** `src/App.jsx`.
2.  **Encontre a variável `VersionToRender`**.
3.  **Altere a atribuição** para o componente da versão que deseja visualizar.

**Exemplo no `src/App.jsx`:**
```jsx
import AppCssGlobal from './01-css-global/App';
import AppCssModules from './02-css-modules/App';
import AppTailwind from './03-tailwind/App';
import AppStyledComponents from './04-styled-components/App';

// ### ALTERE APENAS ESTA LINHA PARA CADA TESTE ###

// Para ver a versão CSS Global:
const VersionToRender = AppCssGlobal;

// Para ver a versão CSS Modules (descomente a linha abaixo e comente a de cima):
// const VersionToRender = AppCssModules;

// Para ver a versão Tailwind CSS:
// const VersionToRender = AppTailwind;

// Para ver a versão Styled-Components:
// const VersionToRender = AppStyledComponents;

// O resto do arquivo não precisa ser alterado
function App() {
  return <VersionToRender />;
}

export default App;
```
4. **Salve o arquivo.** O navegador será atualizado automaticamente com a versão selecionada.

---

