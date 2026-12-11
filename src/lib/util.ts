import { Decklist } from "@/app/mlstuff/page";
import { ALL_ARCHETYPES } from "./archetypes";

export const DEFAULT_UNKNOWN_ID = "<Missing ID>";

const ID_MAPPING = {
  "419: Amoral Scammer": "419",
  "A Teia: IP Recovery": "A Teia",
  "Acme Consulting: The Truth You Need": "Acme",
  "AgInfusion: New Miracles for a New World": "AgInfusion",
  "Akiko Nisei: Head Case": "Akiko",
  "Alice Merchant: Clan Agitator": "Alice",
  "Ampère: Cybernetics For Anyone": "Ampère",
  "Ampere: Cybernetics For Anyone": "Ampère",
  "Arissana Rocha Nahu: Street Artist": "Arissana",
  "Asa Group: Security Through Vigilance": "Asa",
  'Ayla "Bios" Rahim: Simulant Specialist': "Ayla",
  "Ayla “Bios” Rahim: Simulant Specialist": "Ayla",
  "Az McCaffrey: Mechanical Prodigy": "Az",
  "Azmari EdTech: Shaping the Future": "Azmari",
  "Captain Padma Isbister: Intrepid Explorer": "Padma",
  "Earth Station: SEA Headquarters": "Earth Station",
  "Epiphany Analytica: Nations Undivided": "Epiphany",
  "Esâ Afontov: Eco-Insurrectionist": "Esâ",
  "Esa Afontov: Eco-Insurrectionist": "Esâ",
  "Freedom Khumalo: Crypto-Anarchist": "Freedom",
  "GameNET: Where Dreams are Real": "GameNET",
  "Haas-Bioroid: Architects of Tomorrow": "AoT",
  "Haas-Bioroid: Precision Design": "PD",
  "Hoshiko Shiro: Untold Protagonist": "Hosh",
  "Hyoubu Institute: Absolute Clarity": "Hyoubu",
  "Issuaq Adaptics: Sustaining Diversity": "Issuaq",
  "Jemison Astronautics: Sacrifice. Audacity. Success.": "Jemison",
  "Jinteki: Personal Evolution": "PE",
  "Jinteki: Restoring Humanity": "RH",
  "Kabonesa Wu: Netspace Thrillseeker": "Kabonesa",
  'Ken "Express" Tenma: Disappeared Clone': "Ken",
  "Ken “Express” Tenma: Disappeared Clone": "Ken",
  "Lat: Ethical Freelancer": "Lat",
  "Liza Talking Thunder: Prominent Legislator": "Liza",
  "Los: Data Hijacker": "Los",
  "Mercury: Chrome Libertador": "Mercury",
  "MirrorMorph: Endless Iteration": "MirrorMorph",
  "Mti Mwekundu: Life Improved": "Mti",
  'Nathaniel "Gnat" Hall: One-of-a-Kind': "Gnat",
  "NBN: Reality Plus": "R+",
  "Near-Earth Hub: Broadcast Center": "NEH",
  "Nova Initiumia: Catalyst & Impetus": "Nova",
  "Nuvem SA: Law of the Land": "Nuvem",
  'Nyusha "Sable" Sintashta: Symphonic Prodigy': "Sable",
  "Ob Superheavy Logistics: Extract. Export. Excel.": "Ob",
  "Pravdivost Consulting: Political Solutions": "Pravdivost",
  "Quetzal: Free Spirit": "Quetzal",
  "Reina Roja: Freedom Fighter": "Reina",
  'René "Loup" Arcemont: Party Animal': "Loup",
  'Rene "Loup" Arcemont: Party Animal': "Loup",
  "René “Loup” Arcemont: Party Animal": "Loup",
  "Rielle “Kit” Peddler: Transhuman": "Kit",
  'Rielle "Kit" Peddler: Transhuman': "Kit",
  "Saraswati Mnemonics: Endless Exploration": "Saraswati",
  "Sebastião Souza Pessoa: Activist Organizer": "Seb",
  "Sebastiao Souza Pessoa: Activist Organizer": "Seb",
  "Sportsmetal: Go Big or Go Home": "Sportsmetal",
  "SSO Industries: Fueling Innovation": "SSO",
  "Steve Cambridge: Master Grifter": "Steve",
  "Tāo Salonga: Telepresence Magician": "Tāo",
  "Tao Salonga: Telepresence Magician": "Tāo",
  "The Outfit: Family Owned and Operated": "Outfit",
  "Thule Subsea: Safety Below": "Thule",
  "Thunderbolt Armaments: Peace Through Power": "Thunderbolt",
  "Weyland Consortium: Building a Better World": "BABW",
  "Weyland Consortium: Built to Last": "BtL",
  "Zahya Sadeghi: Versatile Smuggler": "Zahya",
  "Ryō “Phoenix” Ōno: Out of the Ashes": "Phoenix",
  "Ryo “Phoenix” Ono: Out of the Ashes": "Phoenix",
  'Ryō "Phoenix" Ōno: Out of the Ashes': "Phoenix",
  'Ryo "Phoenix" Ono: Out of the Ashes': "Phoenix",
  "Topan: Ormas Leader": "Topan",
  'Barry "Baz" Wong: Tri-Maf Veteran': "Baz",
  "Barry “Baz” Wong: Tri-Maf Veteran": "Baz",
  "MuslihaT: Multifarious Marketeer": "MuslihaT",
  "Dewi Subrotoputri: Pedagogical Dhalang": "Dewi",
  "Magdalene Keino-Chemutai: Cryptarchitect": "Mag",
  "LEO Construction: Labor Solutions": "LEO",
  "Poétrï Luxury Brands: All the Rage": "Poétrï",
  "Poetri Luxury Brands: All the Rage": "Poétrï",
  "AU Co.: The Gold Standard in Clones": "AU Co",
  "PT Untaian: Life's Building Blocks": "PTU",
  "Nebula Talent Management: Making Stars": "Nebula",
  "Synapse Global: Faster than Thought": "Synapse",
  "BANGUN: When Disaster Strikes": "Bangun",
  "The Zwicky Group: Invisible Hands": "Zwicky",
  "The Catalyst: Convention Breaker": "Catalyst",
  "Hiram “0mission” Svensson: Shadow of the Past": "Hiram",
  'Hiram "0mission" Svensson: Shadow of the Past': "Hiram",
  "Virtual Intelligence, P.I.: “You Can Call Me Vic”": "Vic",
  'Virtual Intelligence, P.I.: "You Can Call Me Vic"': "Vic",
  "Méliès U: Only the Brightest": "Méliès",
  "Melies U: Only the Brightest": "Méliès",
  "Editorial Division: Ad Nihilum": "ED",
  "The Syndicate: Profit over Principle": "Syndicate",

  // Eternal
  "Andromeda: Dispossessed Ristie": "Andy",
  "Apex: Invasive Predator": "Apex",
  'Armand "Geist" Walker: Tech Lord': "Geist",
  "Armand “Geist” Walker: Tech Lord": "Geist",
  "Cerebral Imaging: Infinite Frontiers": "CI",
  "Gagarin Deep Space: Expanding the Horizon": "Gagarin",
  "Hayley Kaplan: Universal Scholar": "Hayley",
  "Industrial Genomics: Growing Solutions": "IG",
  "Jinteki: Replicating Perfection": "RP",
  "MaxX: Maximum Punk Rock": "MaxX",
  "NBN: Controlling the Message": "CtM",
  "Null: Whistleblower": "Null",
  "Skorpios Defense Systems: Persuasive Power": "Skorpios",
  "Titan Transnational: Investing In Your Future": "Titan",
  "Valencia Estevez: The Angel of Cayambe": "Val",
  "Whizzard: Master Gamer": "Whizzard",
};

