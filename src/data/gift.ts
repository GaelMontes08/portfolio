import type { Lang, UiKey } from '@/i18n/ui';

export type GiftTool = {
  id: 'voicestudio' | 'opencut' | 'upscayl' | 'penpot' | 'cinetic';
  name: string;
  getHref: string;
  getKey: UiKey;
  githubHref: string;
  license: string;
  copy: Record<
    Lang,
    {
      does: string;
      insteadOf?: string;
      needs: string;
      notes?: string[];
    }
  >;
};

/** Official destinations only. Facts checked against each project's README or site. */
export const giftTools: GiftTool[] = [
  {
    id: 'voicestudio',
    name: 'VoiceStudio',
    getHref: 'https://voicestudio.sh/download',
    getKey: 'gift.get.voicestudio',
    githubHref: 'https://github.com/debpalash/VoiceStudio',
    license: 'AGPL-3.0',
    copy: {
      en: {
        does: 'Clone a voice, dub a video, and transcribe audio on your own computer.',
        insteadOf: 'ElevenLabs',
        needs: 'A computer with about 8 GB of RAM to start. A GPU is optional.',
        notes: [
          'The default voice model weights are non-commercial (CC-BY-NC). Check a model’s license before client work.',
          'Only clone a voice with the owner’s permission.',
        ],
      },
      es: {
        does: 'Clona una voz, dobla un video y transcribe audio en tu propia computadora.',
        insteadOf: 'ElevenLabs',
        needs: 'Una computadora con unos 8 GB de RAM para empezar. La GPU es opcional.',
        notes: [
          'Los pesos del modelo de voz predeterminado no son comerciales (CC-BY-NC). Revisa la licencia de cada modelo antes de usarlo con clientes.',
          'Solo clona una voz con el permiso de su dueño.',
        ],
      },
    },
  },
  {
    id: 'opencut',
    name: 'OpenCut',
    getHref: 'https://opencut.app',
    getKey: 'gift.get.opencut',
    githubHref: 'https://github.com/opencut-app/opencut-classic',
    license: 'MIT',
    copy: {
      en: {
        does: 'Edit video in the browser.',
        insteadOf: 'CapCut',
        needs:
          'A modern web browser. The main OpenCut repo is being rewritten; opencut.app still runs the classic version, and that classic repo is archived.',
      },
      es: {
        does: 'Edita video en el navegador.',
        insteadOf: 'CapCut',
        needs:
          'Un navegador moderno. El repositorio principal de OpenCut se está reescribiendo; opencut.app sigue usando la versión clásica, y ese repositorio clásico está archivado.',
      },
    },
  },
  {
    id: 'upscayl',
    name: 'Upscayl',
    getHref: 'https://upscayl.org',
    getKey: 'gift.get.upscayl',
    githubHref: 'https://github.com/upscayl/upscayl',
    license: 'AGPL-3.0',
    copy: {
      en: {
        does: 'Enlarge and enhance images with AI on Windows, macOS, and Linux.',
        needs: 'A Vulkan-compatible GPU. Many integrated graphics chips do not work.',
      },
      es: {
        does: 'Agranda y mejora imágenes con IA en Windows, macOS y Linux.',
        needs: 'Una GPU compatible con Vulkan. Muchas gráficas integradas no funcionan.',
      },
    },
  },
  {
    id: 'penpot',
    name: 'Penpot',
    getHref: 'https://design.penpot.app',
    getKey: 'gift.get.penpot',
    githubHref: 'https://github.com/penpot/penpot',
    license: 'MPL-2.0',
    copy: {
      en: {
        does: 'Design interfaces and prototypes in the browser, or host it on your own server.',
        insteadOf: 'Figma',
        needs: 'A web browser and the free plan, or a server if you self-host.',
      },
      es: {
        does: 'Diseña interfaces y prototipos en el navegador, o instálalo en tu propio servidor.',
        insteadOf: 'Figma',
        needs: 'Un navegador y el plan gratuito, o un servidor si lo alojas tú.',
      },
    },
  },
  {
    id: 'cinetic',
    name: 'Cinetic',
    getHref: 'https://github.com/Leonxlnx/cinetic/releases/latest',
    getKey: 'gift.get.cinetic',
    githubHref: 'https://github.com/Leonxlnx/cinetic',
    license: 'MIT',
    copy: {
      en: {
        does: 'Make motion graphics and launch films from code, directed by an AI coding agent.',
        needs: 'A coding agent. The local tools use Python 3.10+ and FFmpeg.',
        notes: ['The toolkit behind my videos.'],
      },
      es: {
        does: 'Crea motion graphics y videos de lanzamiento desde código, dirigidos por un agente de programación con IA.',
        needs: 'Un agente de programación. Las herramientas locales usan Python 3.10+ y FFmpeg.',
        notes: ['El kit detrás de mis videos.'],
      },
    },
  },
];
