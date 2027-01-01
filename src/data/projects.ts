export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: string;
  filterGroup: 'Unreal Engine' | 'Action & Narrative' | 'Flight & Combat' | 'AI & Machine Learning' | 'Arcade Systems';
  engine: 'Unity' | 'Unreal Engine';
  language: 'C#' | 'C++';
  year: string;
  role: string;
  team?: string;
  architecture: string;
  description: string;
  highlights: readonly string[];
  tags: readonly string[];
  mainImage: string;
  secondaryImage?: string;
  gameplayVideo?: string;
  videoPlaceholderNote?: string;
  featured?: boolean;
}

export const projectsData: readonly ProjectItem[] = [
  {
    id: 'through-your-eyes',
    index: '01',
    title: 'Through Your Eyes',
    category: '3D Adventure · Internship Project (Omeelia GmbH)',
    filterGroup: 'Unreal Engine',
    engine: 'Unreal Engine',
    language: 'C++',
    year: '2026–Present',
    role: 'UI/UX Design & Gameplay Intern (Omeelia GmbH)',
    team: 'Omeelia GmbH',
    architecture: 'Unreal Engine UI/UX architecture, in-game HUDs, interactive dialog overlays & C++ gameplay flows',
    description:
      '3D Adventure currently in development during my internship at Omeelia GmbH in Wiesbaden. Focused on conceptualizing and implementing player-facing interfaces, HUDs, dialog overlays, and cohesive UX flows in Unreal Engine and C++.',
    highlights: [
      'UI/UX conception and implementation for game and software production workflows at Omeelia GmbH',
      'Designed and iterated on responsive HUD layouts, dialog overlays, and clear player UX flows',
      'Built and integrated interface logic directly inside Unreal Engine with C++',
    ],
    tags: ['Unreal Engine', 'C++', 'UI/UX Design', 'HUDs & Overlays', 'Omeelia GmbH'],
    mainImage: './assets/Projects/Through Your Eyes/through-your-eyes-cover.jpg',
    gameplayVideo: './assets/Projects/Through Your Eyes/through-your-eyes-trailer.mp4',
    featured: true,
  },
  {
    id: 'vanishing-twin',
    index: '02',
    title: 'Vanishing Twin',
    category: '3D Puzzle & Mystery · Interactive Systems',
    filterGroup: 'Action & Narrative',
    engine: 'Unity',
    language: 'C#',
    year: '2026',
    role: 'Gameplay & Systems Programmer',
    team: 'Team Klinikum',
    architecture: 'First-person interaction system, diegetic UI state machine & save/load serialization',
    description:
      'Atmospheric 3D puzzle mystery developed with Team Klinikum in Unity. Features tactile desk and environment inspection, diegetic clipboard navigation, and persistent scene state management.',
    highlights: [
      'Engineered modular C# interaction raycasting and inspectable object state handlers',
      'Implemented diegetic menu, save/load flow, and scene transition management',
      'Collaborated in an 8-person multidisciplinary team (Team Klinikum) using Git workflows',
    ],
    tags: ['Unity', 'C#', '3D Puzzle', 'State Machines', 'Team Klinikum'],
    mainImage: './assets/Projects/Vanishing Twin/Vanishing Twin Main Bild.png',
    secondaryImage: './assets/Projects/Vanishing Twin/Vanishing Twin Credits.png',
    gameplayVideo: './assets/Projects/Vanishing Twin/Vanishing Twin Gameplay.mp4',
    featured: true,
  },
  {
    id: 'game-ai',
    index: '03',
    title: 'Game AI — Striker Agent',
    category: '2D ML-Agent · Reinforcement Learning',
    filterGroup: 'AI & Machine Learning',
    engine: 'Unity',
    language: 'C#',
    year: '2026',
    role: 'Solo AI & Gameplay Programmer',
    architecture: 'Unity ML-Agents reinforcement learning environment, reward shaping & sensor observations',
    description:
      'Autonomous soccer AI simulation built in Unity with C# and ML-Agents. Trains neural-network agents through episodic reinforcement learning to intercept the ball, position strategically, and score goals.',
    highlights: [
      'Designed continuous observation vectors and action spaces for autonomous pitch navigation',
      'Tuned cumulative reward shaping for ball control, goal scoring, and episode resets',
      'Built real-time telemetry HUD tracking AI goals, player goals, episode count, and cumulative reward',
    ],
    tags: ['Unity', 'C#', 'ML-Agents', 'Reinforcement Learning', 'Game AI'],
    mainImage: './assets/Projects/Game AI/Game AI main build.png',
    gameplayVideo: './assets/Projects/Game AI/Game Ki Gameplay.mov',
  },
  {
    id: 'sundered-sky',
    index: '04',
    title: 'Sundered Sky',
    category: '3D Shooter · Flight Controller',
    filterGroup: 'Flight & Combat',
    engine: 'Unity',
    language: 'C#',
    year: '2025',
    role: 'Gameplay Programmer (Task Force 6)',
    team: 'Task Force 6',
    architecture: '6-DOF arcade flight physics controller, weapon targeting & dynamic chase camera',
    description:
      '3D aerial shooter built in Unity with C# as part of Task Force 6. Players pilot a warplane through intense dogfights with responsive pitch, roll, and throttle mechanics.',
    highlights: [
      'Programmed custom C# aircraft flight physics balancing pitch, roll, yaw, and thrust',
      'Built responsive camera follow damping and combat projectile pooling systems',
      'Developed core gameplay loop and UI integration alongside the 3-programmer Development team',
    ],
    tags: ['Unity', 'C#', 'Flight Physics', '3Cs & Camera', 'Task Force 6'],
    mainImage: './assets/Projects/Sundered Sky/Sundered Sky Main Bild.png',
    secondaryImage: './assets/Projects/Sundered Sky/Sundered Sky Credits.png',
    gameplayVideo: './assets/Projects/Sundered Sky/Sundered Sky Gameplay.mov',
    featured: true,
  },
  {
    id: 'tetris',
    index: '05',
    title: 'Tetris Remastered',
    category: '2D Arcade · Grid & Ability Systems',
    filterGroup: 'Arcade Systems',
    engine: 'Unity',
    language: 'C#',
    year: '2025',
    role: 'Solo Gameplay Programmer',
    architecture: 'Deterministic 2D grid matrix, piece hold/swap buffer & active power-up abilities',
    description:
      'Expanded take on classic Tetris built in Unity with C#, introducing tactical active abilities (Change Piece, Bomb, Slow Cam), a hold-block slot, lives system, and dynamic level scaling.',
    highlights: [
      'Implemented 2D matrix collision, rotation wall-kicks, and full line-clear scoring in C#',
      'Added tactical ability slots: Change Piece (1), Bomb area clear (2), and Slow Cam time dilation (3)',
      'Built Hold/Use Block buffer (E), Next Prefab preview queue, and 3-life progression system',
    ],
    tags: ['Unity', 'C#', 'Grid Architecture', 'Ability Systems', 'UI'],
    mainImage: './assets/Projects/Tetris/Screenshot 2026-11-17 133537.png',
    secondaryImage: './assets/Projects/Tetris/Screenshot 2026-11-17 133445.png',
    gameplayVideo: './assets/Projects/Tetris/Tetris Gameplay.mov',
  },
];