const FACTION_MAPPING = {
  "419": "Criminal",
  "A Teia": "Jinteki",
  Acme: "NBN",
  AgInfusion: "Jinteki",
  Akiko: "Shaper",
  Alice: "Anarch",
  Ampère: "_Neutral",
  Arissana: "Shaper",
  Asa: "HB",
  Ayla: "Shaper",
  Az: "Criminal",
  Azmari: "NBN",
  Padma: "Shaper",
  "Earth Station": "Weyland",
  Epiphany: "NBN",
  Esâ: "Anarch",
  Freedom: "Anarch",
  GameNET: "NBN",
  AoT: "HB",
  PD: "HB",
  Hosh: "Anarch",
  Hyoubu: "Jinteki",
  Issuaq: "Jinteki",
  Jemison: "Weyland",
  PE: "Jinteki",
  RH: "Jinteki",
  Kabonesa: "Shaper",
  Ken: "Criminal",
  Lat: "Shaper",
  Liza: "Criminal",
  Los: "Criminal",
  Mercury: "Criminal",
  MirrorMorph: "HB",
  Mti: "Jinteki",
  Gnat: "Anarch",
  "R+": "NBN",
  NEH: "NBN",
  Nova: "_Neutral",
  Nuvem: "Weyland",
  Sable: "Criminal",
  Ob: "Weyland",
  Pravdivost: "NBN",
  Quetzal: "Anarch",
  Reina: "Anarch",
  Loup: "Anarch",
  Kit: "Shaper",
  Saraswati: "Jinteki",
  Seb: "Anarch",
  Sportsmetal: "HB",
  SSO: "Weyland",
  Steve: "Criminal",
  Tāo: "Shaper",
  Outfit: "Weyland",
  Thule: "HB",
  Thunderbolt: "HB",
  BABW: "Weyland",
  BtL: "Weyland",
  Zahya: "Criminal",
  [DEFAULT_UNKNOWN_ID]: "_Neutral",

  Phoenix: "Anarch",
  Topan: "Anarch",
  Baz: "Criminal",
  MuslihaT: "Criminal",
  Dewi: "Shaper",
  Mag: "Shaper",
  LEO: "HB",
  Poétrï: "HB",
  "AU Co": "Jinteki",
  PTU: "Jinteki",
  Nebula: "NBN",
  Synapse: "NBN",
  Bangun: "Weyland",
  Zwicky: "Weyland",

  Hiram: "Shaper",
  Vic: "Criminal",
  Méliès: "Jinteki",
  ED: "NBN",

  Catalyst: "_Neutral",
  Syndicate: "_Neutral",

  // Eternal
  Andy: "Criminal",
  Apex: "Apex",
  Geist: "Criminal",
  CI: "HB",
  Gagarin: "Weyland",
  Hayley: "Shaper",
  IG: "Jinteki",
  RP: "Jinteki",
  MaxX: "Anarch",
  CtM: "NBN",
  Null: "Anarch",
  Skorpios: "Weyland",
  Titan: "Weyland",
  Val: "Anarch",
  Whizzard: "Anarch",
};

