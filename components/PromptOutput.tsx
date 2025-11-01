

import React, { useState, useEffect } from 'react';
import { CopyIcon, CheckIcon, DownloadIcon } from './icons';

interface PromptOutputProps {
  prompts: string;
  isLoading: boolean;
}

const PromptOutput: React.FC<PromptOutputProps> = ({ prompts, isLoading }) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (copied) {
      const timer = setTimeout(() => setCopied(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [copied]);
  
  const handleCopy = () => {
    if (prompts) {
      navigator.clipboard.writeText(prompts);
      setCopied(true);
    }
  };

  const handleDownload = () => {
    if (prompts) {
      const blob = new Blob([prompts], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'prompts_veo.txt';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    }
  };

  return (
    <div className="bg-secondary p-6 rounded-xl shadow-lg border border-border-color">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-semibold text-text-main">Prompts Gerados</h2>
        <div className="flex gap-2">
          <button
            onClick={handleCopy}
            disabled={!prompts || copied}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-text-main bg-background border border-border-color rounded-lg hover:bg-border-color transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label={copied ? 'Prompts copiados' : 'Copiar prompts'}
          >
            {copied ? <CheckIcon className="w-4 h-4 text-green-400" /> : <CopyIcon className="w-4 h-4" />}
            {copied ? 'Copiado!' : 'Copiar'}
          </button>
          <button
            onClick={handleDownload}
            disabled={!prompts}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-text-main bg-background border border-border-color rounded-lg hover:bg-border-color transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="Baixar prompts"
          >
            <DownloadIcon className="w-4 h-4" />
            Baixar
          </button>
        </div>
      </div>
      <div className="relative w-full h-72">
        <textarea
            value={prompts}
            readOnly
            placeholder="Seus prompts aparecerão aqui..."
            className="w-full h-full bg-background border border-border-color text-text-secondary rounded-lg p-4 resize-none focus:outline-none"
            aria-label="Prompts gerados"
        />
        {isLoading && (
            <div className="absolute inset-0 bg-background/80 flex items-center justify-center rounded-lg">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
                    <p className="mt-4 text-text-secondary">Tecendo a sua visão...</p>
                </div>
            </div>
        )}
      </div>
    </div>
  );
};

export default PromptOutput;