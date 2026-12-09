export interface BookItem {
  id: string;
  title: string;
  subtitle: string;
  authorName: string;
  genre: string;
  imprint: string;
  year: number;
  pages: number;
  isbn: string;
  format: string;
  price: string;
  coverUrl: string;
  synopsis: string;
  excerpt: string;
}

export interface AuthorItem {
  id: string;
  name: string;
  role: string;
  city: string;
  portraitUrl: string;
  portraitAlt: string;
  bio: string;
  notableNote: string;
  featuredTitle: string;
}

export interface EditorialPillar {
  index: string;
  title: string;
  description: string;
  imprint: string;
}

export interface ResourceDocument {
  id: string;
  title: string;
  kicker: string;
  paragraphs: string[];
  details: { label: string; value: string }[];
}

export interface TeamMemberItem {
  id: string;
  name: string;
  role: string;
  email: string;
  portraitUrl?: string;
  bio: string;
  featuredBookIds: string[];
  featuredAuthorIds: string[];
}

export interface HouseValueItem {
  index: string;
  title: string;
  summary: string;
}

export interface ScreenProjectItem {
  id: string;
  bookId: string;
  title: string;
  format: 'Limited Series' | 'Feature Documentary' | 'Feature Film';
  stage: string;
  logline: string;
  producerCredit: string;
}

export interface BookFairItem {
  city: string;
  event: string;
  season: string;
  stand: string;
}

export const HERO_IMAGE_URL = '/src/assets/images/hero_zenvora_studio_1796216746685.jpg';