// Full identity name to faction mapping from NetrunnerDB API
const FULL_ID_TO_FACTION: Record<string, string> = {
  "419: Amoral Scammer": "Criminal",
  "A Teia: IP Recovery": "Jinteki",
  "Acme Consulting: The Truth You Need": "NBN",
  "Adam: Compulsive Hacker": "Adam",
  "AgInfusion: New Miracles for a New World": "Jinteki",
  "Akiko Nisei: Head Case": "Shaper",
  "Alice Merchant: Clan Agitator": "Anarch",
  "Ampère: Cybernetics For Anyone": "_Neutral",
  "Andromeda: Dispossessed Ristie": "Criminal",
  "Apex: Invasive Predator": "Apex",
  "Argus Security: Protection Guaranteed": "Weyland",
  "Arissana Rocha Nahu: Street Artist": "Shaper",
  'Armand "Geist" Walker: Tech Lord': "Criminal",
  "Asa Group: Security Through Vigilance": "HB",
  "AU Co.: The Gold Standard in Clones": "Jinteki",
  'Ayla "Bios" Rahim: Simulant Specialist': "Shaper",
  "Az McCaffrey: Mechanical Prodigy": "Criminal",
  "Azmari EdTech: Shaping the Future": "NBN",
  "BANGUN: When Disaster Strikes": "Weyland",
  'Barry "Baz" Wong: Tri-Maf Veteran': "Criminal",
  "Blue Sun: Powering the Future": "Weyland",
  'Boris "Syfr" Kovac: Crafty Veteran': "Criminal",
  "Captain Padma Isbister: Intrepid Explorer": "Shaper",
  "Cerebral Imaging: Infinite Frontiers": "HB",
  "Chaos Theory: Wünderkind": "Shaper",
  "Chronos Protocol: Selective Mind-mapping": "Jinteki",
  "Custom Biotics: Engineered for Success": "HB",
  "Cyber Bureau: Keeping the Peace": "_Neutral",
  "Cybernetics Division: Humanity Upgraded": "HB",
  "Dewi Subrotoputri: Pedagogical Dhalang": "Shaper",
  "Earth Station: SEA Headquarters": "Weyland",
  "Edward Kim: Humanity's Hammer": "Anarch",
  'Ele "Smoke" Scovak: Cynosure of the Net': "Shaper",
  "Epiphany Analytica: Nations Undivided": "NBN",
  "Esâ Afontov: Eco-Insurrectionist": "Anarch",
  "Exile: Streethawk": "Shaper",
  "Freedom Khumalo: Crypto-Anarchist": "Anarch",
  "Fringe Applications: Tomorrow, Today": "Weyland",
  "Gabriel Santiago: Consummate Professional": "Criminal",
  "Gagarin Deep Space: Expanding the Horizon": "Weyland",
  "GameNET: Where Dreams are Real": "NBN",
  "GRNDL: Power Unleashed": "Weyland",
  "Haarpsichord Studios: Entertainment Unleashed": "NBN",
  "Haas-Bioroid: Architects of Tomorrow": "HB",
  "Haas-Bioroid: Engineering the Future": "HB",
  "Haas-Bioroid: Precision Design": "HB",
  "Haas-Bioroid: Stronger Together": "HB",
  "Harishchandra Ent.: Where You're the Star": "NBN",
  "Harmony Medtech: Biomedical Pioneer": "Jinteki",
  "Hayley Kaplan: Universal Scholar": "Shaper",
  "Hoshiko Shiro: Untold Protagonist": "Anarch",
  "Hyoubu Institute: Absolute Clarity": "Jinteki",
  "Iain Stirling: Retired Spook": "Criminal",
  "Industrial Genomics: Growing Solutions": "Jinteki",
  "Information Dynamics: All You Need To Know": "NBN",
  "Issuaq Adaptics: Sustaining Diversity": "Jinteki",
  'Jamie "Bzzz" Micken: Techno Savant': "Shaper",
  "Jemison Astronautics: Sacrifice. Audacity. Success.": "Weyland",
  "Jesminder Sareen: Girl Behind the Curtain": "Shaper",
  "Jinteki Biotech: Life Imagined": "Jinteki",
  "Jinteki: Personal Evolution": "Jinteki",
  "Jinteki: Potential Unleashed": "Jinteki",
  "Jinteki: Replicating Perfection": "Jinteki",
  "Jinteki: Restoring Humanity": "Jinteki",
  "Kabonesa Wu: Netspace Thrillseeker": "Shaper",
  'Kate "Mac" McCaffrey: Digital Tinker': "Shaper",
  'Ken "Express" Tenma: Disappeared Clone': "Criminal",
  "Khan: Savvy Skiptracer": "Criminal",
  "Laramy Fisk: Savvy Investor": "Criminal",
  "Lat: Ethical Freelancer": "Shaper",
  "Leela Patel: Trained Pragmatist": "Criminal",
  "LEO Construction: Labor Solutions": "HB",
  "Liza Talking Thunder: Prominent Legislator": "Criminal",
  "Los: Data Hijacker": "Criminal",
  "Magdalene Keino-Chemutai: Cryptarchitect": "Shaper",
  "MaxX: Maximum Punk Rock": "Anarch",
  "Mercury: Chrome Libertador": "Criminal",
  "MirrorMorph: Endless Iteration": "HB",
  "Mti Mwekundu: Life Improved": "Jinteki",
  "MuslihaT: Multifarious Marketeer": "Criminal",
  "Nasir Meidan: Cyber Explorer": "Shaper",
  'Nathaniel "Gnat" Hall: One-of-a-Kind': "Anarch",
  "NBN: Controlling the Message": "NBN",
  "NBN: Making News": "NBN",
  "NBN: Reality Plus": "NBN",
  "NBN: The World is Yours*": "NBN",
  "Near-Earth Hub: Broadcast Center": "NBN",
  "Nebula Talent Management: Making Stars": "NBN",
  "Nero Severn: Information Broker": "Criminal",
  "New Angeles Sol: Your News": "NBN",
  "NEXT Design: Guarding the Net": "HB",
  "Nisei Division: The Next Generation": "Jinteki",
  "Noise: Hacker Extraordinaire": "Anarch",
  "Nova Initiumia: Catalyst & Impetus": "_Neutral",
  "Null: Whistleblower": "Anarch",
  "Nuvem SA: Law of the Land": "Weyland",
  'Nyusha "Sable" Sintashta: Symphonic Prodigy': "Criminal",
  "Ob Superheavy Logistics: Extract. Export. Excel.": "Weyland",
  "Omar Keung: Conspiracy Theorist": "Anarch",
  "Pālanā Foods: Sustainable Growth": "Jinteki",
  "Poétrï Luxury Brands: All the Rage": "HB",
  "Pravdivost Consulting: Political Solutions": "NBN",
  "PT Untaian: Life's Building Blocks": "Jinteki",
  "Quetzal: Free Spirit": "Anarch",
  "Reina Roja: Freedom Fighter": "Anarch",
  'René "Loup" Arcemont: Party Animal': "Anarch",
  'Rielle "Kit" Peddler: Transhuman': "Shaper",
  'Ryō "Phoenix" Ōno: Out of the Ashes': "Anarch",
  "Saraswati Mnemonics: Endless Exploration": "Jinteki",
  "Sebastião Souza Pessoa: Activist Organizer": "Anarch",
  "Seidr Laboratories: Destiny Defined": "HB",
  "Silhouette: Stealth Operative": "Criminal",
  "Skorpios Defense Systems: Persuasive Power": "Weyland",
  "Spark Agency: Worldswide Reach": "NBN",
  "Sportsmetal: Go Big or Go Home": "HB",
  "SSO Industries: Fueling Innovation": "Weyland",
  "Steve Cambridge: Master Grifter": "Criminal",
  "Strategic Innovations: Future Forward": "HB",
  "Sunny Lebeau: Security Specialist": "Sunny",
  "Synapse Global: Faster than Thought": "NBN",
  "SYNC: Everything, Everywhere": "NBN",
  "Synthetic Systems: The World Re-imagined": "Jinteki",
  "Tāo Salonga: Telepresence Magician": "Shaper",
  "Tennin Institute: The Secrets Within": "Jinteki",
  "The Catalyst: Convention Breaker": "_Neutral",
  "The Foundry: Refining the Process": "HB",
  "The Masque: Cyber General": "_Neutral",
  "The Outfit: Family Owned and Operated": "Weyland",
  "The Professor: Keeper of Knowledge": "Shaper",
  "The Shadow: Pulling the Strings": "_Neutral",
  "The Syndicate: Profit over Principle": "_Neutral",
  "The Zwicky Group: Invisible Hands": "Weyland",
  "Thule Subsea: Safety Below": "HB",
  "Thunderbolt Armaments: Peace Through Power": "HB",
  "Titan Transnational: Investing In Your Future": "Weyland",
  "Topan: Ormas Leader": "Anarch",
  "Valencia Estevez: The Angel of Cayambe": "Anarch",
  "Weyland Consortium: Because We Built It": "Weyland",
  "Weyland Consortium: Builder of Nations": "Weyland",
  "Weyland Consortium: Building a Better World": "Weyland",
  "Weyland Consortium: Built to Last": "Weyland",
  "Whizzard: Master Gamer": "Anarch",
  "Wyvern: Chemically Enhanced": "Anarch",
  "Zahya Sadeghi: Versatile Smuggler": "Criminal",
};

