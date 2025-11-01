
import React, { useState } from 'react';

const EyeIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>
);

const EyeOffIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" x2="22" y1="2" y2="22"/></svg>
);


interface ApiKeyInputProps {
  apiKey: string;
  setApiKey: (key: string) => void;
  disabled: boolean;
}

const ApiKeyInput: React.FC<ApiKeyInputProps> = ({ apiKey, setApiKey, disabled }) => {
  const [isKeyVisible, setIsKeyVisible] = useState(false);
  
  return (
    <div className="bg-secondary p-6 rounded-xl shadow-lg border border-border-color">
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 mb-3">
        <h2 className="text-xl font-semibold text-text-main">Sua Chave de API do Gemini</h2>
        <a 
          href="https://aistudio.google.com/app/apikey" 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-sm text-indigo-400 hover:text-indigo-300 transition-colors"
        >
          Obtenha sua chave aqui &rarr;
        </a>
      </div>
      <div className="relative">
        <input
          type={isKeyVisible ? 'text' : 'password'}
          value={apiKey}
          onChange={(e) => setApiKey(e.target.value)}
          placeholder="Cole sua chave de API aqui"
          disabled={disabled}
          className="w-full bg-background border border-border-color text-text-main rounded-lg p-3 pr-10 focus:ring-primary focus:border-primary transition duration-150 ease-in-out disabled:opacity-50"
          aria-label="Gemini API Key"
        />
        <button
          type="button"
          onClick={() => setIsKeyVisible(!isKeyVisible)}
          className="absolute inset-y-0 right-0 flex items-center px-3 text-text-secondary hover:text-text-main"
          aria-label={isKeyVisible ? 'Hide API key' : 'Show API key'}
        >
          {isKeyVisible ? <EyeOffIcon className="w-5 h-5" /> : <EyeIcon className="w-5 h-5" />}
        </button>
      </div>
    </div>
  );
};

export default ApiKeyInput;