// Shuffled catalog featuring exact book cover editions curated for Mirexa Group
export const BOOKS_CATALOG: BookItem[] = [
  {
    id: 'endurance',
    title: 'Endurance',
    subtitle: 'Shackleton’s Incredible Voyage',
    authorName: 'Alfred Lansing',
    genre: 'Polar Exploration',
    imprint: 'Mirexa Fieldnotes',
    year: 2025,
    pages: 357,
    isbn: '978-1-964821-01-6',
    format: 'Archival Hardcover',
    price: '$29.00',
    coverUrl: '/src/assets/books/book_21.webp',
    synopsis:
      'A gripping narrative reconstruction of Ernest Shackleton’s 1914 trans-Antarctic expedition, drawn from shipboard diaries and crew interviews chronicling survival across drifting pack ice.',
    excerpt:
      'The order to abandon ship was given without ceremony at five in the afternoon; by dusk, twenty-eight men stood on unstable floes watching their wooden hull surrender to the Weddell Sea.',
  },
  {
    id: 'trust-fall',
    title: 'Trust Fall',
    subtitle: 'A Contemporary Story of Second Chances',
    authorName: 'Lynn Painter',
    genre: 'Contemporary Fiction',
    imprint: 'Mirexa Literary',
    year: 2026,
    pages: 320,
    isbn: '978-1-964821-02-3',
    format: 'French-Flap Paperback',
    price: '$22.00',
    coverUrl: '/src/assets/books/book_05.webp',
    synopsis:
      'Witty, sharply observed fiction exploring ambition, family expectations, and the quiet courage required to let go of curated plans.',
    excerpt:
      'Nobody tells you that starting over rarely arrives with dramatic music; more often it begins on a Tuesday morning with lukewarm coffee and an unanswered message.',
  },
  {
    id: 'salt-world-history',
    title: 'Salt: A World History',
    subtitle: 'The Essential Mineral That Shaped Trade',
    authorName: 'Mark Kurlansky',
    genre: 'Cultural History',
    imprint: 'Mirexa Press',
    year: 2025,
    pages: 484,
    isbn: '978-1-964821-03-0',
    format: 'Clothbound Edition',
    price: '$32.00',
    coverUrl: '/src/assets/books/book_09.webp',
    synopsis:
      'From ancient Chinese brine wells to Atlantic maritime routes, Mark Kurlansky traces how a single crystalline staple built empires, sparked revolutions, and preserved human civilization.',
    excerpt:
      'Long before currency circulated reliably across borders, cakes of evaporated sea salt measured both wages and loyalty.',
  },
  {
    id: 'then-she-was-gone',
    title: 'Then She Was Gone',
    subtitle: 'A Psychological Mystery of Memory',
    authorName: 'Lisa Jewell',
    genre: 'Literary Suspense',
    imprint: 'Mirexa Literary',
    year: 2025,
    pages: 368,
    isbn: '978-1-964821-04-7',
    format: 'Hardcover',
    price: '$27.00',
    coverUrl: '/src/assets/books/book_11.webp',
    synopsis:
      'Ten years after a sudden disappearance fractures a quiet London neighborhood, an unexpected encounter unravels a tightly guarded family secret.',
    excerpt:
      'Time does not heal an unanswered question; it merely teaches the household which cupboards never to open.',
  },
  {
    id: 'human-edge-ai-age',
    title: 'Human Edge in the AI Age',
    subtitle: 'Judgment, Craft, and Leadership',
    authorName: 'Nitin Seth',
    genre: 'Technology & Culture',
    imprint: 'Mirexa Monographs',
    year: 2026,
    pages: 392,
    isbn: '978-1-964821-05-4',
    format: 'Smyth-Sewn Hardcover',
    price: '$34.00',
    coverUrl: '/src/assets/books/book_17.webp',
    synopsis:
      'An analytical framework for creative thinkers and executives navigating algorithmic acceleration while cultivating distinctly human discernment and empathy.',
    excerpt:
      'Automation compresses the cost of first drafts; it simultaneously raises the value of taste, ethical clarity, and original inquiry.',
  },
  {
    id: 'women-in-white-coats',
    title: 'Women in White Coats',
    subtitle: 'Pioneers Who Transformed Modern Medicine',
    authorName: 'Olivia Campbell',
    genre: 'History of Science',
    imprint: 'Mirexa Press',
    year: 2025,
    pages: 336,
    isbn: '978-1-964821-06-1',
    format: 'Archival Hardcover',
    price: '$30.00',
    coverUrl: '/src/assets/books/book_01.webp',
    synopsis:
      'Drawing on nineteenth-century letters and clinical journals, Olivia Campbell chronicles three trailblazing physicians who built hospitals and medical colleges against institutional resistance.',
    excerpt:
      'Denied entry to lecture halls in Boston and London, they founded their own infirmaries above narrow cobblestoned storefronts.',
  },
  {
    id: 'one-true-loves',
    title: 'One True Loves',
    subtitle: 'A Novel of Choice and Return',
    authorName: 'Taylor Jenkins Reid',
    genre: 'Literary Fiction',
    imprint: 'Mirexa Literary',
    year: 2025,
    pages: 352,
    isbn: '978-1-964821-07-8',
    format: 'Paperback',
    price: '$24.00',
    coverUrl: '/src/assets/books/book_16.webp',
    synopsis:
      'An intimate portrait of love, grief, and reinvention set between coastal Massachusetts bookshops and the Pacific horizon.',
    excerpt:
      'We imagine our lives as single unbroken lines, until circumstance asks us to reconcile two versions of who we have become.',
  },
  {
    id: 'spy-and-the-traitor',
    title: 'The Spy and the Traitor',
    subtitle: 'Espionage at the Height of the Cold War',
    authorName: 'Ben Macintyre',
    genre: 'Historical Non-Fiction',
    imprint: 'Mirexa Fieldnotes',
    year: 2026,
    pages: 384,
    isbn: '978-1-964821-08-5',
    format: 'Clothbound Hardcover',
    price: '$31.00',
    coverUrl: '/src/assets/books/book_06.webp',
    synopsis:
      'Declassified diplomatic dossiers bring to life one of the most consequential intelligence operations of the twentieth century.',
    excerpt:
      'At seven minutes past four on a Moscow avenue, a plastic carrier bag held the entire signal that an exfiltration was underway.',
  },
  {
    id: 'walk-in-the-park',
    title: 'A Walk in the Park',
    subtitle: 'Traversing the Grand Canyon on Foot',
    authorName: 'Kevin Fedarko',
    genre: 'Adventure & Ecology',
    imprint: 'Mirexa Fieldnotes',
    year: 2025,
    pages: 464,
    isbn: '978-1-964821-09-2',
    format: 'Hardcover',
    price: '$33.00',
    coverUrl: '/src/assets/books/book_19.webp',
    synopsis:
      'Two writers attempt a 750-mile end-to-end traverse through the Grand Canyon’s inner gorges, uncovering ancient geology and fragile river stewardship.',
    excerpt:
      'Below the rim, every stratum of sandstone records an ocean that vanished millions of years before footsteps arrived.',
  },
  {
    id: 'wrong-room-right-billionaire',
    title: 'Wrong Room, Right Billionaire',
    subtitle: 'A Modern Comedy of Errors',
    authorName: 'Mia Mara',
    genre: 'Contemporary Romance',
    imprint: 'Mirexa Literary',
    year: 2026,
    pages: 298,
    isbn: '978-1-964821-10-8',
    format: 'Paperback',
    price: '$20.00',
    coverUrl: '/src/assets/books/book_02.webp',
    synopsis:
      'A mistaken suite reservation during an international design summit sparks an unexpected alliance between a sharp-tongued architect and a guarded financier.',
    excerpt:
      'Keycards never lie—except when the front desk assigns two exhausted travelers to the same penthouse at midnight.',
  },
  {
    id: 'worst-hard-time',
    title: 'The Worst Hard Time',
    subtitle: 'Voices of the Great American Dust Bowl',
    authorName: 'Timothy Egan',
    genre: 'Narrative History',
    imprint: 'Mirexa Press',
    year: 2024,
    pages: 340,
    isbn: '978-1-964821-11-5',
    format: 'Archival Paperback',
    price: '$25.00',
    coverUrl: '/src/assets/books/book_12.webp',
    synopsis:
      'Award-winning environmental history following prairie families who endured decade-long black blizzards across the High Plains.',
    excerpt:
      'When the wind lifted the topsoil three thousand feet into the sky, noon turned the color of hammered slate.',
  },
  {
    id: 'into-the-abyss',
    title: 'Into the Abyss',
    subtitle: 'An Extraordinary True Story of Survival',
    authorName: 'Carol Shaben',
    genre: 'Investigative Non-Fiction',
    imprint: 'Mirexa Fieldnotes',
    year: 2025,
    pages: 304,
    isbn: '978-1-964821-12-2',
    format: 'Hardcover',
    price: '$28.00',
    coverUrl: '/src/assets/books/book_23.webp',
    synopsis:
      'In sub-zero northern wilderness, four strangers from wildly different walks of life forge an unlikely bond after a winter commuter plane goes down.',
    excerpt:
      'Cold strips away biography within minutes; all that remains is shared warmth and quiet resolve.',
  },
  {
    id: 'one-moore-time',
    title: 'One Moore Time',
    subtitle: 'Slow-Burn Romance in the Pacific Northwest',
    authorName: 'Mariana Zapata',
    genre: 'Contemporary Fiction',
    imprint: 'Mirexa Literary',
    year: 2026,
    pages: 412,
    isbn: '978-1-964821-13-9',
    format: 'Paperback',
    price: '$23.00',
    coverUrl: '/src/assets/books/book_08.webp',
    synopsis:
      'A character-driven story of patience, guarded friendships, and quiet devotion unfolding over four seasons in a small coastal town.',
    excerpt:
      'Some conversations take months of shared silence before anyone trusts them enough to speak aloud.',
  },
  {
    id: 'woman-of-no-importance',
    title: 'A Woman of No Importance',
    subtitle: 'The Untold Story of Virginia Hall',
    authorName: 'Sonia Purnell',
    genre: 'Biography',
    imprint: 'Mirexa Press',
    year: 2025,
    pages: 368,
    isbn: '978-1-964821-14-6',
    format: 'Clothbound Hardcover',
    price: '$31.00',
    coverUrl: '/src/assets/books/book_04.webp',
    synopsis:
      'Sonia Purnell uncovers the remarkable wartime intelligence network organized across occupied France by an overlooked American diplomat.',
    excerpt:
      'Understated manners and a modest typewriter concealed one of the most effective resistance radio rings in Lyon.',
  },
  {
    id: '438-days',
    title: '438 Days',
    subtitle: 'Adrift Across the Open Pacific',
    authorName: 'Jonathan Franklin',
    genre: 'Maritime Survival',
    imprint: 'Mirexa Fieldnotes',
    year: 2024,
    pages: 320,
    isbn: '978-1-964821-15-3',
    format: 'Paperback',
    price: '$24.00',
    coverUrl: '/src/assets/books/book_20.webp',
    synopsis:
      'Meticulous maritime reporting recounting more than fourteen months adrift between Mexico and the Marshall Islands.',
    excerpt:
      'Without charts or compass, cloud shadows and drifting seabirds became his only calendar.',
  },
  {
    id: 'lotus',
    title: 'Lotus',
    subtitle: 'Second-Chance Love & Suspense',
    authorName: 'Jennifer Hartmann',
    genre: 'Literary Suspense',
    imprint: 'Mirexa Literary',
    year: 2025,
    pages: 376,
    isbn: '978-1-964821-16-0',
    format: 'Hardcover',
    price: '$26.00',
    coverUrl: '/src/assets/books/book_18.webp',
    synopsis:
      'A poignant exploration of resilience and unspoken devotion when two childhood companions reunite after twenty years apart.',
    excerpt:
      'Forgiveness is rarely a clean slate; it is learning to read the scars without flinching.',
  },
  {
    id: 'unbroken-ya',
    title: 'Unbroken',
    subtitle: 'Resilience and Endurance (Adapted Edition)',
    authorName: 'Laura Hillenbrand',
    genre: 'Biography & History',
    imprint: 'Mirexa Press',
    year: 2024,
    pages: 312,
    isbn: '978-1-964821-17-7',
    format: 'Hardcover',
    price: '$25.00',
    coverUrl: '/src/assets/books/book_03.webp',
    synopsis:
      'An unforgettable chronicle of Olympic athlete Louis Zamperini, tracing determination across Pacific waters and post-war reconciliation.',
    excerpt:
      'Even at the edge of exhaustion, memory refused to surrender the cadence of the track.',
  },
  {
    id: 'bad-karma',
    title: 'Bad Karma',
    subtitle: 'Misadventure Along Baja Highways',
    authorName: 'Paul Wilson',
    genre: 'Travel Memoir',
    imprint: 'Mirexa Fieldnotes',
    year: 2025,
    pages: 292,
    isbn: '978-1-964821-18-4',
    format: 'Paperback',
    price: '$22.00',
    coverUrl: '/src/assets/books/book_14.webp',
    synopsis:
      'A candid, darkly humorous travelogue capturing what happens when a meticulously mapped coastal expedition unravels on desert roads.',
    excerpt:
      'Every detour began with an assurance that the shortcut was paved just past the ridge.',
  },
  {
    id: 'lucky-true-story',
    title: 'Lucky: A True Story',
    subtitle: 'Notes on Risk, Grit, and Gratitude',
    authorName: 'David A. Green',
    genre: 'Memoir',
    imprint: 'Mirexa Press',
    year: 2026,
    pages: 268,
    isbn: '978-1-964821-19-1',
    format: 'Hardcover',
    price: '$27.00',
    coverUrl: '/src/assets/books/book_07.webp',
    synopsis:
      'An unflinching personal account of unforeseen turning points, quiet mentorship, and rebuilding purpose after upheaval.',
    excerpt:
      'Luck seldom looks fortunate on the afternoon it arrives; only years later does the pattern settle.',
  },
  {
    id: 'the-forgotten-500',
    title: 'The Forgotten 500',
    subtitle: 'The Secret Airlift Behind Enemy Lines',
    authorName: 'Gregory A. Freeman',
    genre: 'Military History',
    imprint: 'Mirexa Fieldnotes',
    year: 2025,
    pages: 344,
    isbn: '978-1-964821-20-7',
    format: 'Clothbound Hardcover',
    price: '$30.00',
    coverUrl: '/src/assets/books/book_22.webp',
    synopsis:
      'Declassified flight logs reveal the covert 1944 evacuation of five hundred downed airmen from mountain airstrips.',
    excerpt:
      'Working only with hand tools and lantern light, villagers leveled a pasture long enough for C-47s to touch down.',
  },
  {
    id: 'at-his-service',
    title: 'At His Service',
    subtitle: 'Rivalries Behind Closed Doors',
    authorName: 'Alix Vaughn',
    genre: 'Contemporary Fiction',
    imprint: 'Mirexa Literary',
    year: 2026,
    pages: 310,
    isbn: '978-1-964821-21-4',
    format: 'Paperback',
    price: '$21.00',
    coverUrl: '/src/assets/books/book_10.webp',
    synopsis:
      'Crisp dialogue and high-stakes ambition anchor this portrait of loyalty and pride inside a boutique hospitality house.',
    excerpt:
      'Precision in hospitality is invisible; guests notice only the ease left behind.',
  },
  {
    id: 'why-answers-to-everything',
    title: 'Why? Over 1,111 Answers',
    subtitle: 'Curiosity Across Science and Everyday Life',
    authorName: 'Crispin Boyer',
    genre: 'Natural Science',
    imprint: 'Mirexa Monographs',
    year: 2024,
    pages: 256,
    isbn: '978-1-964821-22-1',
    format: 'Illustrated Hardcover',
    price: '$26.00',
    coverUrl: '/src/assets/books/book_24.webp',
    synopsis:
      'An illustrated compendium addressing everyday mysteries of physics, oceanography, and human invention with clarity and wit.',
    excerpt:
      'Good questions rarely vanish with age; they simply await clearer explanations.',
  },
  {
    id: 'how-to-test-negative',
    title: 'How to Test Negative for Stupid',
    subtitle: 'Satirical Essays on Modern Civic Life',
    authorName: 'John Kennedy',
    genre: 'Cultural Commentary',
    imprint: 'Mirexa Press',
    year: 2025,
    pages: 240,
    isbn: '978-1-964821-23-8',
    format: 'Hardcover',
    price: '$28.00',
    coverUrl: '/src/assets/books/book_15.webp',
    synopsis:
      'Sharp-edged commentary examining public rhetoric, institutional bureaucracy, and common-sense storytelling.',
    excerpt:
      'Plain language remains the quickest antidote to a three-hundred-page committee report.',
  },
  {
    id: 'unusual-knowledge',
    title: 'Unusual Knowledge',
    subtitle: 'An Illustrated Almanac of Oddities',
    authorName: 'Mirexa Editorial Board',
    genre: 'Visual Reference',
    imprint: 'Mirexa Monographs',
    year: 2025,
    pages: 384,
    isbn: '978-1-964821-24-5',
    format: 'Hardcover Compendium',
    price: '$35.00',
    coverUrl: '/src/assets/books/book_13.webp',
    synopsis:
      'A curated cabinet of historical curiosities, overlooked inventions, and geographic anomalies compiled for inquisitive readers.',
    excerpt:
      'Every footnote left behind in a nineteenth-century archive hides a story waiting to be rediscovered.',
  },
];

