
import React from 'react';
import type { VideoOptions } from '../types';

interface CharacterDefinitionProps {
  options: VideoOptions;
  setOptions: React.Dispatch<React.SetStateAction<VideoOptions>>;
  disabled: boolean;
}

const CharacterDefinition: React.FC<CharacterDefinitionProps> = ({ options, setOptions, disabled }) => {
    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        setOptions(prev => ({ ...prev, characterDefinition: e.target.value }));
    };

  return (
    <div className="bg-secondary p-6 rounded-xl shadow-lg border border-border-color">
      <h2 className="text-2xl font-semibold mb-4 text-text-main">2. Definição de Personagens</h2>
      <p className="text-text-secondary mb-4 text-sm">
        Para manter a consistência, descreva seus personagens principais aqui. A IA seguirá estas descrições em todos os prompts.
      </p>
      <textarea
        value={options.characterDefinition}
        onChange={handleChange}
        placeholder="Ex: LYRA - Uma hominídea grávida com cabelo escuro e emaranhado e olhos determinados. KOR - Um caçador forte, com uma cicatriz no rosto."
        disabled={disabled}
        className="w-full h-32 bg-background border border-border-color text-text-main rounded-lg p-4 focus:ring-primary focus:border-primary resize-y transition duration-150 ease-in-out disabled:opacity-50"
        rows={4}
        aria-label="Definição de Personagens"
      />
    </div>
  );
};

export default CharacterDefinition;
