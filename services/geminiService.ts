

import { GoogleGenAI } from "@google/genai";
import type { VideoOptions } from '../types';

const buildStoryExpansionPrompt = (description: string): string => {
  return `
    Você é um roteirista de cinema experiente. Sua tarefa é pegar a ideia central de uma história e expandi-la em uma narrativa curta, cinematográfica e visualmente rica, pronta para ser transformada em uma sequência de vídeo.

    **Regras:**
    1. Desenvolva a ideia inicial, adicionando detalhes sobre os personagens, o ambiente e a progressão da trama.
    2. **Seja explícito na descrição dos personagens.** Por exemplo, em vez de "um homem", use "um hominídeo de ombros largos" ou "um astronauta com um traje rasgado". Dê nomes a eles, se ajudar na clareza (ex: Lyra, a hominídea grávida). Esta descrição será usada para manter a consistência visual.
    3. Crie uma estrutura clara com começo, meio e fim. Pense em arcos de tensão e resolução.
    4. Descreva as cenas com foco em elementos visuais: ações, expressões, cenários, e a passagem do tempo (manhã, tarde, noite, etc., se aplicável).
    5. O texto final deve ser uma história coesa e descritiva, em português, sem ser um roteiro técnico. Evite diálogos e foque na narrativa visual.
    6. A história deve ter um tom consistente com a ideia original.

    **Ideia Inicial:**
    ---
    ${description}
    ---

    Escreva a história cinematográfica agora.
  `;
};


const buildMasterPrompt = (story: string, options: VideoOptions): string => {
    const dialogueInstructions: string[] = [];
    if (options.dialogueOption === 'Narração') {
        dialogueInstructions.push(`- Narration: Where appropriate, include a brief narration in ${options.dialogueLanguage}. The narration ITSELF must be in ${options.dialogueLanguage}, but the rest of the prompt must be in English. Format: NARRATOR: "text of narration"`);
    } else if (options.dialogueOption === 'Falas') {
        dialogueInstructions.push(`- Dialogue: Where appropriate, include short, impactful dialogue in ${options.dialogueLanguage}. The dialogue ITSELF must be in ${options.dialogueLanguage}, but the rest of the prompt must be in English. Format: CHARACTER: "character's line"`);
    } else {
        dialogueInstructions.push('- Dialogue: It is mandatory that each prompt explicitly states there is no speech. Append the phrase ", No dialogue." at the end of every single prompt.');
    }

    const styleInstructions: string[] = [];
    styleInstructions.push(`- General Style: ${options.style}`);
    styleInstructions.push(`- Color Palette: ${options.colorPalette}`);
    if (options.timeSetting) {
        styleInstructions.push(`- Era/Period: ${options.timeSetting}. This detail is crucial and must be reflected in all prompts (scenery, clothing, technology, etc.).`);
    }

    if (options.cameraAngle === 'Automático') {
        styleInstructions.push('- Camera Angle: Choose the most impactful camera angle for each scene (e.g., Close-up, Wide Shot, Aerial, etc.).');
    } else {
        styleInstructions.push(`- Predominant Camera Angle: ${options.cameraAngle}`);
    }

    if (options.cameraMovement === 'Automático') {
        styleInstructions.push('- Camera Movement: Select the camera movement that best suits the action of each scene (e.g., Slow Pan, Static, Handheld, etc.).');
    } else {
        styleInstructions.push(`- Camera Movement: ${options.cameraMovement}`);
    }

    if (options.lighting === 'Automático') {
        styleInstructions.push('- Lighting: Adapt the lighting according to the moment in the scene and the desired atmosphere (e.g., Daylight, Night, Golden Hour, etc.).');
    } else {
        styleInstructions.push(`- Lighting: ${options.lighting}`);
    }

    let characterInstructions = `**Character Consistency: This is the MOST IMPORTANT rule.** Your primary goal is to maintain visual consistency for all characters throughout the prompts.`;

    if (options.characterDefinition?.trim()) {
        characterInstructions += `

        **Master Character Guide (Source of Truth):**
        You MUST use the following definitions as the primary source of truth. For any other characters mentioned in the story (e.g., "the group", "a hunter"), you must describe them in a way that is consistent with this guide (e.g., if the guide specifies 'hominids', all characters must be described as 'hominids').
        ---
        ${options.characterDefinition.trim()}
        ---`;
    } else {
        characterInstructions += `

        You must identify the main characters from the story and use specific, consistent descriptions for them (e.g., "a pregnant hominid named Lyra", "a muscular hunter"). Avoid generic terms like "a man" or "a woman".`;
    }

    const rules: string[] = [];
    rules.push(`1.  ${characterInstructions}`);
    rules.push(`2.  **Language: ALL prompts MUST be written in ENGLISH.** The only exception is for dialogue or narration, which should be in the specified language.`);
    rules.push(`3.  **Quantity:** Divide the story into EXACTLY ${options.promptCount} key visual scenes. Generate one prompt for each.`);
    rules.push(`4.  **Format:** Each prompt must be a single line of text.`);
    rules.push(`5.  **Style Integration:** MANDATORILY incorporate the following style elements into EVERY prompt to ensure consistency. Follow the dynamic instructions for each element:
        ${styleInstructions.join('\n        ')}
        ${dialogueInstructions.join('\n        ')}`);
    rules.push(`6.  **Focus:** Prompts should focus on visual actions, facial expressions, scenic details, and movement.`);
    rules.push(`7.  **Output:** Your final output must ONLY be the list of prompts, one per line. Do not add titles, numbering like "Prompt 1:", or any explanatory text before or after the list.`);


  return `
    You are an expert assistant specializing in screenwriting and creating prompts for video generation models like VEO. Your task is to read the provided cinematic story and break it down into a series of cohesive and consistent video prompts.

    **Provided Cinematic Story (in Portuguese):**
    ---
    ${story}
    ---

    **Strict Rules for Prompt Generation:**
    ${rules.join('\n    ')}

    Generate the sequence of prompts in ENGLISH now.
  `;
};

// @ts-ignore
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generatePrompts = async (description: string, options: VideoOptions, inputType: 'idea' | 'fullStory'): Promise<string> => {
  if (!description.trim()) {
    throw new Error("O campo de história ou ideia não pode estar vazio.");
  }
  
  try {
    let cinematicStory: string;

    if (inputType === 'idea') {
      // Etapa 1: Expandir a ideia inicial para uma história cinematográfica.
      const storyExpansionPrompt = buildStoryExpansionPrompt(description);
      const storyResponse = await ai.models.generateContent({
          model: 'gemini-2.5-flash',
          contents: storyExpansionPrompt,
      });
      cinematicStory = storyResponse.text.trim();
    } else {
      // A 'description' já é a história completa.
      cinematicStory = description.trim();
    }

    // Etapa 2: Gerar os prompts a partir da história expandida.
    const masterPrompt = buildMasterPrompt(cinematicStory, options);
    
    const promptsResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: masterPrompt,
    });

    // Add extra line break between prompts for better readability and download.
    const formattedPrompts = promptsResponse.text.trim().split('\n').filter(p => p.trim() !== '').join('\n\n');

    return formattedPrompts;
  } catch (error) {
    console.error("Erro ao gerar prompts com a API Gemini:", error);
    if (error instanceof Error) {
        if (error.message.includes('API key not valid')) {
            throw new Error('A chave da API fornecida pelo ambiente é inválida. Verifique suas configurações de conta.');
        }
        throw new Error(`Ocorreu um erro ao conectar com a IA: ${error.message}`);
    }
    throw new Error("Ocorreu um erro desconhecido ao gerar os prompts.");
  }
};