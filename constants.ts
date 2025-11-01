import type { VideoOptions } from './types';

export const DEFAULT_OPTIONS: VideoOptions = {
  style: 'Cinematográfico',
  cameraAngle: 'Automático',
  cameraMovement: 'Automático',
  colorPalette: 'Vibrante',
  lighting: 'Automático',
  timeSetting: '',
  promptCount: '15',
  dialogueOption: 'Sem fala',
  dialogueLanguage: 'Português (Brasil)',
  characterDefinition: '',
};

export const OPTIONS_MAP = {
  style: ['Cinematográfico', 'Animação 3D', 'Documentário', 'Estilo Vintage', 'Fantasia Épica', 'Ficção Científica Neon'],
  cameraAngle: ['Automático', 'Amplo (Wide Shot)', 'Close-up', 'Ponto de Vista (POV)', 'Aéreo (Drone Shot)', 'Plano Médio (Medium Shot)'],
  cameraMovement: ['Automático', 'Estático', 'Panorâmico Lento (Slow Pan)', 'Travelling (Dolly Shot)', 'Câmera Lenta (Slow Motion)', 'Câmera na Mão (Handheld)'],
  colorPalette: ['Vibrante e Saturada', 'Monocromático (Preto e Branco)', 'Tons Pastel', 'Cores Neon', 'Sépia'],
  lighting: ['Automático', 'Luz do Dia (Daylight)', 'Noturno (Night)', 'Luz Dramática (Chiaroscuro)', 'Luz Suave (Soft Light)', 'Golden Hour'],
  dialogueOption: ['Sem fala', 'Narração', 'Falas'],
  dialogueLanguage: ['Português (Brasil)', 'Inglês', 'Espanhol', 'Francês', 'Japonês', 'Alemão'],
};

export const OPTION_LABELS: Record<keyof VideoOptions, string> = {
  style: 'Estilo Geral',
  cameraAngle: 'Ângulo de Câmera',
  cameraMovement: 'Movimento de Câmera',
  colorPalette: 'Paleta de Cores',
  lighting: 'Iluminação',
  timeSetting: 'Época / Período da História',
  promptCount: 'Quantidade de Prompts',
  dialogueOption: 'Opção de Diálogo',
  dialogueLanguage: 'Idioma das Falas/Narração',
  characterDefinition: 'Definição de Personagens',
};