export const FACTION_NAMES = [
  "Anarch",
  "Criminal",
  "Shaper",
  "HB",
  "Jinteki",
  "NBN",
  "Weyland",
  "_Neutral",
];

const FACTION_COLORS = {
  Anarch: "#d9693f",
  Criminal: "#3862df",
  Shaper: "#60a260",
  HB: "#8854b9",
  Jinteki: "#b14157",
  NBN: "#FFDE00",
  Weyland: "#2d5a2d",
  Adam: "#a89c33",
  Sunny: "#c8c2bc",
  Apex: "#c8c2bc",
  _Neutral: "gray",
};

export const shortenId = (id?: string) => {
  if (id == null || id === "") return DEFAULT_UNKNOWN_ID;
  return ID_MAPPING[id as keyof typeof ID_MAPPING] ?? id;
};

export const idToFaction = (id?: string | null) => {
  if (id == null) return "_Neutral";
  // Check full identity name first, then shortened name
  if (id in FULL_ID_TO_FACTION) {
    return FULL_ID_TO_FACTION[id];
  }
  return FACTION_MAPPING[id as keyof typeof FACTION_MAPPING] ?? id;
};

export const factionToColor = (faction?: string) => {
  if (faction == null) return "";
  return FACTION_COLORS[faction as keyof typeof FACTION_COLORS] ?? faction;
};