// Shuffled roster featuring exact author portraits from the reference archive
export const AUTHORS_ROSTER: AuthorItem[] = [
  {
    id: 'kelly-boys',
    name: 'Kelly Boys',
    role: 'Mindfulness & Essayist',
    city: 'San Francisco',
    portraitUrl: '/src/assets/authors/author_01.jpg',
    portraitAlt: 'Portrait of author Kelly Boys',
    bio: 'Kelly Boys writes on contemplative attention, nervous-system resilience, and practical clarity for people navigating high-pressure creative work.',
    notableNote: 'Featured Essayist, Mirexa Quarterly',
    featuredTitle: 'Quiet Attention in Restless Times',
  },
  {
    id: 'terah-shelton-harris',
    name: 'Terah Shelton Harris',
    role: 'Literary Novelist',
    city: 'Birmingham & Atlanta',
    portraitUrl: '/src/assets/authors/author_02.jpg',
    portraitAlt: 'Portrait of novelist Terah Shelton Harris',
    bio: 'Terah Shelton Harris crafts deeply atmospheric Southern fiction examining family memory, inheritance, and the restorative ties of community.',
    notableNote: 'Indie Bookshop Pick of the Season',
    featuredTitle: 'Long After the Harvest',
  },
  {
    id: 'dale-bredesen',
    name: 'Dale Bredesen',
    role: 'Neuroscience Author',
    city: 'Los Angeles',
    portraitUrl: '/src/assets/authors/author_03.jpg',
    portraitAlt: 'Portrait of researcher and author Dale Bredesen',
    bio: 'A neuroscientist and clinical researcher, Dale Bredesen translates decades of metabolic brain research into accessible frameworks for long-term cognitive vitality.',
    notableNote: 'International Science Monograph Contributor',
    featuredTitle: 'Architectures of Memory',
  },
  {
    id: 'petra-lord',
    name: 'Petra Lord',
    role: 'Speculative Fiction Writer',
    city: 'London',
    portraitUrl: '/src/assets/authors/author_04.jpg',
    portraitAlt: 'Portrait of writer Petra Lord',
    bio: 'Petra Lord writes dark, richly textured speculative novels grounded in urban architecture, folklore, and moral ambiguity.',
    notableNote: 'Shortlisted, Debut Speculative Folio',
    featuredTitle: 'The Iron Conservatory',
  },
  {
    id: 'belle-aurora',
    name: 'Belle Aurora',
    role: 'Contemporary Novelist',
    city: 'Melbourne',
    portraitUrl: '/src/assets/authors/author_05.jpg',
    portraitAlt: 'Portrait of novelist Belle Aurora',
    bio: 'Known for sharp dialogue and deeply human character studies, Belle Aurora writes contemporary fiction with emotional range and warmth.',
    notableNote: 'Over 400,000 Copies in Print Worldwide',
    featuredTitle: 'Glasshouses on Collins Street',
  },
  {
    id: 'jamie-applegate-hunter',
    name: 'Jamie Applegate Hunter',
    role: 'Genre Fiction Author',
    city: 'Portland',
    portraitUrl: '/src/assets/authors/author_06.jpeg',
    portraitAlt: 'Portrait of author Jamie Applegate Hunter',
    bio: 'Jamie Applegate Hunter builds expansive worlds where myth, ecology, and resilient heroines intersect across multi-volume sagas.',
    notableNote: 'Mirexa Literary Audio Edition Author',
    featuredTitle: 'Winter of the Red Pines',
  },
  {
    id: 'zoe-chance',
    name: 'Zoe Chance, Ph.D.',
    role: 'Behavioral Scientist',
    city: 'New Haven',
    portraitUrl: '/src/assets/authors/author_07.jpg',
    portraitAlt: 'Portrait of behavioral scientist Zoe Chance',
    bio: 'A behavioral researcher and educator, Zoe Chance explores ethical persuasion, human decision-making, and the hidden dynamics of influence.',
    notableNote: 'National Non-Fiction Translation List',
    featuredTitle: 'The Architecture of Consent',
  },
  {
    id: 'eli-rallo',
    name: 'Eli Rallo',
    role: 'Cultural Essayist',
    city: 'New York',
    portraitUrl: '/src/assets/authors/author_08.jpg',
    portraitAlt: 'Portrait of cultural essayist Eli Rallo',
    bio: 'Eli Rallo writes candid, conversational essays examining contemporary dating, creative identity, and coming of age in digital cities.',
    notableNote: 'New York Independent Press Selection',
    featuredTitle: 'Notes from a Fourth-Floor Walkup',
  },
  {
    id: 'melody-robinette',
    name: 'Melody Robinette',
    role: 'Narrative Author',
    city: 'Nashville',
    portraitUrl: '/src/assets/authors/author_09.jpg',
    portraitAlt: 'Portrait of author Melody Robinette',
    bio: 'Melody Robinette writes tightly paced romantic suspense centered on ordinary towns hiding extraordinary loyalties.',
    notableNote: 'Mirexa Fieldnotes & Fiction Contributor',
    featuredTitle: 'Milepost Seventeen',
  },
  {
    id: 'crystal-smith',
    name: 'Crystal Smith',
    role: 'Fantasy & YA Novelist',
    city: 'Salt Lake City',
    portraitUrl: '/src/assets/authors/author_10.jpg',
    portraitAlt: 'Portrait of novelist Crystal Smith',
    bio: 'Crystal Smith blends classical fairy-tale cadence with intricate historical world-building for both young adult and adult literary lists.',
    notableNote: 'Translated into Nine Languages',
    featuredTitle: 'The Saltmaker’s Daughter',
  },
  {
    id: 'sara-holland',
    name: 'Sara Holland',
    role: 'Historical Fantasy Author',
    city: 'Minneapolis & New York',
    portraitUrl: '/src/assets/authors/author_11.jpg',
    portraitAlt: 'Portrait of author Sara Holland',
    bio: 'Sara Holland explores memory, timekeeping, and civic power in lushly constructed novels steeped in European archival atmosphere.',
    notableNote: 'International Rights Selection, Frankfurt',
    featuredTitle: 'Hours of Silver and Ash',
  },
  {
    id: 'jordan-stephanie-gray',
    name: 'Jordan Stephanie Gray',
    role: 'Contemporary Storyteller',
    city: 'Toronto',
    portraitUrl: '/src/assets/authors/author_12.jpg',
    portraitAlt: 'Portrait of author Jordan Stephanie Gray',
    bio: 'Jordan Stephanie Gray writes character-forward contemporary novels exploring friendship, ambition, and the unspoken rhythms of modern adulthood.',
    notableNote: 'Canadian Independent Booksellers Pick',
    featuredTitle: 'Before the Lake Freezes',
  },
  {
    id: 'lindsay-cummings',
    name: 'Lindsay Cummings',
    role: 'Adventure & YA Author',
    city: 'Dallas',
    portraitUrl: '/src/assets/authors/author_13.jpg',
    portraitAlt: 'Portrait of author Lindsay Cummings',
    bio: 'Lindsay Cummings crafts high-velocity adventure novels and collaborative series celebrating courage under extraordinary pressure.',
    notableNote: 'Film & Audio Adaptation Optioned',
    featuredTitle: 'Meridian Crossing',
  },
  {
    id: 'galen-cranz',
    name: 'Galen Cranz, Ph.D.',
    role: 'Architectural Sociologist',
    city: 'Berkeley',
    portraitUrl: '/src/assets/authors/author_14.jpg',
    portraitAlt: 'Portrait of architectural sociologist Galen Cranz',
    bio: 'Professor emerita of architecture, Galen Cranz writes landmark studies on how public parks, seating, and civic ergonomics shape human wellbeing.',
    notableNote: 'Mirexa Monographs Architectural Laureate',
    featuredTitle: 'A Grammar of Civic Posture',
  },
];

