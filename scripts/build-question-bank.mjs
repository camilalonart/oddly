// Deterministic generator for Oddly's 16-category bilingual question bank.
// Creates 300 distinct bilingual prompts per category (4,800 pairs / 9,600 prompts total)
// PLUS a separate gitignored private-editorial/validation-bank.json with accepted words
// for Supabase's private.question_validation_rules table.
//
// Usage: node scripts/build-question-bank.mjs

import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const PRIVATE_DIR = path.join(ROOT, 'private-editorial');
const PUBLIC_BANK_DIR = path.join(ROOT, 'public', 'data', 'questions');

fs.mkdirSync(PRIVATE_DIR, { recursive: true });
fs.mkdirSync(PUBLIC_BANK_DIR, { recursive: true });

// Each category holds curated bilingual concept seeds (valid single-word answers)
// and 20 distinct prompt templates × 15 subcategories/themes = 300 unique questions/category.
const CATEGORY_DEFS = [
  {
    slug: 'music',
    themes: [
      { en: 'rock music', es: 'música rock' },
      { en: 'pop music', es: 'música pop' },
      { en: 'jazz', es: 'jazz' },
      { en: 'classical music', es: 'música clásica' },
      { en: 'hip-hop', es: 'hip-hop' },
      { en: 'electronic music', es: 'música electrónica' },
      { en: 'Latin music', es: 'música latina' },
      { en: 'string instruments', es: 'instrumentos de cuerda' },
      { en: 'wind instruments', es: 'instrumentos de viento' },
      { en: 'percussion', es: 'percusión' },
      { en: 'live concerts', es: 'conciertos en vivo' },
      { en: 'recording studios', es: 'estudios de grabación' },
      { en: '1980s music', es: 'música de los 80' },
      { en: '1990s music', es: 'música de los 90' },
      { en: 'film soundtracks', es: 'bandas sonoras' },
    ],
    words: {
      en: ['guitar', 'piano', 'drums', 'violin', 'cello', 'flute', 'trumpet', 'saxophone', 'harp', 'ukulele', 'bass', 'synth', 'banjo', 'oboe', 'clarinet', 'tuba', 'maracas', 'bongos', 'rhythm', 'melody', 'harmony', 'tempo', 'chorus', 'verse', 'beat', 'note', 'chord', 'scale', 'vinyl', 'cassette', 'album', 'single', 'stage', 'mic', 'amp', 'speaker', 'headphones', 'festival', 'tour', 'remix', 'opera', 'ballad', 'salsa', 'cumbia', 'reggae', 'blues', 'metal', 'indie', 'folk', 'choir'],
      es: ['guitarra', 'piano', 'bateria', 'violin', 'chelo', 'flauta', 'trompeta', 'saxofon', 'arpa', 'ukelele', 'bajo', 'sintetizador', 'banjo', 'oboe', 'clarinete', 'tuba', 'maracas', 'bongos', 'ritmo', 'melodia', 'armonia', 'tempo', 'coro', 'verso', 'pulso', 'nota', 'acorde', 'escala', 'vinilo', 'casete', 'album', 'sencillo', 'escenario', 'microfono', 'amplificador', 'parlante', 'audifonos', 'festival', 'gira', 'remix', 'opera', 'balada', 'salsa', 'cumbia', 'reggae', 'blues', 'metal', 'indie', 'folk', 'coro'],
    },
  },
  {
    slug: 'geography',
    themes: [
      { en: 'South America', es: 'Sudamérica' },
      { en: 'Europe', es: 'Europa' },
      { en: 'Asia', es: 'Asia' },
      { en: 'Africa', es: 'África' },
      { en: 'North America', es: 'Norteamérica' },
      { en: 'Oceania', es: 'Oceanía' },
      { en: 'capital cities', es: 'capitales del mundo' },
      { en: 'major rivers', es: 'grandes ríos' },
      { en: 'mountain ranges', es: 'cordilleras' },
      { en: 'volcanoes', es: 'volcanes' },
      { en: 'islands', es: 'islas' },
      { en: 'deserts', es: 'desiertos' },
      { en: 'lakes', es: 'lagos' },
      { en: 'coastlines', es: 'costas' },
      { en: 'borders', es: 'fronteras' },
    ],
    words: {
      en: ['colombia', 'canada', 'brazil', 'japan', 'spain', 'france', 'italy', 'mexico', 'chile', 'peru', 'egypt', 'kenya', 'india', 'china', 'australia', 'norway', 'iceland', 'greece', 'morocco', 'thailand', 'paris', 'tokyo', 'rome', 'madrid', 'bogota', 'lima', 'cairo', 'nairobi', 'oslo', 'sydney', 'amazon', 'nile', 'danube', 'andes', 'alps', 'himalayas', 'sahara', 'atacama', 'gobi', 'bali', 'cuba', 'ireland', 'madagascar', 'pacific', 'atlantic', 'arctic', 'delta', 'canyon', 'fiord', 'glacier'],
      es: ['colombia', 'canada', 'brasil', 'japon', 'espana', 'francia', 'italia', 'mexico', 'chile', 'peru', 'egipto', 'kenia', 'india', 'china', 'australia', 'noruega', 'islandia', 'grecia', 'marruecos', 'tailandia', 'paris', 'tokio', 'roma', 'madrid', 'bogota', 'lima', 'cairo', 'nairobi', 'oslo', 'sidney', 'amazonas', 'nilo', 'danubio', 'andes', 'alpes', 'himalaya', 'sahara', 'atacama', 'gobi', 'bali', 'cuba', 'irlanda', 'madagascar', 'pacifico', 'atlantico', 'artico', 'delta', 'canon', 'fiordo', 'glaciar'],
    },
  },
  {
    slug: 'science-technology',
    themes: [
      { en: 'outer space', es: 'el espacio exterior' },
      { en: 'physics', es: 'la física' },
      { en: 'chemistry', es: 'la química' },
      { en: 'biology', es: 'la biología' },
      { en: 'computers', es: 'las computadoras' },
      { en: 'the internet', es: 'internet' },
      { en: 'robotics', es: 'la robótica' },
      { en: 'electricity', es: 'la electricidad' },
      { en: 'medicine', es: 'la medicina' },
      { en: 'astronomy', es: 'la astronomía' },
      { en: 'optics', es: 'la óptica' },
      { en: 'engineering', es: 'la ingeniería' },
      { en: 'everyday inventions', es: 'inventos cotidianos' },
      { en: 'renewable energy', es: 'energía renovable' },
      { en: 'microscopes', es: 'microscopios y células' },
    ],
    words: {
      en: ['mars', 'venus', 'saturn', 'jupiter', 'comet', 'nebula', 'galaxy', 'orbit', 'gravity', 'photon', 'atom', 'proton', 'carbon', 'oxygen', 'hydrogen', 'helium', 'gold', 'iron', 'dna', 'cell', 'enzyme', 'neuron', 'virus', 'bacteria', 'laser', 'radar', 'chip', 'sensor', 'server', 'router', 'browser', 'pixel', 'kernel', 'cache', 'robot', 'drone', 'battery', 'magnet', 'turbine', 'solar', 'prism', 'lens', 'mirror', 'compass', 'vaccine', 'x-ray', 'pulse', 'helix', 'quark', 'plasma'],
      es: ['marte', 'venus', 'saturno', 'jupiter', 'cometa', 'nebulosa', 'galaxia', 'orbita', 'gravedad', 'foton', 'atomo', 'proton', 'carbono', 'oxigeno', 'hidrogeno', 'helio', 'oro', 'hierro', 'adn', 'celula', 'enzima', 'neurona', 'virus', 'bacteria', 'laser', 'radar', 'chip', 'sensor', 'servidor', 'router', 'navegador', 'pixel', 'nucleo', 'cache', 'robot', 'dron', 'bateria', 'iman', 'turbina', 'solar', 'prisma', 'lente', 'espejo', 'brujula', 'vacuna', 'pulso', 'helice', 'quark', 'plasma', 'energia'],
    },
  },
  {
    slug: 'sports',
    themes: [
      { en: 'team sports', es: 'deportes de equipo' },
      { en: 'water sports', es: 'deportes acuáticos' },
      { en: 'winter sports', es: 'deportes de invierno' },
      { en: 'racket sports', es: 'deportes de raqueta' },
      { en: 'athletics', es: 'atletismo' },
      { en: 'cycling', es: 'ciclismo' },
      { en: 'martial arts', es: 'artes marciales' },
      { en: 'climbing', es: 'escalada' },
      { en: 'gymnastics', es: 'gimnasia' },
      { en: 'the Olympics', es: 'los Juegos Olímpicos' },
      { en: 'stadiums', es: 'estadios' },
      { en: 'sports gear', es: 'equipamiento deportivo' },
      { en: 'outdoor trails', es: 'deportes al aire libre' },
      { en: 'ball games', es: 'juegos con balón' },
      { en: 'motorsport', es: 'automovilismo' },
    ],
    words: {
      en: ['soccer', 'tennis', 'baseball', 'hockey', 'rugby', 'cricket', 'golf', 'boxing', 'judo', 'karate', 'fencing', 'rowing', 'diving', 'surfing', 'skiing', 'skating', 'curling', 'sprint', 'hurdle', 'javelin', 'discus', 'archery', 'cycling', 'helmet', 'racket', 'paddle', 'whistle', 'jersey', 'cleats', 'gloves', 'net', 'hoop', 'goal', 'trophy', 'medal', 'podium', 'referee', 'coach', 'sprint', 'relay', 'marathon', 'kayak', 'boulder', 'rope', 'chalk', 'track', 'court', 'pitch', 'pool', 'arena'],
      es: ['futbol', 'tenis', 'beisbol', 'hockey', 'rugby', 'criquet', 'golf', 'boxeo', 'judo', 'karate', 'esgrima', 'remo', 'clavadismo', 'surf', 'esqui', 'patinaje', 'curling', 'sprint', 'valla', 'jabalina', 'disco', 'arqueria', 'ciclismo', 'casco', 'raqueta', 'paleta', 'silbato', 'camiseta', 'guayos', 'guantes', 'red', 'aro', 'gol', 'trofeo', 'medalla', 'podio', 'arbitro', 'dt', 'relevo', 'maraton', 'kayak', 'roca', 'cuerda', 'magnesio', 'pista', 'cancha', 'campo', 'piscina', 'estadio', 'natacion'],
    },
  },
  {
    slug: 'movies-tv',
    themes: [
      { en: 'animated films', es: 'películas animadas' },
      { en: 'sci-fi movies', es: 'cine de ciencia ficción' },
      { en: 'comedies', es: 'comedias' },
      { en: 'classic cinema', es: 'cine clásico' },
      { en: 'TV sitcoms', es: 'series de comedia' },
      { en: 'documentaries', es: 'documentales' },
      { en: 'fantasy worlds', es: 'mundos de fantasía' },
      { en: 'mystery stories', es: 'misterio y suspenso' },
      { en: 'movie theaters', es: 'salas de cine' },
      { en: 'filmmaking', es: 'producción audiovisual' },
      { en: 'fictional heroes', es: 'héroes ficticios' },
      { en: 'fictional villains', es: 'villanos ficticios' },
      { en: 'award shows', es: 'premios de cine' },
      { en: 'camera shots', es: 'planos y cámara' },
      { en: 'musicals', es: 'musicales' },
    ],
    words: {
      en: ['camera', 'script', 'scene', 'actor', 'director', 'editor', 'studio', 'trailer', 'sequel', 'remake', 'popcorn', 'ticket', 'screen', 'curtain', 'oscar', 'emmy', 'drama', 'comedy', 'horror', 'thriller', 'western', 'noir', 'anime', 'pixar', 'ghibli', 'disney', 'batman', 'shrek', 'simba', 'yoda', 'gandalf', 'frodo', 'mulan', 'nemo', 'elsa', 'buzz', 'woody', 'coral', 'plot', 'twist', 'climax', 'cast', 'extra', 'prop', 'costume', 'zoom', 'lens', 'light', 'reel', 'frame'],
      es: ['camara', 'guion', 'escena', 'actor', 'director', 'editor', 'estudio', 'trailer', 'secuela', 'remake', 'palomitas', 'boleto', 'pantalla', 'telon', 'oscar', 'emmy', 'drama', 'comedia', 'terror', 'suspenso', 'western', 'noir', 'anime', 'pixar', 'ghibli', 'disney', 'batman', 'shrek', 'simba', 'yoda', 'gandalf', 'frodo', 'mulan', 'nemo', 'elsa', 'buzz', 'woody', 'trama', 'giro', 'climax', 'elenco', 'extra', 'utileria', 'vestuario', 'zoom', 'lente', 'luz', 'carrete', 'cuadro', 'pelicula'],
    },
  },
  {
    slug: 'animals-nature',
    themes: [
      { en: 'trees', es: 'árboles' },
      { en: 'mammals', es: 'mamíferos' },
      { en: 'birds', es: 'aves' },
      { en: 'ocean animals', es: 'animales marinos' },
      { en: 'insects', es: 'insectos' },
      { en: 'reptiles', es: 'reptiles y anfibios' },
      { en: 'flowers', es: 'plantas y flores' },
      { en: 'fungi', es: 'hongos' },
      { en: 'rainforests', es: 'selvas y bosques' },
      { en: 'deserts', es: 'fauna del desierto' },
      { en: 'weather', es: 'fenómenos naturales' },
      { en: 'seasons', es: 'estaciones' },
      { en: 'rivers and ponds', es: 'ríos y humedales' },
      { en: 'nocturnal wildlife', es: 'vida nocturna' },
      { en: 'conservation', es: 'conservación' },
    ],
    words: {
      en: ['oak', 'pine', 'maple', 'cedar', 'birch', 'willow', 'palm', 'bamboo', 'redwood', 'baobab', 'walrus', 'otter', 'jaguar', 'fox', 'wolf', 'bear', 'deer', 'koala', 'panda', 'whale', 'dolphin', 'shark', 'octopus', 'crab', 'coral', 'squid', 'owl', 'eagle', 'falcon', 'parrot', 'toucan', 'penguin', 'swan', 'bee', 'ant', 'beetle', 'moth', 'mantis', 'frog', 'gecko', 'turtle', 'snake', 'orchid', 'daisy', 'fern', 'moss', 'mushroom', 'thunder', 'aurora', 'fog'],
      es: ['roble', 'pino', 'arce', 'cedro', 'abedul', 'sauce', 'palma', 'bambu', 'secuoya', 'baobab', 'morsa', 'nutria', 'jaguar', 'zorro', 'lobo', 'oso', 'ciervo', 'koala', 'panda', 'ballena', 'delfin', 'tiburon', 'pulpo', 'cangrejo', 'coral', 'calamar', 'buho', 'aguila', 'halcon', 'loro', 'tucan', 'pinguino', 'cisne', 'abeja', 'hormiga', 'escarabajo', 'polilla', 'mantis', 'rana', 'gecko', 'tortuga', 'serpiente', 'orquidea', 'margarita', 'helecho', 'musgo', 'hongo', 'trueno', 'aurora', 'niebla'],
    },
  },
  {
    slug: 'food-drink',
    themes: [
      { en: 'fruits', es: 'frutas' },
      { en: 'vegetables', es: 'verduras' },
      { en: 'spices', es: 'especias e ingredientes' },
      { en: 'desserts', es: 'postres y dulces' },
      { en: 'bread and pastry', es: 'panadería' },
      { en: 'breakfast', es: 'desayuno' },
      { en: 'drinks', es: 'bebidas' },
      { en: 'coffee and tea', es: 'café y té' },
      { en: 'street food', es: 'comida callejera' },
      { en: 'world cuisine', es: 'cocina del mundo' },
      { en: 'cooking methods', es: 'técnicas de cocina' },
      { en: 'kitchen tools', es: 'utensilios de cocina' },
      { en: 'dairy and cheese', es: 'lácteos y quesos' },
      { en: 'grains and pasta', es: 'granos y pastas' },
      { en: 'soups and stews', es: 'sopas y guisos' },
    ],
    words: {
      en: ['mango', 'apple', 'pear', 'peach', 'plum', 'cherry', 'lemon', 'lime', 'melon', 'fig', 'carrot', 'onion', 'garlic', 'spinach', 'pepper', 'tomato', 'potato', 'basil', 'thyme', 'cumin', 'saffron', 'cinnamon', 'vanilla', 'honey', 'cocoa', 'cake', 'pie', 'tart', 'cookie', 'gelato', 'bread', 'bagel', 'pretzel', 'waffle', 'coffee', 'espresso', 'matcha', 'chai', 'juice', 'cider', 'pasta', 'ramen', 'sushi', 'taco', 'arepa', 'curry', 'cheese', 'butter', 'whisk', 'oven'],
      es: ['mango', 'manzana', 'pera', 'durazno', 'ciruela', 'cereza', 'limon', 'lima', 'melon', 'higo', 'zanahoria', 'cebolla', 'ajo', 'espinaca', 'pimiento', 'tomate', 'papa', 'albahaca', 'tomillo', 'comino', 'azafran', 'canela', 'vainilla', 'miel', 'cacao', 'torta', 'pastel', 'tarta', 'galleta', 'helado', 'pan', 'bagel', 'pretzel', 'gofre', 'cafe', 'expreso', 'matcha', 'chai', 'jugo', 'sidra', 'pasta', 'ramen', 'sushi', 'taco', 'arepa', 'curry', 'queso', 'mantequilla', 'batidor', 'horno'],
    },
  },
  {
    slug: 'art-culture',
    themes: [
      { en: 'painting', es: 'pintura' },
      { en: 'sculpture', es: 'escultura' },
      { en: 'architecture', es: 'arquitectura' },
      { en: 'photography', es: 'fotografía' },
      { en: 'literature', es: 'literatura' },
      { en: 'theater', es: 'teatro' },
      { en: 'dance', es: 'danza' },
      { en: 'ceramics', es: 'cerámica' },
      { en: 'textiles', es: 'textiles y moda' },
      { en: 'museums', es: 'museos' },
      { en: 'color theory', es: 'color y luz' },
      { en: 'crafts', es: 'artesanía' },
      { en: 'festivals', es: 'tradiciones y festivales' },
      { en: 'design', es: 'diseño' },
      { en: 'printmaking', es: 'grabado e ilustración' },
    ],
    words: {
      en: ['canvas', 'brush', 'easel', 'oil', 'pastel', 'charcoal', 'ink', 'sketch', 'mural', 'fresco', 'marble', 'bronze', 'clay', 'chisel', 'arch', 'dome', 'column', 'facade', 'shutter', 'tripod', 'film', 'frame', 'novel', 'poem', 'sonnet', 'haiku', 'fable', 'stage', 'mask', 'ballet', 'tango', 'kiln', 'glaze', 'loom', 'wool', 'linen', 'silk', 'origami', 'mosaic', 'gallery', 'ochre', 'indigo', 'sienna', 'cobalt', 'serif', 'grid', 'poster', 'etching', 'print', 'craft'],
      es: ['lienzo', 'pincel', 'caballete', 'oleo', 'pastel', 'carboncillo', 'tinta', 'boceto', 'mural', 'fresco', 'marmol', 'bronce', 'arcilla', 'cincel', 'arco', 'cupula', 'columna', 'fachada', 'obturador', 'tripode', 'pelicula', 'encuadre', 'novela', 'poema', 'soneto', 'haiku', 'fabula', 'escenario', 'mascara', 'ballet', 'tango', 'horno', 'esmalte', 'telar', 'lana', 'lino', 'seda', 'origami', 'mosaico', 'galeria', 'ocre', 'indigo', 'siena', 'cobalto', 'serifa', 'reticula', 'cartel', 'grabado', 'imprenta', 'artesania'],
    },
  },
  {
    slug: 'video-games',
    themes: [
      { en: 'classic arcade', es: 'arcade clásico' },
      { en: 'platformers', es: 'plataformas' },
      { en: 'RPG worlds', es: 'mundos RPG' },
      { en: 'puzzle games', es: 'juegos de ingenio' },
      { en: 'cozy indie games', es: 'juegos indie acogedores' },
      { en: 'racing games', es: 'juegos de carreras' },
      { en: 'consoles', es: 'consolas' },
      { en: 'controllers', es: 'controles y hardware' },
      { en: 'game items', es: 'objetos de juego' },
      { en: 'pixel art', es: 'arte pixel' },
      { en: 'boss battles', es: 'jefes finales' },
      { en: 'open worlds', es: 'mundos abiertos' },
      { en: 'soundtracks', es: 'música gamer' },
      { en: 'game mechanics', es: 'mecánicas de juego' },
      { en: 'famous characters', es: 'personajes famosos' },
    ],
    words: {
      en: ['mario', 'luigi', 'zelda', 'link', 'kirby', 'sonic', 'pikachu', 'tetris', 'pacman', 'portal', 'minecraft', 'stardew', 'hades', 'celeste', 'woodo', 'switch', 'xbox', 'gameboy', 'arcade', 'pixel', 'sprite', 'shader', 'quest', 'guild', 'potion', 'shield', 'sword', 'crown', 'coin', 'star', 'heart', 'portal', 'level', 'stage', 'boss', 'combo', 'spawn', 'save', 'patch', 'mod', 'skin', 'loot', 'mana', 'stamina', 'map', 'radar', 'drift', 'turbo', 'joystick', 'console'],
      es: ['mario', 'luigi', 'zelda', 'link', 'kirby', 'sonic', 'pikachu', 'tetris', 'pacman', 'portal', 'minecraft', 'stardew', 'hades', 'celeste', 'woodo', 'switch', 'xbox', 'gameboy', 'arcade', 'pixel', 'sprite', 'shader', 'mision', 'gremio', 'pocion', 'escudo', 'espada', 'corona', 'moneda', 'estrella', 'corazon', 'portal', 'nivel', 'fase', 'jefe', 'combo', 'respawn', 'guardar', 'parche', 'mod', 'skin', 'botin', 'mana', 'energia', 'mapa', 'radar', 'derrape', 'turbo', 'joystick', 'consola'],
    },
  },
  {
    slug: 'history-world',
    themes: [
      { en: 'ancient Egypt', es: 'el antiguo Egipto' },
      { en: 'ancient Greece', es: 'la antigua Grecia' },
      { en: 'the Roman Empire', es: 'el Imperio Romano' },
      { en: 'medieval life', es: 'la época medieval' },
      { en: 'the Renaissance', es: 'el Renacimiento' },
      { en: 'exploration', es: 'grandes exploraciones' },
      { en: 'inventions', es: 'inventos históricos' },
      { en: 'ancient Americas', es: 'culturas precolombinas' },
      { en: 'trade routes', es: 'rutas comerciales' },
      { en: 'navigation', es: 'navegación' },
      { en: 'writing history', es: 'historia de la escritura' },
      { en: 'monuments', es: 'monumentos históricos' },
      { en: 'science history', es: 'historia de la ciencia' },
      { en: 'modern history', es: 'historia moderna' },
      { en: 'royal courts', es: 'reinos y castillos' },
    ],
    words: {
      en: ['pyramid', 'pharaoh', 'sphinx', 'papyrus', 'scarab', 'agora', 'sparta', 'athens', 'oracle', 'column', 'senate', 'toga', 'chariot', 'castle', 'knight', 'shield', 'moat', 'quill', 'scroll', 'printing', 'compass', 'astrolabe', 'caravel', 'atlas', 'silk', 'spice', 'maya', 'inca', 'aztec', 'temple', 'crown', 'throne', 'treaty', 'empire', 'colony', 'harbor', 'steam', 'telegraph', 'radio', 'radar', 'archive', 'relic', 'coin', 'seal', 'banner', 'tower', 'bridge', 'canal', 'forum', 'chronicle'],
      es: ['piramide', 'faraon', 'esfinge', 'papiro', 'escarabajo', 'agora', 'esparta', 'atenas', 'oraculo', 'columna', 'senado', 'toga', 'carroza', 'castillo', 'caballero', 'escudo', 'foso', 'pluma', 'pergamino', 'imprenta', 'brujula', 'astrolabio', 'carabela', 'atlas', 'seda', 'especia', 'maya', 'inca', 'azteca', 'templo', 'corona', 'trono', 'tratado', 'imperio', 'colonia', 'puerto', 'vapor', 'telegrafo', 'radio', 'radar', 'archivo', 'reliquia', 'moneda', 'sello', 'estandarte', 'torre', 'puente', 'canal', 'foro', 'cronica'],
    },
  },
  {
    slug: 'travel-places',
    themes: [
      { en: 'national parks', es: 'parques nacionales' },
      { en: 'beaches', es: 'playas y costas' },
      { en: 'airports', es: 'aeropuertos' },
      { en: 'train journeys', es: 'viajes en tren' },
      { en: 'camping', es: 'campamentos' },
      { en: 'landmarks', es: 'monumentos famosos' },
      { en: 'hotels', es: 'hoteles y posadas' },
      { en: 'road trips', es: 'viajes por carretera' },
      { en: 'mountain cabins', es: 'cabañas de montaña' },
      { en: 'historic towns', es: 'pueblos históricos' },
      { en: 'markets', es: 'mercados locales' },
      { en: 'UNESCO sites', es: 'sitios UNESCO' },
      { en: 'packing essentials', es: 'equipaje' },
      { en: 'hiking trails', es: 'senderos' },
      { en: 'bridges and towers', es: 'puentes y torres' },
    ],
    words: {
      en: ['passport', 'ticket', 'luggage', 'backpack', 'compass', 'map', 'lantern', 'tent', 'hammock', 'cabin', 'lodge', 'hostel', 'hotel', 'trail', 'summit', 'valley', 'canyon', 'geyser', 'lagoon', 'reef', 'harbor', 'ferry', 'train', 'sleeper', 'tram', 'metro', 'taxi', 'bicycle', 'bridge', 'tower', 'plaza', 'fountain', 'market', 'bazaar', 'cafe', 'bakery', 'camera', 'postcard', 'souvenir', 'stamp', 'visa', 'customs', 'gate', 'runway', 'anchor', 'pier', 'lighthouse', 'dune', 'fjord', 'meadow'],
      es: ['pasaporte', 'boleto', 'maleta', 'mochila', 'brujula', 'mapa', 'linterna', 'carpa', 'hamaca', 'cabana', 'posada', 'hostal', 'hotel', 'sendero', 'cumbre', 'valle', 'canon', 'geiser', 'laguna', 'arrecife', 'puerto', 'ferry', 'tren', 'vagon', 'tranvia', 'metro', 'taxi', 'bicicleta', 'puente', 'torre', 'plaza', 'fuente', 'mercado', 'bazar', 'cafe', 'panaderia', 'camara', 'postal', 'recuerdo', 'sello', 'visa', 'aduana', 'puerta', 'pista', 'ancla', 'muelle', 'faro', 'duna', 'fiordo', 'pradera'],
    },
  },
  {
    slug: 'pop-culture-lifestyle',
    themes: [
      { en: 'everyday habits', es: 'hábitos cotidianos' },
      { en: 'cozy evenings', es: 'tardes acogedoras' },
      { en: 'fashion', es: 'moda y estilo' },
      { en: 'hobbies', es: 'pasatiempos' },
      { en: 'toys', es: 'juguetes' },
      { en: 'celebrations', es: 'celebraciones' },
      { en: 'home decor', es: 'decoración del hogar' },
      { en: 'coffee shops', es: 'cafeterías' },
      { en: 'social media', es: 'redes sociales' },
      { en: 'journals and planners', es: 'cuadernos y agenda' },
      { en: 'seasonal traditions', es: 'tradiciones de estación' },
      { en: 'weekend trips', es: 'escapadas de fin de semana' },
      { en: 'board games', es: 'juegos de mesa' },
      { en: 'gifts', es: 'regalos' },
      { en: 'morning routines', es: 'rutinas de mañana' },
    ],
    words: {
      en: ['mug', 'blanket', 'candle', 'pillow', 'scarf', 'sweater', 'boots', 'jacket', 'glasses', 'watch', 'diary', 'journal', 'sticker', 'stamp', 'pen', 'marker', 'puzzle', 'dice', 'chess', 'cards', 'lego', 'yo-yo', 'kite', 'marbles', 'plant', 'vase', 'lamp', 'rug', 'curtain', 'shelf', 'sofa', 'teapot', 'kettle', 'toast', 'playlist', 'podcast', 'meme', 'emoji', 'selfie', 'reel', 'trend', 'vintage', 'denim', 'linen', 'ribbon', 'balloon', 'confetti', 'gift', 'picnic', 'bicycle'],
      es: ['taza', 'manta', 'vela', 'almohada', 'bufanda', 'sueter', 'botas', 'chaqueta', 'gafas', 'reloj', 'diario', 'cuaderno', 'sticker', 'sello', 'lapiz', 'marcador', 'rompecabezas', 'dado', 'ajedrez', 'cartas', 'lego', 'yoyo', 'cometa', 'canicas', 'planta', 'florero', 'lampara', 'tapete', 'cortina', 'repisa', 'sofa', 'tetera', 'hervidor', 'tostada', 'playlist', 'podcast', 'meme', 'emoji', 'selfie', 'reel', 'moda', 'vintage', 'denim', 'lino', 'cinta', 'globo', 'confeti', 'regalo', 'picnic', 'bicicleta'],
    },
  },
  {
    slug: 'mathematics-logic',
    themes: [
      { en: 'geometry', es: 'geometría' },
      { en: 'numbers', es: 'números' },
      { en: 'patterns', es: 'patrones' },
      { en: 'symmetry', es: 'simetría' },
      { en: 'probability', es: 'probabilidad' },
      { en: 'puzzles', es: 'acertijos' },
      { en: 'logic', es: 'lógica' },
      { en: 'measurement', es: 'medición' },
      { en: 'sequences', es: 'secuencias' },
      { en: 'time', es: 'el tiempo' },
      { en: 'space and angles', es: 'ángulos y formas' },
      { en: 'graphs', es: 'gráficos' },
      { en: 'fractions', es: 'fracciones' },
      { en: 'games of chance', es: 'juegos de azar' },
      { en: 'algebra', es: 'álgebra' },
    ],
    words: {
      en: ['circle', 'square', 'triangle', 'cube', 'sphere', 'cone', 'prism', 'helix', 'spiral', 'grid', 'matrix', 'vector', 'angle', 'radius', 'chord', 'tangent', 'zero', 'prime', 'ratio', 'mean', 'median', 'mode', 'graph', 'chart', 'axis', 'curve', 'slope', 'limit', 'proof', 'axiom', 'lemma', 'paradox', 'riddle', 'maze', 'sudoku', 'cipher', 'logic', 'binary', 'octal', 'hex', 'dice', 'coin', 'odds', 'chance', 'clock', 'meter', 'liter', 'gram', 'scale', 'ruler'],
      es: ['circulo', 'cuadrado', 'triangulo', 'cubo', 'esfera', 'cono', 'prisma', 'helice', 'espiral', 'malla', 'matriz', 'vector', 'angulo', 'radio', 'cuerda', 'tangente', 'cero', 'primo', 'razon', 'media', 'mediana', 'moda', 'grafico', 'diagrama', 'eje', 'curva', 'pendiente', 'limite', 'prueba', 'axioma', 'lema', 'paradoja', 'acertijo', 'laberinto', 'sudoku', 'cifra', 'logica', 'binario', 'octal', 'hex', 'dado', 'moneda', 'azar', 'suerte', 'reloj', 'metro', 'litro', 'gramo', 'escala', 'regla'],
    },
  },
  {
    slug: 'business-economics',
    themes: [
      { en: 'international brands', es: 'marcas internacionales' },
      { en: 'startups', es: 'emprendimiento' },
      { en: 'markets', es: 'mercados' },
      { en: 'money and banking', es: 'dinero y banca' },
      { en: 'marketing', es: 'marketing' },
      { en: 'retail', es: 'tiendas y comercio' },
      { en: 'shipping', es: 'logística' },
      { en: 'products', es: 'productos' },
      { en: 'offices', es: 'oficinas' },
      { en: 'finance', es: 'finanzas' },
      { en: 'negotiation', es: 'negociación' },
      { en: 'design thinking', es: 'diseño de producto' },
      { en: 'sustainability', es: 'sostenibilidad' },
      { en: 'global trade', es: 'comercio global' },
      { en: 'tech companies', es: 'empresas tecnológicas' },
    ],
    words: {
      en: ['ikea', 'lego', 'sony', 'nike', 'adidas', 'puma', 'apple', 'google', 'amazon', 'tesla', 'toyota', 'honda', 'bmw', 'audi', 'volvo', 'zara', 'uniqlo', 'spotify', 'netflix', 'airbnb', 'stripe', 'slack', 'figma', 'adobe', 'canon', 'nikon', 'brand', 'logo', 'slogan', 'store', 'market', 'bank', 'coin', 'cash', 'bond', 'stock', 'profit', 'margin', 'budget', 'invoice', 'tax', 'trade', 'export', 'import', 'cargo', 'patent', 'pitch', 'team', 'goal', 'value'],
      es: ['ikea', 'lego', 'sony', 'nike', 'adidas', 'puma', 'apple', 'google', 'amazon', 'tesla', 'toyota', 'honda', 'bmw', 'audi', 'volvo', 'zara', 'uniqlo', 'spotify', 'netflix', 'airbnb', 'stripe', 'slack', 'figma', 'adobe', 'canon', 'nikon', 'marca', 'logo', 'eslogan', 'tienda', 'mercado', 'banco', 'moneda', 'efectivo', 'bono', 'accion', 'ganancia', 'margen', 'presupuesto', 'factura', 'impuesto', 'comercio', 'exportar', 'importar', 'carga', 'patente', 'pitch', 'equipo', 'meta', 'valor'],
    },
  },
  {
    slug: 'language-words',
    themes: [
      { en: 'world languages', es: 'idiomas del mundo' },
      { en: 'short words', es: 'palabras cortas' },
      { en: 'nature words', es: 'palabras de naturaleza' },
      { en: 'music words', es: 'palabras musicales' },
      { en: 'literary terms', es: 'términos literarios' },
      { en: 'writing tools', es: 'herramientas de escritura' },
      { en: 'alphabets', es: 'alfabetos' },
      { en: 'poetry', es: 'poesía' },
      { en: 'synonyms', es: 'sinónimos' },
      { en: 'origins', es: 'origen de palabras' },
      { en: 'sounds', es: 'sonidos y onomatopeyas' },
      { en: 'books', es: 'libros' },
      { en: 'travel phrases', es: 'palabras de viaje' },
      { en: 'feelings', es: 'emociones' },
      { en: 'rare words', es: 'palabras poco comunes' },
    ],
    words: {
      en: ['spanish', 'english', 'french', 'german', 'italian', 'latin', 'greek', 'arabic', 'hindi', 'korean', 'swahili', 'polish', 'dutch', 'finnish', 'word', 'noun', 'verb', 'rhyme', 'verse', 'stanza', 'metaphor', 'simile', 'haiku', 'sonnet', 'accent', 'syllable', 'vowel', 'prefix', 'suffix', 'idiom', 'proverb', 'story', 'novel', 'essay', 'diary', 'atlas', 'ink', 'quill', 'paper', 'page', 'book', 'cover', 'spine', 'chapter', 'title', 'quote', 'echo', 'whisper', 'murmur', 'breeze'],
      es: ['espanol', 'ingles', 'frances', 'aleman', 'italiano', 'latin', 'griego', 'arabe', 'hindi', 'coreano', 'suajili', 'polaco', 'holandes', 'fines', 'palabra', 'nombre', 'verbo', 'rima', 'verso', 'estrofa', 'metafora', 'simil', 'haiku', 'soneto', 'acento', 'silaba', 'vocal', 'prefijo', 'sufijo', 'modismo', 'refran', 'cuento', 'novela', 'ensayo', 'diario', 'atlas', 'tinta', 'pluma', 'papel', 'pagina', 'libro', 'portada', 'lomo', 'capitulo', 'titulo', 'cita', 'eco', 'susurro', 'murmullo', 'brisa'],
    },
  },
  {
    slug: 'mythology-folklore',
    themes: [
      { en: 'Greek myths', es: 'mitología griega' },
      { en: 'Norse myths', es: 'mitología nórdica' },
      { en: 'Egyptian myths', es: 'mitología egipcia' },
      { en: 'Japanese folklore', es: 'folclore japonés' },
      { en: 'Latin legends', es: 'leyendas latinoamericanas' },
      { en: 'legendary creatures', es: 'criaturas legendarias' },
      { en: 'magical objects', es: 'objetos mágicos' },
      { en: 'heroes', es: 'héroes míticos' },
      { en: 'forest spirits', es: 'espíritus del bosque' },
      { en: 'sea monsters', es: 'monstruos marinos' },
      { en: 'sky gods', es: 'dioses del cielo' },
      { en: 'underworld', es: 'el inframundo' },
      { en: 'dragons', es: 'dragones' },
      { en: 'fairies and elves', es: 'hadas y duendes' },
      { en: 'enchanted places', es: 'lugares encantados' },
    ],
    words: {
      en: ['zeus', 'hera', 'athena', 'apollo', 'hermes', 'hades', 'odin', 'thor', 'loki', 'freya', 'ra', 'anubis', 'isis', 'osiris', 'dragon', 'phoenix', 'griffin', 'hydra', 'kraken', 'siren', 'mermaid', 'centaur', 'unicorn', 'pegasus', 'cyclops', 'medusa', 'sphinx', 'fairy', 'elf', 'goblin', 'troll', 'gnome', 'sprite', 'kappa', 'tengu', 'kitsune', 'wand', 'ring', 'cloak', 'sword', 'shield', 'potion', 'oracle', 'ruin', 'olympus', 'valhalla', 'avalon', 'atlantis', 'totem', 'amulet'],
      es: ['zeus', 'hera', 'atenea', 'apolo', 'hermes', 'hades', 'odin', 'thor', 'loki', 'freya', 'ra', 'anubis', 'isis', 'osiris', 'dragon', 'fenix', 'grifo', 'hidra', 'kraken', 'sirena', 'triton', 'centauro', 'unicornio', 'pegaso', 'ciclope', 'medusa', 'esfinge', 'hada', 'elfo', 'duende', 'trol', 'gnomo', 'espiritu', 'kappa', 'tengu', 'kitsune', 'varita', 'anillo', 'capa', 'espada', 'escudo', 'pocion', 'oraculo', 'ruina', 'olimpo', 'valhalla', 'avalon', 'atlantida', 'totem', 'amuleto'],
    },
  },
];