// Private-use glyphs in the bundled `netrunner` font (see styles/fonts.ts),
// keyed by faction name. Render inside an element using netrunnerFont.className.
const FACTION_GLYPHS: Record<string, string> = {
  Anarch: "",
  Criminal: "",
  Shaper: "",
  HB: "",
  Jinteki: "",
  NBN: "",
  Weyland: "",
  Adam: "",
  Apex: "",
  Sunny: "",
  _Neutral: "",
};

export const factionToGlyph = (faction?: string): string =>
  (faction && FACTION_GLYPHS[faction]) || "";

export function mergeObjects<T>(
  a: Record<string, T[]>,
  b: Record<string, T[]>,
) {
  const merged: Record<string, T[]> = {};
  for (const key in a) {
    if (a[key] && b[key]) {
      merged[key] = [...a[key], ...b[key]];
    } else if (a[key]) {
      merged[key] = a[key];
    }
  }
  for (const key in b) {
    if (!merged[key]) {
      merged[key] = b[key];
    }
  }
  return merged;
}

export const URLS = {
  cobra: `https://tournaments.nullsignal.games/tournaments/`,
  aesops: `https://www.aesopstables.net/`,
};

export function parseUrl(url: string) {
  const parsed = new URL(url);
  if (parsed.hostname.includes("aesops")) {
    return ["aesops", parsed.pathname.split("/")[1]];
  }
  if (parsed.hostname.includes("tournaments.nullsignal")) {
    return ["cobra", parsed.pathname.split("/")[2]];
  }
  return null;
}

