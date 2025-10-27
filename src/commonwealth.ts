import { Holding, Character, StringMap, CharacterType } from "./types";

function randint(max: number): number {
  return Math.floor(Math.random() * max);
}

function d6(): number {
  return randint(6) + 1;
}

function pickTraits(traits: string[], count: number): string[] {
  const picks = new Set<string>([]);
  for (let i = 0; i < count; i++) {
    picks.add(traits[randint(traits.length)]);
  }
  return [...picks.values()].filter((s) => s != "");
}

function holdingTypeTable(roll: number): string {
  switch (roll) {
    case 3:
    case 4:
    case 5:
      return "Library";
    case 6:
    case 7:
      return "Garden";
    case 8:
    case 9:
      return "Villa";
    case 10:
    case 11:
      return "Land";
    case 12:
    case 13:
      return "Trust";
    case 14:
    case 15:
      return "Mine";
    case 16:
    case 17:
    case 18:
      return "Fortress";
  }
  return "Land";
}

export function rollHolding(station: number, skipTrust: boolean): Holding {
  const size = Math.min(d6() + 1, d6() + 1);
  const typeRoll = d6() + d6() + d6();
  let typeString = holdingTypeTable(typeRoll);

  if (typeString == "Trust") {
    if (!skipTrust) {
      return {
        kind: "Trust",
        size: station,
        traits: [],
        description: [],
        benefits: [],
      };
    } else {
      typeString = "Land";
    }
  }

  const properties: StringMap = {
    Villa: "+1c, +1s as household",
    Fortress: "attackers take -1 penalty",
    Garden: "+1s",
    Library: `F${size}`,
    Mine: "+1c",
  };

  const holdingTraits = ["rich", "prestigious", "popular", "", "", ""];
  const traits = pickTraits(holdingTraits, 2);

  const isRich = traits.includes("rich");
  const isPrestigious = traits.includes("prestigious");
  const isPopular = traits.includes("popular");

  const description = [
    properties.hasOwnProperty(typeString)
      ? `${typeString} - ${properties[typeString]}`
      : "",
    isRich ? "Rich - +1c" : "",
    isPrestigious ? `Prestigious - F${size}` : "",
    isPopular ? "Popular - +1s" : "",
  ].filter((s) => s != "");

  const benefits = [
    properties.hasOwnProperty(typeString) ? properties[typeString] : "",
    isRich ? "+1c" : "",
    isPrestigious ? `F${size}` : "",
    isPopular ? "+1s" : "",
  ].filter((s) => s != "");

  return {
    kind: typeString,
    size,
    traits,
    description,
    benefits,
  };
}

function newClassStation(): [string, number] {
  const stationRoll = d6();
  const socialClass = stationRoll < 6 ? "Optimate" : "Armiger";
  const station = stationRoll < 4 ? 1 : stationRoll < 6 ? 2 : 3;

  return [socialClass, station];
}

function wealthForStation(station: number): number {
  return station < 3 ? 5 * station : 3 * station;
}

export function rollPlayerCharacter(): Character {
  const [socialClass, station] = newClassStation();
  const character = rollCharacterInner(socialClass, station);
  character.kind = CharacterType.PlayerCharacter;

  const companionTraits = ["beautiful", "wealthy", "influential", "vicious"];
  character.traits = character.traits.filter(
    (s) => !companionTraits.includes(s)
  );

  return character;
}

export function rollEnemy(): Character {
  const [socialClass, station] = newClassStation();
  const enemy = rollCharacterInner(socialClass, station);
  enemy.fightingSkill =
    randint(3) + 1 + (enemy.traits.includes("vicious") ? 1 : 0);
  enemy.kind = CharacterType.Enemy;
  return enemy;
}

export function rollNPC(): Character {
  const station = d6() + 1;
  const socialClass = station < 3 ? "Optimate" : "Armiger";
  const character = rollCharacterInner(socialClass, station);
  character.fightingSkill =
    randint(3) + 1 + (character.traits.includes("vicious") ? 1 : 0);
  return character;
}

export function rollCharacterInner(
  socialClass: string,
  station: number
): Character {
  const fightingSkill = socialClass == "Optimate" ? 1 : 2;
  const wealth = wealthForStation(station);

  const holdings = [];
  let holdingsSize = 0;

  const minHoldings = [2, 4, 6, 8, 15, 24, 35, 48];
  const maxHoldings = [6, 8, 12, 16, 25, 36, 49, 1000];

  while (holdingsSize < minHoldings[station - 1]) {
    const holding = rollHolding(station, false);

    if (holdingsSize + holding.size > maxHoldings[station - 1]) {
      continue;
    }

    holdings.push(holding);
    holdingsSize += holding.size;
  }

  holdings.sort((a, b) => b.size - a.size);

  const combatTraits = ["empty", "aggressive", "quick", "strong", "", ""];
  const companionTraits = [
    "beautiful",
    "wealthy",
    "influential",
    "vicious",
    "",
    "",
  ];

  const traits = [
    ...pickTraits(combatTraits, 2),
    ...pickTraits(companionTraits, 2),
  ];

  const location = [
    "the Mirror Galleries",
    "Dome of Delectation",
    "the Sixth House",
    "House Chatoyant",
    "Golden Galleon",
    "the Pavonine Gate",
  ][d6() - 1];

  return {
    kind: CharacterType.NPC,
    location,
    socialClass,
    fightingSkill,
    traits,
    station,
    holdings,
    wealth,
  };
}
