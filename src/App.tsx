import React from 'react';
import { Provider } from 'react-redux';
import { useTranslation } from 'react-i18next';

import { store } from './store';
import Counter from './components/Counter';
import LanguageSwitcher from './components/LanguageSwitcher';

import './i18n';

function AppContent() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            {t('welcome')}
          </h1>
          <p className="text-lg text-gray-600">{t('description')}</p>
        </header>
        
        <LanguageSwitcher />
        <Counter />
      </div>
    </div>
  );
}

function App() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
}

export default App;