export function normalizeUrl(url: string) {
  const parsed = parseUrl(url);
  if (!parsed) return url;
  const [site, id] = parsed;
  return `${URLS[site as keyof typeof URLS]}${id}`;
}

export function makersEyePath(url: string | null | undefined): string | null {
  if (!url) return null;
  try {
    const parsed = parseUrl(url);
    if (!parsed?.[1]) return null;
    const [site, id] = parsed;
    return `/${site}/${id}`;
  } catch {
    return null;
  }
}

export const DEFAULT_NONE = "<none>";

export const REGION_OPTIONS = ["Americas", "EMEA", "APAC"];

export const LOCATION_OPTIONS = ["Online", "Paper"];

export const DEFAULT_META = "26.08";
export const DEFAULT_FORMAT = "Standard";

export const SITE_TITLE = "The Maker's Eye - Netrunner tournament analysis";

export const TOURNAMENT_FILTER_KEY = "tournamentFilter";
export const START_DATE_FILTER_KEY = "startDate";
export const END_DATE_FILTER_KEY = "endDate";
export const REGION_FILTER_KEY = "region";
export const ONLINE_FILTER_KEY = "online";
export const PHASE_FILTER_KEY = "phase";
export const META_FILTER_KEY = "meta";
export const FORMAT_FILTER_KEY = "format";
export const ONLY_FILTER_KEY = "only";
export const EXCLUDE_FILTER_KEY = "exclude";