export const EDITORIAL_PILLARS: EditorialPillar[] = [
  {
    index: '01.',
    title: 'Literary & Narrative Editions',
    description:
      'We curate enduring fiction, suspense, and memoirs each season, pairing attentive line-editing with Smyth-sewn bindings and archival acid-free paper.',
    imprint: 'Mirexa Literary & Mirexa Press',
  },
  {
    index: '02.',
    title: 'Visual & Cultural Monographs',
    description:
      'Thoughtfully designed reference volumes, cultural histories, and architectural studies created with museum curators and independent typographers.',
    imprint: 'Mirexa Monographs',
  },
  {
    index: '03.',
    title: 'Fieldnotes & Spoken Audio',
    description:
      'Investigative survival narratives, historical dispatches, and studio-recorded audiobooks distributed to independent bookshops and libraries worldwide.',
    imprint: 'Mirexa Fieldnotes & Audio',
  },
];

export const PUBLISHING_METRICS = [
  { label: 'Active Titles in Print', value: '64' },
  { label: 'Independent Bookshop Partners', value: '380+' },
  { label: 'Translation Languages', value: '19' },
  { label: 'Founded', value: '2018' },
];

export const RESOURCE_DOCUMENTS: Record<string, ResourceDocument> = {
  guidelines: {
    id: 'guidelines',
    title: 'Manuscript Guidelines',
    kicker: 'Editorial Submissions',
    paragraphs: [
      'Mirexa Group welcomes direct manuscript queries from both literary agents and unrepresented writers working in literary fiction, cultural criticism, architectural history, and narrative non-fiction.',
      'Please prepare a concise one-page synopsis, an author biography noting previous publications, and the opening thirty pages of your manuscript. Our editorial board reviews submissions quarterly and responds within eight weeks.',
    ],
    details: [
      { label: 'Reading Windows', value: 'Spring (Mar–May) · Autumn (Sep–Nov)' },
      { label: 'Preferred Formats', value: 'PDF or DOCX via Editorial Inquiry' },
      { label: 'Response Time', value: '6 to 8 weeks' },
    ],
  },
  rights: {
    id: 'rights',
    title: 'Rights & Licensing',
    kicker: 'Global Sub-Rights',
    paragraphs: [
      'Mirexa Group manages world translation, audio, and screen adaptation rights across our Literary, Monographs, and Fieldnotes lists, partnering with co-publishers across Europe, East Asia, and the Americas.',
      'Foreign publishers, film producers, and academic coursepack teams may request reading copies or territory availability schedules directly through our London rights desk.',
    ],
    details: [
      { label: 'Rights Desk', value: 'rights@mirexagroup.com' },
      { label: 'Territories Active', value: '19 languages worldwide' },
      { label: 'Book Fairs', value: 'London · Frankfurt · Bologna' },
    ],
  },
  press: {
    id: 'press',
    title: 'Press & Media Kit',
    kicker: 'Reviews & Interviews',
    paragraphs: [
      'Literary editors, podcast producers, and event programmers can request advance uncorrected galleys, high-resolution jacket plates, and author interview scheduling for all seasonal releases.',
      'Review copies are dispatched in print or watermarked digital editions four months ahead of publication date.',
    ],
    details: [
      { label: 'Publicity Desk', value: 'press@mirexagroup.com' },
      { label: 'Lead Time', value: '12–16 weeks pre-publication' },
      { label: 'Assets Provided', value: 'Print Galleys · Author Portraits · Excerpts' },
    ],
  },
  stockists: {
    id: 'stockists',
    title: 'Independent Bookshops',
    kicker: 'Trade & Distribution',
    paragraphs: [
      'Mirexa Group titles are stocked by more than 380 independent bookshops, museum stores, and architectural libraries across North America, the United Kingdom, continental Europe, and Japan.',
      'Trade orders are fulfilled weekly through our regional warehouse partners with generous returnable terms for independent booksellers.',
    ],
    details: [
      { label: 'UK & Europe Trade', value: 'Central Books & Turnaround' },
      { label: 'North America Trade', value: 'Consortium Book Sales' },
      { label: 'Standing Orders', value: 'trade@mirexagroup.com' },
    ],
  },
  privacy: {
    id: 'privacy',
    title: 'Privacy Policy',
    kicker: 'Legal Notice',
    paragraphs: [
      'Mirexa Group collects only the contact information you voluntarily provide when subscribing to our quarterly editorial dispatch or submitting a publishing inquiry.',
      'We never sell, rent, or trade reader emails or manuscript materials with third-party data brokers. You may unsubscribe or request deletion of your correspondence at any time.',
    ],
    details: [
      { label: 'Data Controller', value: 'Mirexa Group Ltd.' },
      { label: 'Contact', value: 'editorial@mirexagroup.com' },
      { label: 'Last Updated', value: 'January 2026' },
    ],
  },
  terms: {
    id: 'terms',
    title: 'Terms of Use',
    kicker: 'Legal Notice',
    paragraphs: [
      'All cover artwork, book excerpts, author portraits, and editorial essays published on this website remain the intellectual property of Mirexa Group and the respective authors.',
      'Brief excerpts may be quoted for critical review or academic citation with clear attribution to the author and Mirexa Group.',
    ],
    details: [
      { label: 'Publisher', value: 'Mirexa Group Ltd.' },
      { label: 'Registration', value: 'London · New York · Zurich' },
      { label: 'Effective Date', value: 'January 2026' },
    ],
  },
};

