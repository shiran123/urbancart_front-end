import React, { Suspense } from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store';
import { ReactKeycloakProvider } from '@react-keycloak/web';
import keycloak from './services/keycloak';

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <Suspense fallback={<div>Loading...</div>}>
        <ReactKeycloakProvider
          authClient={keycloak}
          initOptions={{
            onLoad: 'check-sso',
            silentCheckSsoRedirectUri:
              window.location.origin + '/silent-check-sso.html',
            checkLoginIframe: false,
          }}
        >
          <Provider store={store}>
            <App />
          </Provider>
        </ReactKeycloakProvider>
      </Suspense>
    </BrowserRouter>
  </React.StrictMode>
);
