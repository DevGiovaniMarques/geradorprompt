
import React from 'react';

interface StoryInputProps {
  story: string;
  setStory: (story: string) => void;
  disabled: boolean;
  inputType: 'idea' | 'fullStory';
  setInputType: (type: 'idea' | 'fullStory') => void;
}

const StoryInput: React.FC<StoryInputProps> = ({ story, setStory, disabled, inputType, setInputType }) => {
  const isIdea = inputType === 'idea';
  const isFullStory = inputType === 'fullStory';

  const baseTabClass = "px-4 py-2 text-sm font-medium rounded-t-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-secondary focus:ring-primary";
  const activeTabClass = "bg-secondary border-border-color border-t border-x text-text-main";
  const inactiveTabClass = "text-text-secondary hover:bg-border-color/50 hover:text-text-main border-b border-border-color";

  return (
    <div className="bg-secondary p-6 rounded-xl shadow-lg border border-border-color">
      <h2 className="text-2xl font-semibold mb-4 text-text-main">1. Sua História</h2>
      
      {/* Tabs */}
      <div className="w-full">
        <div className="border-b border-border-color">
          <nav className="-mb-px flex space-x-2" aria-label="Tabs">
            <button
              onClick={() => setInputType('idea')}
              disabled={disabled}
              className={`${baseTabClass} ${isIdea ? activeTabClass : inactiveTabClass}`}
              role="tab"
              aria-selected={isIdea}
            >
              Começar com uma Ideia
            </button>
            <button
              onClick={() => setInputType('fullStory')}
              disabled={disabled}
              className={`${baseTabClass} ${isFullStory ? activeTabClass : inactiveTabClass}`}
              role="tab"
              aria-selected={isFullStory}
            >
              Usar História Completa
            </button>
          </nav>
        </div>
      </div>

      {/* Textarea */}
      <div className="mt-4">
        <textarea
            key={inputType}
            value={story}
            onChange={(e) => setStory(e.target.value)}
            placeholder={
                isIdea
                ? "Descreva a cena ou a ideia central da sua história. Ex: Um crocodilo gigante arrasta um hominídeo para a água, e o grupo precisa resgatá-lo em uma perseguição dramática."
                : "Cole sua história cinematográfica completa aqui... A IA irá dividi-la em prompts visuais consistentes com as opções selecionadas."
            }
            disabled={disabled}
            className="w-full h-48 bg-background border border-border-color text-text-main rounded-lg p-4 focus:ring-primary focus:border-primary resize-y transition duration-150 ease-in-out disabled:opacity-50"
            rows={8}
            aria-label={isIdea ? "Ideia da História" : "História Completa"}
        />
      </div>
    </div>
  );
};

export default StoryInput;
