import React from 'react';
import { useTranslation } from 'react-i18next';

const LanguageSwitcher: React.FC = () => {
  const { i18n } = useTranslation();

  return (
    <div className="flex justify-center mb-6">
      <div className="bg-white rounded-lg shadow-md p-4">
        <h3 className="text-lg font-semibold mb-2">Select Language:</h3>
        <div className="flex gap-2">
          <button
            className={`px-4 py-2 rounded ${
              i18n.language === 'en' 
                ? 'bg-blue-500 text-white' 
                : 'bg-gray-200 text-gray-700'
            }`}
            onClick={() => i18n.changeLanguage('en')}
          >
            English
          </button>
          <button
            className={`px-4 py-2 rounded ${
              i18n.language === 'es' 
                ? 'bg-blue-500 text-white' 
                : 'bg-gray-200 text-gray-700'
            }`}
            onClick={() => i18n.changeLanguage('es')}
          >
            Español
          </button>
        </div>
      </div>
    </div>
  );
};

export default LanguageSwitcher;