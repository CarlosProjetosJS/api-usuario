import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './index.css';

// Restaura a rota preservada pelo 404.html após recarregamento (F5).
// Usa history.replaceState para atualizar a URL sem nova requisição HTTP,
// evitando loop infinito no GitHub Pages.
const redirectTo = sessionStorage.getItem('spaRedirectTo');
if (redirectTo && redirectTo !== '/api-usuario/index.html') {
  sessionStorage.removeItem('spaRedirectTo');
  window.history.replaceState(null, '', redirectTo);
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter basename={import.meta.env.DEV ? '/' : '/api-usuario'}>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
