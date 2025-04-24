import {
  Holding,
  Attribute,
  Character,
  StringMap,
  CharacterType,
} from "./types";

function randint(max: number): number {
  return Math.floor(Math.random() * max);
}

function d6(): number {
  return randint(6) + 1;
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

  const isRich = d6() <= 2;
  const isPrestigious = d6() <= 2;
  const isPopular = d6() <= 2;

  const traits = [
    // typeString,
    isRich ? "rich" : "",
    isPrestigious ? "prestigious" : "",
    isPopular ? "popular" : "",
  ].filter((s) => s != "");

  const description = [
    properties.hasOwnProperty(typeString)
      ? `${typeString} - ${properties[typeString]}`
      : "",
    isRich ? "Rich - +1c" : "",
    isPrestigious ? "Prestigious - +1s" : "",
    isPopular ? `Popular - F${size}` : "",
  ].filter((s) => s != "");

  const benefits = [
    properties.hasOwnProperty(typeString) ? properties[typeString] : "",
    isRich ? "+1c" : "",
    isPrestigious ? "+1s" : "",
    isPopular ? `F${size}` : "",
  ].filter((s) => s != "");

  return {
    kind: typeString,
    size,
    traits,
    description,
    benefits,
  };
}

function optimateStation(): number {
  return d6() < 4 ? 1 : 2;
}

function optimateWealth(station: number): number {
  return 5 * station;
}

function armigerStation(): number {
  const roll = d6();
  if (roll < 4) {
    return 3;
  } else if (roll < 6) {
    return 4;
  }
  return 5;
}

function armigerWealth(station: number): number {
  return (d6() < 4 ? 3 : 5) * station;
}

export function rollPlayerCharacter(): Character {
  const socialClass = d6() < 4 ? "Optimate" : "Armiger";
  const station =
    socialClass == "Optimate" ? optimateStation() : armigerStation();

  const character = rollCharacterInner(socialClass, station);
  character.kind = CharacterType.PlayerCharacter;
  return character;
}

export function rollEnemies(): Character[] {
  const enemies = [
    rollCharacterInner("Optimate", optimateStation()),
    rollCharacterInner("Armiger", armigerStation()),
  ];

  enemies[0].fightingSkill =
    randint(3) + 1 + (enemies[0].traits.includes("vicious") ? 1 : 0);
  enemies[0].kind = CharacterType.Enemy;

  enemies[1].fightingSkill =
    randint(3) + 1 + (enemies[1].traits.includes("vicious") ? 1 : 0);
  enemies[1].kind = CharacterType.Enemy;

  return enemies;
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

  const aggCon: Attribute = {
    left: "Aggressive",
    right: "Conservative",
    bonus: d6() - d6(),
  };
  const strQui: Attribute = {
    left: "Strong",
    right: "Quick",
    bonus: d6() - d6(),
  };
  const worEmp: Attribute = {
    left: "Worldliness",
    right: "Emptiness",
    bonus: d6() - d6(),
  };

  const wealth =
    socialClass == "Optimate"
      ? optimateWealth(station)
      : armigerWealth(station);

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

  const traits = [
    d6() < 3 ? "beautiful" : "",
    d6() < 3 ? "rich" : "",
    d6() < 3 ? "influential" : "",
    d6() < 3 ? "vicious" : "",
  ].filter((s) => s != "");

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
    aggCon,
    strQui,
    worEmp,
    holdings,
    wealth,
  };
}
