import type { ChallengeDetail, PublicQuestion } from '../types/game';

export function getTodayUtcDate(): string {
  return new Date().toISOString().slice(0, 10);
}

export function getUtcDayBounds(dateStr: string): { opensAt: string; closesAt: string } {
  return {
    opensAt: `${dateStr}T00:00:00.000Z`,
    closesAt: `${dateStr}T23:59:59.999Z`,
  };
}

const DAILY_GENERAL_QUESTIONS: PublicQuestion[] = [
  {
    id: 'q-dg-01',
    position: 1,
    categorySlug: 'animals-nature',
    subcategorySlug: 'natural-phenomena',
    archetype: 'everyday_associations',
    prompt: {
      en: 'Name something that gives off light without electricity.',
      es: 'Nombra algo que emita luz sin electricidad.',
    },
    timeLimitSec: 25,
  },
  {
    id: 'q-dg-02',
    position: 2,
    categorySlug: 'business-economics',
    subcategorySlug: 'international-brands',
    archetype: 'general_knowledge',
    prompt: {
      en: 'Name an international brand originally founded in Europe.',
      es: 'Nombra una marca internacional fundada en Europa.',
    },
    timeLimitSec: 25,
  },
  {
    id: 'q-dg-03',
    position: 3,
    categorySlug: 'food-drink',
    subcategorySlug: 'desserts-sweets',
    archetype: 'cultural_knowledge',
    prompt: {
      en: 'Name a country famous for its chocolate.',
      es: 'Nombra un país famoso por su chocolate.',
    },
    timeLimitSec: 25,
  },
  {
    id: 'q-dg-04',
    position: 4,
    categorySlug: 'animals-nature',
    subcategorySlug: 'mammals',
    archetype: 'specific_constraints',
    prompt: {
      en: 'Name an animal that can fly but is not a bird.',
      es: 'Nombra un animal que pueda volar y no sea un ave.',
    },
    timeLimitSec: 25,
  },
  {
    id: 'q-dg-05',
    position: 5,
    categorySlug: 'music',
    subcategorySlug: 'instruments',
    archetype: 'creative_thinking',
    prompt: {
      en: 'Name a musical instrument that can fit in a backpack.',
      es: 'Nombra un instrumento musical que quepa en una mochila.',
    },
    timeLimitSec: 25,
  },
  {
    id: 'q-dg-06',
    position: 6,
    categorySlug: 'geography',
    subcategorySlug: 'rivers-lakes',
    archetype: 'unexpected_connections',
    prompt: {
      en: 'Name something associated with both winter and summer.',
      es: 'Nombra algo asociado tanto con el invierno como con el verano.',
    },
    timeLimitSec: 25,
  },
  {
    id: 'q-dg-07',
    position: 7,
    categorySlug: 'movies-tv',
    subcategorySlug: 'animation',
    archetype: 'pop_culture',
    prompt: {
      en: 'Name a fictional character known by a single name.',
      es: 'Nombra un personaje ficticio conocido por un solo nombre.',
    },
    timeLimitSec: 25,
  },
  {
    id: 'q-dg-08',
    position: 8,
    categorySlug: 'animals-nature',
    subcategorySlug: 'trees',
    archetype: 'nature_science',
    prompt: {
      en: 'Name a tree known for its fruit or edible seed.',
      es: 'Nombra un árbol conocido por su fruto o semilla comestible.',
    },
    timeLimitSec: 25,
  },
  {
    id: 'q-dg-09',
    position: 9,
    categorySlug: 'science-technology',
    subcategorySlug: 'space-astronomy',
    archetype: 'nature_science',
    prompt: {
      en: 'Name something found in our solar system.',
      es: 'Nombra algo que exista en nuestro sistema solar.',
    },
    timeLimitSec: 25,
  },
  {
    id: 'q-dg-10',
    position: 10,
    categorySlug: 'mythology-folklore',
    subcategorySlug: 'legendary-creatures',
    archetype: 'creative_thinking',
    prompt: {
      en: 'Name something you would never want to lose.',
      es: 'Nombra algo que nunca querrías perder.',
    },
    timeLimitSec: 25,
  },
];