export function isWithinDateRange(
  startDate: string,
  endDate: string,
  date: string | null,
) {
  if (date == null) return false;
  return (
    (startDate === "" || date >= startDate) &&
    (endDate === "" || date <= endDate)
  );
}

export const RADIAN = Math.PI / 180;

export function convertRange(
  value: number,
  r1: [number, number],
  r2: [number, number],
) {
  return ((value - r1[0]) * (r2[1] - r2[0])) / (r1[1] - r1[0]) + r2[0];
}

export const NRDB_URL = "https://netrunnerdb.com/api/2.0/public";

export function getNrdbLink(decklistId: string) {
  return `https://netrunnerdb.com/en/decklist/${decklistId}`;
}

export function getIdentity(decklist: Decklist) {
  const identity = decklist.find(
    (card) => card.card_type === "identity",
  )?.card_name;
  if (!identity) {
    return null;
  }
  return identity;
}

export function getCardTypeDistribution(decklist: Decklist) {
  return decklist.reduce(
    (acc, card) => {
      acc[card.card_type] = (acc[card.card_type] || 0) + card.card_count;
      return acc;
    },
    {} as { [key: string]: number },
  );
}

export function evalRule(decklist: Decklist, rule: string) {
  const ruleParts = rule.split(/[^A-Za-z0-9]/);
  const left = ruleParts[0];
  const right = Number(ruleParts[1]);
  const operator = rule.match(/[^A-Za-z0-9]/)?.[0];

  const distribution = getCardTypeDistribution(decklist);

  if (left === "total") {
    const total = decklist.reduce((acc, card) => acc + card.card_count, 0);

    if (operator === "<") {
      return total < right;
    } else if (operator === ">") {
      return total > right;
    } else if (operator === "=") {
      return total === right;
    }
  }

  if (operator === "<") {
    return distribution[left] < right;
  } else if (operator === ">") {
    return distribution[left] > right;
  } else if (operator === "=") {
    return distribution[left] === right;
  }

  return false;
}

export function getArchetype(decklist: Decklist) {
  const identity = getIdentity(decklist);
  if (!identity) {
    return "Unknown";
  }

  const archetypes =
    ALL_ARCHETYPES[shortenId(identity) as keyof typeof ALL_ARCHETYPES];

  if (!archetypes) {
    return "Unknown";
  }

  if (typeof archetypes === "string") {
    return archetypes;
  }

  for (const archetype of archetypes) {
    if (typeof archetype === "string") {
      return archetype;
    }
    let found = true;
    for (const archetypeCard of archetype.slice(0, archetype.length - 1)) {
      if (archetypeCard.match(/[<>=]/)) {
        if (!evalRule(decklist, archetypeCard)) {
          found = false;
          break;
        }
      } else if (!decklist.some((card) => card.card_name === archetypeCard)) {
        found = false;
        break;
      }
    }
    if (found) {
      return archetype[archetype.length - 1];
    }
  }

  return "Unknown";
}

export function groupDecklistsByIdentity(idToCardsMap: {
  [key: number]: Decklist;
}) {
  const groupedDecklists: Record<string, { id: string; decklist: Decklist }[]> =
    {};

  for (const [decklistId, decklist] of Object.entries(idToCardsMap)) {
    const identity = decklist.find(
      (card) => card.card_type === "identity",
    )?.card_name;

    if (!identity) {
      continue;
    }
    if (!groupedDecklists[identity]) {
      groupedDecklists[identity] = [];
    }
    groupedDecklists[identity].push({
      id: decklistId,
      decklist,
    });
  }

  return groupedDecklists;
}