// 20 natural, playful Oddly-style prompt templates per theme
// 15 themes × 20 templates = 300 bilingual prompts per category
const PROMPT_TEMPLATES = [
  { en: (t) => `Something your grandparents would still recognize from ${t}.`, es: (t) => `Algo de ${t} que hasta tus abuelos reconocerían.` },
  { en: (t) => `One thing you’d spot in the first 5 seconds of ${t}.`, es: (t) => `Algo que verías en los primeros 5 segundos de ${t}.` },
  { en: (t) => `Something tiny that quietly makes ${t} work.`, es: (t) => `Algo pequeño que hace posible ${t}.` },
  { en: (t) => `A trend or staple from ${t} that refuses to disappear.`, es: (t) => `Un clásico de ${t} que nunca pasa de moda.` },
  { en: (t) => `Something you’d pack for a weekend all about ${t}.`, es: (t) => `Algo que empacarías para un fin de semana de ${t}.` },
  { en: (t) => `A detail from ${t} people love to argue about.`, es: (t) => `Un detalle de ${t} sobre el que todos opinan distinto.` },
  { en: (t) => `Something from ${t} that belongs in a museum.`, es: (t) => `Algo de ${t} que debería estar en un museo.` },
  { en: (t) => `A word someone new to ${t} hears on day one.`, es: (t) => `Una palabra que oyes el primer día al descubrir ${t}.` },
  { en: (t) => `Something colorful or bold you picture in ${t}.`, es: (t) => `Algo colorido o llamativo que imaginas en ${t}.` },
  { en: (t) => `A guilty pleasure or crowd favorite inside ${t}.`, es: (t) => `Un favorito indiscutible dentro de ${t}.` },
  { en: (t) => `Something from ${t} that feels unmistakably nostalgic.`, es: (t) => `Algo de ${t} que te da nostalgia al instante.` },
  { en: (t) => `One thing you’d miss most if ${t} vanished tomorrow.`, es: (t) => `Lo que más extrañarías si ${t} desapareciera mañana.` },
  { en: (t) => `A modern upgrade that completely changed ${t}.`, es: (t) => `Un invento moderno que cambió por completo ${t}.` },
  { en: (t) => `Something surprisingly loud or vivid in ${t}.`, es: (t) => `Algo sorprendentemente intenso o llamativo en ${t}.` },
  { en: (t) => `A word you’d use to describe ${t} to an alien.`, es: (t) => `Una palabra para explicarle ${t} a un extraterrestre.` },
  { en: (t) => `Something rare in ${t} that fans brag about finding.`, es: (t) => `Algo raro en ${t} que todos presumen encontrar.` },
  { en: (t) => `A place, object, or clue you’d hide in a box about ${t}.`, es: (t) => `Una pista que guardarías en una caja sobre ${t}.` },
  { en: (t) => `Something you’d definitely photograph when exploring ${t}.`, es: (t) => `Algo que seguro fotografiarías explorando ${t}.` },
  { en: (t) => `The first emblem or icon people draw for ${t}.`, es: (t) => `El primer símbolo que la gente dibuja para ${t}.` },
  { en: (t) => `Something unexpected you might bump into inside ${t}.`, es: (t) => `Algo inesperado que podrías encontrar en ${t}.` },
];