const TREES_QUESTIONS: PublicQuestion[] = [
  'tree-01',
  'tree-02',
  'tree-03',
  'tree-04',
  'tree-05',
  'tree-06',
  'tree-07',
  'tree-08',
  'tree-09',
  'tree-10',
].map((id, i) => {
  const prompts: Array<{ en: string; es: string }> = [
    { en: 'Name a tree that grows very tall.', es: 'Nombra un árbol que crezca muy alto.' },
    { en: 'Name a tree whose leaves change color in autumn.', es: 'Nombra un árbol cuyas hojas cambien de color en otoño.' },
    { en: 'Name a tropical tree.', es: 'Nombra un árbol tropical.' },
    { en: 'Name a country famous for its forests.', es: 'Nombra un país famoso por sus bosques.' },
    { en: 'Name a tree that produces a citrus fruit.', es: 'Nombra un árbol que produzca un cítrico.' },
    { en: 'Name a tree known for living centuries.', es: 'Nombra un árbol famoso por vivir siglos.' },
    { en: 'Name something made from trees.', es: 'Nombra algo fabricado con madera o árboles.' },
    { en: 'Name an animal that nests or lives in trees.', es: 'Nombra un animal que viva en los árboles.' },
    { en: 'Name a tree with fragrant blossoms.', es: 'Nombra un árbol con flores aromáticas.' },
    { en: 'Name a word linked to a forest canopy.', es: 'Nombra una palabra asociada al dosel del bosque.' },
  ];
  return {
    id,
    position: i + 1,
    categorySlug: 'animals-nature',
    subcategorySlug: 'trees',
    archetype: i % 2 === 0 ? 'nature_science' : 'everyday_associations',
    prompt: prompts[i],
    timeLimitSec: 25,
  };
});

const MUSIC_90S_QUESTIONS: PublicQuestion[] = [
  { en: 'Name a music genre popular in the 1990s.', es: 'Nombra un género musical popular en los años 90.' },
  { en: 'Name a 90s solo artist known by one name.', es: 'Nombra un artista de los 90 conocido por un solo nombre.' },
  { en: 'Name an instrument heard in grunge rock.', es: 'Nombra un instrumento típico del grunge.' },
  { en: 'Name a city famous for 90s music scenes.', es: 'Nombra una ciudad famosa por su escena musical de los 90.' },
  { en: 'Name a format used to buy music in the 90s.', es: 'Nombra un formato para comprar música en los 90.' },
  { en: 'Name a Latin artist who thrived in the 90s.', es: 'Nombra un artista latino destacado en los 90.' },
  { en: 'Name an object from a classic 90s concert.', es: 'Nombra un objeto típico de un concierto de los 90.' },
  { en: 'Name a dance style associated with the 90s.', es: 'Nombra un estilo de baile asociado a los 90.' },
  { en: 'Name a band known by one word.', es: 'Nombra una banda conocida por una sola palabra.' },
  { en: 'Name a feeling captured in 90s pop songs.', es: 'Nombra una emoción frecuente en el pop de los 90.' },
].map((prompt, i) => ({
  id: `q-m90-${i + 1}`,
  position: i + 1,
  categorySlug: 'music',
  subcategorySlug: 'decades-eras',
  archetype: i % 3 === 0 ? 'pop_culture' : 'cultural_knowledge',
  prompt,
  timeLimitSec: 25,
}));

const OCEAN_QUESTIONS: PublicQuestion[] = [
  { en: 'Name a creature that lives in the deep ocean.', es: 'Nombra una criatura que viva en las profundidades del océano.' },
  { en: 'Name an ocean or sea.', es: 'Nombra un océano o un mar.' },
  { en: 'Name a marine mammal.', es: 'Nombra un mamífero marino.' },
  { en: 'Name a color seen in a coral reef.', es: 'Nombra un color presente en un arrecife de coral.' },
  { en: 'Name a shell-bearing sea creature.', es: 'Nombra una criatura marina con concha o caparazón.' },
  { en: 'Name something that drifts with ocean currents.', es: 'Nombra algo que flote con las corrientes marinas.' },
  { en: 'Name a seabird that hunts over water.', es: 'Nombra un ave marina que pesque en el mar.' },
  { en: 'Name a dangerous marine animal.', es: 'Nombra un animal marino peligroso.' },
  { en: 'Name a coastal feature formed by waves.', es: 'Nombra una forma costera creada por las olas.' },
  { en: 'Name a sound you associate with the ocean.', es: 'Nombra un sonido que asocies con el océano.' },
].map((prompt, i) => ({
  id: `q-oc-${i + 1}`,
  position: i + 1,
  categorySlug: 'animals-nature',
  subcategorySlug: 'ocean-animals',
  archetype: i % 2 === 0 ? 'nature_science' : 'everyday_associations',
  prompt,
  timeLimitSec: 25,
}));