export const TEAM_MEMBERS: TeamMemberItem[] = [
  {
    id: 'jonathan-pierce',
    name: 'Jonathan Pierce',
    role: 'International Rights Manager',
    email: 'jpierce@mirexagroup.com',
    portraitUrl: '/assets/team-orrivane/jonathan-pierce.jpg',
    bio: 'Jonathan Pierce handles translation rights for Northern and Eastern Europe, the Middle East, and the UK audio market at Mirexa Group.',
    featuredBookIds: ['spy-and-the-traitor', '438-days'],
    featuredAuthorIds: ['sara-holland'],
  },
  {
    id: 'rebecca-thornton',
    name: 'Rebecca Thornton',
    role: 'International Rights Coordinator',
    email: 'rthornton@mirexagroup.com',
    portraitUrl: '/assets/team-orrivane/rebecca-thornton.jpg',
    bio: 'Rebecca Thornton coordinates international submissions, contracts, and royalty tracking for the rights team, keeping hundreds of active deals moving smoothly each year.',
    featuredBookIds: ['salt-world-history'],
    featuredAuthorIds: ['crystal-smith'],
  },
  {
    id: 'charlotte-bennett',
    name: 'Charlotte Bennett',
    role: 'Dramatic Rights Agent',
    email: 'cbennett@mirexagroup.com',
    portraitUrl: '/assets/team-orrivane/charlotte-bennett.jpg',
    bio: 'Charlotte Bennett is a Dramatic Rights Agent at Mirexa Group, representing authors’ books for film, television, and stage adaptations.',
    featuredBookIds: ['then-she-was-gone'],
    featuredAuthorIds: ['petra-lord'],
  },
  {
    id: 'isabelle-morgan',
    name: 'Isabelle Morgan',
    role: 'Dramatic Rights Agent',
    email: 'imorgan@mirexagroup.com',
    portraitUrl: '/assets/team-orrivane/isabelle-morgan.jpg',
    bio: 'Isabelle Morgan is a Dramatic Rights Agent at Mirexa Group, working closely with producers to bring literary properties from page to screen and stage.',
    featuredBookIds: ['one-true-loves'],
    featuredAuthorIds: ['belle-aurora'],
  },
  {
    id: 'eleanor-whitaker',
    name: 'Eleanor Whitaker',
    role: 'Head of the Film & Television Department',
    email: 'ewhitaker@mirexagroup.com',
    portraitUrl: '/assets/team-orrivane/eleanor-whitaker.jpg',
    bio: 'Eleanor Whitaker is Head of the Film & Television Department at Mirexa Group, leading the agency’s work bringing books to the screen from initial producer conversations to global release.',
    featuredBookIds: ['endurance', 'spy-and-the-traitor', 'into-the-abyss'],
    featuredAuthorIds: ['lindsay-cummings', 'jamie-applegate-hunter'],
  },
  {
    id: 'sebastian-hayes',
    name: 'Sebastian Hayes',
    role: 'Dramatic Rights Agent',
    email: 'shayes@mirexagroup.com',
    portraitUrl: '/assets/team-orrivane/sebastian-hayes.jpg',
    bio: 'Sebastian Hayes is a Dramatic Rights Agent at Mirexa Group, representing authors’ work across film, television, and theatre.',
    featuredBookIds: ['walk-in-the-park'],
    featuredAuthorIds: ['dale-bredesen'],
  },
  {
    id: 'oliver-kensington',
    name: 'Oliver Kensington',
    role: 'Dramatic Rights Agent — Film, Television & Theatre',
    email: 'okensington@mirexagroup.com',
    portraitUrl: '/assets/team-orrivane/oliver-kensington.jpg',
    bio: 'Oliver Kensington’s focus spans film, television, and theatre adaptation rights, matching distinctive literary voices with dramatic productions for global audiences.',
    featuredBookIds: ['the-forgotten-500'],
    featuredAuthorIds: ['jordan-stephanie-gray'],
  },
  {
    id: 'natalie-brooks',
    name: 'Natalie Brooks',
    role: 'Senior Film & Television Rights Agent — Literary Adaptations',
    email: 'nbrooks@mirexagroup.com',
    portraitUrl: '/assets/team-orrivane/natalie-brooks.jpg',
    bio: 'Natalie Brooks focuses on literary adaptations that combine emotional depth with a strong dramatic identity, preserving each author’s voice on screen.',
    featuredBookIds: ['lotus', 'worst-hard-time'],
    featuredAuthorIds: ['sara-holland', 'galen-cranz'],
  },
  {
    id: 'alexandra-grace-mitchell',
    name: 'Alexandra Grace Mitchell',
    role: 'Dramatic Rights Agent — Nonfiction, Memoir & True Stories',
    email: 'amitchell@mirexagroup.com',
    portraitUrl: '/assets/team-orrivane/alexandra-grace-mitchell.jpg',
    bio: 'Alexandra Grace Mitchell focuses on dramatic adaptation rights for nonfiction, memoir, and stories rooted in real events, guiding true stories into limited series and feature films.',
    featuredBookIds: ['lucky-true-story', 'into-the-abyss'],
    featuredAuthorIds: ['kelly-boys'],
  },
  {
    id: 'genevieve-sinclair',
    name: 'Genevieve Sinclair',
    role: 'Dramatic Rights Agent & International Publishing',
    email: 'gsinclair@mirexagroup.com',
    portraitUrl: '/assets/team-orrivane/genevieve-sinclair.jpg',
    bio: 'Genevieve Sinclair works at the intersection of dramatic rights and international publishing, helping authors reach new audiences both on screen and in translation.',
    featuredBookIds: ['women-in-white-coats', 'one-moore-time'],
    featuredAuthorIds: ['zoe-chance', 'melody-robinette'],
  },
  {
    id: 'vincent-foster',
    name: 'Vincent Foster',
    role: 'Film & Television Agent',
    email: 'vfoster@mirexagroup.com',
    portraitUrl: '/assets/team-orrivane/vincent-foster.jpg',
    bio: 'Vincent Foster is a Film & Television Agent at Mirexa Group who champions authors with distinctive voices and stories built for feature film and television.',
    featuredBookIds: ['trust-fall', 'bad-karma', 'unusual-knowledge'],
    featuredAuthorIds: ['eli-rallo'],
  },
  {
    id: 'marcus-holloway',
    name: 'Marcus Holloway',
    role: 'International Rights Manager',
    email: 'rights@mirexagroup.com',
    portraitUrl: '/assets/aistudio/dd1d33d743eeaacc2e0e202cbf74f8a4_2c9f70cc.jpg',
    bio: 'Marcus Holloway handles translation rights for Northern and Eastern Europe, the Middle East, and the UK audio market, guiding titles from print launch to international co-publishing.',
    featuredBookIds: ['spy-and-the-traitor', '438-days', 'human-edge-ai-age'],
    featuredAuthorIds: ['sara-holland', 'dale-bredesen'],
  },
  {
    id: 'hannah-kowalski',
    name: 'Hannah Kowalski',
    role: 'International Rights Coordinator',
    email: 'rights@mirexagroup.com',
    portraitUrl: '/assets/aistudio/pexels-ibidsy-14634924_7509add6.jpg',
    bio: 'Hannah Kowalski coordinates foreign sub-rights submissions, book fair schedules across London, Bologna, and Frankfurt, and contract administration for Mirexa Group titles worldwide.',
    featuredBookIds: ['salt-world-history', 'one-true-loves'],
    featuredAuthorIds: ['crystal-smith', 'eli-rallo'],
  },
  {
    id: 'gregory-thornton',
    name: 'Gregory Thornton',
    role: 'Dramatic Rights Agent',
    email: 'rights@mirexagroup.com',
    portraitUrl: '/assets/aistudio/8a758613ea234af96d809d791c2d9a6f_c98888e7.jpg',
    bio: 'Gregory Thornton specializes in non-fiction narratives, historical investigations, and survival chronicles suited for documentary and feature cinema.',
    featuredBookIds: ['walk-in-the-park', 'endurance'],
    featuredAuthorIds: ['dale-bredesen'],
  },
  {
    id: 'nadia-okafor',
    name: 'Nadia Okafor',
    role: 'Dramatic Rights Agent',
    email: 'rights@mirexagroup.com',
    portraitUrl: '/assets/aistudio/pexels-karola-g-5398927_3656aed1.jpg',
    bio: 'Nadia Okafor represents Mirexa Group narrative properties across scripted television and independent cinema, packaging literary works for early adaptation development.',
    featuredBookIds: ['then-she-was-gone', 'lotus'],
    featuredAuthorIds: ['petra-lord', 'terah-shelton-harris'],
  },
  {
    id: 'devon-baptiste',
    name: 'Devon Baptiste',
    role: 'Dramatic Rights Agent — Television & Streaming',
    email: 'rights@mirexagroup.com',
    portraitUrl: '/assets/aistudio/ernestflowerss-man-10551545_1920_ad36de47.jpg',
    bio: 'Devon Baptiste represents contemporary literary thrillers and character-led dramas for serialized television and global streaming platforms.',
    featuredBookIds: ['spy-and-the-traitor'],
    featuredAuthorIds: [],
  },
  {
    id: 'nathaniel-alvarez',
    name: 'Nathaniel Alvarez',
    role: 'International Translation & Co-Publishing Agent',
    email: 'publishing@mirexagroup.com',
    portraitUrl: '/assets/aistudio/istockphoto-1420005372-612x612_51cea829.jpg',
    bio: 'Nathaniel Alvarez manages translation rights across Iberia, Latin America, and Central Europe, fostering cross-border editorial acquisitions across the agency list.',
    featuredBookIds: ['438-days'],
    featuredAuthorIds: ['kelly-boys'],
  },
  // Directory roster
  {
    id: 'nathaniel-brooks',
    name: 'Nathaniel Brooks',
    role: 'Literary Agent',
    email: 'queries@mirexagroup.com',
    bio: 'Nathaniel Brooks represents commercial and upmarket fiction, with a focus on thrillers, crime, and high-concept stories built for screen.',
    featuredBookIds: ['then-she-was-gone'],
    featuredAuthorIds: ['petra-lord'],
  },
  {
    id: 'adrian-calloway',
    name: 'Adrian Calloway',
    role: 'Film & Television Rights Agent',
    email: 'rights@mirexagroup.com',
    bio: 'Adrian represents literary estates and contemporary catalogs for scripted television and feature film options.',
    featuredBookIds: ['unbroken-ya'],
    featuredAuthorIds: [],
  },
  {
    id: 'charlotte-ainsley',
    name: 'Charlotte Ainsley',
    role: 'Senior International Rights Manager',
    email: 'rights@mirexagroup.com',
    bio: 'Charlotte leads global translation licensing across European, Latin American, and East Asian co-publishing partners.',
    featuredBookIds: ['salt-world-history'],
    featuredAuthorIds: ['zoe-chance'],
  },
  {
    id: 'imogen-rose-kincaid',
    name: 'Imogen Rose Kincaid',
    role: 'Film & Television Rights Agent — Historical & Period Drama',
    email: 'rights@mirexagroup.com',
    bio: 'Imogen champions richly researched historical fiction and sweeping period epics for international screen drama.',
    featuredBookIds: ['woman-of-no-importance'],
    featuredAuthorIds: ['sara-holland'],
  },
  {
    id: 'theodore-ashford',
    name: 'Theodore Ashford',
    role: 'Film Rights Agent — Features & Adaptations',
    email: 'rights@mirexagroup.com',
    bio: 'Theodore brokers feature film rights for narrative non-fiction and original speculative works.',
    featuredBookIds: ['into-the-abyss'],
    featuredAuthorIds: [],
  },
  {
    id: 'vivienne-sinclair',
    name: 'Vivienne Sinclair',
    role: 'Vice President — Dramatic Rights Agent & International Publishing',
    email: 'publishing@mirexagroup.com',
    bio: 'Vivienne directs executive packaging strategy connecting international publishing launches with motion picture studios.',
    featuredBookIds: ['endurance'],
    featuredAuthorIds: [],
  },
  {
    id: 'edward-langford',
    name: 'Edward Langford',
    role: 'Senior Film & Television Agent',
    email: 'rights@mirexagroup.com',
    bio: 'Edward leads studio negotiations and television package deals across action, thriller, and espionage properties.',
    featuredBookIds: ['spy-and-the-traitor'],
    featuredAuthorIds: [],
  },
  {
    id: 'amelia-grace-whitmore',
    name: 'Amelia Grace Whitmore',
    role: 'Film & Television Rights Agent — Romance & Contemporary Drama',
    email: 'rights@mirexagroup.com',
    bio: 'Amelia represents contemporary romance and character-driven relationship dramas for streaming features and series.',
    featuredBookIds: ['wrong-room-right-billionaire', 'at-his-service'],
    featuredAuthorIds: ['belle-aurora'],
  },
  {
    id: 'harriet-penrose',
    name: 'Harriet Penrose',
    role: 'Dramatic Rights Agent & International Publishing',
    email: 'publishing@mirexagroup.com',
    bio: 'Harriet works across cross-border book launches and television rights licensing throughout Europe and the Commonwealth.',
    featuredBookIds: [],
    featuredAuthorIds: [],
  },
  {
    id: 'malcolm-thornbury',
    name: 'Malcolm Thornbury',
    role: 'Senior Dramatic Rights Agent — Film & Television',
    email: 'rights@mirexagroup.com',
    bio: 'Malcolm advises authors and producers through script development, studio pitches, and long-term rights architecture.',
    featuredBookIds: [],
    featuredAuthorIds: [],
  },
  {
    id: 'yasmin-khalil',
    name: 'Yasmin Khalil',
    role: 'Associate Agent',
    email: 'queries@mirexagroup.com',
    bio: 'Yasmin supports debut acquisitions and coordinates foreign rights materials across Mirexa Group imprints.',
    featuredBookIds: [],
    featuredAuthorIds: [],
  },
  {
    id: 'sebastian-rourke',
    name: 'Sebastian Rourke',
    role: 'Senior Film & Television Agent',
    email: 'rights@mirexagroup.com',
    bio: 'Sebastian focuses on elevated genre, historical adventure, and biographical feature development.',
    featuredBookIds: [],
    featuredAuthorIds: [],
  },
  {
    id: 'graham-whitfield',
    name: 'Graham Whitfield',
    role: 'Dramatic Rights Agent — Book-to-Screen Development',
    email: 'rights@mirexagroup.com',
    bio: 'Graham specializes in bridging published works with early script treatments and independent financing partners.',
    featuredBookIds: [],
    featuredAuthorIds: [],
  },
  {
    id: 'isabella-moreno',
    name: 'Isabella Moreno',
    role: 'Client Relations Manager',
    email: 'info@mirexagroup.com',
    bio: 'Isabella oversees author onboarding, press schedules, and ongoing client communications across offices.',
    featuredBookIds: [],
    featuredAuthorIds: [],
  },
  {
    id: 'callum-pierce',
    name: 'Callum Pierce',
    role: 'Film & Television Agent',
    email: 'rights@mirexagroup.com',
    bio: 'Callum develops young adult fantasy, speculative drama, and high-energy adventure properties for screen.',
    featuredBookIds: [],
    featuredAuthorIds: ['crystal-smith'],
  },
  {
    id: 'eleanor-hastings',
    name: 'Eleanor Hastings',
    role: 'Associate Dramatic Rights Agent — Emerging Voices & Screen Adaptations',
    email: 'rights@mirexagroup.com',
    bio: 'Eleanor scouts fresh literary voices with strong cinematic potential across fiction and cultural memoir.',
    featuredBookIds: [],
    featuredAuthorIds: [],
  },
  {
    id: 'victoria-lennox',
    name: 'Victoria Lennox',
    role: 'Senior Literary Agent',
    email: 'queries@mirexagroup.com',
    bio: 'Victoria represents upmarket fiction, historical narrative, and investigative non-fiction across global publishing houses.',
    featuredBookIds: [],
    featuredAuthorIds: [],
  },
  {
    id: 'clara-delacroix',
    name: 'Clara Delacroix',
    role: 'International Rights Manager',
    email: 'rights@mirexagroup.com',
    bio: 'Clara manages foreign translation rights across Southern Europe, Asia-Pacific, and Nordic territories.',
    featuredBookIds: [],
    featuredAuthorIds: [],
  },
  {
    id: 'marcus-ellery',
    name: 'Marcus Ellery',
    role: 'Television Rights Agent — Series & Limited Series',
    email: 'rights@mirexagroup.com',
    bio: 'Marcus pairs sweeping narrative properties with television showrunners and international drama commissioners.',
    featuredBookIds: [],
    featuredAuthorIds: [],
  },
];

