import React from 'react';

// 1. Importa cada versão
import AppCssGlobal from './01-css-global/App';
import AppCssModules from './02-css-modules/App';
import AppTailwind from './03-tailwind/App';
import AppStyledComponents from './04-styled-components/App';

// 2. Escolha qual versão renderizar
 const VersionToRender = AppCssGlobal;
// const VersionToRender = AppCssModules;
// const VersionToRender = AppTailwind;
// const VersionToRender = AppStyledComponents;

// 3. Renderiza a versão selecionada
function App() {
  return <VersionToRender />;
}

export default App;
