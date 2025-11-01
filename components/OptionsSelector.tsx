import React from 'react';
import type { VideoOptions } from '../types';
import { OPTIONS_MAP, OPTION_LABELS } from '../constants';

interface OptionsSelectorProps {
  options: VideoOptions;
  setOptions: React.Dispatch<React.SetStateAction<VideoOptions>>;
  disabled: boolean;
}

const SelectInput: React.FC<{
    label: string;
    id: keyof Omit<typeof OPTIONS_MAP, 'characterDefinition'>;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
    disabled: boolean;
    options: string[];
}> = ({ label, id, value, onChange, disabled, options }) => (
    <div>
        <label htmlFor={id} className="block mb-2 text-sm font-medium text-text-secondary">
            {label}
        </label>
        <select
            id={id}
            name={id}
            value={value}
            onChange={onChange}
            disabled={disabled}
            className="w-full bg-background border border-border-color text-text-main text-sm rounded-lg focus:ring-primary focus:border-primary block p-2.5 transition duration-150 ease-in-out disabled:opacity-50 disabled:cursor-not-allowed"
        >
            {options.map((optionValue) => (
                <option key={optionValue} value={optionValue}>
                    {optionValue}
                </option>
            ))}
        </select>
    </div>
);


const OptionsSelector: React.FC<OptionsSelectorProps> = ({ options, setOptions, disabled }) => {
  const handleOptionChange = <K extends keyof VideoOptions>(key: K, value: VideoOptions[K]) => {
    setOptions(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="bg-secondary p-6 rounded-xl shadow-lg border border-border-color">
      <h2 className="text-2xl font-semibold mb-6 text-text-main">3. Estilo Visual</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Style */}
        <SelectInput 
            label={OPTION_LABELS.style}
            id="style"
            value={options.style}
            onChange={(e) => handleOptionChange('style', e.target.value)}
            disabled={disabled}
            options={OPTIONS_MAP.style}
        />

        {/* Camera Angle */}
        <SelectInput 
            label={OPTION_LABELS.cameraAngle}
            id="cameraAngle"
            value={options.cameraAngle}
            onChange={(e) => handleOptionChange('cameraAngle', e.target.value)}
            disabled={disabled}
            options={OPTIONS_MAP.cameraAngle}
        />

        {/* Camera Movement */}
        <SelectInput 
            label={OPTION_LABELS.cameraMovement}
            id="cameraMovement"
            value={options.cameraMovement}
            onChange={(e) => handleOptionChange('cameraMovement', e.target.value)}
            disabled={disabled}
            options={OPTIONS_MAP.cameraMovement}
        />
        
        {/* Color Palette */}
        <SelectInput 
            label={OPTION_LABELS.colorPalette}
            id="colorPalette"
            value={options.colorPalette}
            onChange={(e) => handleOptionChange('colorPalette', e.target.value)}
            disabled={disabled}
            options={OPTIONS_MAP.colorPalette}
        />
        
        {/* Lighting */}
        <SelectInput 
            label={OPTION_LABELS.lighting}
            id="lighting"
            value={options.lighting}
            onChange={(e) => handleOptionChange('lighting', e.target.value)}
            disabled={disabled}
            options={OPTIONS_MAP.lighting}
        />
        
        {/* Time Setting */}
        <div>
            <label htmlFor="timeSetting" className="block mb-2 text-sm font-medium text-text-secondary">
              {OPTION_LABELS.timeSetting}
            </label>
            <input
              type="text"
              id="timeSetting"
              name="timeSetting"
              value={options.timeSetting}
              onChange={(e) => handleOptionChange('timeSetting', e.target.value)}
              disabled={disabled}
              placeholder="Ex: Pré-história, era vitoriana..."
              className="w-full bg-background border border-border-color text-text-main text-sm rounded-lg focus:ring-primary focus:border-primary block p-2.5 transition duration-150 ease-in-out disabled:opacity-50"
            />
        </div>

        {/* Prompt Count */}
        <div>
            <label htmlFor="promptCount" className="block mb-2 text-sm font-medium text-text-secondary">
              {OPTION_LABELS.promptCount}
            </label>
            <input
              type="number"
              id="promptCount"
              name="promptCount"
              value={options.promptCount}
              min="1"
              max="100"
              onChange={(e) => handleOptionChange('promptCount', e.target.value)}
              disabled={disabled}
              placeholder="Ex: 15"
              className="w-full bg-background border border-border-color text-text-main text-sm rounded-lg focus:ring-primary focus:border-primary block p-2.5 transition duration-150 ease-in-out disabled:opacity-50"
            />
        </div>

        {/* Dialogue Option */}
        <SelectInput 
            label={OPTION_LABELS.dialogueOption}
            id="dialogueOption"
            value={options.dialogueOption}
            onChange={(e) => handleOptionChange('dialogueOption', e.target.value)}
            disabled={disabled}
            options={OPTIONS_MAP.dialogueOption}
        />

        {/* Dialogue Language */}
         <div>
            <label htmlFor="dialogueLanguage" className="block mb-2 text-sm font-medium text-text-secondary">
              {OPTION_LABELS.dialogueLanguage}
            </label>
            <select
              id="dialogueLanguage"
              name="dialogueLanguage"
              value={options.dialogueLanguage}
              onChange={(e) => handleOptionChange('dialogueLanguage', e.target.value)}
              disabled={disabled || options.dialogueOption === 'Sem fala'}
              className="w-full bg-background border border-border-color text-text-main text-sm rounded-lg focus:ring-primary focus:border-primary block p-2.5 transition duration-150 ease-in-out disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {OPTIONS_MAP.dialogueLanguage.map((optionValue) => (
                <option key={optionValue} value={optionValue}>
                  {optionValue}
                </option>
              ))}
            </select>
        </div>
      </div>
    </div>
  );
};

export default OptionsSelector;