export const HOUSE_VALUES: HouseValueItem[] = [
  {
    index: '01.',
    title: 'Editorial Rigor',
    summary:
      'Every manuscript undergoes three rounds of developmental, structural, and archival line-editing before typeset proofs are approved.',
  },
  {
    index: '02.',
    title: 'Archival Craft',
    summary:
      'Acid-free stocks, exposed or French-fold wrappers, and Smyth-sewn bindings engineered to open flat and endure decades in library collections.',
  },
  {
    index: '03.',
    title: 'Screen & Audio Reach',
    summary:
      'Books do not end at the final page; our internal adaptation unit packages stories for feature documentaries, series television, and studio audio.',
  },
  {
    index: '04.',
    title: 'Global Co-Publishing',
    summary:
      'Active translation desks in London, New York, and Zurich cultivate long-term relationships with independent houses across nineteen languages.',
  },
  {
    index: '05.',
    title: 'Independent Bookshops First',
    summary:
      'We build our release calendars around indie bookseller galleys, shopfloor events, and generous returnable trade terms.',
  },
  {
    index: '06.',
    title: 'Unhurried Cadence',
    summary:
      'Sixteen frontlist titles per year allows every author, cover plate, and regional tour to receive bespoke editorial attention.',
  },
];

export const SCREEN_ADAPTATIONS: ScreenProjectItem[] = [
  {
    id: 'screen-endurance',
    bookId: 'endurance',
    title: 'Endurance',
    format: 'Feature Documentary',
    stage: 'In Post-Production',
    logline:
      'Built from expedition diaries and newly restored glass-plate negatives, chronicling Shackleton’s 1914 drift across the Weddell Sea pack ice.',
    producerCredit: 'Mirexa Screen Unit · Co-Produced in London',
  },
  {
    id: 'screen-spy-traitor',
    bookId: 'spy-and-the-traitor',
    title: 'The Spy and the Traitor',
    format: 'Limited Series',
    stage: 'Series Development (6 Episodes)',
    logline:
      'A tense, six-part Cold War espionage thriller following a double agent’s covert exfiltration across Moscow and East Berlin.',
    producerCredit: 'Optioned for Prestige Television · New York Desk',
  },
  {
    id: 'screen-into-abyss',
    bookId: 'into-the-abyss',
    title: 'Into the Abyss',
    format: 'Feature Film',
    stage: 'Script Packaging',
    logline:
      'When a commuter flight crashes into sub-arctic timberline, four surviving strangers navigate wilderness survival and quiet redemption.',
    producerCredit: 'Screenplay Adaptation · Film & Television Dept.',
  },
  {
    id: 'screen-woman-importance',
    bookId: 'woman-of-no-importance',
    title: 'A Woman of No Importance',
    format: 'Limited Series',
    stage: 'Principal Casting',
    logline:
      'The untold wartime resistance campaign of an American operative coordinating clandestine networks across occupied France.',
    producerCredit: 'International Co-Production · London & Paris',
  },
  {
    id: 'screen-walk-park',
    bookId: 'walk-in-the-park',
    title: 'A Walk in the Park',
    format: 'Feature Documentary',
    stage: 'Field Cinematography Complete',
    logline:
      'Seven hundred and fifty miles on foot through the Grand Canyon’s inner gorges, illuminating geology and threatened river watersheds.',
    producerCredit: 'Mirexa Fieldnotes Film · Zurich Color Suite',
  },
  {
    id: 'screen-then-she-gone',
    bookId: 'then-she-was-gone',
    title: 'Then She Was Gone',
    format: 'Limited Series',
    stage: 'Writer’s Room Convened',
    logline:
      'A decade after an unexplained disappearance fractures a suburban neighborhood, a chance encounter reopens long-buried family secrets.',
    producerCredit: 'Optioned for UK Drama Series · London Desk',
  },
];

export const BOOK_FAIRS: BookFairItem[] = [
  {
    city: 'London',
    event: 'London Book Fair — Rights Centre',
    season: 'March 2026',
    stand: 'Hall Olympia · Table 14B',
  },
  {
    city: 'Bologna',
    event: 'Bologna Children’s & Literary Licensing Fair',
    season: 'April 2026',
    stand: 'Pavilion 26 · Stand C19',
  },
  {
    city: 'Frankfurt',
    event: 'Frankfurter Buchmesse',
    season: 'October 2026',
    stand: 'Hall 6.1 · International Agents Centre',
  },
];