const PARKS_QUESTIONS: PublicQuestion[] = [
  { en: 'Name a country with iconic national parks.', es: 'Nombra un país con parques nacionales icónicos.' },
  { en: 'Name something you pack for a day hike.', es: 'Nombra algo que empacas para una caminata.' },
  { en: 'Name a landform found in national parks.', es: 'Nombra una formación natural de un parque nacional.' },
  { en: 'Name a wild animal spotted in mountain parks.', es: 'Nombra un animal salvaje de parques de montaña.' },
  { en: 'Name a type of shelter used while camping.', es: 'Nombra un refugio usado para acampar.' },
  { en: 'Name a continent with vast wilderness reserves.', es: 'Nombra un continente con grandes reservas naturales.' },
  { en: 'Name a weather hazard on a mountain trail.', es: 'Nombra un peligro climático en la montaña.' },
  { en: 'Name a park feature formed by volcanic activity.', es: 'Nombra un rasgo formado por actividad volcánica.' },
  { en: 'Name something that smells unmistakable in a forest.', es: 'Nombra algo con aroma inconfundible en el bosque.' },
  { en: 'Name an essential trail sign or marker.', es: 'Nombra una señal o marca esencial en un sendero.' },
].map((prompt, i) => ({
  id: `q-np-${i + 1}`,
  position: i + 1,
  categorySlug: 'travel-places',
  subcategorySlug: 'national-parks',
  archetype: i % 2 === 0 ? 'general_knowledge' : 'everyday_associations',
  prompt,
  timeLimitSec: 25,
}));

export function getDemoChallenges(): ChallengeDetail[] {
  const today = getTodayUtcDate();
  const bounds = getUtcDayBounds(today);

  return [
    {
      id: 'ch-daily-general',
      instanceId: `daily-general-${today}`,
      slug: 'daily-general',
      type: 'daily_general',
      editionDate: today,
      title: { en: 'Daily General', es: 'Diario General' },
      description: {
        en: '10 eclectic questions shared by everyone today.',
        es: '10 preguntas eclécticas compartidas hoy por todos.',
      },
      status: 'open',
      ...bounds,
      questionCount: 10,
      playerCount: 142,
      questions: DAILY_GENERAL_QUESTIONS,
    },
    {
      id: 'ch-daily-trees',
      instanceId: `daily-trees-${today}`,
      slug: 'daily-trees',
      type: 'daily_subcategory',
      categorySlug: 'animals-nature',
      subcategorySlug: 'trees',
      editionDate: today,
      title: { en: 'Daily: Trees', es: 'Diario: Árboles' },
      description: {
        en: 'Species, forests, leaves, and ancient giants.',
        es: 'Especies, bosques, hojas y gigantes milenarios.',
      },
      status: 'open',
      ...bounds,
      questionCount: 10,
      playerCount: 48,
      questions: TREES_QUESTIONS,
    },
    {
      id: 'ch-explore-90s-music',
      instanceId: 'explore-90s-music',
      slug: '90s-music',
      type: 'explore',
      categorySlug: 'music',
      subcategorySlug: 'decades-eras',
      editionDate: null,
      title: { en: '90s Music', es: 'Música de los 90' },
      description: {
        en: 'Grunge, pop icons, CDs, and unforgettable anthems.',
        es: 'Grunge, íconos pop, CDs e himnos inolvidables.',
      },
      status: 'open',
      opensAt: '2026-01-01T00:00:00.000Z',
      closesAt: '2027-12-31T23:59:59.999Z',
      questionCount: 10,
      playerCount: 89,
      questions: MUSIC_90S_QUESTIONS,
    },
    {
      id: 'ch-explore-ocean',
      instanceId: 'explore-ocean-animals',
      slug: 'ocean-animals',
      type: 'explore',
      categorySlug: 'animals-nature',
      subcategorySlug: 'ocean-animals',
      editionDate: null,
      title: { en: 'Ocean Animals', es: 'Animales marinos' },
      description: {
        en: 'From coral reefs to the deepest trenches.',
        es: 'Desde arrecifes de coral hasta fosas abisales.',
      },
      status: 'open',
      opensAt: '2026-01-01T00:00:00.000Z',
      closesAt: '2027-12-31T23:59:59.999Z',
      questionCount: 10,
      playerCount: 64,
      questions: OCEAN_QUESTIONS,
    },
    {
      id: 'ch-explore-parks',
      instanceId: 'explore-national-parks',
      slug: 'national-parks',
      type: 'explore',
      categorySlug: 'travel-places',
      subcategorySlug: 'national-parks',
      editionDate: null,
      title: { en: 'National Parks Around the World', es: 'Parques nacionales del mundo' },
      description: {
        en: 'Wilderness peaks, canyons, trails, and habitats.',
        es: 'Cumbres salvajes, cañones, senderos y hábitats.',
      },
      status: 'open',
      opensAt: '2026-01-01T00:00:00.000Z',
      closesAt: '2027-12-31T23:59:59.999Z',
      questionCount: 10,
      playerCount: 53,
      questions: PARKS_QUESTIONS,
    },
  ];
}