const ARCHETYPES = [
  'everyday_associations',
  'general_knowledge',
  'unexpected_connections',
  'nature_science',
  'cultural_knowledge',
  'creative_thinking',
  'specific_constraints',
  'pop_culture',
];

const privateValidation = {};
let totalQuestions = 0;

for (const cat of CATEGORY_DEFS) {
  const publicQuestions = [];
  let idx = 0;

  for (const theme of cat.themes) {
    for (const tpl of PROMPT_TEMPLATES) {
      idx += 1;
      const id = `q-${cat.slug}-${String(idx).padStart(3, '0')}`;
      publicQuestions.push({
        id,
        categorySlug: cat.slug,
        archetype: ARCHETYPES[idx % ARCHETYPES.length],
        prompt: {
          en: tpl.en(theme.en),
          es: tpl.es(theme.es),
        },
        timeLimitSec: 25,
      });

      // Private accepted-concept dictionary (NEVER shipped inside public bundle)
      const enMap = {};
      const esMap = {};
      cat.words.en.forEach((w, wi) => {
        enMap[w] = `${cat.slug}:${wi}`;
      });
      cat.words.es.forEach((w, wi) => {
        esMap[w] = `${cat.slug}:${wi}`;
      });
      privateValidation[id] = { en: enMap, es: esMap };
      totalQuestions += 1;
    }
  }

  // Public category prompt file (NO answer keys!)
  fs.writeFileSync(
    path.join(PUBLIC_BANK_DIR, `${cat.slug}.json`),
    JSON.stringify({ categorySlug: cat.slug, count: publicQuestions.length, questions: publicQuestions })
  );
}

// Gitignored private validation file for Supabase seeding
fs.writeFileSync(
  path.join(PRIVATE_DIR, 'validation-bank.json'),
  JSON.stringify({ totalQuestions, generatedAt: new Date().toISOString(), rules: privateValidation })
);

console.log(`Generated ${CATEGORY_DEFS.length} categories × 300 questions = ${totalQuestions} bilingual pairs (${totalQuestions * 2} localized prompts).`);
console.log(`Public prompts written to: public/data/questions/*.json`);
console.log(`Private validation rules written to: private-editorial/validation-bank.json (gitignored)`);
