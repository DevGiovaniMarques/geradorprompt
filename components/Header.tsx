
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="text-center p-4 md:p-6 border-b border-border-color">
      <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-500">
        VEO Prompt Mak
      </h1>
      <p className="text-text-secondary mt-2 text-lg">
        Transforme suas histórias em prompts de vídeo cinematográficos.
      </p>
    </header>
  );
};

export default Header;