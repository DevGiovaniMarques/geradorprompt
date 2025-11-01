
import React, { useState, useCallback } from 'react';
import type { VideoOptions } from './types';
import { DEFAULT_OPTIONS } from './constants';
import { generatePrompts } from './services/geminiService';

import Header from './components/Header';
import StoryInput from './components/StoryInput';
import CharacterDefinition from './components/CharacterDefinition';
import OptionsSelector from './components/OptionsSelector';
import PromptOutput from './components/PromptOutput';
import { MagicWandIcon, LoaderIcon } from './components/icons';


const App: React.FC = () => {
  const [story, setStory] = useState<string>('');
  const [inputType, setInputType] = useState<'idea' | 'fullStory'>('idea');
  const [options, setOptions] = useState<VideoOptions>(DEFAULT_OPTIONS);
  const [generatedPrompts, setGeneratedPrompts] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  
  const handleInputTypeChange = useCallback((type: 'idea' | 'fullStory') => {
      setInputType(type);
      setStory('');
      setError('');
  }, []);

  const handleGenerate = useCallback(async () => {
    const promptCount = parseInt(options.promptCount, 10);
    if (!story.trim()) {
      setError('Por favor, insira uma ideia ou uma história completa antes de gerar os prompts.');
      return;
    }
     if (isNaN(promptCount) || promptCount < 1 || promptCount > 100) {
      setError('Por favor, insira uma quantidade de prompts válida (entre 1 e 100).');
      return;
    }

    setError('');
    setIsLoading(true);
    setGeneratedPrompts('');

    try {
      const result = await generatePrompts(story, options, inputType);
      setGeneratedPrompts(result);
    } catch (e: any) {
      setError(e.message || 'Ocorreu um erro inesperado.');
      setGeneratedPrompts('');
    } finally {
      setIsLoading(false);
    }
  }, [story, options, inputType]);
  
  return (
    <div className="min-h-screen bg-background font-sans">
      <Header />
      <main className="container mx-auto p-4 md:p-8 max-w-4xl">
        <div className="space-y-8">
          <StoryInput 
            story={story} 
            setStory={setStory} 
            disabled={isLoading}
            inputType={inputType}
            setInputType={handleInputTypeChange}
          />

          <CharacterDefinition 
            options={options}
            setOptions={setOptions}
            disabled={isLoading}
          />
          
          <OptionsSelector options={options} setOptions={setOptions} disabled={isLoading} />
          
          <div className="flex flex-col items-center justify-center">
            {error && <p className="text-red-400 mb-4 text-center">{error}</p>}
            <button
              onClick={handleGenerate}
              disabled={isLoading || !story}
              className="flex items-center justify-center gap-3 w-full md:w-auto px-8 py-4 text-lg font-bold text-white bg-primary rounded-full hover:bg-primary-hover transition-all duration-300 ease-in-out transform hover:scale-105 disabled:opacity-60 disabled:cursor-wait disabled:scale-100 shadow-lg shadow-primary/30"
            >
              {isLoading ? (
                <>
                  <LoaderIcon className="w-6 h-6 animate-spin" />
                  Gerando...
                </>
              ) : (
                <>
                  <MagicWandIcon className="w-6 h-6" />
                  Gerar Prompts
                </>
              )}
            </button>
          </div>

          <PromptOutput prompts={generatedPrompts} isLoading={isLoading} />
        </div>
      </main>
      <footer className="text-center p-4 mt-8">
        <p className="text-text-secondary text-sm">
          Powered by Gemini API.
        </p>
      </footer>
    </div>
  );
};

export default App;